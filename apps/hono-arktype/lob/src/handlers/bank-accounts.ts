import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DateFilterSchema,
  MetadataSchema,
  BankIdSchema,
  BankAccountVerifySchema,
  BankAccountBaseSchema,
} from '../components'

export const bankAccountsHandler = new Hono()
  .post(
    '/bank_accounts/:bank_id/verify',
    sValidator('param', type({ bank_id: BankIdSchema })),
    sValidator('json', BankAccountVerifySchema),
    sValidator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            amounts: type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type(
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 1 & number.integer <= 100'),
                  ).array(),
                ).and(type('unknown[] == 2')),
              )
              .describe(
                'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
              ),
            '+': 'reject',
          }),
          type({
            descriptor_code: type('string')
              .and(/^[Ss][Mm][A-Za-z0-9]{4}$/)
              .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
              .describe(
                'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
              ),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bank_accounts/:bank_id', sValidator('param', type({ bank_id: BankIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/bank_accounts/:bank_id',
    sValidator('param', type({ bank_id: BankIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank_accounts',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_accounts',
    sValidator('json', BankAccountBaseSchema),
    sValidator('form', BankAccountBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
