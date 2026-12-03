import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          civility: v.string(),
          firstname: v.string(),
          lastname: v.string(),
          password: v.string(),
          email: v.pipe(v.string(), v.email()),
          image: v.file(),
          metadata: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
