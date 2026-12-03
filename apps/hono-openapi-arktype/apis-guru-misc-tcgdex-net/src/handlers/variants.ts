import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const variantsHandler = new Hono()
  .get(
    '/variants',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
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
          content: { 'application/json': { schema: resolver(type(CardResumeSchema).array()) } },
          description: 'Get the cards available in the specified variant',
        },
        '404': { description: "The variant doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', type({ variant: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
