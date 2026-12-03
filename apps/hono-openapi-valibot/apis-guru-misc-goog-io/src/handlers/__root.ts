import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'It "status" == true then API is up, else the API is down',
    operationId: 'Get the status of the API service',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              statusFalse: { value: { status: false } },
              statusTrue: { value: { status: true } },
            },
            schema: resolver(v.partial(v.object({ status: v.boolean() }))),
          },
        },
        description: 'Successful Response',
      },
      '404': { description: 'Not Found' },
    },
    summary: 'Status',
  }),
  (c) => { throw new Error('Not implemented') },
)
