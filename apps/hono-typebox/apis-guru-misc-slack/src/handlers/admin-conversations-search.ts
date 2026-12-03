import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const adminConversationsSearchHandler = new Hono().get(
  '/admin.conversations.search',
  tbValidator(
    'query',
    Type.Object({
      team_ids: Type.Optional(Type.String()),
      query: Type.Optional(Type.String()),
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      cursor: Type.Optional(Type.String()),
      search_channel_types: Type.Optional(Type.String()),
      sort: Type.Optional(Type.String()),
      sort_dir: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
