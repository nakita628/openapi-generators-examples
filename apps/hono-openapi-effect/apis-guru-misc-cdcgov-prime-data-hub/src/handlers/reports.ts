import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ReportSchema } from '../components'

export const reportsHandler = new Hono().post(
  '/reports',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReportSchema)) },
        },
        description: 'OK',
      },
      '201': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReportSchema)) },
        },
        description: 'Created. A report was created, but items may have been rejected.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReportSchema)) },
        },
        description: 'Invalid request. No report created.',
      },
      '500': { description: 'Internal Server Error' },
    },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Post a report to the data hub',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        client: Schema.String,
        option: Schema.optionalKey(
          Schema.Literals([
            'ValidatePayload',
            'CheckConnections',
            'SendImmediately',
            'SkipSend',
            'SkipInvalidItems',
          ]),
        ),
        default: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        routeTo: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
