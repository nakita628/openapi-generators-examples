import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const variantsHandler = new Hono()
  .get(
    '/variants',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
          content: { 'application/json': { schema: resolver(v.array(CardResumeSchema)) } },
          description: 'Get the cards available in the specified variant',
        },
        '404': { description: "The variant doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', v.object({ variant: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
