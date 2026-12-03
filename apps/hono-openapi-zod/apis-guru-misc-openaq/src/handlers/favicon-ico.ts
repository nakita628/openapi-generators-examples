import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const faviconIcoHandler = new Hono().get(
  '/favicon.ico',
  describeRoute({
    operationId: 'favico_favicon_ico_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: {} } },
        description: 'Successful Response',
      },
    },
    summary: 'Favico',
  }),
  (c) => { throw new Error('Not implemented') },
)
