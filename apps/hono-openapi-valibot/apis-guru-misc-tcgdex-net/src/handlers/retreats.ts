import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

export const retreatsHandler = new Hono()
  .get(
    '/retreats',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'return the different number of retreats count',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/retreats/:retreat',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StringEndpointSchema) } },
          description: 'Get the cards containing the specified retreat count',
        },
        '404': { description: "The Retreat count doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', v.object({ retreat: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
