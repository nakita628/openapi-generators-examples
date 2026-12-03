import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

export const variantsHandler = new Hono()
  .get(
    '/variants',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
          description: 'Get the different variants available',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variants/:variant',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(CardResumeSchema)) } },
          description: 'Get the cards available in the specified variant',
        },
        '404': { description: "The variant doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', z.object({ variant: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
