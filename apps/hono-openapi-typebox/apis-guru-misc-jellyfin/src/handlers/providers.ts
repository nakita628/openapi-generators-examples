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

export const providersHandler = new Hono().get(
  '/Providers/Subtitles/Subtitles/:id',
  describeRoute({
    operationId: 'GetRemoteSubtitles',
    responses: {
      '200': {
        content: { 'text/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'File returned.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Gets the remote subtitles.',
    tags: ['Subtitle'],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'The item id.' }) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
