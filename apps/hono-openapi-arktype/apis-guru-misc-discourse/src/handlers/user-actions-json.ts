import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  describeRoute({
    operationId: 'listUserActions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                user_actions: type(
                  type({
                    acting_avatar_template: 'string',
                    acting_name: 'string | null',
                    acting_user_id: 'number.integer',
                    acting_username: 'string',
                    action_code: 'string | null',
                    action_type: 'number.integer',
                    archived: 'boolean',
                    avatar_template: 'string',
                    category_id: 'number.integer',
                    closed: 'boolean',
                    created_at: 'string',
                    deleted: 'boolean',
                    excerpt: 'string',
                    hidden: 'string | null',
                    name: 'string | null',
                    post_id: 'string | null',
                    post_number: 'number.integer',
                    post_type: 'string | null',
                    slug: 'string',
                    target_name: 'string | null',
                    target_user_id: 'number.integer',
                    target_username: 'string',
                    title: 'string',
                    topic_id: 'number.integer',
                    user_id: 'number.integer',
                    username: 'string',
                    '+': 'reject',
                  }),
                ).array(),
                '+': 'reject',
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
    type({
      offset: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      username: 'string',
      filter: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
