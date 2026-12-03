import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IsOnboardingSchema,
  OnboardingRequestSchema,
  OnboardingResponseSchema,
  GeneralServerErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const setupHandler = new Hono()
  .get(
    '/setup',
    describeRoute({
      operationId: 'GetSetup',
      tags: ['Setup'],
      summary: 'Retrieve setup status',
      description:
        'Check if setup is allowed. Returns `true` if no default user, organization, or bucket have been created.',
      responses: {
        '200': {
          description: 'Setup is allowed, true or false',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IsOnboardingSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup',
    describeRoute({
      operationId: 'PostSetup',
      tags: ['Setup'],
      summary: 'Create an initial user, organization, and bucket',
      description:
        'Post an onboarding request to create an initial user, organization, and bucket.',
      responses: {
        '201': {
          description: 'The created default user, bucket, and organization',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OnboardingResponseSchema)) },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(OnboardingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup/user',
    describeRoute({
      operationId: 'PostSetupUser',
      tags: ['Setup'],
      summary: 'Create a new user, organization, and bucket',
      description: 'Post an onboarding request to create a new user, organization, and bucket.',
      responses: {
        '201': {
          description: 'The created default user, bucket, and organization.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OnboardingResponseSchema)) },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(OnboardingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
