import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SerieSchema, SerieResumeSchema } from '../components'

export const seriesHandler = new Hono()
  .get(
    '/series',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SerieResumeSchema).array()) } },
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
    validator('param', type({ serie: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
