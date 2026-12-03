import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ListQueueCallsResponseResponse,
  NotFoundResponseResponse,
  QueueCallResponseResponse,
  QueueResponseResponse,
} from '../components'

export const queuesHandler = new Hono()
  .get(
    '/queues/:queue_name',
    describeRoute({
      description: 'Retrieve an existing call queue',
      operationId: 'retrieveCallQueue',
      responses: { '200': QueueResponseResponse, '404': NotFoundResponseResponse },
      summary: 'Retrieve a call queue',
      tags: ['Queue Commands'],
    }),
    validator('param', v.object({ queue_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queue_name/calls',
    describeRoute({
      description: 'Retrieve the list of calls in an existing queue',
      operationId: 'listQueueCalls',
      responses: { '200': ListQueueCallsResponseResponse, '404': NotFoundResponseResponse },
      summary: 'Retrieve calls from a queue',
      tags: ['Queue Commands'],
    }),
    validator('param', v.object({ queue_name: v.string() })),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queue_name/calls/:call_control_id',
    describeRoute({
      description: 'Retrieve an existing call from an existing queue',
      operationId: 'retrieveCallFromQueue',
      responses: { '200': QueueCallResponseResponse, '404': NotFoundResponseResponse },
      summary: 'Retrieve a call from a queue',
      tags: ['Queue Commands'],
    }),
    validator('param', v.object({ queue_name: v.string(), call_control_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
