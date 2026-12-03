import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const energyTypesHandler = new Hono()
  .get(
    '/energy-types',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
          content: { 'application/json': { schema: resolver(v.array(CardResumeSchema)) } },
          description: 'Get the Energy cards containing the specified energy-type',
        },
        '404': { description: "The specified energy-type doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', v.object({ 'energy-type': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
