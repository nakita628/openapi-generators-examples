import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UserSchema } from '../components'

export const sessionHandler = new Hono()
  .get(
    '/session',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'OK',
        },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Fetch Session information',
      tags: ['Session'],
    }),
    validator('query', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/session',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
      },
      summary: 'Create a new Session',
      tags: ['Session'],
    }),
    validator('form', z.object({ email: z.string(), password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/session',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Close the Session',
      tags: ['Session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
