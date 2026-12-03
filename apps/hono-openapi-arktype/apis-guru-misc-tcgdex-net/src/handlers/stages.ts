import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const stagesHandler = new Hono()
  .get(
    '/stages',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
          description: 'Get all the possible stages a Pokémon card can have',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/:stage',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CardResumeSchema).array()) } },
          description: 'Get all the cards having the specified stage',
        },
        '404': { description: "The stage doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', type({ stage: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
