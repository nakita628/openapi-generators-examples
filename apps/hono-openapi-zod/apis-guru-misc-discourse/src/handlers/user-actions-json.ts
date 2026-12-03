import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  describeRoute({
    operationId: 'listUserActions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.strictObject({
                user_actions: z.array(
                  z.strictObject({
                    acting_avatar_template: z.string(),
                    acting_name: z.string().nullable(),
                    acting_user_id: z.int(),
                    acting_username: z.string(),
                    action_code: z.string().nullable(),
                    action_type: z.int(),
                    archived: z.boolean(),
                    avatar_template: z.string(),
                    category_id: z.int(),
                    closed: z.boolean(),
                    created_at: z.string(),
                    deleted: z.boolean(),
                    excerpt: z.string(),
                    hidden: z.string().nullable(),
                    name: z.string().nullable(),
                    post_id: z.string().nullable(),
                    post_number: z.int(),
                    post_type: z.string().nullable(),
                    slug: z.string(),
                    target_name: z.string().nullable(),
                    target_user_id: z.int(),
                    target_username: z.string(),
                    title: z.string(),
                    topic_id: z.int(),
                    user_id: z.int(),
                    username: z.string(),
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
