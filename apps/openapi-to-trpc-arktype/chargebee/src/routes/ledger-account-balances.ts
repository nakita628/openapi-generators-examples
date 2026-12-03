import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LedgerAccountBalanceSchema } from '../components'

const t = initTRPC.create()

export const ledgerAccountBalancesRouter = t.router({
  postLedgerAccountBalancesUpdateOverdraftLimit: t.procedure
    .output(
      type({
        subscription_id: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'A unique, immutable identifier for the [subscription](/docs/api/subscriptions/subscription-object#id) whose overdraft limit was changed. Echoes the value passed in the request.\n',
          ),
        unit_id: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Identifier of the [credit unit](/docs/api/credit_units) linked to the subscription. Echoes the value passed in the request.\n',
          ),
        'change_reason?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The reason for this overdraft limit change. Echoes the value passed in the request. This field is omitted from the response when the request does not include it.\n',
          ),
        overdraft_balance: type('unknown').describe(
          'The resulting [`overdraft_balance`](/docs/api/ledger_account_balances#overdraft_balance) for the subscription and credit unit, reflecting the newly applied limit.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerAccountBalances: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        subscription_id: type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'unit_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            ledger_account_balance: LedgerAccountBalanceSchema.describe(
              'Resource object representing ledger_account_balance',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
