import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FundingWalletSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWallet: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FundingWalletSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletFundingDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          payment_type: Schema.optionalKey(FundingDetailPaymentTypeSchema),
          currency: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_number: Schema.String.annotate({ description: 'Bank account number.' }),
          account_type: Schema.optionalKey(
            Schema.Literals(['checking', 'savings']).annotate({
              description: 'Bank account type.',
            }),
          ),
          bank_account_holder_name: Schema.optionalKey(
            Schema.String.annotate({ description: "Bank account holder's name." }),
          ),
          bank_country: Schema.String.annotate({
            description:
              "Two-letter code for the country in which the beneficiary's bank account is held.",
          }),
          bank_name: Schema.String,
          bic_swift: Schema.optionalKey(Schema.String.annotate({ description: 'BIC/SWIFT code' })),
          city: Schema.String.annotate({ description: 'City' }),
          currency: Schema.String.annotate({
            description:
              "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
          }),
          iban: Schema.optionalKey(Schema.String.annotate({ description: 'IBAN code' })),
          postal_code: Schema.optionalKey(Schema.String.annotate({ description: 'Postal code' })),
          routing_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
            }),
          ),
          routing_code_type: Schema.optionalKey(
            Schema.Literals([
              'sort_code',
              'aba',
              'bsb_code',
              'institution_no',
              'bank_code',
              'branch_code',
              'clabe',
              'cnaps',
              'ifsc',
            ]).annotate({
              description:
                'Local payment routing system. If supplied, routing_code should also be supplied.',
            }),
          ),
          state_or_province: Schema.optionalKey(
            Schema.String.annotate({ description: 'State or province.' }),
          ),
          street_address: Schema.String.annotate({ description: 'First line of address.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FundingWalletRecipientBankSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaAccountsAccountIdFundingWalletRecipientBank: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListTransfersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaAccountsAccountIdFundingWalletTransfersTransferId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, transfer_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FundingWalletTransferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsAccountIdFundingWalletWithdrawal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          desired_currency: Schema.optionalKey(Schema.String),
          fee_inclusive: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
          }),
          payment_type: Schema.optionalKey(FundingDetailPaymentTypeSchema),
          usd_amount: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FundingWalletTransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaAccountsFundingWallet: t.procedure
    .input(Schema.toStandardSchemaV1(BatchCreateFundingWalletRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchCreateFundingWalletResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaDemoBankingFunding: t.procedure
    .input(Schema.toStandardSchemaV1(DemoFundingTransferSchema))
    .output(Schema.toStandardSchemaV1(DemoFundingTransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
