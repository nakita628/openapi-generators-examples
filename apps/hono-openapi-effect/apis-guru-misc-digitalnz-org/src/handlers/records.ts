import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { RecordSchema, KeyErrorResponse } from '../components'

export const recordsHandler = new Hono()
  .get(
    '/records/:record_id.:format',
    describeRoute({
      description:
        'If you know its `record_id` you can use this endpoint to view all metadata associated with that specific record.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RecordSchema)) },
          },
          description: 'ok',
        },
        '403': KeyErrorResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    jsonSchemaExamples: [{ errors: 'Record with ID *record_id* was not found' }],
                  }),
                ),
              ),
            },
            'application/xml': {
              example: '<hash><errors>Record with ID *record_id* was not found</errors></hash>',
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Resource not found',
        },
      },
      summary: 'View metadata associated with a single record.',
      tags: ['API calls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          record_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          format: Schema.Literals(['json', 'xml']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'authentication-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/records/:record_id/more_like_this.:format',
    describeRoute({
      description:
        'This feature returns a set of search results that are similar (ie have similar metadata) to a specific record.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Current page.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    per_page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Requested amount of records shown per page of results.',
                        jsonSchemaExamples: [5],
                      }),
                    ),
                    records: Schema.optionalKey(Schema.Array(RecordSchema)),
                    request_url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The URL of current page of results.',
                        jsonSchemaExamples: [
                          'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
                        ],
                      }),
                    ),
                    result_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total number of matching search results.',
                        jsonSchemaExamples: [1907],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'ok',
        },
        '403': KeyErrorResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    jsonSchemaExamples: [{ errors: 'Record with ID *record_id* was not found' }],
                  }),
                ),
              ),
            },
            'application/xml': {
              example: '<hash><errors>Record with ID *record_id* was not found</errors></hash>',
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Resource not found',
        },
      },
      summary: 'The "More Like This" call returns similar records to the specified ID.\n',
      tags: ['API calls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          record_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          format: Schema.Literals(['json', 'xml']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          mlt_fields: Schema.optionalKey(Schema.String),
          filtering: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'authentication-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
