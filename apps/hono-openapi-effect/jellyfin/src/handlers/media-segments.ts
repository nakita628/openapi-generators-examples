import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  MediaSegmentDtoQueryResultSchema,
  MediaSegmentTypeSchema,
  ProblemDetailsSchema,
} from '../components'

export const mediaSegmentsHandler = new Hono().get(
  '/MediaSegments/:itemId',
  describeRoute({
    tags: ['MediaSegment'],
    summary: 'Gets all media segments based on an itemId.',
    operationId: 'GetItemSegments',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MediaSegmentDtoQueryResultSchema)),
          },
          'application/json; profile="CamelCase"': {
            schema: resolver(Schema.toStandardSchemaV1(MediaSegmentDtoQueryResultSchema)),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(Schema.toStandardSchemaV1(MediaSegmentDtoQueryResultSchema)),
          },
        },
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': {
        description: 'Not Found',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          'application/json; profile="CamelCase"': {
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
      },
      '503': {
        description: 'The server is currently starting or is temporarily not available.',
        headers: {
          'Retry-After': {
            description: 'A hint for when to retry the operation in full seconds.',
            allowEmptyValue: true,
            schema: { type: 'integer', format: 'int32' },
          },
          Message: {
            description: 'A short plain-text reason why the server is not available.',
            allowEmptyValue: true,
            schema: { type: 'string', format: 'text' },
          },
        },
        content: { 'text/html': {} },
      },
    },
    security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        includeSegmentTypes: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(MediaSegmentTypeSchema)),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
