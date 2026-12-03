import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(QueryExemplarsOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC3339 timestamp.'),
              ),
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description('Unix timestamp in seconds.'),
              ),
            ]),
            v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
          ),
        ),
        query: v.string(),
      }),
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
              schema: resolver(QueryExemplarsOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
    validator('form', QueryExemplarsPostInputBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
