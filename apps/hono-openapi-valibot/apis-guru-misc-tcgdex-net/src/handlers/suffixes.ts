import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const suffixesHandler = new Hono()
  .get(
    '/suffixes',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
          content: { 'application/json': { schema: resolver(v.array(CardResumeSchema)) } },
          description: 'Get all the cards having the specified stage suffix',
        },
        '404': { description: "The suffix doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', v.object({ suffix: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
