import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: '',
    operationId: 'Retrieve the version API',
    responses: {
      '200': {
        content: {
          'application/vnd.siren+json': {
            examples: {
              response: {
                value: { links: { self: 'https://api.ecota.co', v2: 'https://api.ecota.co/v2' } },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Retrieve the version API',
    tags: ['EcoTa.co API Root'],
  }),
  (c) => { throw new Error('Not implemented') },
)
