import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.strictObject({
                user_actions: z.array(
                  z.strictObject({
                    excerpt: z.string(),
                    action_type: z.int(),
                    created_at: z.string(),
                    avatar_template: z.string(),
                    acting_avatar_template: z.string(),
                    slug: z.string(),
                    topic_id: z.int(),
                    target_user_id: z.int(),
                    target_name: z.string().nullable(),
                    target_username: z.string(),
                    post_number: z.int(),
                    post_id: z.string().nullable(),
                    username: z.string(),
                    name: z.string().nullable(),
                    user_id: z.int(),
                    acting_username: z.string(),
                    acting_name: z.string().nullable(),
                    acting_user_id: z.int(),
                    title: z.string(),
                    deleted: z.boolean(),
                    hidden: z.string().nullable(),
                    post_type: z.string().nullable(),
                    action_code: z.string().nullable(),
                    category_id: z.int(),
                    closed: z.boolean(),
                    archived: z.boolean(),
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
    z.object({
      offset: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      username: z.string(),
      filter: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
