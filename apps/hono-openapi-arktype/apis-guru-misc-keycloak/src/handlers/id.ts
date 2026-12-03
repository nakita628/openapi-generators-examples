import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const idHandler = new Hono().get(
  '/:id/name',
  describeRoute({
    responses: {
      '2XX': {
        content: { 'application/json': { schema: resolver(type('unknown')) } },
        description: 'success',
      },
    },
    summary:
      'Need this for admin console to display simple name of provider when displaying client detail   KEYCLOAK-4328',
    tags: ['User Storage Provider'],
  }),
  validator('param', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
