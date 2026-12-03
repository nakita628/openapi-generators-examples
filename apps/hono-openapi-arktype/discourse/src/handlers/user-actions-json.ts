import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                user_actions: type(
                  type({
                    excerpt: 'string',
                    action_type: 'number.integer',
                    created_at: 'string',
                    avatar_template: 'string',
                    acting_avatar_template: 'string',
                    slug: 'string',
                    topic_id: 'number.integer',
                    target_user_id: 'number.integer',
                    target_name: 'string | null',
                    target_username: 'string',
                    post_number: 'number.integer',
                    post_id: 'string | null',
                    username: 'string',
                    name: 'string | null',
                    user_id: 'number.integer',
                    acting_username: 'string',
                    acting_name: 'string | null',
                    acting_user_id: 'number.integer',
                    title: 'string',
                    deleted: 'boolean',
                    hidden: 'string | null',
                    post_type: 'string | null',
                    action_code: 'string | null',
                    category_id: 'number.integer',
                    closed: 'boolean',
                    archived: 'boolean',
                    '+': 'reject',
                  }),
                ).array(),
                '+': 'reject',
              }),
            ),
          },
        },
      },
    },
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
