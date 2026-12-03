import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const cookiesHandler = new Hono()
  .get(
    '/cookies',
    describeRoute({
      responses: { '200': { description: 'Set cookies.' } },
      summary: 'Returns cookie data.',
      tags: ['Cookies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/delete',
    describeRoute({
      responses: { '200': { description: 'Redirect to cookie list' } },
      summary: 'Deletes cookie(s) as provided by the query string and redirects to cookie list.',
      tags: ['Cookies'],
    }),
    validator('query', v.partial(v.object({ freeform: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set',
    describeRoute({
      responses: { '200': { description: 'Redirect to cookie list' } },
      summary: 'Sets cookie(s) as provided by the query string and redirects to cookie list.',
      tags: ['Cookies'],
    }),
    validator('query', v.partial(v.object({ freeform: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set/:name/:value',
    describeRoute({
      responses: { '200': { description: 'Set cookies and redirects to cookie list.' } },
      summary: 'Sets a cookie and redirects to cookie list.',
      tags: ['Cookies'],
    }),
    validator('param', v.object({ name: v.string(), value: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
