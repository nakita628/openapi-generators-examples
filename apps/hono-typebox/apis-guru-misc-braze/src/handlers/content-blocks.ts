import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const contentBlocksHandler = new Hono()
  .get(
    '/content_blocks/info',
    tbValidator(
      'query',
      Type.Object({
        content_block_id: Type.Optional(Type.String({ examples: ['{{content_block_id}}'] })),
        include_inclusion_data: Type.Optional(Type.String({ examples: ['No'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content_blocks/list',
    tbValidator(
      'query',
      Type.Object({
        modified_after: Type.Optional(Type.String({ examples: ['2020-01-01T01:01:01.000000'] })),
        modified_before: Type.Optional(Type.String({ examples: ['2020-02-01T01:01:01.000000'] })),
        limit: Type.Optional(Type.String({ examples: ['100'] })),
        offset: Type.Optional(Type.String({ examples: ['1'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
