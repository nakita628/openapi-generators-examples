import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  describeRoute({
    operationId: 'createUser',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.strictObject({
                active: v.boolean(),
                message: v.string(),
                success: v.boolean(),
                user_id: v.optional(v.pipe(v.number(), v.integer())),
              }),
            ),
          },
        },
        description: 'user created',
      },
    },
    summary: 'Creates a user',
    tags: ['Users'],
  }),
  validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  validator(
    'json',
    v.strictObject({
      active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This param requires an api key in the request header\nor it will be ignored',
          ),
        ),
      ),
      approved: v.optional(v.boolean()),
      email: v.string(),
      external_ids: v.optional(v.object({})),
      name: v.string(),
      password: v.string(),
      'user_fields[1]': v.optional(v.boolean()),
      username: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
