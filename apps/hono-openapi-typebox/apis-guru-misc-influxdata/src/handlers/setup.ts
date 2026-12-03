import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IsOnboardingSchema,
  OnboardingRequestSchema,
  OnboardingResponseSchema,
  ServerErrorResponse,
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
      description: 'Returns `true` if no default user, organization, or bucket has been created.',
      operationId: 'GetSetup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IsOnboardingSchema)) },
          },
          description: 'allowed true or false',
        },
      },
      summary: 'Check if database has default user, org, bucket',
      tags: ['Setup'],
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
      description: 'Post an onboarding request to set up initial user, org and bucket.',
      operationId: 'PostSetup',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OnboardingResponseSchema)) },
          },
          description: 'Created default user, bucket, org',
        },
        default: ServerErrorResponse,
      },
      summary: 'Set up initial user, org and bucket',
      tags: ['Setup'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(OnboardingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
