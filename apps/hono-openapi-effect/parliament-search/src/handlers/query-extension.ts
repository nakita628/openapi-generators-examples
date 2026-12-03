import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { SearchResponseResponse } from '../components'

export const queryExtensionHandler = new Hono().get(
  '/query.:extension',
  describeRoute({
    externalDocs: {
      description: 'OpenSearch github repository',
      url: 'https://github.com/dewitt/opensearch/blob/master/opensearch-1-1-draft-6.md#opensearch-response-elements',
    },
    responses: { '200': SearchResponseResponse },
    summary: 'Search results',
    tags: ['Query'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ extension: Schema.Literals(['atom', 'rss', 'html', 'json']) }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        q: Schema.String,
        start: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        ),
        count: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        ),
        subdomains: Schema.optionalKey(Schema.String),
        inUrlPrefixes: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
