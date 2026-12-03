import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/additional-transaction-information-category-user-defined',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', AdditionalTransactionInformationCategoryUserDefinedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', AttachmentMonetaryAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/billing-contract-subscription',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/bunqme-fundraiser-profile/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/bunqme-fundraiser-profile',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', BunqMeTabSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', BunqMeTabSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab-result-response/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'oauth-clientID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'oauth-clientID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', OauthCallbackUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'oauth-clientID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'oauth-clientID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'oauth-clientID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', OauthCallbackUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/card/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-batch',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CardBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-batch-replace',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CardBatchReplaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-credit',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CardCreditSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-debit',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CardDebitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card-name',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/certificate-pinned',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/certificate-pinned',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CertificatePinnedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/certificate-pinned/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/certificate-pinned/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/challenge-request/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/challenge-request/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MasterCardIdentityCheckChallengeRequestUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/company',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/company',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CompanySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/company/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/company/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CompanySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/confirmation-of-funds',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ConfirmationOfFundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/chat-conversation/:chat-conversationID/attachment/:attachmentID/content',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'chat-conversationID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachmentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/attachment/:attachmentID/content',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachmentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/attachment/:attachmentID/content',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        attachmentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/export-annual-overview/:export-annual-overviewID/content',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'export-annual-overviewID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:export-ribID/content',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'export-ribID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card/:export-statement-cardID/content',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'export-statement-cardID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:customer-statementID/content',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'customer-statementID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement/:statementID/content',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        eventID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        statementID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/currency-cloud-beneficiary',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CurrencyCloudBeneficiarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary-requirement',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/currency-cloud-payment-quote',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CurrencyCloudPaymentQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CurrencyConversionQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CurrencyConversionQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ExportStatementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/definition',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-auto-allocateID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', DraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', DraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/event/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/event',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/export-annual-overview',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/export-annual-overview',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ExportAnnualOverviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/export-annual-overview/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/export-annual-overview/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ExportRibSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-csv',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/export-statement-card-csv',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ExportStatementCardCsvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-csv/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/card/:cardID/export-statement-card-csv/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-pdf',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/export-statement-card-pdf',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ExportStatementCardPdfSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-pdf/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/card/:cardID/export-statement-card-pdf/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/feature-announcement/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/generated-cvc2',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/generated-cvc2',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CardGeneratedCvc2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/generated-cvc2/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/card/:cardID/generated-cvc2/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CardGeneratedCvc2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', IdealMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/insight-preference-date',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/insights',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/insights-search',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/instance',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-auto-allocateID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/instance/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-auto-allocateID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/invoice',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/invoice/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice/:invoiceID/invoice-export/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        invoiceID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/invoice/:invoiceID/invoice-export/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        invoiceID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', InvoiceExportPdfSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/invoice/:invoiceID/invoice-export/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        invoiceID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/invoice/:invoiceID/invoice-export',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        invoiceID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', InvoiceExportPdfSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'credential-password-ipID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'credential-password-ipID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PermittedIpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'credential-password-ipID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'credential-password-ipID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PermittedIpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/legal-name',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/limit',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-bank',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-bank',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountBankSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-bank/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-bank/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountBankSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-card/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-card/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountCardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-card',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-external',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountExternalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-external/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountExternalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external-savings',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-external-savings',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountExternalSavingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external-savings/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-external-savings/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountExternalSavingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-joint',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-joint',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountJointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-joint/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-joint/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountJointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-savings',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-savings',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountSavingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-savings/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-savings/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', MonetaryAccountSavingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'adyen-card-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'adyen-card-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentAdyenCardTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'adyen-card-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'adyen-card-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentAdyenCardTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'adyen-card-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'switch-service-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'switch-service-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'switch-service-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'switch-service-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'switch-service-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'bunqme-fundraiser-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'bunqme-fundraiser-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentBunqMeFundraiserResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'bunqme-fundraiser-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'bunqme-fundraiser-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentBunqMeFundraiserResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'bunqme-fundraiser-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'draft-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'draft-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'draft-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'draft-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'draft-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'ideal-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'ideal-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentIdealMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'ideal-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'ideal-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentIdealMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'ideal-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentMasterCardActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentMasterCardActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'open-banking-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'open-banking-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentOpenBankingMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'open-banking-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'open-banking-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentOpenBankingMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'open-banking-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentPaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentPaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-delayedID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-delayedID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentPaymentDelayedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-delayedID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-delayedID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentPaymentDelayedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-delayedID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentRequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentRequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentRequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentRequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-responseID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-responseID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-responseID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-responseID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-responseID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-instanceID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-instanceID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentScheduleInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-instanceID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-instanceID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentScheduleInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-instanceID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentSchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentSchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentSchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentSchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentScheduleRequestBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentScheduleRequestBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'sofort-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'sofort-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentSofortMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'sofort-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'sofort-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentSofortMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'sofort-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        whitelistID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'whitelist-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        whitelistID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'whitelist-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentWhitelistResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        whitelistID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'whitelist-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        whitelistID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'whitelist-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteAttachmentWhitelistResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        whitelistID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'whitelist-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'adyen-card-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'adyen-card-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextAdyenCardTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'adyen-card-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'adyen-card-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextAdyenCardTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'adyen-card-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'switch-service-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'switch-service-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'switch-service-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'switch-service-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'switch-service-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'bunqme-fundraiser-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'bunqme-fundraiser-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextBunqMeFundraiserResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'bunqme-fundraiser-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'bunqme-fundraiser-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextBunqMeFundraiserResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'bunqme-fundraiser-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'draft-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'draft-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'draft-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'draft-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'draft-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'ideal-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'ideal-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextIdealMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'ideal-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'ideal-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextIdealMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'ideal-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextMasterCardActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextMasterCardActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'open-banking-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'open-banking-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextOpenBankingMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'open-banking-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'open-banking-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextOpenBankingMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'open-banking-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextPaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextPaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-delayedID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-delayedID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextPaymentDelayedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-delayedID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-delayedID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextPaymentDelayedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'payment-delayedID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        paymentID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextRequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextRequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextRequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextRequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-responseID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-responseID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-responseID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-responseID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request-responseID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-instanceID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-instanceID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextScheduleInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-instanceID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-instanceID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextScheduleInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-instanceID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextSchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextSchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-payment-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextSchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextSchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-paymentID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextScheduleRequestBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextScheduleRequestBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiry-batchID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'schedule-request-inquiryID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'sofort-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'sofort-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextSofortMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'sofort-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'sofort-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextSofortMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'sofort-merchant-transactionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        whitelistID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'whitelist-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        whitelistID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'whitelist-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextWhitelistResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        whitelistID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'whitelist-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        whitelistID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'whitelist-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NoteTextWhitelistResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        whitelistID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'whitelist-resultID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-email',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-email',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NotificationFilterEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-failure',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-failure',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NotificationFilterFailureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-push',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-push',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NotificationFilterPushSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-url',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-url',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NotificationFilterUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/notification-filter-url',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/notification-filter-url',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', NotificationFilterUrlMonetaryAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/oauth-client/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/oauth-client',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/payment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'mastercard-actionID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PaymentAutoAllocateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PaymentAutoAllocateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-auto-allocate',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-draft-payment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/payment-service-provider-draft-payment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PaymentServiceProviderDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-draft-payment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/payment-service-provider-draft-payment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PaymentServiceProviderDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-issuer-transaction',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/payment-service-provider-issuer-transaction',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PaymentServiceProviderIssuerTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-issuer-transaction/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/payment-service-provider-issuer-transaction/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', PaymentServiceProviderIssuerTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice/:invoiceID/pdf-content',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        invoiceID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/replace',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', CardReplaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', RequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', RequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', RequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', RequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', RequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/schedule',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ScheduleInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        scheduleID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', SchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', SchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', SchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', SchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ShareInviteMonetaryAccountInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ShareInviteMonetaryAccountInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/share-invite-monetary-account-response/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/share-invite-monetary-account-response/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ShareInviteMonetaryAccountResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/share-invite-monetary-account-response',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        eventID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', ExportStatementPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        eventID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/token-qr-request-ideal',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', TokenQrRequestIdealSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/token-qr-request-sofort',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', TokenQrRequestSofortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-currency',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', TransferwiseQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote-temporary',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', TransferwiseQuoteTemporarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote-temporary/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'transferwise-quoteID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'transferwise-quoteID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', TransferwiseAccountQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'transferwise-quoteID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'transferwise-quoteID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient-requirement',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'transferwise-quoteID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient-requirement',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'transferwise-quoteID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', TransferwiseAccountRequirementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'transferwise-quoteID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'transferwise-quoteID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', TransferwiseTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'transferwise-quoteID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer-requirement',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'transferwise-quoteID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', TransferwiseTransferRequirementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-user',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-user',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', TransferwiseUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/tree-progress',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:itemId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user',
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist-sdd/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist-sdd',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'monetary-accountID': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', WhitelistSddOneOffSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-one-off',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/whitelist-sdd-one-off',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', WhitelistSddOneOffSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', WhitelistSddRecurringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-recurring',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/whitelist-sdd-recurring',
    tbValidator(
      'param',
      Type.Object({
        userID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'cache-control': Type.Optional(Type.String()),
        'user-agent': Type.String(),
        'x-bunq-language': Type.Optional(Type.String()),
        'x-bunq-region': Type.Optional(Type.String()),
        'x-bunq-client-request-id': Type.Optional(Type.String()),
        'x-bunq-geolocation': Type.Optional(Type.String()),
        'x-bunq-client-authentication': Type.String(),
      }),
    ),
    tbValidator('json', WhitelistSddRecurringSchema),
    (c) => { throw new Error('Not implemented') },
  )
