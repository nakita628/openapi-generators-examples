import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        start: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        end: z
          .union([
            z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Unix timestamp in seconds.' }),
          ])
          .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
          .exactOptional(),
        query: z.string(),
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
