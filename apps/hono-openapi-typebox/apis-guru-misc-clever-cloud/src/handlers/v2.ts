import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Function1RequestContextFutureRouteResultSchema } from '../components'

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

export const v2Handler = new Hono()
  .post(
    '/v2/providers/addon-matomo/resources',
    describeRoute({
      operationId: 'createMatomo',
      responses: {
        default: {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Function1RequestContextFutureRouteResultSchema)),
            },
          },
          description: 'default response',
        },
      },
      summary: 'Create Matomo addon',
      tags: ['all'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/providers/addon-matomo/resources/:matomoId',
    describeRoute({
      operationId: 'deleteMatomo',
      responses: {
        default: {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Function1RequestContextFutureRouteResultSchema)),
            },
          },
          description: 'default response',
        },
      },
      summary: 'Delete Matomo addon',
      tags: ['all'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ matomoId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
