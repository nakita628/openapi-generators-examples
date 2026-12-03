import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const constantsHandler = new Hono().get(
  '/constants/:resource',
  describeRoute({
    operationId: 'get_constants_by_resource',
    summary: 'GET /constants',
    description: 'Get static game data mirrored from the dotaconstants repository.',
    tags: ['constants'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([
                  Type.Union([
                    Type.Record(Type.String(), Type.Any()),
                    Type.Array(
                      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Integer()]),
                    ),
                  ]),
                  Type.Null(),
                ]),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ resource: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
