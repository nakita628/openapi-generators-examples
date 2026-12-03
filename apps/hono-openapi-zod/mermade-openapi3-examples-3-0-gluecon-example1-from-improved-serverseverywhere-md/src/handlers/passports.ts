import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const passportsHandler = new Hono()
  .get(
    '/passports/:id',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passports/:id',
    describeRoute({
      servers: [{ url: 'https://supersecure-api.example.com' }],
      responses: { '200': { description: 'Ok' } },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
