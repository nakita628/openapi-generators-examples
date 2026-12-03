import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  ParseQueryOutputBodySchema,
  ParseQueryPostInputBodySchema,
} from '../components'

export const parseQueryHandler = new Hono()
  .get(
    '/parse_query',
    describeRoute({
      tags: ['query'],
      summary: 'Parse a PromQL query',
      operationId: 'parse-query',
      responses: {
        '200': {
          description: 'Query parsed successfully.',
          content: {
            'application/json': {
              schema: resolver(ParseQueryOutputBodySchema),
              examples: {
                parsedQuery: {
                  summary: 'Parsed PromQL expression tree',
                  value: { data: { resultType: 'vector' }, status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error parsing query.',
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
    validator('query', v.object({ query: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/parse_query',
    describeRoute({
      tags: ['query'],
      summary: 'Parse a PromQL query',
      operationId: 'parse-query-post',
      responses: {
        '200': {
          description: 'Query parsed successfully via POST.',
          content: {
            'application/json': {
              schema: resolver(ParseQueryOutputBodySchema),
              examples: {
                parsedQuery: {
                  summary: 'Parsed PromQL expression tree',
                  value: { data: { resultType: 'vector' }, status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error parsing query via POST.',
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
    validator('form', ParseQueryPostInputBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
