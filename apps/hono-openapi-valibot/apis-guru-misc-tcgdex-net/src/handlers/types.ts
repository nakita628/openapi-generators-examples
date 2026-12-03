import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const typesHandler = new Hono()
  .get(
    '/types',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'List all possible cards types',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/types/:type',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CardResumeSchema)) } },
          description: 'Get the cards containing the specified type',
        },
        '404': { description: "The Type doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', v.object({ type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
