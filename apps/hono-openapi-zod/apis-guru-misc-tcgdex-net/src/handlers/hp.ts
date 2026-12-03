import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StringEndpointSchema } from '../components'

export const hpHandler = new Hono()
  .get(
    '/hp',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
          description: 'List all different possibilities number of HP a card can have',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hp/:hp',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StringEndpointSchema) } },
          description: 'Get the Pokémon cards containing specified number of HP',
        },
        '404': { description: "The HP count doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', z.object({ hp: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
