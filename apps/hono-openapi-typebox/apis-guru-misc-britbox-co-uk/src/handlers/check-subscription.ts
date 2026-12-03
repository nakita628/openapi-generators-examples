import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ServiceErrorSchema, SubscriptionDetailsSchema } from '../components'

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

export const checkSubscriptionHandler = new Hono().get(
  '/check-subscription/:id',
  describeRoute({
    description: 'Returns the details of subscription data for a user with specified id.',
    operationId: 'getSubscriptionData',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionDetailsSchema)) },
        },
        description: 'The data requested',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad request.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Not found.',
      },
      '415': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal server error.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Service error.',
      },
    },
    tags: ['support'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
