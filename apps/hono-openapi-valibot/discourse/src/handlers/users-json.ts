import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  describeRoute({
    summary: 'Creates a user',
    tags: ['Users'],
    operationId: 'createUser',
    responses: {
      '200': {
        description: 'user created',
        content: {
          'application/json': {
            schema: resolver(
              v.strictObject({
                success: v.boolean(),
                active: v.boolean(),
                message: v.string(),
                user_id: v.optional(v.pipe(v.number(), v.integer())),
              }),
            ),
          },
        },
      },
    },
  }),
  validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  validator(
    'json',
    v.strictObject({
      name: v.string(),
      email: v.string(),
      password: v.string(),
      username: v.string(),
      active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This param requires an admin api key in the request\nheader or it will be ignored',
          ),
        ),
      ),
      approved: v.optional(v.boolean()),
      user_fields: v.optional(v.partial(v.looseObject({ '1': v.boolean() }))),
      external_ids: v.optional(v.object({})),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
