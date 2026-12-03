import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsSearchHandler = new Hono().get(
  '/admin.conversations.search',
  sValidator(
    'query',
    type({
      'team_ids?': 'string',
      'query?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
      'search_channel_types?': 'string',
      'sort?': 'string',
      'sort_dir?': 'string',
    }),
  ),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
