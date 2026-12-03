import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { IblSchema } from '../components'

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

export const searchSuggestHandler = new Hono().get(
  '/search-suggest',
  describeRoute({
    description: 'Search-suggest',
    operationId: 'Search-suggest_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(IblSchema)) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Search-suggest',
    tags: ['Search'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        q: Type.String(),
        lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('cy'),
          Type.Literal('ga'),
          Type.Literal('gd'),
          Type.Literal('pi'),
        ]),
        rights: Type.Optional(
          Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
            default: 'web',
          }),
        ),
        availability: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
