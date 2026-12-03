import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { BundleDownloadEntitySchema } from '../components'

export const bundleDownloadsHandler = new Hono().get(
  '/bundle_downloads',
  describeRoute({
    description: 'List Bundle Downloads',
    operationId: 'GetBundleDownloads',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BundleDownloadEntitySchema))),
          },
        },
        description: 'A list of BundleDownloads objects.',
        'x-ms-summary': 'A list of BundleDownloads objects.',
      },
      '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
      '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
      '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
      '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
      '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
      '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
      '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
      '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
      '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
      '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
    },
    summary: 'List Bundle Downloads',
    tags: ['bundle_downloads'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        cursor: Schema.optionalKey(Schema.String),
        per_page: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        sort_by: Schema.optionalKey(Schema.Struct({})),
        filter: Schema.optionalKey(Schema.Struct({})),
        filter_gt: Schema.optionalKey(Schema.Struct({})),
        filter_gteq: Schema.optionalKey(Schema.Struct({})),
        filter_like: Schema.optionalKey(Schema.Struct({})),
        filter_lt: Schema.optionalKey(Schema.Struct({})),
        filter_lteq: Schema.optionalKey(Schema.Struct({})),
        bundle_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        bundle_registration_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
