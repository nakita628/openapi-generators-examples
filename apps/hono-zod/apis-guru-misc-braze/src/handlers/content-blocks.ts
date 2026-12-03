import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const contentBlocksHandler = new Hono()
  .get(
    '/content_blocks/info',
    sValidator(
      'query',
      z.object({
        content_block_id: z
          .string()
          .meta({ examples: ['{{content_block_id}}'] })
          .exactOptional(),
        include_inclusion_data: z
          .string()
          .meta({ examples: ['No'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content_blocks/list',
    sValidator(
      'query',
      z.object({
        modified_after: z
          .string()
          .meta({ examples: ['2020-01-01T01:01:01.000000'] })
          .exactOptional(),
        modified_before: z
          .string()
          .meta({ examples: ['2020-02-01T01:01:01.000000'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['100'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
