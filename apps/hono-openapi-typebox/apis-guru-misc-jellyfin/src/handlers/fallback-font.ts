import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FontFileSchema } from '../components'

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

export const fallbackFontHandler = new Hono()
  .get(
    '/FallbackFont/Fonts',
    describeRoute({
      operationId: 'GetFallbackFontList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FontFileSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(FontFileSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(FontFileSchema))),
            },
          },
          description: 'Information retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a list of available fallback font files.',
      tags: ['Subtitle'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FallbackFont/Fonts/:name',
    describeRoute({
      operationId: 'GetFallbackFont',
      responses: {
        '200': {
          content: { 'font/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Fallback font file retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a fallback font file.',
      tags: ['Subtitle'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The name of the fallback font file to get.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
