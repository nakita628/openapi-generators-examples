import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BillingInfoListSchema, BillingInfoSchema, BudgetSchema } from '../components'

const t = initTRPC.create()

export const billinginfoRouter = t.router({
  getBillinginfo: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    )
    .output(BillingInfoListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillinginfoAccountId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'number.integer',
      }),
    )
    .output(BillingInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillinginfoAccountIdBillingId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        billingId: 'string',
      }),
    )
    .output(BudgetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillinginfoAccountIdBillingId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        billingId: 'string',
        'budgetAmount?': type('string').describe(
          'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
        ),
        'currencyCode?': type('string').describe(
          'The currency code for the buyer. This cannot be altered here.',
        ),
        'id?': type('string').describe('The unique id that describes this item.'),
        'kind?': type('string').describe(
          'The kind of the resource, i.e. "adexchangebuyer#budget".',
        ),
      }),
    )
    .output(BudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillinginfoAccountIdBillingId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        accountId: 'string',
        billingId: 'string',
        'budgetAmount?': type('string').describe(
          'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
        ),
        'currencyCode?': type('string').describe(
          'The currency code for the buyer. This cannot be altered here.',
        ),
        'id?': type('string').describe('The unique id that describes this item.'),
        'kind?': type('string').describe(
          'The kind of the resource, i.e. "adexchangebuyer#budget".',
        ),
      }),
    )
    .output(BudgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
