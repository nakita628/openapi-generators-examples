import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const exampleHandler = new Hono().get(
  '/example',
  describeRoute({
    description: 'Showcase of responses with an `example` property present.',
    responses: {
      '200': {
        description: 'OK',
        headers: {
          TestHeader: { description: 'A test example header', schema: { type: 'string' } },
        },
        content: {
          'application/json': {
            example: { id: 12345, email: 'test@example.com', name: 'Test user name' },
          },
        },
      },
      '204': {
        description: 'OK',
        content: {
          'application/json': {
            example: [{ id: 12345, email: 'test@example.com', name: 'Test user name' }],
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
