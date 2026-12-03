import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PackageSearchResultSchema } from '../components'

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

export const searchperpackageHandler = new Hono().get(
  '/searchperpackage',
  describeRoute({
    description:
      'The search results are currently sorted arbitrarily, but we intend to sort them by ranking eventually: https://github.com/Debian/dcs/blob/51338e934eb7ee18d00c5c18531c0790a83cb698/cmd/dcs-web/querymanager.go#L719',
    operationId: 'searchperpackage',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(PackageSearchResultSchema))),
          },
        },
        description: 'All search results',
      },
      '403': {
        content: {},
        description:
          'The x-dcs-apikey header was either not set at all, or contained an invalid (no longer valid?) API key. Please see https://codesearch.debian.net/apikeys/ for obtaining a key.',
      },
    },
    security: [{ api_key: [] }],
    summary: 'Like /search, but aggregates per package',
    tags: ['search'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        query: Type.String(),
        match_mode: Type.Optional(
          Type.Union([Type.Literal('literal'), Type.Literal('regexp')], { default: 'regexp' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
