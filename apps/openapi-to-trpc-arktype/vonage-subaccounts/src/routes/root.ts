import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListBalanceTransfersResponseSchema,
  ListCreditTransfersResponseSchema,
  SubaccountCreateResponseSchema,
  SubaccountResponseSchema,
  SubaccountsAllResponseSchema,
  TransferBalanceResponseSchema,
  TransferCreditResponseSchema,
  TransferNumberResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getApiKeyBalanceTransfers: t.procedure
    .input(
      type({
        api_key: 'string',
        start_date: 'string',
        'end_date?': 'string',
        'subaccount?': 'string',
      }),
    )
    .output(ListBalanceTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyBalanceTransfers: t.procedure
    .input(
      type({
        api_key: 'string',
        amount: 'number',
        from: 'string',
        'reference?': 'string',
        to: 'string',
      }),
    )
    .output(TransferBalanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyCreditTransfers: t.procedure
    .input(
      type({
        api_key: 'string',
        start_date: 'string',
        'end_date?': 'string',
        'subaccount?': 'string',
      }),
    )
    .output(ListCreditTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyCreditTransfers: t.procedure
    .input(
      type({
        api_key: 'string',
        amount: 'number',
        from: 'string',
        'reference?': 'string',
        to: 'string',
      }),
    )
    .output(TransferCreditResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySubaccounts: t.procedure
    .input(type({ api_key: 'string' }))
    .output(SubaccountsAllResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeySubaccounts: t.procedure
    .input(
      type({
        api_key: 'string',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
        ),
        'secret?': 'string',
        'use_primary_account_balance?': 'boolean',
      }),
    )
    .output(SubaccountCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeySubaccountsSubaccountKey: t.procedure
    .input(type({ api_key: 'string', subaccount_key: 'string' }))
    .output(SubaccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeySubaccountsSubaccountKey: t.procedure
    .input(
      type({
        api_key: 'string',
        subaccount_key: 'string',
        'name?': 'string',
        'suspended?': 'boolean',
        'use_primary_account_balance?': 'boolean',
      }),
    )
    .output(SubaccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeyTransferNumber: t.procedure
    .input(
      type({
        api_key: 'string',
        'country?': 'string',
        'from?': 'string',
        'number?': 'number',
        'to?': 'string',
      }),
    )
    .output(TransferNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
