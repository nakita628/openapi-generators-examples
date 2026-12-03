import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchCreateFundingWalletRequestSchema,
  BatchCreateFundingWalletResponseSchema,
  DemoFundingTransferSchema,
  FundingDetailPaymentTypeSchema,
  FundingWalletRecipientBankSchema,
  FundingWalletSchema,
  FundingWalletTransferSchema,
  ListTransfersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  getV1betaAccountsAccountIdFundingWallet: t.procedure
    .input(type({ account_id: 'string' }))
    .output(FundingWalletSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWallet: t.procedure
    .input(type({ account_id: 'string' }))
    .output(FundingWalletSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletFundingDetails: t.procedure
    .input(
      type({
        account_id: 'string',
        'payment_type?': FundingDetailPaymentTypeSchema,
        'currency?': 'string',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(type({ account_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(
      type({
        account_id: 'string',
        account_number: type('string').describe('Bank account number.'),
        'account_type?': type("'checking' | 'savings'").describe('Bank account type.'),
        'bank_account_holder_name?': type('string').describe("Bank account holder's name."),
        bank_country: type('string').describe(
          "Two-letter code for the country in which the beneficiary's bank account is held.",
        ),
        bank_name: 'string',
        'bic_swift?': type('string').describe('BIC/SWIFT code'),
        city: type('string').describe('City'),
        currency: type('string').describe(
          "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
        ),
        'iban?': type('string').describe('IBAN code'),
        'postal_code?': type('string').describe('Postal code'),
        'routing_code?': type('string').describe(
          'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
        ),
        'routing_code_type?': type(
          "'sort_code' | 'aba' | 'bsb_code' | 'institution_no' | 'bank_code' | 'branch_code' | 'clabe' | 'cnaps' | 'ifsc'",
        ).describe(
          'Local payment routing system. If supplied, routing_code should also be supplied.',
        ),
        'state_or_province?': type('string').describe('State or province.'),
        street_address: type('string').describe('First line of address.'),
      }),
    )
    .output(FundingWalletRecipientBankSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(type({ account_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletTransfers: t.procedure
    .input(type({ account_id: 'string' }))
    .output(ListTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletTransfersTransferId: t.procedure
    .input(type({ account_id: 'string', transfer_id: 'string' }))
    .output(FundingWalletTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWalletWithdrawal: t.procedure
    .input(
      type({
        account_id: 'string',
        'desired_currency?': 'string',
        'fee_inclusive?': type('boolean').describe(
          "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
        ),
        'payment_type?': FundingDetailPaymentTypeSchema,
        'usd_amount?': 'string',
      }),
    )
    .output(FundingWalletTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsFundingWallet: t.procedure
    .input(BatchCreateFundingWalletRequestSchema)
    .output(BatchCreateFundingWalletResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaDemoBankingFunding: t.procedure
    .input(DemoFundingTransferSchema)
    .output(DemoFundingTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
