import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const regulationMarksHandler = new Hono()
  .get(
    '/regulation-marks',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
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
          content: { 'application/json': { schema: resolver(type(CardResumeSchema).array()) } },
          description: 'Get every cards respecting the specified regulation-mark',
        },
        '404': { description: "The regulation-mark doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', type({ 'regulation-mark': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
