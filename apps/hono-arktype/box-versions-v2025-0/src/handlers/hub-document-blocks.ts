import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hubDocumentBlocksHandler = new Hono().get(
  '/hub_document_blocks',
  sValidator(
    'query',
    type({
      hub_id: 'string',
      page_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  ),
  sValidator('header', type({ 'box-version': "'2025.0'" })),
  (c) => { throw new Error('Not implemented') },
)
