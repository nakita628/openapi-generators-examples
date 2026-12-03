import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LokiLabelsResponseSchema,
  LokiValuesResponseSchema,
  LokiQuerySchema,
  LokiQueryResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ServerErrorResponse,
} from '../components'

export const logsHandler = new Hono()
  .get(
    '/logs/loki/labels',
    describeRoute({
      tags: ['Logs'],
      summary: 'Loki labels',
      operationId: 'lokiLabelsList',
      responses: {
        '200': {
          description: 'Labels',
          content: { 'application/json': { schema: resolver(LokiLabelsResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/loki/values',
    describeRoute({
      tags: ['Logs'],
      summary: 'Loki values',
      operationId: 'lokiValuesList',
      responses: {
        '200': {
          description: 'Values',
          content: { 'application/json': { schema: resolver(LokiValuesResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/logs/loki/query',
    describeRoute({
      tags: ['Logs'],
      summary: 'Loki query',
      operationId: 'lokiQuery',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(LokiQueryResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', LokiQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
