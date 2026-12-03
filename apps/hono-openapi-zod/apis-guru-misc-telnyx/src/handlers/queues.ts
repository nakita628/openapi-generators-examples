import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ queue_name: z.string() })),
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
    validator('param', z.object({ queue_name: z.string() })),
    validator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
    validator('param', z.object({ queue_name: z.string(), call_control_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
