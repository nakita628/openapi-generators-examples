import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiErrorSchema } from '../components'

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

export const goHandler = new Hono().get(
  '/go/:guid',
  describeRoute({
    description: 'Forwarding to the designated route defined in the routing,',
    operationId: 'go',
    responses: {
      '200': { description: 'OK' },
      '202': { description: 'Accepted' },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Forbidden',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Not Found',
      },
      '405': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Method not allowed',
      },
      '406': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Not Acceptable',
      },
      '415': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Internal Server Error',
      },
    },
    summary: 'Forward',
    tags: ['Public Services'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ guid: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
