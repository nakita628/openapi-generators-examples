import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsSearchHandler = new Hono().get(
  '/admin.conversations.search',
  sValidator(
    'query',
    v.partial(
      v.object({
        team_ids: v.string(),
        query: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cursor: v.string(),
        search_channel_types: v.string(),
        sort: v.string(),
        sort_dir: v.string(),
      }),
    ),
  ),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
