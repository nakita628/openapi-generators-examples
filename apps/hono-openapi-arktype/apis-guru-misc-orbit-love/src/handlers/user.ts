import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const userHandler = new Hono().get(
  '/user',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              data: {
                attributes: {
                  created_at: '2023-02-28T19:20:37.508Z',
                  email: 'pia.hettinger@zulauf.name',
                  name: 'MrsHellenCorkery',
                  updated_at: '2023-02-28T19:20:37.508Z',
                },
                id: 'Ze1FV4',
                type: 'user',
              },
            },
          },
        },
        description: 'success',
      },
      '401': { description: 'unauthorized' },
    },
    security: [{ bearer: [] }],
    summary: 'Get info about the current user',
    tags: ['Users'],
  }),
  (c) => { throw new Error('Not implemented') },
)
