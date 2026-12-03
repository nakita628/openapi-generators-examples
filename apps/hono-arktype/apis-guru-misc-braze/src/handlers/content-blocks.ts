import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const contentBlocksHandler = new Hono()
  .get(
    '/content_blocks/info',
    sValidator(
      'query',
      type({ 'content_block_id?': 'string', 'include_inclusion_data?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content_blocks/list',
    sValidator(
      'query',
      type({
        'modified_after?': 'string',
        'modified_before?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
