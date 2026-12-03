import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const contentBlocksHandler = new Hono()
  .get(
    '/content_blocks/info',
    sValidator(
      'query',
      v.partial(
        v.object({
          content_block_id: v.pipe(v.string(), v.metadata({ examples: ['{{content_block_id}}'] })),
          include_inclusion_data: v.pipe(v.string(), v.metadata({ examples: ['No'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content_blocks/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          modified_after: v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-01-01T01:01:01.000000'] }),
          ),
          modified_before: v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-02-01T01:01:01.000000'] }),
          ),
          limit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
