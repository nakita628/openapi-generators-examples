import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const cspsHandler = new Hono()
  .get(
    '/csps',
    describeRoute({
      description: 'Returns a set of comparison shopping pages based on the current params',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Returns a set of comparison shopping pages based on the current params',
      tags: ['csps'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/csps/categories',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['csps'] }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/csps/find',
    describeRoute({
      description: 'Show comparison shopping page',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Show comparison shopping page',
      tags: ['csps'],
    }),
    validator(
      'query',
      z.object({ id: z.string().exactOptional(), slug: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/csps/:id',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['csps'] }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
