import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  describeRoute({
    summary: 'Get a list of user actions',
    tags: ['Users'],
    operationId: 'listUserActions',
    responses: {
      '200': {
        description: 'response',
        content: {
          'application/json': {
            schema: resolver(
              v.strictObject({
                user_actions: v.array(
                  v.strictObject({
                    excerpt: v.string(),
                    action_type: v.pipe(v.number(), v.integer()),
                    created_at: v.string(),
                    avatar_template: v.string(),
                    acting_avatar_template: v.string(),
                    slug: v.string(),
                    topic_id: v.pipe(v.number(), v.integer()),
                    target_user_id: v.pipe(v.number(), v.integer()),
                    target_name: v.nullable(v.string()),
                    target_username: v.string(),
                    post_number: v.pipe(v.number(), v.integer()),
                    post_id: v.nullable(v.string()),
                    username: v.string(),
                    name: v.nullable(v.string()),
                    user_id: v.pipe(v.number(), v.integer()),
                    acting_username: v.string(),
                    acting_name: v.nullable(v.string()),
                    acting_user_id: v.pipe(v.number(), v.integer()),
                    title: v.string(),
                    deleted: v.boolean(),
                    hidden: v.nullable(v.string()),
                    post_type: v.nullable(v.string()),
                    action_code: v.nullable(v.string()),
                    category_id: v.pipe(v.number(), v.integer()),
                    closed: v.boolean(),
                    archived: v.boolean(),
                  }),
                ),
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      username: v.string(),
      filter: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
