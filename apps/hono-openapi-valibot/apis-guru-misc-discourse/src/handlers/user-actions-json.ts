import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  describeRoute({
    operationId: 'listUserActions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.strictObject({
                user_actions: v.array(
                  v.strictObject({
                    acting_avatar_template: v.string(),
                    acting_name: v.nullable(v.string()),
                    acting_user_id: v.pipe(v.number(), v.integer()),
                    acting_username: v.string(),
                    action_code: v.nullable(v.string()),
                    action_type: v.pipe(v.number(), v.integer()),
                    archived: v.boolean(),
                    avatar_template: v.string(),
                    category_id: v.pipe(v.number(), v.integer()),
                    closed: v.boolean(),
                    created_at: v.string(),
                    deleted: v.boolean(),
                    excerpt: v.string(),
                    hidden: v.nullable(v.string()),
                    name: v.nullable(v.string()),
                    post_id: v.nullable(v.string()),
                    post_number: v.pipe(v.number(), v.integer()),
                    post_type: v.nullable(v.string()),
                    slug: v.string(),
                    target_name: v.nullable(v.string()),
                    target_user_id: v.pipe(v.number(), v.integer()),
                    target_username: v.string(),
                    title: v.string(),
                    topic_id: v.pipe(v.number(), v.integer()),
                    user_id: v.pipe(v.number(), v.integer()),
                    username: v.string(),
                  }),
                ),
              }),
            ),
          },
        },
        description: 'response',
      },
    },
    summary: 'Get a list of user actions',
    tags: ['Users'],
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
