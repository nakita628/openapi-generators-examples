import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const passportsHandler = new Hono()
  .get(
    '/passports/:id',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passports/:id',
    describeRoute({
      servers: [{ url: 'https://supersecure-api.example.com' }],
      responses: { '200': { description: 'Ok' } },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
