import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SerieSchema, SerieResumeSchema } from '../components'

export const seriesHandler = new Hono()
  .get(
    '/series',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SerieResumeSchema)) } },
          description: 'Successful request',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:serie',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SerieSchema) } },
          description: 'Success',
        },
        '404': { description: "The Serie doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', v.object({ serie: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
