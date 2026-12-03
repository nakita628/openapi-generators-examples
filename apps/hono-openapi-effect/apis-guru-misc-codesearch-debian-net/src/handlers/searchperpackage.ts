import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { PackageSearchResultSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PackageSearchResultSchema))),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.String,
        match_mode: Schema.Literals(['literal', 'regexp']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('regexp')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
