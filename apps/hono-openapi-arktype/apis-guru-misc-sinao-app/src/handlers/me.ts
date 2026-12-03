import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UserSchema } from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      description: 'Get current logged user, as `User` object',
      operationId: 'account.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Success',
        },
      },
      security: [{}],
      summary: 'Get current user',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/me',
    describeRoute({
      description: 'Update current user informations',
      operationId: 'account.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Success',
        },
      },
      security: [{}, {}],
      summary: 'Update current user',
      tags: ['Account'],
    }),
    validator(
      'query',
      type({
        'civility?': 'string',
        'firstname?': 'string',
        'lastname?': 'string',
        'password?': 'string',
        'email?': 'string.email',
        'image?': 'File',
        'metadata?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
