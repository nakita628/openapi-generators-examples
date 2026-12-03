import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AdditionalTransactionInformationCategoryUserDefinedSchema,
  AttachmentMonetaryAccountSchema,
  BunqMeTabSchema,
  CardSchema,
  CardBatchSchema,
  CardBatchReplaceSchema,
  CardCreditSchema,
  CardDebitSchema,
  CardGeneratedCvc2Schema,
  CardReplaceSchema,
  CertificatePinnedSchema,
  CompanySchema,
  ConfirmationOfFundsSchema,
  CurrencyCloudBeneficiarySchema,
  CurrencyCloudPaymentQuoteSchema,
  CurrencyConversionQuoteSchema,
  DraftPaymentSchema,
  ExportAnnualOverviewSchema,
  ExportRibSchema,
  ExportStatementSchema,
  ExportStatementCardCsvSchema,
  ExportStatementCardPdfSchema,
  ExportStatementPaymentSchema,
  IdealMerchantTransactionSchema,
  InvoiceExportPdfSchema,
  MasterCardIdentityCheckChallengeRequestUserSchema,
  MonetaryAccountBankSchema,
  MonetaryAccountCardSchema,
  MonetaryAccountExternalSchema,
  MonetaryAccountExternalSavingsSchema,
  MonetaryAccountJointSchema,
  MonetaryAccountSavingsSchema,
  NoteAttachmentAdyenCardTransactionSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema,
  NoteAttachmentBunqMeFundraiserResultSchema,
  NoteAttachmentDraftPaymentSchema,
  NoteAttachmentIdealMerchantTransactionSchema,
  NoteAttachmentMasterCardActionSchema,
  NoteAttachmentOpenBankingMerchantTransactionSchema,
  NoteAttachmentPaymentSchema,
  NoteAttachmentPaymentBatchSchema,
  NoteAttachmentPaymentDelayedSchema,
  NoteAttachmentRequestInquirySchema,
  NoteAttachmentRequestInquiryBatchSchema,
  NoteAttachmentRequestResponseSchema,
  NoteAttachmentScheduleInstanceSchema,
  NoteAttachmentSchedulePaymentSchema,
  NoteAttachmentSchedulePaymentBatchSchema,
  NoteAttachmentScheduleRequestSchema,
  NoteAttachmentScheduleRequestBatchSchema,
  NoteAttachmentSofortMerchantTransactionSchema,
  NoteAttachmentWhitelistResultSchema,
  NoteTextAdyenCardTransactionSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema,
  NoteTextBunqMeFundraiserResultSchema,
  NoteTextDraftPaymentSchema,
  NoteTextIdealMerchantTransactionSchema,
  NoteTextMasterCardActionSchema,
  NoteTextOpenBankingMerchantTransactionSchema,
  NoteTextPaymentSchema,
  NoteTextPaymentBatchSchema,
  NoteTextPaymentDelayedSchema,
  NoteTextRequestInquirySchema,
  NoteTextRequestInquiryBatchSchema,
  NoteTextRequestResponseSchema,
  NoteTextScheduleInstanceSchema,
  NoteTextSchedulePaymentSchema,
  NoteTextSchedulePaymentBatchSchema,
  NoteTextScheduleRequestSchema,
  NoteTextScheduleRequestBatchSchema,
  NoteTextSofortMerchantTransactionSchema,
  NoteTextWhitelistResultSchema,
  NotificationFilterEmailSchema,
  NotificationFilterFailureSchema,
  NotificationFilterPushSchema,
  NotificationFilterUrlSchema,
  NotificationFilterUrlMonetaryAccountSchema,
  OauthCallbackUrlSchema,
  OauthClientSchema,
  PaymentSchema,
  PaymentAutoAllocateSchema,
  PaymentBatchSchema,
  PaymentServiceProviderDraftPaymentSchema,
  PaymentServiceProviderIssuerTransactionSchema,
  PermittedIpSchema,
  RequestInquirySchema,
  RequestInquiryBatchSchema,
  RequestResponseSchema,
  ScheduleInstanceSchema,
  SchedulePaymentSchema,
  SchedulePaymentBatchSchema,
  ShareInviteMonetaryAccountInquirySchema,
  ShareInviteMonetaryAccountResponseSchema,
  TokenQrRequestIdealSchema,
  TokenQrRequestSofortSchema,
  TransferwiseAccountQuoteSchema,
  TransferwiseAccountRequirementSchema,
  TransferwiseQuoteSchema,
  TransferwiseQuoteTemporarySchema,
  TransferwiseTransferSchema,
  TransferwiseTransferRequirementSchema,
  TransferwiseUserSchema,
  WhitelistSddOneOffSchema,
  WhitelistSddRecurringSchema,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/user/:userID/additional-transaction-information-category',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/additional-transaction-information-category-user-defined',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AdditionalTransactionInformationCategoryUserDefinedSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AttachmentMonetaryAccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/billing-contract-subscription',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/bunqme-fundraiser-profile/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/bunqme-fundraiser-profile',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BunqMeTabSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BunqMeTabSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab-result-response/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'oauth-clientID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'oauth-clientID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OauthCallbackUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'oauth-clientID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'oauth-clientID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'oauth-clientID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OauthCallbackUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/card/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CardBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-batch-replace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CardBatchReplaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-credit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CardCreditSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-debit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CardDebitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/certificate-pinned',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/certificate-pinned',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CertificatePinnedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/certificate-pinned/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/certificate-pinned/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/challenge-request/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/challenge-request/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(MasterCardIdentityCheckChallengeRequestUserSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/company',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/company',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CompanySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/company/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/company/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CompanySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/confirmation-of-funds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConfirmationOfFundsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/chat-conversation/:chat-conversationID/attachment/:attachmentID/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'chat-conversationID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          attachmentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/attachment/:attachmentID/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          attachmentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/attachment/:attachmentID/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          attachmentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/export-annual-overview/:export-annual-overviewID/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'export-annual-overviewID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:export-ribID/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'export-ribID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card/:export-statement-cardID/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'export-statement-cardID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:customer-statementID/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'customer-statementID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement/:statementID/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          eventID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          statementID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/currency-cloud-beneficiary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CurrencyCloudBeneficiarySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary-requirement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/currency-cloud-payment-quote',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CurrencyCloudPaymentQuoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CurrencyConversionQuoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CurrencyConversionQuoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExportStatementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/definition',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-auto-allocateID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DraftPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DraftPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/event/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/event',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/export-annual-overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/export-annual-overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExportAnnualOverviewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/export-annual-overview/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/export-annual-overview/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExportRibSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-csv',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/export-statement-card-csv',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExportStatementCardCsvSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-csv/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/card/:cardID/export-statement-card-csv/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-pdf',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/export-statement-card-pdf',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExportStatementCardPdfSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-pdf/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/card/:cardID/export-statement-card-pdf/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/feature-announcement/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/generated-cvc2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/generated-cvc2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CardGeneratedCvc2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/generated-cvc2/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/card/:cardID/generated-cvc2/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CardGeneratedCvc2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdealMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/insight-preference-date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/insights',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/insights-search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/instance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-auto-allocateID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/instance/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-auto-allocateID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/invoice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/invoice/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice/:invoiceID/invoice-export/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          invoiceID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/invoice/:invoiceID/invoice-export/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          invoiceID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvoiceExportPdfSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/invoice/:invoiceID/invoice-export/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          invoiceID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/invoice/:invoiceID/invoice-export',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          invoiceID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvoiceExportPdfSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'credential-password-ipID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'credential-password-ipID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermittedIpSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'credential-password-ipID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'credential-password-ipID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermittedIpSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/legal-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/limit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-bank',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-bank',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountBankSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-bank/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-bank/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountBankSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-card/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-card/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountCardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-card',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-external',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountExternalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-external/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountExternalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external-savings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-external-savings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountExternalSavingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external-savings/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-external-savings/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountExternalSavingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-joint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-joint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountJointSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-joint/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-joint/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountJointSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-savings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-savings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountSavingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-savings/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-savings/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MonetaryAccountSavingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'adyen-card-transactionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'adyen-card-transactionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentAdyenCardTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'adyen-card-transactionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'adyen-card-transactionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentAdyenCardTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'adyen-card-transactionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'switch-service-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'switch-service-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'switch-service-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'switch-service-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'switch-service-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'bunqme-fundraiser-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'bunqme-fundraiser-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentBunqMeFundraiserResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'bunqme-fundraiser-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'bunqme-fundraiser-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentBunqMeFundraiserResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'bunqme-fundraiser-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'draft-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'draft-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentDraftPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'draft-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'draft-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentDraftPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'draft-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'ideal-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'ideal-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentIdealMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'ideal-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'ideal-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentIdealMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'ideal-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentMasterCardActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentMasterCardActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'open-banking-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'open-banking-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(NoteAttachmentOpenBankingMerchantTransactionSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'open-banking-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'open-banking-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(NoteAttachmentOpenBankingMerchantTransactionSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'open-banking-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentPaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentPaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-delayedID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-delayedID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentPaymentDelayedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-delayedID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-delayedID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentPaymentDelayedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-delayedID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiry-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiry-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentRequestInquiryBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiry-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiry-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentRequestInquiryBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiry-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentRequestInquirySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentRequestInquirySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-responseID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-responseID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentRequestResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-responseID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-responseID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentRequestResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-responseID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-instanceID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-instanceID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentScheduleInstanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-instanceID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-instanceID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentScheduleInstanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-instanceID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentSchedulePaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiry-batchID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiry-batchID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiry-batchID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiry-batchID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiry-batchID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'sofort-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'sofort-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentSofortMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'sofort-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'sofort-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentSofortMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'sofort-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          whitelistID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'whitelist-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          whitelistID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'whitelist-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentWhitelistResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          whitelistID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'whitelist-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          whitelistID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'whitelist-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteAttachmentWhitelistResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          whitelistID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'whitelist-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'adyen-card-transactionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'adyen-card-transactionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextAdyenCardTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'adyen-card-transactionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'adyen-card-transactionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextAdyenCardTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'adyen-card-transactionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'switch-service-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'switch-service-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'switch-service-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'switch-service-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'switch-service-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'bunqme-fundraiser-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'bunqme-fundraiser-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextBunqMeFundraiserResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'bunqme-fundraiser-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'bunqme-fundraiser-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextBunqMeFundraiserResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'bunqme-fundraiser-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'draft-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'draft-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextDraftPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'draft-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'draft-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextDraftPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'draft-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'ideal-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'ideal-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextIdealMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'ideal-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'ideal-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextIdealMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'ideal-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextMasterCardActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextMasterCardActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'open-banking-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'open-banking-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextOpenBankingMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'open-banking-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'open-banking-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextOpenBankingMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'open-banking-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextPaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextPaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-delayedID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-delayedID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextPaymentDelayedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-delayedID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-delayedID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextPaymentDelayedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'payment-delayedID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          paymentID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiry-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiry-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextRequestInquiryBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiry-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiry-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextRequestInquiryBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiry-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextRequestInquirySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextRequestInquirySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-responseID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-responseID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextRequestResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-responseID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-responseID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextRequestResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'request-responseID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-instanceID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-instanceID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextScheduleInstanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-instanceID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-instanceID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextScheduleInstanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-instanceID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextSchedulePaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextSchedulePaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-payment-batchID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextSchedulePaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextSchedulePaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-paymentID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiry-batchID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiry-batchID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextScheduleRequestBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiry-batchID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiry-batchID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextScheduleRequestBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiry-batchID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'schedule-request-inquiryID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'sofort-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'sofort-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextSofortMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'sofort-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'sofort-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextSofortMerchantTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'sofort-merchant-transactionID': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          whitelistID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'whitelist-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          whitelistID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'whitelist-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextWhitelistResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          whitelistID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'whitelist-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          whitelistID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'whitelist-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteTextWhitelistResultSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          whitelistID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'whitelist-resultID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationFilterEmailSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-failure',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-failure',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationFilterFailureSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-push',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-push',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationFilterPushSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationFilterUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/notification-filter-url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/notification-filter-url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationFilterUrlMonetaryAccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/oauth-client/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OauthClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/oauth-client',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OauthClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'mastercard-actionID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentAutoAllocateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentAutoAllocateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-auto-allocate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-draft-payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/payment-service-provider-draft-payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentServiceProviderDraftPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-draft-payment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/payment-service-provider-draft-payment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentServiceProviderDraftPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-issuer-transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/payment-service-provider-issuer-transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentServiceProviderIssuerTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-issuer-transaction/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/payment-service-provider-issuer-transaction/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentServiceProviderIssuerTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice/:invoiceID/pdf-content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          invoiceID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/replace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          cardID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CardReplaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestInquirySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestInquirySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestInquiryBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestInquiryBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/schedule',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScheduleInstanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          scheduleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SchedulePaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SchedulePaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SchedulePaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SchedulePaymentBatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShareInviteMonetaryAccountInquirySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShareInviteMonetaryAccountInquirySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/share-invite-monetary-account-response/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/share-invite-monetary-account-response/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShareInviteMonetaryAccountResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/share-invite-monetary-account-response',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          eventID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExportStatementPaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          eventID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/token-qr-request-ideal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TokenQrRequestIdealSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/token-qr-request-sofort',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TokenQrRequestSofortSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-currency',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferwiseQuoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote-temporary',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferwiseQuoteTemporarySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote-temporary/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'transferwise-quoteID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'transferwise-quoteID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferwiseAccountQuoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'transferwise-quoteID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'transferwise-quoteID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient-requirement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'transferwise-quoteID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient-requirement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'transferwise-quoteID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferwiseAccountRequirementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'transferwise-quoteID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'transferwise-quoteID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferwiseTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'transferwise-quoteID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer-requirement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'transferwise-quoteID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferwiseTransferRequirementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferwiseUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/tree-progress',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist-sdd/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist-sdd',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'monetary-accountID': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WhitelistSddOneOffSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-one-off',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/whitelist-sdd-one-off',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WhitelistSddOneOffSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WhitelistSddRecurringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-recurring',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/whitelist-sdd-recurring',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WhitelistSddRecurringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
