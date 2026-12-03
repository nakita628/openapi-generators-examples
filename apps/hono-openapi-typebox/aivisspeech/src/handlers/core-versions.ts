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

export const coreVersionsHandler = new Hono().get(
  '/core_versions',
  describeRoute({
    tags: ['その他'],
    summary: 'Core Versions',
    description: '利用可能なコアのバージョン一覧を取得します。',
    operationId: 'core_versions',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
