import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  QueryHistoryRequestSchema,
  QueryHistoryResponseSchema,
  QueryRequestSchema,
  QueryResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/records:queryHistoryRecord',
    describeRoute({
      description:
        'Queries the Chrome User Experience Report for a timeseries `history record` for a given site. Returns a `history record` that contains one or more `metric timeseries` corresponding to performance data about the requested site.',
      operationId: 'chromeuxreport.records.queryHistoryRecord',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryHistoryResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['records'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(QueryHistoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/records:queryRecord',
    describeRoute({
      description:
        'Queries the Chrome User Experience for a single `record` for a given site. Returns a `record` that contains one or more `metrics` corresponding to performance data about the requested site.',
      operationId: 'chromeuxreport.records.queryRecord',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['records'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(QueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
