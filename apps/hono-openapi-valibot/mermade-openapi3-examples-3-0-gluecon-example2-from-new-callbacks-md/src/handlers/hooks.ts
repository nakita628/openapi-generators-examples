import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const hooksHandler = new Hono()
  .post(
    '/hooks',
    describeRoute({
      responses: {
        '201': {
          description: 'Successfully subscribed',
          content: { 'application/json': { example: { hookId: '23432-32432-45454-97980' } } },
          links: {
            unsubscribe: {
              operationId: 'cancelHookCallback',
              parameters: { id: '$response.body#/hookId' },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hooks/:id',
    describeRoute({
      operationId: 'cancelHookCallback',
      responses: { '200': { description: 'Successfully cancelled callback' } },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
