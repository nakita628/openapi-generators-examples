import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAnExternalAccountParametersSchema,
  ExternalAccountListSchema,
  ExternalAccountSchema,
} from '../components'

const t = initTRPC.create()

export const externalAccountsRouter = t.router({
  getExternalAccounts: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
        'status.in?': type("'active' | 'archived'")
          .array()
          .describe(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
      }),
    )
    .output(ExternalAccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalAccounts: t.procedure
    .input(CreateAnExternalAccountParametersSchema)
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalAccountsExternalAccountId: t.procedure
    .input(
      type({
        external_account_id: type('string').describe('The identifier of the External Account.'),
      }),
    )
    .output(ExternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExternalAccountsExternalAccountId: t.procedure
    .input(
      type({
        external_account_id: type('string').describe('The external account identifier.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The description you choose to give the external account.'),
        'status?': type("'active' | 'archived'").describe('The status of the External Account.'),
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
