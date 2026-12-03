import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StringEndpointSchema } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
          description: 'List cards categories',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StringEndpointSchema) } },
          description: 'List cards with the category',
        },
        '404': { description: "The Category doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', z.object({ category: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
