import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  FormatQueryOutputBodySchema,
  FormatQueryPostInputBodySchema,
} from '../components'

export const formatQueryHandler = new Hono()
  .get(
    '/format_query',
    describeRoute({
      tags: ['query'],
      summary: 'Format a PromQL query',
      operationId: 'format-query',
      responses: {
        '200': {
          description: 'Query formatted successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormatQueryOutputBodySchema)),
              examples: {
                formattedQuery: {
                  summary: 'Formatted PromQL query',
                  value: {
                    data: 'sum by(job, status) (rate(http_requests_total[5m]))',
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error formatting query.',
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/format_query',
    describeRoute({
      tags: ['query'],
      summary: 'Format a PromQL query',
      operationId: 'format-query-post',
      responses: {
        '200': {
          description: 'Query formatting completed successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FormatQueryOutputBodySchema)),
              examples: {
                formattedQuery: {
                  summary: 'Formatted PromQL query',
                  value: {
                    data: 'sum by(job, status) (rate(http_requests_total[5m]))',
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error formatting query.',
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
    validator('form', Schema.toStandardSchemaV1(FormatQueryPostInputBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
