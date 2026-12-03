import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const energyTypesHandler = new Hono()
  .get(
    '/energy-types',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
          description: 'list the different Energy types an Energy card can have',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/energy-types/:energy-type',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CardResumeSchema).array()) } },
          description: 'Get the Energy cards containing the specified energy-type',
        },
        '404': { description: "The specified energy-type doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', type({ 'energy-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
