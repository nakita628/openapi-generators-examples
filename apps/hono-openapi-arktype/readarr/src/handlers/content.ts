import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const contentHandler = new Hono().get(
  '/content/:path',
  describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
  validator('param', type({ path: type('string').and(/^(?!\/*api\/).*/) })),
  (c) => { throw new Error('Not implemented') },
)
