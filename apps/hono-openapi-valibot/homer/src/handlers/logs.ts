import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
        }),
      ),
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
