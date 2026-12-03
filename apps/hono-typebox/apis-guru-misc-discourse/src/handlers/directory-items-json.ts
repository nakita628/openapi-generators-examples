import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const directoryItemsJsonHandler = new Hono().get(
  '/directory_items.json',
  tbValidator(
    'query',
    Type.Object({
      period: Type.Union([
        Type.Literal('daily'),
        Type.Literal('weekly'),
        Type.Literal('monthly'),
        Type.Literal('quarterly'),
        Type.Literal('yearly'),
        Type.Literal('all'),
      ]),
      order: Type.Union([
        Type.Literal('likes_received'),
        Type.Literal('likes_given'),
        Type.Literal('topic_count'),
        Type.Literal('post_count'),
        Type.Literal('topics_entered'),
        Type.Literal('posts_read'),
        Type.Literal('days_visited'),
      ]),
      asc: Type.Optional(Type.Literal('true')),
      page: Type.Optional(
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
