import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UserSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UserSchema)) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'No Permission' },
      },
      summary: 'Fetch a list of Users',
      tags: ['Users'],
    }),
    validator('query', z.object({ userId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a User',
      tags: ['Users'],
    }),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a User',
      tags: ['Users'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a User',
      tags: ['Users'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
