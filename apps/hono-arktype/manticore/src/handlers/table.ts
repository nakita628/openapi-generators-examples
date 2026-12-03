import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReplaceDocumentRequestSchema } from '../components'

export const tableHandler = new Hono().post(
  '/:table/_update/:id',
  sValidator(
    'param',
    type({
      table: 'string',
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
        ),
    }),
  ),
  sValidator('json', ReplaceDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
