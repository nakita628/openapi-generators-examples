import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountDetailSchema,
  AccountSchema,
  AssetTypeSchema,
  CreateAccountSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      type({
        'skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to skip in the resultset.',
        ),
        'take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
        'asset_type?': AssetTypeSchema,
        'identifier?': type('string | null').describe(
          'Return only accounts, matching the specified identifier.',
        ),
      }),
    )
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure.input(CreateAccountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountId: t.procedure
    .input(
      type({
        account_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The id of the account.',
        ),
        accountId: 'string',
      }),
    )
    .output(AccountDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
