import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  QueryExemplarsOutputBodySchema,
  QueryExemplarsPostInputBodySchema,
} from '../components'

export const queryExemplarsHandler = new Hono()
  .get(
    '/query_exemplars',
    describeRoute({
      tags: ['query'],
      summary: 'Query exemplars',
      operationId: 'query-exemplars',
      responses: {
        '200': {
          description: 'Exemplars retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryExemplarsOutputBodySchema)),
              examples: {
                exemplarsResult: {
                  summary: 'Exemplars for a metric with trace IDs',
                  value: {
                    data: [
                      {
                        exemplars: [
                          {
                            labels: { traceID: 'abc123def456' },
                            timestamp: 1689956451.781,
                            value: '1.5',
                          },
                        ],
                        seriesLabels: {
                          __name__: 'http_requests_total',
                          job: 'api-server',
                          method: 'GET',
                        },
                      },
                    ],
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving exemplars.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'RFC3339 timestamp.' }),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({ description: 'Unix timestamp in seconds.' }),
            ]).annotate({
              description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.',
            }),
          ),
          query: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query_exemplars',
    describeRoute({
      tags: ['query'],
      summary: 'Query exemplars',
      operationId: 'query-exemplars-post',
      responses: {
        '200': {
          description: 'Exemplars query completed successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryExemplarsOutputBodySchema)),
              examples: {
                exemplarsResult: {
                  summary: 'Exemplars for a metric with trace IDs',
                  value: {
                    data: [
                      {
                        exemplars: [
                          {
                            labels: { traceID: 'abc123def456' },
                            timestamp: 1689956451.781,
                            value: '1.5',
                          },
                        ],
                        seriesLabels: {
                          __name__: 'http_requests_total',
                          job: 'api-server',
                          method: 'GET',
                        },
                      },
                    ],
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error processing exemplars query.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator('form', Schema.toStandardSchemaV1(QueryExemplarsPostInputBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
