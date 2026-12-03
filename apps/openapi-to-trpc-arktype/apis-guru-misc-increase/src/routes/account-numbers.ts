import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountNumberListSchema,
  AccountNumberSchema,
  CreateAnAccountNumberParametersSchema,
} from '../components'

const t = initTRPC.create()

export const accountNumbersRouter = t.router({
  getAccountNumbers: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
        'status?': type("'active' | 'disabled' | 'canceled'").describe(
          'The status to retrieve Account Numbers for.',
        ),
        'account_id?': type('string').describe(
          'Filter Account Numbers to those belonging to the specified Account.',
        ),
      }),
    )
    .output(AccountNumberListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNumbers: t.procedure
    .input(CreateAnAccountNumberParametersSchema)
    .output(AccountNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNumbersAccountNumberId: t.procedure
    .input(
      type({
        account_number_id: type('string').describe(
          'The identifier of the Account Number to retrieve.',
        ),
      }),
    )
    .output(AccountNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountNumbersAccountNumberId: t.procedure
    .input(
      type({
        account_number_id: type('string').describe('The identifier of the Account Number.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The name you choose for the Account Number.'),
        'status?': type("'active' | 'disabled' | 'canceled'").describe(
          'This indicates if transfers can be made to the Account Number.',
        ),
      }),
    )
    .output(AccountNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
