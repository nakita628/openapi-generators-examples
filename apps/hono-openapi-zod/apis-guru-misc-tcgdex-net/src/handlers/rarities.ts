import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StringEndpointSchema } from '../components'

export const raritiesHandler = new Hono()
  .get(
    '/rarities',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
          description: 'List cards rarities',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rarities/:rarity',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StringEndpointSchema) } },
          description: 'Get the cards containing the specified rarity',
        },
        '404': { description: "The Rarity doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', z.object({ rarity: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
