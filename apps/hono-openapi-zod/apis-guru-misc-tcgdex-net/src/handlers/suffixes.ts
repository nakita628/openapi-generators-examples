import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

export const suffixesHandler = new Hono()
  .get(
    '/suffixes',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
          description: 'Get all the cards having the specified suffix',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suffixes/:suffix',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(CardResumeSchema)) } },
          description: 'Get all the cards having the specified stage suffix',
        },
        '404': { description: "The suffix doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', z.object({ suffix: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
