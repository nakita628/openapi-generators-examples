import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ queue_name: 'string' })),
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
    validator('param', type({ queue_name: 'string' })),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
    validator('param', type({ queue_name: 'string', call_control_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
