import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  BatchCreateFundingWalletRequestSchema,
  CreateFundingWalletWithdrawalRequestSchema,
  DemoFundingTransferSchema,
  FundingDetailPaymentTypeSchema,
} from '../components'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/accounts/:account_id/funding_wallet',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/funding_details',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_type: Schema.optionalKey(FundingDetailPaymentTypeSchema),
          currency: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta/accounts/:account_id/funding_wallet/recipient_bank',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta/accounts/:account_id/funding_wallet/transfers/:transfer_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, transfer_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/:account_id/funding_wallet/withdrawal',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateFundingWalletWithdrawalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/accounts/funding_wallet',
    sValidator('json', Schema.toStandardSchemaV1(BatchCreateFundingWalletRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta/demo/banking/funding',
    sValidator('json', Schema.toStandardSchemaV1(DemoFundingTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
