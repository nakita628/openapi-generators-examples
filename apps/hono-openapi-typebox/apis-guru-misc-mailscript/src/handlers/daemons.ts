import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseSchema } from '../components'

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

export const daemonsHandler = new Hono().get(
  '/daemons/:daemon/token',
  describeRoute({
    operationId: 'getDaemonToken',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Object({ token: Type.String() }))),
          },
        },
        description: 'Successful get operation',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Failure',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Bad credentials',
      },
    },
    summary: 'Get a token for opening a daemon connection',
    tags: ['daemon'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ daemon: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
