import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const trainerTypesHandler = new Hono()
  .get(
    '/trainer-types',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
          description: 'Get the different trainer-types',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trainer-types/:trainer-type',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CardResumeSchema).array()) } },
          description: 'Get the cards containing with the specified trainer-type',
        },
        '404': { description: "The trainer-type doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', type({ 'trainer-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
