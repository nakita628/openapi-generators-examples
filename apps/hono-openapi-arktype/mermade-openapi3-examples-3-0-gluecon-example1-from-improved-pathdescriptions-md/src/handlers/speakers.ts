import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const speakersHandler = new Hono()
  .get(
    '/speakers',
    describeRoute({
      responses: {
        '200': {
          description: 'List of speakers',
          content: { 'text/plain': {}, 'application/vnd.collection+json': {} },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/speakers',
    describeRoute({
      description: 'Use a `application/x-www-urlencoded-form` to send speaker related information',
      responses: {
        '201': {
          description: 'Acknowledge creation of a new speaker resource',
          headers: { Location: { schema: { type: 'string', format: 'uri' } } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/speakers',
    describeRoute({ responses: { '204': { description: 'Acknowledge successful deleted' } } }),
    (c) => { throw new Error('Not implemented') },
  )
