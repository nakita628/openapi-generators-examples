import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const regulationMarksHandler = new Hono()
  .get(
    '/regulation-marks',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'List the current regulation marks',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/regulation-marks/:regulation-mark',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CardResumeSchema)) } },
          description: 'Get every cards respecting the specified regulation-mark',
        },
        '404': { description: "The regulation-mark doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', v.object({ 'regulation-mark': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
