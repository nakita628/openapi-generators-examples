import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

export const illustratorsHandler = new Hono()
  .get(
    '/illustrators',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'Get all the Pokémon cards illustrators',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/illustrators/:illustrator',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StringEndpointSchema) } },
          description: 'Get the cards containing the specified illustrator',
        },
        '404': { description: "The Illustrator doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', v.object({ illustrator: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
