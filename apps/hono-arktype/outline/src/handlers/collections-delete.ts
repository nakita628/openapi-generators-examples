import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsDeleteHandler = new Hono().post(
  '/collections.delete',
  sValidator(
    'json',
    type({
      id: 'string.uuid',
      'reason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
