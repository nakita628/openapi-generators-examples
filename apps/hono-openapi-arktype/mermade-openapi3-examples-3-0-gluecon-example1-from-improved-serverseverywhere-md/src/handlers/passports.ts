import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const passportsHandler = new Hono()
  .get(
    '/passports/:id',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passports/:id',
    describeRoute({
      servers: [{ url: 'https://supersecure-api.example.com' }],
      responses: { '200': { description: 'Ok' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
