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
      summary: 'Check if database has default user, org, bucket',
      description: 'Returns `true` if no default user, organization, or bucket has been created.',
      responses: {
        '200': {
          description: 'allowed true or false',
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
      summary: 'Set up initial user, org and bucket',
      description: 'Post an onboarding request to set up initial user, org and bucket.',
      responses: {
        '201': {
          description: 'Created default user, bucket, org',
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
