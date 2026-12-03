import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotAcceptableResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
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

export const dagSourcesHandler = new Hono().get(
  '/dagSources/:file_token',
  describeRoute({
    description: 'Get a source code using file token.\n',
    operationId: 'get_dag_source',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ content: Type.Optional(Type.String()) })),
            ),
          },
          'plain/text': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: 'Success.',
      },
      '401': UnauthenticatedResponse,
      '403': PermissionDeniedResponse,
      '404': NotFoundResponse,
      '406': NotAcceptableResponse,
    },
    summary: 'Get a source code',
    tags: ['DAG'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ file_token: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
