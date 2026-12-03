import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
