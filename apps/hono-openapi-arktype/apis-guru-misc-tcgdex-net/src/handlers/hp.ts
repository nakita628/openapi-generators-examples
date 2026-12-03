import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StringEndpointSchema } from '../components'

export const hpHandler = new Hono()
  .get(
    '/hp',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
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
    validator('param', type({ hp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
