import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

export const trainerTypesHandler = new Hono()
  .get(
    '/trainer-types',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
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
          content: { 'application/json': { schema: resolver(z.array(CardResumeSchema)) } },
          description: 'Get the cards containing with the specified trainer-type',
        },
        '404': { description: "The trainer-type doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', z.object({ 'trainer-type': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
