import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AdditionalTransactionInformationCategoryListingSchema,
  AdditionalTransactionInformationCategoryUserDefinedSchema,
  AdditionalTransactionInformationCategoryUserDefinedCreateSchema,
  AttachmentConversationContentListingSchema,
  AttachmentMonetaryAccountSchema,
  AttachmentMonetaryAccountContentListingSchema,
  AttachmentMonetaryAccountCreateSchema,
  AttachmentUserContentListingSchema,
  AttachmentUserReadSchema,
  BankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  BillingContractSubscriptionListingSchema,
  BunqMeFundraiserProfileUserListingSchema,
  BunqMeFundraiserProfileUserReadSchema,
  BunqMeFundraiserResultReadSchema,
  BunqMeTabSchema,
  BunqMeTabCreateSchema,
  BunqMeTabListingSchema,
  BunqMeTabReadSchema,
  BunqMeTabResultResponseReadSchema,
  BunqMeTabUpdateSchema,
  CardSchema,
  CardBatchSchema,
  CardBatchCreateSchema,
  CardBatchReplaceSchema,
  CardBatchReplaceCreateSchema,
  CardCreditSchema,
  CardCreditCreateSchema,
  CardDebitSchema,
  CardDebitCreateSchema,
  CardGeneratedCvc2Schema,
  CardGeneratedCvc2CreateSchema,
  CardGeneratedCvc2ListingSchema,
  CardGeneratedCvc2ReadSchema,
  CardGeneratedCvc2UpdateSchema,
  CardListingSchema,
  CardNameListingSchema,
  CardReadSchema,
  CardReplaceSchema,
  CardReplaceCreateSchema,
  CardUpdateSchema,
  CertificatePinnedSchema,
  CertificatePinnedCreateSchema,
  CertificatePinnedDeleteSchema,
  CertificatePinnedListingSchema,
  CertificatePinnedReadSchema,
  CompanySchema,
  CompanyCreateSchema,
  CompanyListingSchema,
  CompanyReadSchema,
  CompanyUpdateSchema,
  ConfirmationOfFundsSchema,
  ConfirmationOfFundsCreateSchema,
  CurrencyCloudBeneficiarySchema,
  CurrencyCloudBeneficiaryCreateSchema,
  CurrencyCloudBeneficiaryListingSchema,
  CurrencyCloudBeneficiaryReadSchema,
  CurrencyCloudBeneficiaryRequirementListingSchema,
  CurrencyCloudPaymentQuoteSchema,
  CurrencyCloudPaymentQuoteCreateSchema,
  CurrencyConversionListingSchema,
  CurrencyConversionQuoteSchema,
  CurrencyConversionQuoteCreateSchema,
  CurrencyConversionQuoteReadSchema,
  CurrencyConversionQuoteUpdateSchema,
  CurrencyConversionReadSchema,
  CustomerLimitListingSchema,
  DraftPaymentSchema,
  DraftPaymentCreateSchema,
  DraftPaymentListingSchema,
  DraftPaymentReadSchema,
  DraftPaymentUpdateSchema,
  EventListingSchema,
  EventReadSchema,
  ExportAnnualOverviewSchema,
  ExportAnnualOverviewContentListingSchema,
  ExportAnnualOverviewCreateSchema,
  ExportAnnualOverviewDeleteSchema,
  ExportAnnualOverviewListingSchema,
  ExportAnnualOverviewReadSchema,
  ExportRibSchema,
  ExportRibContentListingSchema,
  ExportRibCreateSchema,
  ExportRibDeleteSchema,
  ExportRibListingSchema,
  ExportRibReadSchema,
  ExportStatementSchema,
  ExportStatementCardContentListingSchema,
  ExportStatementCardCsvSchema,
  ExportStatementCardCsvCreateSchema,
  ExportStatementCardCsvDeleteSchema,
  ExportStatementCardCsvListingSchema,
  ExportStatementCardCsvReadSchema,
  ExportStatementCardListingSchema,
  ExportStatementCardPdfSchema,
  ExportStatementCardPdfCreateSchema,
  ExportStatementCardPdfDeleteSchema,
  ExportStatementCardPdfListingSchema,
  ExportStatementCardPdfReadSchema,
  ExportStatementCardReadSchema,
  ExportStatementContentListingSchema,
  ExportStatementCreateSchema,
  ExportStatementDeleteSchema,
  ExportStatementListingSchema,
  ExportStatementPaymentSchema,
  ExportStatementPaymentContentListingSchema,
  ExportStatementPaymentCreateSchema,
  ExportStatementPaymentReadSchema,
  ExportStatementReadSchema,
  FeatureAnnouncementReadSchema,
  IdealMerchantTransactionSchema,
  IdealMerchantTransactionCreateSchema,
  IdealMerchantTransactionListingSchema,
  IdealMerchantTransactionReadSchema,
  InsightEventListingSchema,
  InsightListingSchema,
  InsightPreferenceDateListingSchema,
  InvoiceByUserListingSchema,
  InvoiceByUserReadSchema,
  InvoiceExportPdfSchema,
  InvoiceExportPdfContentListingSchema,
  InvoiceExportPdfCreateSchema,
  InvoiceExportPdfDeleteSchema,
  InvoiceExportPdfReadSchema,
  InvoiceExportPdfUpdateSchema,
  InvoiceListingSchema,
  InvoiceReadSchema,
  MasterCardActionListingSchema,
  MasterCardActionReadSchema,
  MasterCardIdentityCheckChallengeRequestUserSchema,
  MasterCardIdentityCheckChallengeRequestUserReadSchema,
  MasterCardIdentityCheckChallengeRequestUserUpdateSchema,
  MasterCardPaymentListingSchema,
  MonetaryAccountBankSchema,
  MonetaryAccountBankCreateSchema,
  MonetaryAccountBankListingSchema,
  MonetaryAccountBankReadSchema,
  MonetaryAccountBankUpdateSchema,
  MonetaryAccountCardSchema,
  MonetaryAccountCardListingSchema,
  MonetaryAccountCardReadSchema,
  MonetaryAccountCardUpdateSchema,
  MonetaryAccountExternalSchema,
  MonetaryAccountExternalCreateSchema,
  MonetaryAccountExternalListingSchema,
  MonetaryAccountExternalReadSchema,
  MonetaryAccountExternalSavingsSchema,
  MonetaryAccountExternalSavingsCreateSchema,
  MonetaryAccountExternalSavingsListingSchema,
  MonetaryAccountExternalSavingsReadSchema,
  MonetaryAccountExternalSavingsUpdateSchema,
  MonetaryAccountExternalUpdateSchema,
  MonetaryAccountJointSchema,
  MonetaryAccountJointCreateSchema,
  MonetaryAccountJointListingSchema,
  MonetaryAccountJointReadSchema,
  MonetaryAccountJointUpdateSchema,
  MonetaryAccountListingSchema,
  MonetaryAccountReadSchema,
  MonetaryAccountSavingsSchema,
  MonetaryAccountSavingsCreateSchema,
  MonetaryAccountSavingsListingSchema,
  MonetaryAccountSavingsReadSchema,
  MonetaryAccountSavingsUpdateSchema,
  NoteAttachmentAdyenCardTransactionSchema,
  NoteAttachmentAdyenCardTransactionCreateSchema,
  NoteAttachmentAdyenCardTransactionDeleteSchema,
  NoteAttachmentAdyenCardTransactionListingSchema,
  NoteAttachmentAdyenCardTransactionReadSchema,
  NoteAttachmentAdyenCardTransactionUpdateSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema,
  NoteAttachmentBunqMeFundraiserResultSchema,
  NoteAttachmentBunqMeFundraiserResultCreateSchema,
  NoteAttachmentBunqMeFundraiserResultDeleteSchema,
  NoteAttachmentBunqMeFundraiserResultListingSchema,
  NoteAttachmentBunqMeFundraiserResultReadSchema,
  NoteAttachmentBunqMeFundraiserResultUpdateSchema,
  NoteAttachmentDraftPaymentSchema,
  NoteAttachmentDraftPaymentCreateSchema,
  NoteAttachmentDraftPaymentDeleteSchema,
  NoteAttachmentDraftPaymentListingSchema,
  NoteAttachmentDraftPaymentReadSchema,
  NoteAttachmentDraftPaymentUpdateSchema,
  NoteAttachmentIdealMerchantTransactionSchema,
  NoteAttachmentIdealMerchantTransactionCreateSchema,
  NoteAttachmentIdealMerchantTransactionDeleteSchema,
  NoteAttachmentIdealMerchantTransactionListingSchema,
  NoteAttachmentIdealMerchantTransactionReadSchema,
  NoteAttachmentIdealMerchantTransactionUpdateSchema,
  NoteAttachmentMasterCardActionSchema,
  NoteAttachmentMasterCardActionCreateSchema,
  NoteAttachmentMasterCardActionDeleteSchema,
  NoteAttachmentMasterCardActionListingSchema,
  NoteAttachmentMasterCardActionReadSchema,
  NoteAttachmentMasterCardActionUpdateSchema,
  NoteAttachmentOpenBankingMerchantTransactionSchema,
  NoteAttachmentOpenBankingMerchantTransactionCreateSchema,
  NoteAttachmentOpenBankingMerchantTransactionDeleteSchema,
  NoteAttachmentOpenBankingMerchantTransactionListingSchema,
  NoteAttachmentOpenBankingMerchantTransactionReadSchema,
  NoteAttachmentOpenBankingMerchantTransactionUpdateSchema,
  NoteAttachmentPaymentSchema,
  NoteAttachmentPaymentBatchSchema,
  NoteAttachmentPaymentBatchCreateSchema,
  NoteAttachmentPaymentBatchDeleteSchema,
  NoteAttachmentPaymentBatchListingSchema,
  NoteAttachmentPaymentBatchReadSchema,
  NoteAttachmentPaymentBatchUpdateSchema,
  NoteAttachmentPaymentCreateSchema,
  NoteAttachmentPaymentDelayedSchema,
  NoteAttachmentPaymentDelayedCreateSchema,
  NoteAttachmentPaymentDelayedDeleteSchema,
  NoteAttachmentPaymentDelayedListingSchema,
  NoteAttachmentPaymentDelayedReadSchema,
  NoteAttachmentPaymentDelayedUpdateSchema,
  NoteAttachmentPaymentDeleteSchema,
  NoteAttachmentPaymentListingSchema,
  NoteAttachmentPaymentReadSchema,
  NoteAttachmentPaymentUpdateSchema,
  NoteAttachmentRequestInquirySchema,
  NoteAttachmentRequestInquiryBatchSchema,
  NoteAttachmentRequestInquiryBatchCreateSchema,
  NoteAttachmentRequestInquiryBatchDeleteSchema,
  NoteAttachmentRequestInquiryBatchListingSchema,
  NoteAttachmentRequestInquiryBatchReadSchema,
  NoteAttachmentRequestInquiryBatchUpdateSchema,
  NoteAttachmentRequestInquiryCreateSchema,
  NoteAttachmentRequestInquiryDeleteSchema,
  NoteAttachmentRequestInquiryListingSchema,
  NoteAttachmentRequestInquiryReadSchema,
  NoteAttachmentRequestInquiryUpdateSchema,
  NoteAttachmentRequestResponseSchema,
  NoteAttachmentRequestResponseCreateSchema,
  NoteAttachmentRequestResponseDeleteSchema,
  NoteAttachmentRequestResponseListingSchema,
  NoteAttachmentRequestResponseReadSchema,
  NoteAttachmentRequestResponseUpdateSchema,
  NoteAttachmentScheduleInstanceSchema,
  NoteAttachmentScheduleInstanceCreateSchema,
  NoteAttachmentScheduleInstanceDeleteSchema,
  NoteAttachmentScheduleInstanceListingSchema,
  NoteAttachmentScheduleInstanceReadSchema,
  NoteAttachmentScheduleInstanceUpdateSchema,
  NoteAttachmentSchedulePaymentSchema,
  NoteAttachmentSchedulePaymentBatchSchema,
  NoteAttachmentSchedulePaymentBatchCreateSchema,
  NoteAttachmentSchedulePaymentBatchDeleteSchema,
  NoteAttachmentSchedulePaymentBatchListingSchema,
  NoteAttachmentSchedulePaymentBatchReadSchema,
  NoteAttachmentSchedulePaymentBatchUpdateSchema,
  NoteAttachmentSchedulePaymentCreateSchema,
  NoteAttachmentSchedulePaymentDeleteSchema,
  NoteAttachmentSchedulePaymentListingSchema,
  NoteAttachmentSchedulePaymentReadSchema,
  NoteAttachmentSchedulePaymentUpdateSchema,
  NoteAttachmentScheduleRequestSchema,
  NoteAttachmentScheduleRequestBatchSchema,
  NoteAttachmentScheduleRequestBatchCreateSchema,
  NoteAttachmentScheduleRequestBatchDeleteSchema,
  NoteAttachmentScheduleRequestBatchListingSchema,
  NoteAttachmentScheduleRequestBatchReadSchema,
  NoteAttachmentScheduleRequestBatchUpdateSchema,
  NoteAttachmentScheduleRequestCreateSchema,
  NoteAttachmentScheduleRequestDeleteSchema,
  NoteAttachmentScheduleRequestListingSchema,
  NoteAttachmentScheduleRequestReadSchema,
  NoteAttachmentScheduleRequestUpdateSchema,
  NoteAttachmentSofortMerchantTransactionSchema,
  NoteAttachmentSofortMerchantTransactionCreateSchema,
  NoteAttachmentSofortMerchantTransactionDeleteSchema,
  NoteAttachmentSofortMerchantTransactionListingSchema,
  NoteAttachmentSofortMerchantTransactionReadSchema,
  NoteAttachmentSofortMerchantTransactionUpdateSchema,
  NoteAttachmentWhitelistResultSchema,
  NoteAttachmentWhitelistResultCreateSchema,
  NoteAttachmentWhitelistResultDeleteSchema,
  NoteAttachmentWhitelistResultListingSchema,
  NoteAttachmentWhitelistResultReadSchema,
  NoteAttachmentWhitelistResultUpdateSchema,
  NoteTextAdyenCardTransactionSchema,
  NoteTextAdyenCardTransactionCreateSchema,
  NoteTextAdyenCardTransactionDeleteSchema,
  NoteTextAdyenCardTransactionListingSchema,
  NoteTextAdyenCardTransactionReadSchema,
  NoteTextAdyenCardTransactionUpdateSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema,
  NoteTextBunqMeFundraiserResultSchema,
  NoteTextBunqMeFundraiserResultCreateSchema,
  NoteTextBunqMeFundraiserResultDeleteSchema,
  NoteTextBunqMeFundraiserResultListingSchema,
  NoteTextBunqMeFundraiserResultReadSchema,
  NoteTextBunqMeFundraiserResultUpdateSchema,
  NoteTextDraftPaymentSchema,
  NoteTextDraftPaymentCreateSchema,
  NoteTextDraftPaymentDeleteSchema,
  NoteTextDraftPaymentListingSchema,
  NoteTextDraftPaymentReadSchema,
  NoteTextDraftPaymentUpdateSchema,
  NoteTextIdealMerchantTransactionSchema,
  NoteTextIdealMerchantTransactionCreateSchema,
  NoteTextIdealMerchantTransactionDeleteSchema,
  NoteTextIdealMerchantTransactionListingSchema,
  NoteTextIdealMerchantTransactionReadSchema,
  NoteTextIdealMerchantTransactionUpdateSchema,
  NoteTextMasterCardActionSchema,
  NoteTextMasterCardActionCreateSchema,
  NoteTextMasterCardActionDeleteSchema,
  NoteTextMasterCardActionListingSchema,
  NoteTextMasterCardActionReadSchema,
  NoteTextMasterCardActionUpdateSchema,
  NoteTextOpenBankingMerchantTransactionSchema,
  NoteTextOpenBankingMerchantTransactionCreateSchema,
  NoteTextOpenBankingMerchantTransactionDeleteSchema,
  NoteTextOpenBankingMerchantTransactionListingSchema,
  NoteTextOpenBankingMerchantTransactionReadSchema,
  NoteTextOpenBankingMerchantTransactionUpdateSchema,
  NoteTextPaymentSchema,
  NoteTextPaymentBatchSchema,
  NoteTextPaymentBatchCreateSchema,
  NoteTextPaymentBatchDeleteSchema,
  NoteTextPaymentBatchListingSchema,
  NoteTextPaymentBatchReadSchema,
  NoteTextPaymentBatchUpdateSchema,
  NoteTextPaymentCreateSchema,
  NoteTextPaymentDelayedSchema,
  NoteTextPaymentDelayedCreateSchema,
  NoteTextPaymentDelayedDeleteSchema,
  NoteTextPaymentDelayedListingSchema,
  NoteTextPaymentDelayedReadSchema,
  NoteTextPaymentDelayedUpdateSchema,
  NoteTextPaymentDeleteSchema,
  NoteTextPaymentListingSchema,
  NoteTextPaymentReadSchema,
  NoteTextPaymentUpdateSchema,
  NoteTextRequestInquirySchema,
  NoteTextRequestInquiryBatchSchema,
  NoteTextRequestInquiryBatchCreateSchema,
  NoteTextRequestInquiryBatchDeleteSchema,
  NoteTextRequestInquiryBatchListingSchema,
  NoteTextRequestInquiryBatchReadSchema,
  NoteTextRequestInquiryBatchUpdateSchema,
  NoteTextRequestInquiryCreateSchema,
  NoteTextRequestInquiryDeleteSchema,
  NoteTextRequestInquiryListingSchema,
  NoteTextRequestInquiryReadSchema,
  NoteTextRequestInquiryUpdateSchema,
  NoteTextRequestResponseSchema,
  NoteTextRequestResponseCreateSchema,
  NoteTextRequestResponseDeleteSchema,
  NoteTextRequestResponseListingSchema,
  NoteTextRequestResponseReadSchema,
  NoteTextRequestResponseUpdateSchema,
  NoteTextScheduleInstanceSchema,
  NoteTextScheduleInstanceCreateSchema,
  NoteTextScheduleInstanceDeleteSchema,
  NoteTextScheduleInstanceListingSchema,
  NoteTextScheduleInstanceReadSchema,
  NoteTextScheduleInstanceUpdateSchema,
  NoteTextSchedulePaymentSchema,
  NoteTextSchedulePaymentBatchSchema,
  NoteTextSchedulePaymentBatchCreateSchema,
  NoteTextSchedulePaymentBatchDeleteSchema,
  NoteTextSchedulePaymentBatchListingSchema,
  NoteTextSchedulePaymentBatchReadSchema,
  NoteTextSchedulePaymentBatchUpdateSchema,
  NoteTextSchedulePaymentCreateSchema,
  NoteTextSchedulePaymentDeleteSchema,
  NoteTextSchedulePaymentListingSchema,
  NoteTextSchedulePaymentReadSchema,
  NoteTextSchedulePaymentUpdateSchema,
  NoteTextScheduleRequestSchema,
  NoteTextScheduleRequestBatchSchema,
  NoteTextScheduleRequestBatchCreateSchema,
  NoteTextScheduleRequestBatchDeleteSchema,
  NoteTextScheduleRequestBatchListingSchema,
  NoteTextScheduleRequestBatchReadSchema,
  NoteTextScheduleRequestBatchUpdateSchema,
  NoteTextScheduleRequestCreateSchema,
  NoteTextScheduleRequestDeleteSchema,
  NoteTextScheduleRequestListingSchema,
  NoteTextScheduleRequestReadSchema,
  NoteTextScheduleRequestUpdateSchema,
  NoteTextSofortMerchantTransactionSchema,
  NoteTextSofortMerchantTransactionCreateSchema,
  NoteTextSofortMerchantTransactionDeleteSchema,
  NoteTextSofortMerchantTransactionListingSchema,
  NoteTextSofortMerchantTransactionReadSchema,
  NoteTextSofortMerchantTransactionUpdateSchema,
  NoteTextWhitelistResultSchema,
  NoteTextWhitelistResultCreateSchema,
  NoteTextWhitelistResultDeleteSchema,
  NoteTextWhitelistResultListingSchema,
  NoteTextWhitelistResultReadSchema,
  NoteTextWhitelistResultUpdateSchema,
  NotificationFilterEmailSchema,
  NotificationFilterEmailCreateSchema,
  NotificationFilterEmailListingSchema,
  NotificationFilterFailureSchema,
  NotificationFilterFailureCreateSchema,
  NotificationFilterFailureListingSchema,
  NotificationFilterPushSchema,
  NotificationFilterPushCreateSchema,
  NotificationFilterPushListingSchema,
  NotificationFilterUrlSchema,
  NotificationFilterUrlCreateSchema,
  NotificationFilterUrlListingSchema,
  NotificationFilterUrlMonetaryAccountSchema,
  NotificationFilterUrlMonetaryAccountCreateSchema,
  NotificationFilterUrlMonetaryAccountListingSchema,
  OauthCallbackUrlSchema,
  OauthCallbackUrlCreateSchema,
  OauthCallbackUrlDeleteSchema,
  OauthCallbackUrlListingSchema,
  OauthCallbackUrlReadSchema,
  OauthCallbackUrlUpdateSchema,
  OauthClientSchema,
  OauthClientCreateSchema,
  OauthClientListingSchema,
  OauthClientReadSchema,
  OauthClientUpdateSchema,
  PaymentSchema,
  PaymentAutoAllocateSchema,
  PaymentAutoAllocateCreateSchema,
  PaymentAutoAllocateDefinitionListingSchema,
  PaymentAutoAllocateDeleteSchema,
  PaymentAutoAllocateInstanceListingSchema,
  PaymentAutoAllocateInstanceReadSchema,
  PaymentAutoAllocateListingSchema,
  PaymentAutoAllocateReadSchema,
  PaymentAutoAllocateUpdateSchema,
  PaymentAutoAllocateUserListingSchema,
  PaymentBatchSchema,
  PaymentBatchCreateSchema,
  PaymentBatchListingSchema,
  PaymentBatchReadSchema,
  PaymentBatchUpdateSchema,
  PaymentCreateSchema,
  PaymentListingSchema,
  PaymentReadSchema,
  PaymentServiceProviderDraftPaymentSchema,
  PaymentServiceProviderDraftPaymentCreateSchema,
  PaymentServiceProviderDraftPaymentListingSchema,
  PaymentServiceProviderDraftPaymentReadSchema,
  PaymentServiceProviderDraftPaymentUpdateSchema,
  PaymentServiceProviderIssuerTransactionSchema,
  PaymentServiceProviderIssuerTransactionCreateSchema,
  PaymentServiceProviderIssuerTransactionListingSchema,
  PaymentServiceProviderIssuerTransactionReadSchema,
  PaymentServiceProviderIssuerTransactionUpdateSchema,
  PermittedIpSchema,
  PermittedIpCreateSchema,
  PermittedIpListingSchema,
  PermittedIpReadSchema,
  PermittedIpUpdateSchema,
  RequestInquirySchema,
  RequestInquiryBatchSchema,
  RequestInquiryBatchCreateSchema,
  RequestInquiryBatchListingSchema,
  RequestInquiryBatchReadSchema,
  RequestInquiryBatchUpdateSchema,
  RequestInquiryCreateSchema,
  RequestInquiryListingSchema,
  RequestInquiryReadSchema,
  RequestInquiryUpdateSchema,
  RequestResponseSchema,
  RequestResponseListingSchema,
  RequestResponseReadSchema,
  RequestResponseUpdateSchema,
  ScheduleInstanceSchema,
  ScheduleInstanceListingSchema,
  ScheduleInstanceReadSchema,
  ScheduleInstanceUpdateSchema,
  ScheduleListingSchema,
  SchedulePaymentSchema,
  SchedulePaymentBatchSchema,
  SchedulePaymentBatchCreateSchema,
  SchedulePaymentBatchDeleteSchema,
  SchedulePaymentBatchReadSchema,
  SchedulePaymentBatchUpdateSchema,
  SchedulePaymentCreateSchema,
  SchedulePaymentDeleteSchema,
  SchedulePaymentListingSchema,
  SchedulePaymentReadSchema,
  SchedulePaymentUpdateSchema,
  ScheduleReadSchema,
  ScheduleUserListingSchema,
  ShareInviteMonetaryAccountInquirySchema,
  ShareInviteMonetaryAccountInquiryCreateSchema,
  ShareInviteMonetaryAccountInquiryListingSchema,
  ShareInviteMonetaryAccountInquiryReadSchema,
  ShareInviteMonetaryAccountInquiryUpdateSchema,
  ShareInviteMonetaryAccountResponseSchema,
  ShareInviteMonetaryAccountResponseListingSchema,
  ShareInviteMonetaryAccountResponseReadSchema,
  ShareInviteMonetaryAccountResponseUpdateSchema,
  SofortMerchantTransactionListingSchema,
  SofortMerchantTransactionReadSchema,
  TokenQrRequestIdealSchema,
  TokenQrRequestIdealCreateSchema,
  TokenQrRequestSofortSchema,
  TokenQrRequestSofortCreateSchema,
  TransferwiseAccountQuoteSchema,
  TransferwiseAccountQuoteCreateSchema,
  TransferwiseAccountQuoteDeleteSchema,
  TransferwiseAccountQuoteListingSchema,
  TransferwiseAccountQuoteReadSchema,
  TransferwiseAccountRequirementSchema,
  TransferwiseAccountRequirementCreateSchema,
  TransferwiseAccountRequirementListingSchema,
  TransferwiseCurrencyListingSchema,
  TransferwiseQuoteSchema,
  TransferwiseQuoteCreateSchema,
  TransferwiseQuoteReadSchema,
  TransferwiseQuoteTemporarySchema,
  TransferwiseQuoteTemporaryCreateSchema,
  TransferwiseQuoteTemporaryReadSchema,
  TransferwiseTransferSchema,
  TransferwiseTransferCreateSchema,
  TransferwiseTransferListingSchema,
  TransferwiseTransferReadSchema,
  TransferwiseTransferRequirementSchema,
  TransferwiseTransferRequirementCreateSchema,
  TransferwiseUserSchema,
  TransferwiseUserCreateSchema,
  TransferwiseUserListingSchema,
  TreeProgressListingSchema,
  UserCredentialPasswordIpListingSchema,
  UserCredentialPasswordIpReadSchema,
  UserLegalNameListingSchema,
  UserListingSchema,
  UserReadSchema,
  WhitelistSddListingSchema,
  WhitelistSddMonetaryAccountPayingListingSchema,
  WhitelistSddMonetaryAccountPayingReadSchema,
  WhitelistSddOneOffSchema,
  WhitelistSddOneOffCreateSchema,
  WhitelistSddOneOffDeleteSchema,
  WhitelistSddOneOffListingSchema,
  WhitelistSddOneOffReadSchema,
  WhitelistSddOneOffUpdateSchema,
  WhitelistSddReadSchema,
  WhitelistSddRecurringSchema,
  WhitelistSddRecurringCreateSchema,
  WhitelistSddRecurringDeleteSchema,
  WhitelistSddRecurringListingSchema,
  WhitelistSddRecurringReadSchema,
  WhitelistSddRecurringUpdateSchema,
  GenericErrorResponse,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/user/:userID/additional-transaction-information-category',
    describeRoute({
      tags: ['additional-transaction-information-category'],
      summary: '',
      operationId: 'List_all_AdditionalTransactionInformationCategory_for_User',
      description: 'Get the available categories.',
      responses: {
        '200': {
          description: 'Get the available categories.',
          content: {
            'application/json': {
              schema: resolver(type(AdditionalTransactionInformationCategoryListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/additional-transaction-information-category-user-defined',
    describeRoute({
      tags: ['additional-transaction-information-category-user-defined'],
      summary: '',
      operationId: 'CREATE_AdditionalTransactionInformationCategoryUserDefined_for_User',
      description: 'Manage user-defined categories.',
      responses: {
        '200': {
          description: 'Manage user-defined categories.',
          content: {
            'application/json': {
              schema: resolver(AdditionalTransactionInformationCategoryUserDefinedCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', AdditionalTransactionInformationCategoryUserDefinedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/attachment',
    describeRoute({
      tags: ['attachment'],
      summary: '',
      operationId: 'CREATE_Attachment_for_User_MonetaryAccount',
      description:
        'Create a new monetary account attachment. Create a POST request with a payload that contains the binary representation of the file, without any JSON wrapping. Make sure you define the MIME type (i.e. image/jpeg) in the Content-Type header. You are required to provide a description of the attachment using the X-Bunq-Attachment-Description header.',
      responses: {
        '200': {
          description:
            'This call is used to upload an attachment that can be referenced to in payment requests and payments sent from a specific monetary account. Attachments supported are png, jpg and gif.',
          content: {
            'application/json': { schema: resolver(AttachmentMonetaryAccountCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', AttachmentMonetaryAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/attachment/:itemId',
    describeRoute({
      tags: ['attachment'],
      summary: '',
      operationId: 'READ_Attachment_for_User',
      description:
        'Get a specific attachment. The header of the response contains the content-type of the attachment.',
      responses: {
        '200': {
          description:
            'This call is used to upload an attachment that is accessible only by a specific user. This can be used for example to upload passport scans or other documents. Attachments supported are png, jpg and gif.',
          content: { 'application/json': { schema: resolver(AttachmentUserReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/billing-contract-subscription',
    describeRoute({
      tags: ['billing-contract-subscription'],
      summary: '',
      operationId: 'List_all_BillingContractSubscription_for_User',
      description: 'Get all subscription billing contract for the authenticated user.',
      responses: {
        '200': {
          description: 'Show the subscription billing contract for the authenticated user.',
          content: {
            'application/json': {
              schema: resolver(type(BillingContractSubscriptionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/bunqme-fundraiser-profile/:itemId',
    describeRoute({
      tags: ['bunqme-fundraiser-profile'],
      summary: '',
      operationId: 'READ_BunqmeFundraiserProfile_for_User',
      description: 'bunq.me public profile of the user.',
      responses: {
        '200': {
          description: 'bunq.me public profile of the user.',
          content: {
            'application/json': { schema: resolver(BunqMeFundraiserProfileUserReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/bunqme-fundraiser-profile',
    describeRoute({
      tags: ['bunqme-fundraiser-profile'],
      summary: '',
      operationId: 'List_all_BunqmeFundraiserProfile_for_User',
      description: 'bunq.me public profile of the user.',
      responses: {
        '200': {
          description: 'bunq.me public profile of the user.',
          content: {
            'application/json': {
              schema: resolver(type(BunqMeFundraiserProfileUserListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:itemId',
    describeRoute({
      tags: ['bunqme-fundraiser-result'],
      summary: '',
      operationId: 'READ_BunqmeFundraiserResult_for_User_MonetaryAccount',
      description: 'bunq.me fundraiser result containing all payments.',
      responses: {
        '200': {
          description: 'bunq.me fundraiser result containing all payments.',
          content: { 'application/json': { schema: resolver(BunqMeFundraiserResultReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab',
    describeRoute({
      tags: ['bunqme-tab'],
      summary: '',
      operationId: 'List_all_BunqmeTab_for_User_MonetaryAccount',
      description:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
      responses: {
        '200': {
          description:
            'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
          content: {
            'application/json': { schema: resolver(type(BunqMeTabListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab',
    describeRoute({
      tags: ['bunqme-tab'],
      summary: '',
      operationId: 'CREATE_BunqmeTab_for_User_MonetaryAccount',
      description:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
      responses: {
        '200': {
          description:
            'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
          content: { 'application/json': { schema: resolver(BunqMeTabCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', BunqMeTabSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab/:itemId',
    describeRoute({
      tags: ['bunqme-tab'],
      summary: '',
      operationId: 'READ_BunqmeTab_for_User_MonetaryAccount',
      description:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
      responses: {
        '200': {
          description:
            'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
          content: { 'application/json': { schema: resolver(BunqMeTabReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab/:itemId',
    describeRoute({
      tags: ['bunqme-tab'],
      summary: '',
      operationId: 'UPDATE_BunqmeTab_for_User_MonetaryAccount',
      description:
        'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
      responses: {
        '200': {
          description:
            'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
          content: { 'application/json': { schema: resolver(BunqMeTabUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', BunqMeTabSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab-result-response/:itemId',
    describeRoute({
      tags: ['bunqme-tab-result-response'],
      summary: '',
      operationId: 'READ_BunqmeTabResultResponse_for_User_MonetaryAccount',
      description:
        'Used to view bunq.me TabResultResponse objects belonging to a tab. A TabResultResponse is an object that holds details on a tab which has been paid from the provided monetary account.',
      responses: {
        '200': {
          description:
            'Used to view bunq.me TabResultResponse objects belonging to a tab. A TabResultResponse is an object that holds details on a tab which has been paid from the provided monetary account.',
          content: { 'application/json': { schema: resolver(BunqMeTabResultResponseReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    describeRoute({
      tags: ['callback-url'],
      summary: '',
      operationId: 'READ_CallbackUrl_for_User_OauthClient',
      description: 'Used for managing OAuth Client Callback URLs.',
      responses: {
        '200': {
          description: 'Used for managing OAuth Client Callback URLs.',
          content: { 'application/json': { schema: resolver(OauthCallbackUrlReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth-clientID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    describeRoute({
      tags: ['callback-url'],
      summary: '',
      operationId: 'UPDATE_CallbackUrl_for_User_OauthClient',
      description: 'Used for managing OAuth Client Callback URLs.',
      responses: {
        '200': {
          description: 'Used for managing OAuth Client Callback URLs.',
          content: { 'application/json': { schema: resolver(OauthCallbackUrlUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth-clientID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', OauthCallbackUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    describeRoute({
      tags: ['callback-url'],
      summary: '',
      operationId: 'DELETE_CallbackUrl_for_User_OauthClient',
      description: 'Used for managing OAuth Client Callback URLs.',
      responses: {
        '200': {
          description: 'Used for managing OAuth Client Callback URLs.',
          content: { 'application/json': { schema: resolver(OauthCallbackUrlDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth-clientID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url',
    describeRoute({
      tags: ['callback-url'],
      summary: '',
      operationId: 'List_all_CallbackUrl_for_User_OauthClient',
      description: 'Used for managing OAuth Client Callback URLs.',
      responses: {
        '200': {
          description: 'Used for managing OAuth Client Callback URLs.',
          content: {
            'application/json': { schema: resolver(type(OauthCallbackUrlListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth-clientID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url',
    describeRoute({
      tags: ['callback-url'],
      summary: '',
      operationId: 'CREATE_CallbackUrl_for_User_OauthClient',
      description: 'Used for managing OAuth Client Callback URLs.',
      responses: {
        '200': {
          description: 'Used for managing OAuth Client Callback URLs.',
          content: { 'application/json': { schema: resolver(OauthCallbackUrlCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'oauth-clientID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', OauthCallbackUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:itemId',
    describeRoute({
      tags: ['card'],
      summary: '',
      operationId: 'READ_Card_for_User',
      description: 'Return the details of a specific card.',
      responses: {
        '200': {
          description: 'Endpoint for retrieving details for the cards the user has access to.',
          content: { 'application/json': { schema: resolver(CardReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/card/:itemId',
    describeRoute({
      tags: ['card'],
      summary: '',
      operationId: 'UPDATE_Card_for_User',
      description:
        'Update the card details. Allow to change pin code, status, limits, country permissions and the monetary account connected to the card. When the card has been received, it can be also activated through this endpoint.',
      responses: {
        '200': {
          description: 'Endpoint for retrieving details for the cards the user has access to.',
          content: { 'application/json': { schema: resolver(CardUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card',
    describeRoute({
      tags: ['card'],
      summary: '',
      operationId: 'List_all_Card_for_User',
      description: 'Return all the cards available to the user.',
      responses: {
        '200': {
          description: 'Endpoint for retrieving details for the cards the user has access to.',
          content: { 'application/json': { schema: resolver(type(CardListingSchema).array()) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-batch',
    describeRoute({
      tags: ['card-batch'],
      summary: '',
      operationId: 'CREATE_CardBatch_for_User',
      description: 'Used to update multiple cards in a batch.',
      responses: {
        '200': {
          description: 'Used to update multiple cards in a batch.',
          content: { 'application/json': { schema: resolver(CardBatchCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CardBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-batch-replace',
    describeRoute({
      tags: ['card-batch-replace'],
      summary: '',
      operationId: 'CREATE_CardBatchReplace_for_User',
      description: 'Used to replace multiple cards in a batch.',
      responses: {
        '200': {
          description: 'Used to replace multiple cards in a batch.',
          content: { 'application/json': { schema: resolver(CardBatchReplaceCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CardBatchReplaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-credit',
    describeRoute({
      tags: ['card-credit'],
      summary: '',
      operationId: 'CREATE_CardCredit_for_User',
      description: 'Create a new credit card request.',
      responses: {
        '200': {
          description:
            'With bunq it is possible to order credit cards that can then be connected with each one of the monetary accounts the user has access to (including connected accounts).',
          content: { 'application/json': { schema: resolver(CardCreditCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CardCreditSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card-debit',
    describeRoute({
      tags: ['card-debit'],
      summary: '',
      operationId: 'CREATE_CardDebit_for_User',
      description: 'Create a new debit card request.',
      responses: {
        '200': {
          description:
            'With bunq it is possible to order debit cards that can then be connected with each one of the monetary accounts the user has access to (including connected accounts).',
          content: { 'application/json': { schema: resolver(CardDebitCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CardDebitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card-name',
    describeRoute({
      tags: ['card-name'],
      summary: '',
      operationId: 'List_all_CardName_for_User',
      description: 'Return all the accepted card names for a specific user.',
      responses: {
        '200': {
          description:
            'Endpoint for getting all the accepted card names for a user. As bunq do not allow total freedom in choosing the name that is going to be printed on the card, the following formats are accepted: Name Surname, N. Surname, N Surname or Surname.',
          content: {
            'application/json': { schema: resolver(type(CardNameListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/certificate-pinned',
    describeRoute({
      tags: ['certificate-pinned'],
      summary: '',
      operationId: 'List_all_CertificatePinned_for_User',
      description: 'List all the pinned certificate chain for the given user.',
      responses: {
        '200': {
          description:
            'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
          content: {
            'application/json': { schema: resolver(type(CertificatePinnedListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/certificate-pinned',
    describeRoute({
      tags: ['certificate-pinned'],
      summary: '',
      operationId: 'CREATE_CertificatePinned_for_User',
      description: 'Pin the certificate chain.',
      responses: {
        '200': {
          description:
            'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
          content: { 'application/json': { schema: resolver(CertificatePinnedCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CertificatePinnedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/certificate-pinned/:itemId',
    describeRoute({
      tags: ['certificate-pinned'],
      summary: '',
      operationId: 'READ_CertificatePinned_for_User',
      description: 'Get the pinned certificate chain with the specified ID.',
      responses: {
        '200': {
          description:
            'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
          content: { 'application/json': { schema: resolver(CertificatePinnedReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/certificate-pinned/:itemId',
    describeRoute({
      tags: ['certificate-pinned'],
      summary: '',
      operationId: 'DELETE_CertificatePinned_for_User',
      description: 'Remove the pinned certificate chain with the specific ID.',
      responses: {
        '200': {
          description:
            'This endpoint allow you to pin the certificate chains to your account. These certificate chains are used for SSL validation whenever a callback is initiated to one of your https callback urls.',
          content: { 'application/json': { schema: resolver(CertificatePinnedDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/challenge-request/:itemId',
    describeRoute({
      tags: ['challenge-request'],
      summary: '',
      operationId: 'READ_ChallengeRequest_for_User',
      description: 'Endpoint for apps to fetch a challenge request.',
      responses: {
        '200': {
          description: 'Endpoint for apps to fetch a challenge request.',
          content: {
            'application/json': {
              schema: resolver(MasterCardIdentityCheckChallengeRequestUserReadSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/challenge-request/:itemId',
    describeRoute({
      tags: ['challenge-request'],
      summary: '',
      operationId: 'UPDATE_ChallengeRequest_for_User',
      description: 'Endpoint for apps to fetch a challenge request.',
      responses: {
        '200': {
          description: 'Endpoint for apps to fetch a challenge request.',
          content: {
            'application/json': {
              schema: resolver(MasterCardIdentityCheckChallengeRequestUserUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MasterCardIdentityCheckChallengeRequestUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/company',
    describeRoute({
      tags: ['company'],
      summary: '',
      operationId: 'List_all_Company_for_User',
      description: 'Create and manage companies.',
      responses: {
        '200': {
          description: 'Create and manage companies.',
          content: { 'application/json': { schema: resolver(type(CompanyListingSchema).array()) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/company',
    describeRoute({
      tags: ['company'],
      summary: '',
      operationId: 'CREATE_Company_for_User',
      description: 'Create and manage companies.',
      responses: {
        '200': {
          description: 'Create and manage companies.',
          content: { 'application/json': { schema: resolver(CompanyCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CompanySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/company/:itemId',
    describeRoute({
      tags: ['company'],
      summary: '',
      operationId: 'READ_Company_for_User',
      description: 'Create and manage companies.',
      responses: {
        '200': {
          description: 'Create and manage companies.',
          content: { 'application/json': { schema: resolver(CompanyReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/company/:itemId',
    describeRoute({
      tags: ['company'],
      summary: '',
      operationId: 'UPDATE_Company_for_User',
      description: 'Create and manage companies.',
      responses: {
        '200': {
          description: 'Create and manage companies.',
          content: { 'application/json': { schema: resolver(CompanyUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CompanySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/confirmation-of-funds',
    describeRoute({
      tags: ['confirmation-of-funds'],
      summary: '',
      operationId: 'CREATE_ConfirmationOfFunds_for_User',
      description: 'Used to confirm availability of funds on an account.',
      responses: {
        '200': {
          description: 'Used to confirm availability of funds on an account.',
          content: { 'application/json': { schema: resolver(ConfirmationOfFundsCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ConfirmationOfFundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/chat-conversation/:chat-conversationID/attachment/:attachmentID/content',
    describeRoute({
      tags: ['content'],
      summary: '',
      operationId: 'List_all_Content_for_User_ChatConversation_Attachment',
      description: 'Get the raw content of a specific attachment.',
      responses: {
        '200': {
          description:
            'Fetch the raw content of an attachment with given ID. The raw content is the base64 of a file, without any JSON wrapping.',
          content: {
            'application/json': {
              schema: resolver(type(AttachmentConversationContentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'chat-conversationID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attachmentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/attachment/:attachmentID/content',
    describeRoute({
      tags: ['content'],
      summary: '',
      operationId: 'List_all_Content_for_User_MonetaryAccount_Attachment',
      description: 'Get the raw content of a specific attachment.',
      responses: {
        '200': {
          description:
            'Fetch the raw content of a monetary account attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
          content: {
            'application/json': {
              schema: resolver(type(AttachmentMonetaryAccountContentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attachmentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/attachment/:attachmentID/content',
    describeRoute({
      tags: ['content'],
      summary: '',
      operationId: 'List_all_Content_for_User_Attachment',
      description: 'Get the raw content of a specific attachment.',
      responses: {
        '200': {
          description:
            'Fetch the raw content of a user attachment with given ID. The raw content is the binary representation of a file, without any JSON wrapping.',
          content: {
            'application/json': {
              schema: resolver(type(AttachmentUserContentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attachmentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/export-annual-overview/:export-annual-overviewID/content',
    describeRoute({
      tags: ['content'],
      summary: '',
      operationId: 'List_all_Content_for_User_ExportAnnualOverview',
      description: 'Used to retrieve the raw content of an annual overview.',
      responses: {
        '200': {
          description:
            "Fetch the raw content of an annual overview. The annual overview is always in PDF format. Doc won't display the response of a request to get the content of an annual overview.",
          content: {
            'application/json': {
              schema: resolver(type(ExportAnnualOverviewContentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'export-annual-overviewID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:export-ribID/content',
    describeRoute({
      tags: ['content'],
      summary: '',
      operationId: 'List_all_Content_for_User_MonetaryAccount_ExportRib',
      description: 'Used to retrieve the raw content of an RIB.',
      responses: {
        '200': {
          description: 'Fetch the raw content of an RIB. The RIB is always in PDF format.',
          content: {
            'application/json': { schema: resolver(type(ExportRibContentListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'export-ribID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card/:export-statement-cardID/content',
    describeRoute({
      tags: ['content'],
      summary: '',
      operationId: 'List_all_Content_for_User_Card_ExportStatementCard',
      description:
        "Fetch the raw content of a card statement export. The returned file format could be CSV or PDF depending on the statement format specified during the statement creation. The doc won't display the response of a request to get the content of a statement export.",
      responses: {
        '200': {
          description:
            "Fetch the raw content of a card statement export. The returned file format could be CSV or PDF depending on the statement format specified during the statement creation. The doc won't display the response of a request to get the content of a statement export.",
          content: {
            'application/json': {
              schema: resolver(type(ExportStatementCardContentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'export-statement-cardID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:customer-statementID/content',
    describeRoute({
      tags: ['content'],
      summary: '',
      operationId: 'List_all_Content_for_User_MonetaryAccount_CustomerStatement',
      description:
        "Fetch the raw content of a statement export. The returned file format could be MT940, CSV or PDF depending on the statement format specified during the statement creation. The doc won't display the response of a request to get the content of a statement export.",
      responses: {
        '200': {
          description:
            "Fetch the raw content of a statement export. The returned file format could be MT940, CSV or PDF depending on the statement format specified during the statement creation. The doc won't display the response of a request to get the content of a statement export.",
          content: {
            'application/json': {
              schema: resolver(type(ExportStatementContentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customer-statementID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement/:statementID/content',
    describeRoute({
      tags: ['content'],
      summary: '',
      operationId: 'List_all_Content_for_User_MonetaryAccount_Event_Statement',
      description: 'Fetch the raw content of a payment statement export.',
      responses: {
        '200': {
          description: 'Fetch the raw content of a payment statement export.',
          content: {
            'application/json': {
              schema: resolver(type(ExportStatementPaymentContentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        eventID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        statementID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip/:itemId',
    describeRoute({
      tags: ['credential-password-ip'],
      summary: '',
      operationId: 'READ_CredentialPasswordIp_for_User',
      description:
        'Create a credential of a user for server authentication, or delete the credential of a user for server authentication.',
      responses: {
        '200': {
          description:
            'Create a credential of a user for server authentication, or delete the credential of a user for server authentication.',
          content: { 'application/json': { schema: resolver(UserCredentialPasswordIpReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip',
    describeRoute({
      tags: ['credential-password-ip'],
      summary: '',
      operationId: 'List_all_CredentialPasswordIp_for_User',
      description:
        'Create a credential of a user for server authentication, or delete the credential of a user for server authentication.',
      responses: {
        '200': {
          description:
            'Create a credential of a user for server authentication, or delete the credential of a user for server authentication.',
          content: {
            'application/json': {
              schema: resolver(type(UserCredentialPasswordIpListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary',
    describeRoute({
      tags: ['currency-cloud-beneficiary'],
      summary: '',
      operationId: 'List_all_CurrencyCloudBeneficiary_for_User',
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      responses: {
        '200': {
          description: 'Endpoint to manage CurrencyCloud beneficiaries.',
          content: {
            'application/json': {
              schema: resolver(type(CurrencyCloudBeneficiaryListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/currency-cloud-beneficiary',
    describeRoute({
      tags: ['currency-cloud-beneficiary'],
      summary: '',
      operationId: 'CREATE_CurrencyCloudBeneficiary_for_User',
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      responses: {
        '200': {
          description: 'Endpoint to manage CurrencyCloud beneficiaries.',
          content: {
            'application/json': { schema: resolver(CurrencyCloudBeneficiaryCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CurrencyCloudBeneficiarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary/:itemId',
    describeRoute({
      tags: ['currency-cloud-beneficiary'],
      summary: '',
      operationId: 'READ_CurrencyCloudBeneficiary_for_User',
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      responses: {
        '200': {
          description: 'Endpoint to manage CurrencyCloud beneficiaries.',
          content: { 'application/json': { schema: resolver(CurrencyCloudBeneficiaryReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary-requirement',
    describeRoute({
      tags: ['currency-cloud-beneficiary-requirement'],
      summary: '',
      operationId: 'List_all_CurrencyCloudBeneficiaryRequirement_for_User',
      description: 'Endpoint to list requirements for CurrencyCloud beneficiaries.',
      responses: {
        '200': {
          description: 'Endpoint to list requirements for CurrencyCloud beneficiaries.',
          content: {
            'application/json': {
              schema: resolver(type(CurrencyCloudBeneficiaryRequirementListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/currency-cloud-payment-quote',
    describeRoute({
      tags: ['currency-cloud-payment-quote'],
      summary: '',
      operationId: 'CREATE_CurrencyCloudPaymentQuote_for_User_MonetaryAccount',
      description: 'Endpoint for managing currency conversions.',
      responses: {
        '200': {
          description: 'Endpoint for managing currency conversions.',
          content: {
            'application/json': { schema: resolver(CurrencyCloudPaymentQuoteCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CurrencyCloudPaymentQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion',
    describeRoute({
      tags: ['currency-conversion'],
      summary: '',
      operationId: 'List_all_CurrencyConversion_for_User_MonetaryAccount',
      description: 'Endpoint for managing currency conversions.',
      responses: {
        '200': {
          description: 'Endpoint for managing currency conversions.',
          content: {
            'application/json': { schema: resolver(type(CurrencyConversionListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion/:itemId',
    describeRoute({
      tags: ['currency-conversion'],
      summary: '',
      operationId: 'READ_CurrencyConversion_for_User_MonetaryAccount',
      description: 'Endpoint for managing currency conversions.',
      responses: {
        '200': {
          description: 'Endpoint for managing currency conversions.',
          content: { 'application/json': { schema: resolver(CurrencyConversionReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote',
    describeRoute({
      tags: ['currency-conversion-quote'],
      summary: '',
      operationId: 'CREATE_CurrencyConversionQuote_for_User_MonetaryAccount',
      description: 'Endpoint to create a quote for currency conversions.',
      responses: {
        '200': {
          description: 'Endpoint to create a quote for currency conversions.',
          content: {
            'application/json': { schema: resolver(CurrencyConversionQuoteCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CurrencyConversionQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote/:itemId',
    describeRoute({
      tags: ['currency-conversion-quote'],
      summary: '',
      operationId: 'READ_CurrencyConversionQuote_for_User_MonetaryAccount',
      description: 'Endpoint to create a quote for currency conversions.',
      responses: {
        '200': {
          description: 'Endpoint to create a quote for currency conversions.',
          content: { 'application/json': { schema: resolver(CurrencyConversionQuoteReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote/:itemId',
    describeRoute({
      tags: ['currency-conversion-quote'],
      summary: '',
      operationId: 'UPDATE_CurrencyConversionQuote_for_User_MonetaryAccount',
      description: 'Endpoint to create a quote for currency conversions.',
      responses: {
        '200': {
          description: 'Endpoint to create a quote for currency conversions.',
          content: {
            'application/json': { schema: resolver(CurrencyConversionQuoteUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CurrencyConversionQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement',
    describeRoute({
      tags: ['customer-statement'],
      summary: '',
      operationId: 'List_all_CustomerStatement_for_User_MonetaryAccount',
      description:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
      responses: {
        '200': {
          description:
            'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
          content: {
            'application/json': { schema: resolver(type(ExportStatementListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement',
    describeRoute({
      tags: ['customer-statement'],
      summary: '',
      operationId: 'CREATE_CustomerStatement_for_User_MonetaryAccount',
      description:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
      responses: {
        '200': {
          description:
            'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
          content: { 'application/json': { schema: resolver(ExportStatementCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ExportStatementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:itemId',
    describeRoute({
      tags: ['customer-statement'],
      summary: '',
      operationId: 'READ_CustomerStatement_for_User_MonetaryAccount',
      description:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
      responses: {
        '200': {
          description:
            'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
          content: { 'application/json': { schema: resolver(ExportStatementReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:itemId',
    describeRoute({
      tags: ['customer-statement'],
      summary: '',
      operationId: 'DELETE_CustomerStatement_for_User_MonetaryAccount',
      description:
        'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
      responses: {
        '200': {
          description:
            'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
          content: { 'application/json': { schema: resolver(ExportStatementDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/definition',
    describeRoute({
      tags: ['definition'],
      summary: '',
      operationId: 'List_all_Definition_for_User_MonetaryAccount_PaymentAutoAllocate',
      description: 'List all the definitions in a payment auto allocate.',
      responses: {
        '200': {
          description: 'List all the definitions in a payment auto allocate.',
          content: {
            'application/json': {
              schema: resolver(type(PaymentAutoAllocateDefinitionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-auto-allocateID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment',
    describeRoute({
      tags: ['draft-payment'],
      summary: '',
      operationId: 'List_all_DraftPayment_for_User_MonetaryAccount',
      description: 'Get a listing of all DraftPayments from a given MonetaryAccount.',
      responses: {
        '200': {
          description:
            'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
          content: {
            'application/json': { schema: resolver(type(DraftPaymentListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment',
    describeRoute({
      tags: ['draft-payment'],
      summary: '',
      operationId: 'CREATE_DraftPayment_for_User_MonetaryAccount',
      description: 'Create a new DraftPayment.',
      responses: {
        '200': {
          description:
            'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
          content: { 'application/json': { schema: resolver(DraftPaymentCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', DraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:itemId',
    describeRoute({
      tags: ['draft-payment'],
      summary: '',
      operationId: 'READ_DraftPayment_for_User_MonetaryAccount',
      description: 'Get a specific DraftPayment.',
      responses: {
        '200': {
          description:
            'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
          content: { 'application/json': { schema: resolver(DraftPaymentReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:itemId',
    describeRoute({
      tags: ['draft-payment'],
      summary: '',
      operationId: 'UPDATE_DraftPayment_for_User_MonetaryAccount',
      description: 'Update a DraftPayment.',
      responses: {
        '200': {
          description:
            'A DraftPayment is like a regular Payment, but it needs to be accepted by the sending party before the actual Payment is done.',
          content: { 'application/json': { schema: resolver(DraftPaymentUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', DraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/event/:itemId',
    describeRoute({
      tags: ['event'],
      summary: '',
      operationId: 'READ_Event_for_User',
      description: 'Get a specific event for a given user.',
      responses: {
        '200': {
          description:
            "Used to view events. Events are automatically created and contain information about everything that happens to your bunq account. In the bunq app events are shown in your 'overview'. Examples of when events are created or modified: payment sent, payment received, request for payment received or connect invite received.",
          content: { 'application/json': { schema: resolver(EventReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/event',
    describeRoute({
      tags: ['event'],
      summary: '',
      operationId: 'List_all_Event_for_User',
      description:
        'Get a collection of events for a given user. You can add query the parameters monetary_account_id, status and/or display_user_event to filter the response. When monetary_account_id={id,id} is provided only events that relate to these monetary account ids are returned. When status={AWAITING_REPLY/FINALIZED} is provided the response only contains events with the status AWAITING_REPLY or FINALIZED. When display_user_event={true/false} is set to false user events are excluded from the response, when not provided user events are displayed. User events are events that are not related to a monetary account (for example: connect invites).',
      responses: {
        '200': {
          description:
            "Used to view events. Events are automatically created and contain information about everything that happens to your bunq account. In the bunq app events are shown in your 'overview'. Examples of when events are created or modified: payment sent, payment received, request for payment received or connect invite received.",
          content: { 'application/json': { schema: resolver(type(EventListingSchema).array()) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/export-annual-overview',
    describeRoute({
      tags: ['export-annual-overview'],
      summary: '',
      operationId: 'List_all_ExportAnnualOverview_for_User',
      description: 'List all the annual overviews for a user.',
      responses: {
        '200': {
          description:
            "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
          content: {
            'application/json': {
              schema: resolver(type(ExportAnnualOverviewListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/export-annual-overview',
    describeRoute({
      tags: ['export-annual-overview'],
      summary: '',
      operationId: 'CREATE_ExportAnnualOverview_for_User',
      description:
        'Create a new annual overview for a specific year. An overview can be generated only for a past year.',
      responses: {
        '200': {
          description:
            "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
          content: { 'application/json': { schema: resolver(ExportAnnualOverviewCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ExportAnnualOverviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/export-annual-overview/:itemId',
    describeRoute({
      tags: ['export-annual-overview'],
      summary: '',
      operationId: 'READ_ExportAnnualOverview_for_User',
      description: 'Get an annual overview for a user by its id.',
      responses: {
        '200': {
          description:
            "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
          content: { 'application/json': { schema: resolver(ExportAnnualOverviewReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/export-annual-overview/:itemId',
    describeRoute({
      tags: ['export-annual-overview'],
      summary: '',
      operationId: 'DELETE_ExportAnnualOverview_for_User',
      description:
        "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
      responses: {
        '200': {
          description:
            "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
          content: { 'application/json': { schema: resolver(ExportAnnualOverviewDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib',
    describeRoute({
      tags: ['export-rib'],
      summary: '',
      operationId: 'List_all_ExportRib_for_User_MonetaryAccount',
      description: 'List all the RIBs for a monetary account.',
      responses: {
        '200': {
          description: 'Used to create new and read existing RIBs of a monetary account',
          content: {
            'application/json': { schema: resolver(type(ExportRibListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib',
    describeRoute({
      tags: ['export-rib'],
      summary: '',
      operationId: 'CREATE_ExportRib_for_User_MonetaryAccount',
      description: 'Create a new RIB.',
      responses: {
        '200': {
          description: 'Used to create new and read existing RIBs of a monetary account',
          content: { 'application/json': { schema: resolver(ExportRibCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ExportRibSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:itemId',
    describeRoute({
      tags: ['export-rib'],
      summary: '',
      operationId: 'READ_ExportRib_for_User_MonetaryAccount',
      description: 'Get a RIB for a monetary account by its id.',
      responses: {
        '200': {
          description: 'Used to create new and read existing RIBs of a monetary account',
          content: { 'application/json': { schema: resolver(ExportRibReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:itemId',
    describeRoute({
      tags: ['export-rib'],
      summary: '',
      operationId: 'DELETE_ExportRib_for_User_MonetaryAccount',
      description: 'Used to create new and read existing RIBs of a monetary account',
      responses: {
        '200': {
          description: 'Used to create new and read existing RIBs of a monetary account',
          content: { 'application/json': { schema: resolver(ExportRibDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card/:itemId',
    describeRoute({
      tags: ['export-statement-card'],
      summary: '',
      operationId: 'READ_ExportStatementCard_for_User_Card',
      description:
        'Used to create new and read existing card statement exports. Statement exports can be created in either CSV or PDF file format.',
      responses: {
        '200': {
          description:
            'Used to create new and read existing card statement exports. Statement exports can be created in either CSV or PDF file format.',
          content: { 'application/json': { schema: resolver(ExportStatementCardReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card',
    describeRoute({
      tags: ['export-statement-card'],
      summary: '',
      operationId: 'List_all_ExportStatementCard_for_User_Card',
      description:
        'Used to create new and read existing card statement exports. Statement exports can be created in either CSV or PDF file format.',
      responses: {
        '200': {
          description:
            'Used to create new and read existing card statement exports. Statement exports can be created in either CSV or PDF file format.',
          content: {
            'application/json': {
              schema: resolver(type(ExportStatementCardListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-csv',
    describeRoute({
      tags: ['export-statement-card-csv'],
      summary: '',
      operationId: 'List_all_ExportStatementCardCsv_for_User_Card',
      description: 'Used to serialize ExportStatementCardCsv',
      responses: {
        '200': {
          description: 'Used to serialize ExportStatementCardCsv',
          content: {
            'application/json': {
              schema: resolver(type(ExportStatementCardCsvListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/export-statement-card-csv',
    describeRoute({
      tags: ['export-statement-card-csv'],
      summary: '',
      operationId: 'CREATE_ExportStatementCardCsv_for_User_Card',
      description: 'Used to serialize ExportStatementCardCsv',
      responses: {
        '200': {
          description: 'Used to serialize ExportStatementCardCsv',
          content: { 'application/json': { schema: resolver(ExportStatementCardCsvCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ExportStatementCardCsvSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-csv/:itemId',
    describeRoute({
      tags: ['export-statement-card-csv'],
      summary: '',
      operationId: 'READ_ExportStatementCardCsv_for_User_Card',
      description: 'Used to serialize ExportStatementCardCsv',
      responses: {
        '200': {
          description: 'Used to serialize ExportStatementCardCsv',
          content: { 'application/json': { schema: resolver(ExportStatementCardCsvReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/card/:cardID/export-statement-card-csv/:itemId',
    describeRoute({
      tags: ['export-statement-card-csv'],
      summary: '',
      operationId: 'DELETE_ExportStatementCardCsv_for_User_Card',
      description: 'Used to serialize ExportStatementCardCsv',
      responses: {
        '200': {
          description: 'Used to serialize ExportStatementCardCsv',
          content: { 'application/json': { schema: resolver(ExportStatementCardCsvDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-pdf',
    describeRoute({
      tags: ['export-statement-card-pdf'],
      summary: '',
      operationId: 'List_all_ExportStatementCardPdf_for_User_Card',
      description: 'Used to serialize ExportStatementCardPdf',
      responses: {
        '200': {
          description: 'Used to serialize ExportStatementCardPdf',
          content: {
            'application/json': {
              schema: resolver(type(ExportStatementCardPdfListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/export-statement-card-pdf',
    describeRoute({
      tags: ['export-statement-card-pdf'],
      summary: '',
      operationId: 'CREATE_ExportStatementCardPdf_for_User_Card',
      description: 'Used to serialize ExportStatementCardPdf',
      responses: {
        '200': {
          description: 'Used to serialize ExportStatementCardPdf',
          content: { 'application/json': { schema: resolver(ExportStatementCardPdfCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ExportStatementCardPdfSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-pdf/:itemId',
    describeRoute({
      tags: ['export-statement-card-pdf'],
      summary: '',
      operationId: 'READ_ExportStatementCardPdf_for_User_Card',
      description: 'Used to serialize ExportStatementCardPdf',
      responses: {
        '200': {
          description: 'Used to serialize ExportStatementCardPdf',
          content: { 'application/json': { schema: resolver(ExportStatementCardPdfReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/card/:cardID/export-statement-card-pdf/:itemId',
    describeRoute({
      tags: ['export-statement-card-pdf'],
      summary: '',
      operationId: 'DELETE_ExportStatementCardPdf_for_User_Card',
      description: 'Used to serialize ExportStatementCardPdf',
      responses: {
        '200': {
          description: 'Used to serialize ExportStatementCardPdf',
          content: { 'application/json': { schema: resolver(ExportStatementCardPdfDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/feature-announcement/:itemId',
    describeRoute({
      tags: ['feature-announcement'],
      summary: '',
      operationId: 'READ_FeatureAnnouncement_for_User',
      description: 'view for updating the feature display.',
      responses: {
        '200': {
          description: 'view for updating the feature display.',
          content: { 'application/json': { schema: resolver(FeatureAnnouncementReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/generated-cvc2',
    describeRoute({
      tags: ['generated-cvc2'],
      summary: '',
      operationId: 'List_all_GeneratedCvc2_for_User_Card',
      description: 'Get all generated CVC2 codes for a card.',
      responses: {
        '200': {
          description: 'Endpoint for generating and retrieving a new CVC2 code.',
          content: {
            'application/json': { schema: resolver(type(CardGeneratedCvc2ListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/generated-cvc2',
    describeRoute({
      tags: ['generated-cvc2'],
      summary: '',
      operationId: 'CREATE_GeneratedCvc2_for_User_Card',
      description: 'Generate a new CVC2 code for a card.',
      responses: {
        '200': {
          description: 'Endpoint for generating and retrieving a new CVC2 code.',
          content: { 'application/json': { schema: resolver(CardGeneratedCvc2CreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CardGeneratedCvc2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/card/:cardID/generated-cvc2/:itemId',
    describeRoute({
      tags: ['generated-cvc2'],
      summary: '',
      operationId: 'READ_GeneratedCvc2_for_User_Card',
      description: 'Get the details for a specific generated CVC2 code.',
      responses: {
        '200': {
          description: 'Endpoint for generating and retrieving a new CVC2 code.',
          content: { 'application/json': { schema: resolver(CardGeneratedCvc2ReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/card/:cardID/generated-cvc2/:itemId',
    describeRoute({
      tags: ['generated-cvc2'],
      summary: '',
      operationId: 'UPDATE_GeneratedCvc2_for_User_Card',
      description: 'Endpoint for generating and retrieving a new CVC2 code.',
      responses: {
        '200': {
          description: 'Endpoint for generating and retrieving a new CVC2 code.',
          content: { 'application/json': { schema: resolver(CardGeneratedCvc2UpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CardGeneratedCvc2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction',
    describeRoute({
      tags: ['ideal-merchant-transaction'],
      summary: '',
      operationId: 'List_all_IdealMerchantTransaction_for_User_MonetaryAccount',
      description: 'View for requesting iDEAL transactions and polling their status.',
      responses: {
        '200': {
          description: 'View for requesting iDEAL transactions and polling their status.',
          content: {
            'application/json': {
              schema: resolver(type(IdealMerchantTransactionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction',
    describeRoute({
      tags: ['ideal-merchant-transaction'],
      summary: '',
      operationId: 'CREATE_IdealMerchantTransaction_for_User_MonetaryAccount',
      description: 'View for requesting iDEAL transactions and polling their status.',
      responses: {
        '200': {
          description: 'View for requesting iDEAL transactions and polling their status.',
          content: {
            'application/json': { schema: resolver(IdealMerchantTransactionCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', IdealMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:itemId',
    describeRoute({
      tags: ['ideal-merchant-transaction'],
      summary: '',
      operationId: 'READ_IdealMerchantTransaction_for_User_MonetaryAccount',
      description: 'View for requesting iDEAL transactions and polling their status.',
      responses: {
        '200': {
          description: 'View for requesting iDEAL transactions and polling their status.',
          content: { 'application/json': { schema: resolver(IdealMerchantTransactionReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/insight-preference-date',
    describeRoute({
      tags: ['insight-preference-date'],
      summary: '',
      operationId: 'List_all_InsightPreferenceDate_for_User',
      description: 'Used to allow users to set insight/budget preferences.',
      responses: {
        '200': {
          description: 'Used to allow users to set insight/budget preferences.',
          content: {
            'application/json': {
              schema: resolver(type(InsightPreferenceDateListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/insights',
    describeRoute({
      tags: ['insights'],
      summary: '',
      operationId: 'List_all_Insights_for_User',
      description: 'Used to get insights about transactions between given time range.',
      responses: {
        '200': {
          description: 'Used to get insights about transactions between given time range.',
          content: { 'application/json': { schema: resolver(type(InsightListingSchema).array()) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/insights-search',
    describeRoute({
      tags: ['insights-search'],
      summary: '',
      operationId: 'List_all_InsightsSearch_for_User',
      description: 'Used to get events based on time and insight category.',
      responses: {
        '200': {
          description: 'Used to get events based on time and insight category.',
          content: {
            'application/json': { schema: resolver(type(InsightEventListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/instance',
    describeRoute({
      tags: ['instance'],
      summary: '',
      operationId: 'List_all_Instance_for_User_MonetaryAccount_PaymentAutoAllocate',
      description: 'List all the times a users payment was automatically allocated.',
      responses: {
        '200': {
          description: 'List all the times a users payment was automatically allocated.',
          content: {
            'application/json': {
              schema: resolver(type(PaymentAutoAllocateInstanceListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-auto-allocateID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/instance/:itemId',
    describeRoute({
      tags: ['instance'],
      summary: '',
      operationId: 'READ_Instance_for_User_MonetaryAccount_PaymentAutoAllocate',
      description: 'List all the times a users payment was automatically allocated.',
      responses: {
        '200': {
          description: 'List all the times a users payment was automatically allocated.',
          content: {
            'application/json': { schema: resolver(PaymentAutoAllocateInstanceReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-auto-allocateID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/invoice',
    describeRoute({
      tags: ['invoice'],
      summary: '',
      operationId: 'List_all_Invoice_for_User_MonetaryAccount',
      description: 'Used to view a bunq invoice.',
      responses: {
        '200': {
          description: 'Used to view a bunq invoice.',
          content: { 'application/json': { schema: resolver(type(InvoiceListingSchema).array()) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/invoice/:itemId',
    describeRoute({
      tags: ['invoice'],
      summary: '',
      operationId: 'READ_Invoice_for_User_MonetaryAccount',
      description: 'Used to view a bunq invoice.',
      responses: {
        '200': {
          description: 'Used to view a bunq invoice.',
          content: { 'application/json': { schema: resolver(InvoiceReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice',
    describeRoute({
      tags: ['invoice'],
      summary: '',
      operationId: 'List_all_Invoice_for_User',
      description: 'Used to list bunq invoices by user.',
      responses: {
        '200': {
          description: 'Used to list bunq invoices by user.',
          content: {
            'application/json': { schema: resolver(type(InvoiceByUserListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice/:itemId',
    describeRoute({
      tags: ['invoice'],
      summary: '',
      operationId: 'READ_Invoice_for_User',
      description: 'Used to list bunq invoices by user.',
      responses: {
        '200': {
          description: 'Used to list bunq invoices by user.',
          content: { 'application/json': { schema: resolver(InvoiceByUserReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice/:invoiceID/invoice-export/:itemId',
    describeRoute({
      tags: ['invoice-export'],
      summary: '',
      operationId: 'READ_InvoiceExport_for_User_Invoice',
      description: 'Get a PDF export of an invoice.',
      responses: {
        '200': {
          description: 'Get a PDF export of an invoice.',
          content: { 'application/json': { schema: resolver(InvoiceExportPdfReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoiceID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/invoice/:invoiceID/invoice-export/:itemId',
    describeRoute({
      tags: ['invoice-export'],
      summary: '',
      operationId: 'UPDATE_InvoiceExport_for_User_Invoice',
      description: 'Get a PDF export of an invoice.',
      responses: {
        '200': {
          description: 'Get a PDF export of an invoice.',
          content: { 'application/json': { schema: resolver(InvoiceExportPdfUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoiceID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', InvoiceExportPdfSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/invoice/:invoiceID/invoice-export/:itemId',
    describeRoute({
      tags: ['invoice-export'],
      summary: '',
      operationId: 'DELETE_InvoiceExport_for_User_Invoice',
      description: 'Get a PDF export of an invoice.',
      responses: {
        '200': {
          description: 'Get a PDF export of an invoice.',
          content: { 'application/json': { schema: resolver(InvoiceExportPdfDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoiceID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/invoice/:invoiceID/invoice-export',
    describeRoute({
      tags: ['invoice-export'],
      summary: '',
      operationId: 'CREATE_InvoiceExport_for_User_Invoice',
      description: 'Get a PDF export of an invoice.',
      responses: {
        '200': {
          description: 'Get a PDF export of an invoice.',
          content: { 'application/json': { schema: resolver(InvoiceExportPdfCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoiceID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', InvoiceExportPdfSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip/:itemId',
    describeRoute({
      tags: ['ip'],
      summary: '',
      operationId: 'READ_Ip_for_User_CredentialPasswordIp',
      description:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
      responses: {
        '200': {
          description:
            'Manage the IPs which may be used for a credential of a user for server authentication.',
          content: { 'application/json': { schema: resolver(PermittedIpReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'credential-password-ipID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip/:itemId',
    describeRoute({
      tags: ['ip'],
      summary: '',
      operationId: 'UPDATE_Ip_for_User_CredentialPasswordIp',
      description:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
      responses: {
        '200': {
          description:
            'Manage the IPs which may be used for a credential of a user for server authentication.',
          content: { 'application/json': { schema: resolver(PermittedIpUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'credential-password-ipID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PermittedIpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip',
    describeRoute({
      tags: ['ip'],
      summary: '',
      operationId: 'List_all_Ip_for_User_CredentialPasswordIp',
      description:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
      responses: {
        '200': {
          description:
            'Manage the IPs which may be used for a credential of a user for server authentication.',
          content: {
            'application/json': { schema: resolver(type(PermittedIpListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'credential-password-ipID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip',
    describeRoute({
      tags: ['ip'],
      summary: '',
      operationId: 'CREATE_Ip_for_User_CredentialPasswordIp',
      description:
        'Manage the IPs which may be used for a credential of a user for server authentication.',
      responses: {
        '200': {
          description:
            'Manage the IPs which may be used for a credential of a user for server authentication.',
          content: { 'application/json': { schema: resolver(PermittedIpCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'credential-password-ipID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PermittedIpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/legal-name',
    describeRoute({
      tags: ['legal-name'],
      summary: '',
      operationId: 'List_all_LegalName_for_User',
      description: 'Endpoint for getting available legal names that can be used by the user.',
      responses: {
        '200': {
          description: 'Endpoint for getting available legal names that can be used by the user.',
          content: {
            'application/json': { schema: resolver(type(UserLegalNameListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/limit',
    describeRoute({
      tags: ['limit'],
      summary: '',
      operationId: 'List_all_Limit_for_User',
      description: 'Get all limits for the authenticated user.',
      responses: {
        '200': {
          description: 'Show the limits for the authenticated user.',
          content: {
            'application/json': { schema: resolver(type(CustomerLimitListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:itemId',
    describeRoute({
      tags: ['mastercard-action'],
      summary: '',
      operationId: 'READ_MastercardAction_for_User_MonetaryAccount',
      description: 'MasterCard transaction view.',
      responses: {
        '200': {
          description: 'MasterCard transaction view.',
          content: { 'application/json': { schema: resolver(MasterCardActionReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action',
    describeRoute({
      tags: ['mastercard-action'],
      summary: '',
      operationId: 'List_all_MastercardAction_for_User_MonetaryAccount',
      description: 'MasterCard transaction view.',
      responses: {
        '200': {
          description: 'MasterCard transaction view.',
          content: {
            'application/json': { schema: resolver(type(MasterCardActionListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:itemId',
    describeRoute({
      tags: ['monetary-account'],
      summary: '',
      operationId: 'READ_MonetaryAccount_for_User',
      description: 'Get a specific MonetaryAccount.',
      responses: {
        '200': {
          description:
            'Used to show the MonetaryAccounts that you can access. Currently the only MonetaryAccount type is MonetaryAccountBank. See also: monetary-account-bank.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/2/page/callbacks">dedicated callbacks page</a>.',
          content: { 'application/json': { schema: resolver(MonetaryAccountReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account',
    describeRoute({
      tags: ['monetary-account'],
      summary: '',
      operationId: 'List_all_MonetaryAccount_for_User',
      description: 'Get a collection of all your MonetaryAccounts.',
      responses: {
        '200': {
          description:
            'Used to show the MonetaryAccounts that you can access. Currently the only MonetaryAccount type is MonetaryAccountBank. See also: monetary-account-bank.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/2/page/callbacks">dedicated callbacks page</a>.',
          content: {
            'application/json': { schema: resolver(type(MonetaryAccountListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-bank',
    describeRoute({
      tags: ['monetary-account-bank'],
      summary: '',
      operationId: 'List_all_MonetaryAccountBank_for_User',
      description: 'Gets a listing of all MonetaryAccountBanks of a given user.',
      responses: {
        '200': {
          description:
            'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
          content: {
            'application/json': {
              schema: resolver(type(MonetaryAccountBankListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-bank',
    describeRoute({
      tags: ['monetary-account-bank'],
      summary: '',
      operationId: 'CREATE_MonetaryAccountBank_for_User',
      description: 'Create new MonetaryAccountBank.',
      responses: {
        '200': {
          description:
            'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
          content: { 'application/json': { schema: resolver(MonetaryAccountBankCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountBankSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-bank/:itemId',
    describeRoute({
      tags: ['monetary-account-bank'],
      summary: '',
      operationId: 'READ_MonetaryAccountBank_for_User',
      description: 'Get a specific MonetaryAccountBank.',
      responses: {
        '200': {
          description:
            'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
          content: { 'application/json': { schema: resolver(MonetaryAccountBankReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-bank/:itemId',
    describeRoute({
      tags: ['monetary-account-bank'],
      summary: '',
      operationId: 'UPDATE_MonetaryAccountBank_for_User',
      description: 'Update a specific existing MonetaryAccountBank.',
      responses: {
        '200': {
          description:
            'With MonetaryAccountBank you can create a new bank account, retrieve information regarding your existing MonetaryAccountBanks and update specific fields of an existing MonetaryAccountBank. Examples of fields that can be updated are the description, the daily limit and the avatar of the account.<br/><br/>Notification filters can be set on a monetary account level to receive callbacks. For more information check the <a href="/api/1/page/callbacks">dedicated callbacks page</a>.',
          content: { 'application/json': { schema: resolver(MonetaryAccountBankUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountBankSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-card/:itemId',
    describeRoute({
      tags: ['monetary-account-card'],
      summary: '',
      operationId: 'READ_MonetaryAccountCard_for_User',
      description: 'Get a specific MonetaryAccountCard.',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MonetaryAccountCardReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-card/:itemId',
    describeRoute({
      tags: ['monetary-account-card'],
      summary: '',
      operationId: 'UPDATE_MonetaryAccountCard_for_User',
      description: 'Update a specific existing MonetaryAccountCard.',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MonetaryAccountCardUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountCardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-card',
    describeRoute({
      tags: ['monetary-account-card'],
      summary: '',
      operationId: 'List_all_MonetaryAccountCard_for_User',
      description: 'Gets a listing of all MonetaryAccountCard of a given user.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(type(MonetaryAccountCardListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external',
    describeRoute({
      tags: ['monetary-account-external'],
      summary: '',
      operationId: 'List_all_MonetaryAccountExternal_for_User',
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      responses: {
        '200': {
          description:
            'Endpoint for managing monetary accounts which are connected to external services.',
          content: {
            'application/json': {
              schema: resolver(type(MonetaryAccountExternalListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-external',
    describeRoute({
      tags: ['monetary-account-external'],
      summary: '',
      operationId: 'CREATE_MonetaryAccountExternal_for_User',
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      responses: {
        '200': {
          description:
            'Endpoint for managing monetary accounts which are connected to external services.',
          content: {
            'application/json': { schema: resolver(MonetaryAccountExternalCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountExternalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external/:itemId',
    describeRoute({
      tags: ['monetary-account-external'],
      summary: '',
      operationId: 'READ_MonetaryAccountExternal_for_User',
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      responses: {
        '200': {
          description:
            'Endpoint for managing monetary accounts which are connected to external services.',
          content: { 'application/json': { schema: resolver(MonetaryAccountExternalReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-external/:itemId',
    describeRoute({
      tags: ['monetary-account-external'],
      summary: '',
      operationId: 'UPDATE_MonetaryAccountExternal_for_User',
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      responses: {
        '200': {
          description:
            'Endpoint for managing monetary accounts which are connected to external services.',
          content: {
            'application/json': { schema: resolver(MonetaryAccountExternalUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountExternalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external-savings',
    describeRoute({
      tags: ['monetary-account-external-savings'],
      summary: '',
      operationId: 'List_all_MonetaryAccountExternalSavings_for_User',
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      responses: {
        '200': {
          description:
            'Endpoint for managing monetary account savings which are connected to external services.',
          content: {
            'application/json': {
              schema: resolver(type(MonetaryAccountExternalSavingsListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-external-savings',
    describeRoute({
      tags: ['monetary-account-external-savings'],
      summary: '',
      operationId: 'CREATE_MonetaryAccountExternalSavings_for_User',
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      responses: {
        '200': {
          description:
            'Endpoint for managing monetary account savings which are connected to external services.',
          content: {
            'application/json': { schema: resolver(MonetaryAccountExternalSavingsCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountExternalSavingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-external-savings/:itemId',
    describeRoute({
      tags: ['monetary-account-external-savings'],
      summary: '',
      operationId: 'READ_MonetaryAccountExternalSavings_for_User',
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      responses: {
        '200': {
          description:
            'Endpoint for managing monetary account savings which are connected to external services.',
          content: {
            'application/json': { schema: resolver(MonetaryAccountExternalSavingsReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-external-savings/:itemId',
    describeRoute({
      tags: ['monetary-account-external-savings'],
      summary: '',
      operationId: 'UPDATE_MonetaryAccountExternalSavings_for_User',
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      responses: {
        '200': {
          description:
            'Endpoint for managing monetary account savings which are connected to external services.',
          content: {
            'application/json': { schema: resolver(MonetaryAccountExternalSavingsUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountExternalSavingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-joint',
    describeRoute({
      tags: ['monetary-account-joint'],
      summary: '',
      operationId: 'List_all_MonetaryAccountJoint_for_User',
      description: 'The endpoint for joint monetary accounts.',
      responses: {
        '200': {
          description: 'The endpoint for joint monetary accounts.',
          content: {
            'application/json': {
              schema: resolver(type(MonetaryAccountJointListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-joint',
    describeRoute({
      tags: ['monetary-account-joint'],
      summary: '',
      operationId: 'CREATE_MonetaryAccountJoint_for_User',
      description: 'The endpoint for joint monetary accounts.',
      responses: {
        '200': {
          description: 'The endpoint for joint monetary accounts.',
          content: { 'application/json': { schema: resolver(MonetaryAccountJointCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountJointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-joint/:itemId',
    describeRoute({
      tags: ['monetary-account-joint'],
      summary: '',
      operationId: 'READ_MonetaryAccountJoint_for_User',
      description: 'The endpoint for joint monetary accounts.',
      responses: {
        '200': {
          description: 'The endpoint for joint monetary accounts.',
          content: { 'application/json': { schema: resolver(MonetaryAccountJointReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-joint/:itemId',
    describeRoute({
      tags: ['monetary-account-joint'],
      summary: '',
      operationId: 'UPDATE_MonetaryAccountJoint_for_User',
      description: 'The endpoint for joint monetary accounts.',
      responses: {
        '200': {
          description: 'The endpoint for joint monetary accounts.',
          content: { 'application/json': { schema: resolver(MonetaryAccountJointUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountJointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-savings',
    describeRoute({
      tags: ['monetary-account-savings'],
      summary: '',
      operationId: 'List_all_MonetaryAccountSavings_for_User',
      description: 'Gets a listing of all MonetaryAccountSavingss of a given user.',
      responses: {
        '200': {
          description: 'With MonetaryAccountSavings you can create a new savings account.',
          content: {
            'application/json': {
              schema: resolver(type(MonetaryAccountSavingsListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account-savings',
    describeRoute({
      tags: ['monetary-account-savings'],
      summary: '',
      operationId: 'CREATE_MonetaryAccountSavings_for_User',
      description: 'Create new MonetaryAccountSavings.',
      responses: {
        '200': {
          description: 'With MonetaryAccountSavings you can create a new savings account.',
          content: { 'application/json': { schema: resolver(MonetaryAccountSavingsCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountSavingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account-savings/:itemId',
    describeRoute({
      tags: ['monetary-account-savings'],
      summary: '',
      operationId: 'READ_MonetaryAccountSavings_for_User',
      description: 'Get a specific MonetaryAccountSavings.',
      responses: {
        '200': {
          description: 'With MonetaryAccountSavings you can create a new savings account.',
          content: { 'application/json': { schema: resolver(MonetaryAccountSavingsReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account-savings/:itemId',
    describeRoute({
      tags: ['monetary-account-savings'],
      summary: '',
      operationId: 'UPDATE_MonetaryAccountSavings_for_User',
      description: 'Update a specific existing MonetaryAccountSavings.',
      responses: {
        '200': {
          description: 'With MonetaryAccountSavings you can create a new savings account.',
          content: { 'application/json': { schema: resolver(MonetaryAccountSavingsUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', MonetaryAccountSavingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentAdyenCardTransactionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adyen-card-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentAdyenCardTransactionCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adyen-card-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentAdyenCardTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentAdyenCardTransactionReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adyen-card-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentAdyenCardTransactionUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adyen-card-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentAdyenCardTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentAdyenCardTransactionDeleteSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adyen-card-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_SwitchServicePayment',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema,
                ).array(),
              ),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(
                NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema,
              ),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_SwitchServicePayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(
                NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema,
              ),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(
                NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema,
              ),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResult',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentBunqMeFundraiserResultListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResult',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentBunqMeFundraiserResultCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentBunqMeFundraiserResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResult',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentBunqMeFundraiserResultReadSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResult',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentBunqMeFundraiserResultUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentBunqMeFundraiserResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResult',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentBunqMeFundraiserResultDeleteSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_DraftPayment',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentDraftPaymentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_DraftPayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentDraftPaymentCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_DraftPayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentDraftPaymentReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_DraftPayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentDraftPaymentUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_DraftPayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentDraftPaymentDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransaction',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentIdealMerchantTransactionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentIdealMerchantTransactionCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentIdealMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentIdealMerchantTransactionReadSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentIdealMerchantTransactionUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentIdealMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentIdealMerchantTransactionDeleteSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_MastercardAction',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentMasterCardActionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_MastercardAction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentMasterCardActionCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentMasterCardActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_MastercardAction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentMasterCardActionReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_MastercardAction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentMasterCardActionUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentMasterCardActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_MastercardAction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentMasterCardActionDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId:
        'List_all_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(
                type(NoteAttachmentOpenBankingMerchantTransactionListingSchema).array(),
              ),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentOpenBankingMerchantTransactionCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentOpenBankingMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentOpenBankingMerchantTransactionReadSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentOpenBankingMerchantTransactionUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentOpenBankingMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentOpenBankingMerchantTransactionDeleteSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_PaymentBatch',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentPaymentBatchListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentPaymentBatchCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentPaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_PaymentBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentPaymentBatchReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentPaymentBatchUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentPaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentPaymentBatchDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_PaymentDelayed',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentPaymentDelayedListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayed',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentPaymentDelayedCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentPaymentDelayedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_PaymentDelayed',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentPaymentDelayedReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayed',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentPaymentDelayedUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentPaymentDelayedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayed',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentPaymentDelayedDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_Payment',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentPaymentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_Payment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: { 'application/json': { schema: resolver(NoteAttachmentPaymentCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_Payment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: { 'application/json': { schema: resolver(NoteAttachmentPaymentReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_Payment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: { 'application/json': { schema: resolver(NoteAttachmentPaymentUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_Payment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: { 'application/json': { schema: resolver(NoteAttachmentPaymentDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatch',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentRequestInquiryBatchListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestInquiryBatchCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentRequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestInquiryBatchReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestInquiryBatchUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentRequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestInquiryBatchDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiry',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentRequestInquiryListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiry',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestInquiryCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentRequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_RequestInquiry',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestInquiryReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiry',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestInquiryUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentRequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_RequestInquiry',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestInquiryDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_RequestResponse',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentRequestResponseListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_RequestResponse',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestResponseCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_RequestResponse',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestResponseReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestResponse',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestResponseUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_RequestResponse',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentRequestResponseDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentScheduleInstanceListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentScheduleInstanceCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentScheduleInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentScheduleInstanceReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentScheduleInstanceUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentScheduleInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentScheduleInstanceDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatch',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentSchedulePaymentBatchListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentSchedulePaymentBatchCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentSchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentSchedulePaymentBatchReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentSchedulePaymentBatchUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentSchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatch',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentSchedulePaymentBatchDeleteSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePayment',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentSchedulePaymentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_SchedulePayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentSchedulePaymentCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentSchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_SchedulePayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentSchedulePaymentReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_SchedulePayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentSchedulePaymentUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentSchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_SchedulePayment',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentSchedulePaymentDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      description: 'Manage the notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes for a scheduled request.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentScheduleRequestBatchListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      description: 'Used to manage attachment notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes for a scheduled request.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentScheduleRequestBatchCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentScheduleRequestBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      description: 'Used to manage attachment notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentScheduleRequestBatchReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      description: 'Used to manage attachment notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes for a scheduled request.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentScheduleRequestBatchUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentScheduleRequestBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      description: 'Used to manage attachment notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes for a scheduled request.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentScheduleRequestBatchDeleteSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiry',
      description: 'Manage the notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes for a scheduled request.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentScheduleRequestListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiry',
      description: 'Used to manage attachment notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentScheduleRequestCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiry',
      description: 'Used to manage attachment notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentScheduleRequestReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiry',
      description: 'Used to manage attachment notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentScheduleRequestUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiry',
      description: 'Used to manage attachment notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentScheduleRequestDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransaction',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentSofortMerchantTransactionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentSofortMerchantTransactionCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentSofortMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentSofortMerchantTransactionReadSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentSofortMerchantTransactionUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentSofortMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransaction',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(NoteAttachmentSofortMerchantTransactionDeleteSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteAttachmentWhitelistResultListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentWhitelistResultCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentWhitelistResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentWhitelistResultReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentWhitelistResultUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteAttachmentWhitelistResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    describeRoute({
      tags: ['note-attachment'],
      summary: '',
      operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      description: 'Used to manage attachment notes.',
      responses: {
        '200': {
          description: 'Used to manage attachment notes.',
          content: {
            'application/json': { schema: resolver(NoteAttachmentWhitelistResultDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_AdyenCardTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextAdyenCardTransactionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adyen-card-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_AdyenCardTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextAdyenCardTransactionCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adyen-card-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextAdyenCardTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_AdyenCardTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextAdyenCardTransactionReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adyen-card-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_AdyenCardTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextAdyenCardTransactionUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adyen-card-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextAdyenCardTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_AdyenCardTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextAdyenCardTransactionDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'adyen-card-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_SwitchServicePayment',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(
                type(NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema).array(),
              ),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_SwitchServicePayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_SwitchServicePayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_SwitchServicePayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_SwitchServicePayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResult',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextBunqMeFundraiserResultListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResult',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextBunqMeFundraiserResultCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextBunqMeFundraiserResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResult',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextBunqMeFundraiserResultReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResult',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextBunqMeFundraiserResultUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextBunqMeFundraiserResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResult',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextBunqMeFundraiserResultDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_DraftPayment',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextDraftPaymentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_DraftPayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextDraftPaymentCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_DraftPayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextDraftPaymentReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_DraftPayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextDraftPaymentUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_DraftPayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextDraftPaymentDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_IdealMerchantTransaction',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextIdealMerchantTransactionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_IdealMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextIdealMerchantTransactionCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextIdealMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_IdealMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextIdealMerchantTransactionReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_IdealMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextIdealMerchantTransactionUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextIdealMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_IdealMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextIdealMerchantTransactionDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_MastercardAction',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextMasterCardActionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_MastercardAction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextMasterCardActionCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextMasterCardActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_MastercardAction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextMasterCardActionReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_MastercardAction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextMasterCardActionUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextMasterCardActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_MastercardAction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextMasterCardActionDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextOpenBankingMerchantTransactionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(NoteTextOpenBankingMerchantTransactionCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextOpenBankingMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(NoteTextOpenBankingMerchantTransactionReadSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(NoteTextOpenBankingMerchantTransactionUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextOpenBankingMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(NoteTextOpenBankingMerchantTransactionDeleteSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'open-banking-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_PaymentBatch',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextPaymentBatchListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_PaymentBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentBatchCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextPaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_PaymentBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentBatchReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_PaymentBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentBatchUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextPaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_PaymentBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentBatchDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_PaymentDelayed',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextPaymentDelayedListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_PaymentDelayed',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentDelayedCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextPaymentDelayedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_PaymentDelayed',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentDelayedReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_PaymentDelayed',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentDelayedUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextPaymentDelayedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_PaymentDelayed',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentDelayedDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-delayedID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_Payment',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(type(NoteTextPaymentListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_Payment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_Payment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_Payment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_Payment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextPaymentDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_RequestInquiryBatch',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextRequestInquiryBatchListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_RequestInquiryBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextRequestInquiryBatchCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextRequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_RequestInquiryBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextRequestInquiryBatchReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_RequestInquiryBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextRequestInquiryBatchUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextRequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_RequestInquiryBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextRequestInquiryBatchDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_RequestInquiry',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextRequestInquiryListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_RequestInquiry',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextRequestInquiryCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextRequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_RequestInquiry',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextRequestInquiryReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_RequestInquiry',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextRequestInquiryUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextRequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_RequestInquiry',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextRequestInquiryDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_RequestResponse',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextRequestResponseListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_RequestResponse',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextRequestResponseCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_RequestResponse',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextRequestResponseReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_RequestResponse',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextRequestResponseUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_RequestResponse',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextRequestResponseDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextScheduleInstanceListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextScheduleInstanceCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextScheduleInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextScheduleInstanceReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextScheduleInstanceUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextScheduleInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextScheduleInstanceDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_SchedulePaymentBatch',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextSchedulePaymentBatchListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSchedulePaymentBatchCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextSchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_SchedulePaymentBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSchedulePaymentBatchReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSchedulePaymentBatchUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextSchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatch',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSchedulePaymentBatchDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_SchedulePayment',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextSchedulePaymentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_SchedulePayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSchedulePaymentCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextSchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_SchedulePayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextSchedulePaymentReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_SchedulePayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSchedulePaymentUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextSchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_SchedulePayment',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSchedulePaymentDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      description: 'Manage the notes for a given schedule request.',
      responses: {
        '200': {
          description: 'Used to manage text notes for a scheduled request.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextScheduleRequestBatchListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      description: 'Used to manage text notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage text notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteTextScheduleRequestBatchCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextScheduleRequestBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      description: 'Used to manage text notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage text notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteTextScheduleRequestBatchReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      description: 'Used to manage text notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage text notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteTextScheduleRequestBatchUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextScheduleRequestBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      description: 'Used to manage text notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage text notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteTextScheduleRequestBatchDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiry',
      description: 'Manage the notes for a given schedule request.',
      responses: {
        '200': {
          description: 'Used to manage text notes for a scheduled request.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextScheduleRequestListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiry',
      description: 'Used to manage text notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage text notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteTextScheduleRequestCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiry',
      description: 'Used to manage text notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage text notes for a scheduled request.',
          content: { 'application/json': { schema: resolver(NoteTextScheduleRequestReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiry',
      description: 'Used to manage text notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage text notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteTextScheduleRequestUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiry',
      description: 'Used to manage text notes for a scheduled request.',
      responses: {
        '200': {
          description: 'Used to manage text notes for a scheduled request.',
          content: {
            'application/json': { schema: resolver(NoteTextScheduleRequestDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_SofortMerchantTransaction',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextSofortMerchantTransactionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_SofortMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSofortMerchantTransactionCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextSofortMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_SofortMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSofortMerchantTransactionReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_SofortMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSofortMerchantTransactionUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextSofortMerchantTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_SofortMerchantTransaction',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextSofortMerchantTransactionDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'List_all_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      description: 'Manage the notes for a given user.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': {
              schema: resolver(type(NoteTextWhitelistResultListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'CREATE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextWhitelistResultCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextWhitelistResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'READ_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: { 'application/json': { schema: resolver(NoteTextWhitelistResultReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextWhitelistResultUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NoteTextWhitelistResultSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    describeRoute({
      tags: ['note-text'],
      summary: '',
      operationId: 'DELETE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      description: 'Used to manage text notes.',
      responses: {
        '200': {
          description: 'Used to manage text notes.',
          content: {
            'application/json': { schema: resolver(NoteTextWhitelistResultDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-email',
    describeRoute({
      tags: ['notification-filter-email'],
      summary: '',
      operationId: 'List_all_NotificationFilterEmail_for_User',
      description: 'Manage the email notification filters for a user.',
      responses: {
        '200': {
          description: 'Manage the email notification filters for a user.',
          content: {
            'application/json': {
              schema: resolver(type(NotificationFilterEmailListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-email',
    describeRoute({
      tags: ['notification-filter-email'],
      summary: '',
      operationId: 'CREATE_NotificationFilterEmail_for_User',
      description: 'Manage the email notification filters for a user.',
      responses: {
        '200': {
          description: 'Manage the email notification filters for a user.',
          content: {
            'application/json': { schema: resolver(NotificationFilterEmailCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NotificationFilterEmailSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-failure',
    describeRoute({
      tags: ['notification-filter-failure'],
      summary: '',
      operationId: 'List_all_NotificationFilterFailure_for_User',
      description: 'Manage the url notification filters for a user.',
      responses: {
        '200': {
          description: 'Manage the url notification filters for a user.',
          content: {
            'application/json': {
              schema: resolver(type(NotificationFilterFailureListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-failure',
    describeRoute({
      tags: ['notification-filter-failure'],
      summary: '',
      operationId: 'CREATE_NotificationFilterFailure_for_User',
      description: 'Manage the url notification filters for a user.',
      responses: {
        '200': {
          description: 'Manage the url notification filters for a user.',
          content: {
            'application/json': { schema: resolver(NotificationFilterFailureCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NotificationFilterFailureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-push',
    describeRoute({
      tags: ['notification-filter-push'],
      summary: '',
      operationId: 'List_all_NotificationFilterPush_for_User',
      description: 'Manage the push notification filters for a user.',
      responses: {
        '200': {
          description: 'Manage the push notification filters for a user.',
          content: {
            'application/json': {
              schema: resolver(type(NotificationFilterPushListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-push',
    describeRoute({
      tags: ['notification-filter-push'],
      summary: '',
      operationId: 'CREATE_NotificationFilterPush_for_User',
      description: 'Manage the push notification filters for a user.',
      responses: {
        '200': {
          description: 'Manage the push notification filters for a user.',
          content: { 'application/json': { schema: resolver(NotificationFilterPushCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NotificationFilterPushSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/notification-filter-url',
    describeRoute({
      tags: ['notification-filter-url'],
      summary: '',
      operationId: 'List_all_NotificationFilterUrl_for_User',
      description: 'Manage the url notification filters for a user.',
      responses: {
        '200': {
          description: 'Manage the url notification filters for a user.',
          content: {
            'application/json': {
              schema: resolver(type(NotificationFilterUrlListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/notification-filter-url',
    describeRoute({
      tags: ['notification-filter-url'],
      summary: '',
      operationId: 'CREATE_NotificationFilterUrl_for_User',
      description: 'Manage the url notification filters for a user.',
      responses: {
        '200': {
          description: 'Manage the url notification filters for a user.',
          content: { 'application/json': { schema: resolver(NotificationFilterUrlCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NotificationFilterUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/notification-filter-url',
    describeRoute({
      tags: ['notification-filter-url'],
      summary: '',
      operationId: 'List_all_NotificationFilterUrl_for_User_MonetaryAccount',
      description: 'Manage the url notification filters for a user.',
      responses: {
        '200': {
          description: 'Manage the url notification filters for a user.',
          content: {
            'application/json': {
              schema: resolver(type(NotificationFilterUrlMonetaryAccountListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/notification-filter-url',
    describeRoute({
      tags: ['notification-filter-url'],
      summary: '',
      operationId: 'CREATE_NotificationFilterUrl_for_User_MonetaryAccount',
      description: 'Manage the url notification filters for a user.',
      responses: {
        '200': {
          description: 'Manage the url notification filters for a user.',
          content: {
            'application/json': {
              schema: resolver(NotificationFilterUrlMonetaryAccountCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', NotificationFilterUrlMonetaryAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client/:itemId',
    describeRoute({
      tags: ['oauth-client'],
      summary: '',
      operationId: 'READ_OauthClient_for_User',
      description: 'Used for managing OAuth Clients.',
      responses: {
        '200': {
          description: 'Used for managing OAuth Clients.',
          content: { 'application/json': { schema: resolver(OauthClientReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/oauth-client/:itemId',
    describeRoute({
      tags: ['oauth-client'],
      summary: '',
      operationId: 'UPDATE_OauthClient_for_User',
      description: 'Used for managing OAuth Clients.',
      responses: {
        '200': {
          description: 'Used for managing OAuth Clients.',
          content: { 'application/json': { schema: resolver(OauthClientUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/oauth-client',
    describeRoute({
      tags: ['oauth-client'],
      summary: '',
      operationId: 'List_all_OauthClient_for_User',
      description: 'Used for managing OAuth Clients.',
      responses: {
        '200': {
          description: 'Used for managing OAuth Clients.',
          content: {
            'application/json': { schema: resolver(type(OauthClientListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/oauth-client',
    describeRoute({
      tags: ['oauth-client'],
      summary: '',
      operationId: 'CREATE_OauthClient_for_User',
      description: 'Used for managing OAuth Clients.',
      responses: {
        '200': {
          description: 'Used for managing OAuth Clients.',
          content: { 'application/json': { schema: resolver(OauthClientCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment',
    describeRoute({
      tags: ['payment'],
      summary: '',
      operationId: 'List_all_Payment_for_User_MonetaryAccount',
      description:
        'Get a listing of all Payments performed on a given MonetaryAccount (incoming and outgoing).',
      responses: {
        '200': {
          description:
            'Using Payment, you can send payments to bunq and non-bunq users from your bunq MonetaryAccounts. This can be done using bunq Aliases or IBAN Aliases. When transferring money to other bunq MonetaryAccounts you can also refer to Attachments. These will be received by the counter-party as part of the Payment. You can also retrieve a single Payment or all executed Payments of a specific monetary account.',
          content: { 'application/json': { schema: resolver(type(PaymentListingSchema).array()) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment',
    describeRoute({
      tags: ['payment'],
      summary: '',
      operationId: 'CREATE_Payment_for_User_MonetaryAccount',
      description: 'Create a new Payment.',
      responses: {
        '200': {
          description:
            'Using Payment, you can send payments to bunq and non-bunq users from your bunq MonetaryAccounts. This can be done using bunq Aliases or IBAN Aliases. When transferring money to other bunq MonetaryAccounts you can also refer to Attachments. These will be received by the counter-party as part of the Payment. You can also retrieve a single Payment or all executed Payments of a specific monetary account.',
          content: { 'application/json': { schema: resolver(PaymentCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:itemId',
    describeRoute({
      tags: ['payment'],
      summary: '',
      operationId: 'READ_Payment_for_User_MonetaryAccount',
      description: 'Get a specific previous Payment.',
      responses: {
        '200': {
          description:
            'Using Payment, you can send payments to bunq and non-bunq users from your bunq MonetaryAccounts. This can be done using bunq Aliases or IBAN Aliases. When transferring money to other bunq MonetaryAccounts you can also refer to Attachments. These will be received by the counter-party as part of the Payment. You can also retrieve a single Payment or all executed Payments of a specific monetary account.',
          content: { 'application/json': { schema: resolver(PaymentReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/payment',
    describeRoute({
      tags: ['payment'],
      summary: '',
      operationId: 'List_all_Payment_for_User_MonetaryAccount_MastercardAction',
      description: 'MasterCard transaction view.',
      responses: {
        '200': {
          description: 'MasterCard transaction view.',
          content: {
            'application/json': { schema: resolver(type(MasterCardPaymentListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate',
    describeRoute({
      tags: ['payment-auto-allocate'],
      summary: '',
      operationId: 'List_all_PaymentAutoAllocate_for_User_MonetaryAccount',
      description: 'Manage a users automatic payment auto allocated settings.',
      responses: {
        '200': {
          description: 'Manage a users automatic payment auto allocated settings.',
          content: {
            'application/json': {
              schema: resolver(type(PaymentAutoAllocateListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate',
    describeRoute({
      tags: ['payment-auto-allocate'],
      summary: '',
      operationId: 'CREATE_PaymentAutoAllocate_for_User_MonetaryAccount',
      description: 'Manage a users automatic payment auto allocated settings.',
      responses: {
        '200': {
          description: 'Manage a users automatic payment auto allocated settings.',
          content: { 'application/json': { schema: resolver(PaymentAutoAllocateCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PaymentAutoAllocateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    describeRoute({
      tags: ['payment-auto-allocate'],
      summary: '',
      operationId: 'READ_PaymentAutoAllocate_for_User_MonetaryAccount',
      description: 'Manage a users automatic payment auto allocated settings.',
      responses: {
        '200': {
          description: 'Manage a users automatic payment auto allocated settings.',
          content: { 'application/json': { schema: resolver(PaymentAutoAllocateReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    describeRoute({
      tags: ['payment-auto-allocate'],
      summary: '',
      operationId: 'UPDATE_PaymentAutoAllocate_for_User_MonetaryAccount',
      description: 'Manage a users automatic payment auto allocated settings.',
      responses: {
        '200': {
          description: 'Manage a users automatic payment auto allocated settings.',
          content: { 'application/json': { schema: resolver(PaymentAutoAllocateUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PaymentAutoAllocateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    describeRoute({
      tags: ['payment-auto-allocate'],
      summary: '',
      operationId: 'DELETE_PaymentAutoAllocate_for_User_MonetaryAccount',
      description: 'Manage a users automatic payment auto allocated settings.',
      responses: {
        '200': {
          description: 'Manage a users automatic payment auto allocated settings.',
          content: { 'application/json': { schema: resolver(PaymentAutoAllocateDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-auto-allocate',
    describeRoute({
      tags: ['payment-auto-allocate'],
      summary: '',
      operationId: 'List_all_PaymentAutoAllocate_for_User',
      description: 'List a users automatic payment auto allocated settings.',
      responses: {
        '200': {
          description: 'List a users automatic payment auto allocated settings.',
          content: {
            'application/json': {
              schema: resolver(type(PaymentAutoAllocateUserListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch',
    describeRoute({
      tags: ['payment-batch'],
      summary: '',
      operationId: 'List_all_PaymentBatch_for_User_MonetaryAccount',
      description: 'Return all the payment batches for a monetary account.',
      responses: {
        '200': {
          description: 'Create a payment batch, or show the payment batches of a monetary account.',
          content: {
            'application/json': { schema: resolver(type(PaymentBatchListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch',
    describeRoute({
      tags: ['payment-batch'],
      summary: '',
      operationId: 'CREATE_PaymentBatch_for_User_MonetaryAccount',
      description:
        'Create a payment batch by sending an array of single payment objects, that will become part of the batch.',
      responses: {
        '200': {
          description: 'Create a payment batch, or show the payment batches of a monetary account.',
          content: { 'application/json': { schema: resolver(PaymentBatchCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:itemId',
    describeRoute({
      tags: ['payment-batch'],
      summary: '',
      operationId: 'READ_PaymentBatch_for_User_MonetaryAccount',
      description: 'Return the details of a specific payment batch.',
      responses: {
        '200': {
          description: 'Create a payment batch, or show the payment batches of a monetary account.',
          content: { 'application/json': { schema: resolver(PaymentBatchReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:itemId',
    describeRoute({
      tags: ['payment-batch'],
      summary: '',
      operationId: 'UPDATE_PaymentBatch_for_User_MonetaryAccount',
      description:
        'Revoke a bunq.to payment batch. The status of all the payments will be set to REVOKED.',
      responses: {
        '200': {
          description: 'Create a payment batch, or show the payment batches of a monetary account.',
          content: { 'application/json': { schema: resolver(PaymentBatchUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-draft-payment',
    describeRoute({
      tags: ['payment-service-provider-draft-payment'],
      summary: '',
      operationId: 'List_all_PaymentServiceProviderDraftPayment_for_User',
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      responses: {
        '200': {
          description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
          content: {
            'application/json': {
              schema: resolver(type(PaymentServiceProviderDraftPaymentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/payment-service-provider-draft-payment',
    describeRoute({
      tags: ['payment-service-provider-draft-payment'],
      summary: '',
      operationId: 'CREATE_PaymentServiceProviderDraftPayment_for_User',
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      responses: {
        '200': {
          description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
          content: {
            'application/json': {
              schema: resolver(PaymentServiceProviderDraftPaymentCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PaymentServiceProviderDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-draft-payment/:itemId',
    describeRoute({
      tags: ['payment-service-provider-draft-payment'],
      summary: '',
      operationId: 'READ_PaymentServiceProviderDraftPayment_for_User',
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      responses: {
        '200': {
          description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
          content: {
            'application/json': { schema: resolver(PaymentServiceProviderDraftPaymentReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/payment-service-provider-draft-payment/:itemId',
    describeRoute({
      tags: ['payment-service-provider-draft-payment'],
      summary: '',
      operationId: 'UPDATE_PaymentServiceProviderDraftPayment_for_User',
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      responses: {
        '200': {
          description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
          content: {
            'application/json': {
              schema: resolver(PaymentServiceProviderDraftPaymentUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PaymentServiceProviderDraftPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-issuer-transaction',
    describeRoute({
      tags: ['payment-service-provider-issuer-transaction'],
      summary: '',
      operationId: 'List_all_PaymentServiceProviderIssuerTransaction_for_User',
      description: 'The endpoint for payment service provider issuer transactions',
      responses: {
        '200': {
          description: 'The endpoint for payment service provider issuer transactions',
          content: {
            'application/json': {
              schema: resolver(type(PaymentServiceProviderIssuerTransactionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/payment-service-provider-issuer-transaction',
    describeRoute({
      tags: ['payment-service-provider-issuer-transaction'],
      summary: '',
      operationId: 'CREATE_PaymentServiceProviderIssuerTransaction_for_User',
      description: 'The endpoint for payment service provider issuer transactions',
      responses: {
        '200': {
          description: 'The endpoint for payment service provider issuer transactions',
          content: {
            'application/json': {
              schema: resolver(PaymentServiceProviderIssuerTransactionCreateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PaymentServiceProviderIssuerTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/payment-service-provider-issuer-transaction/:itemId',
    describeRoute({
      tags: ['payment-service-provider-issuer-transaction'],
      summary: '',
      operationId: 'READ_PaymentServiceProviderIssuerTransaction_for_User',
      description: 'The endpoint for payment service provider issuer transactions',
      responses: {
        '200': {
          description: 'The endpoint for payment service provider issuer transactions',
          content: {
            'application/json': {
              schema: resolver(PaymentServiceProviderIssuerTransactionReadSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/payment-service-provider-issuer-transaction/:itemId',
    describeRoute({
      tags: ['payment-service-provider-issuer-transaction'],
      summary: '',
      operationId: 'UPDATE_PaymentServiceProviderIssuerTransaction_for_User',
      description: 'The endpoint for payment service provider issuer transactions',
      responses: {
        '200': {
          description: 'The endpoint for payment service provider issuer transactions',
          content: {
            'application/json': {
              schema: resolver(PaymentServiceProviderIssuerTransactionUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', PaymentServiceProviderIssuerTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/invoice/:invoiceID/pdf-content',
    describeRoute({
      tags: ['pdf-content'],
      summary: '',
      operationId: 'List_all_PdfContent_for_User_Invoice',
      description: 'Get a PDF export of an invoice.',
      responses: {
        '200': {
          description: 'Get a PDF export of an invoice.',
          content: {
            'application/json': {
              schema: resolver(type(InvoiceExportPdfContentListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        invoiceID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/card/:cardID/replace',
    describeRoute({
      tags: ['replace'],
      summary: '',
      operationId: 'CREATE_Replace_for_User_Card',
      description: 'Request a card replacement.',
      responses: {
        '200': {
          description:
            'It is possible to order a card replacement with the bunq API.<br/><br/>You can order up to one free card replacement per year. Additional replacement requests will be billed.<br/><br/>The card replacement will have the same expiry date and the same pricing as the old card, but it will have a new card number. You can change the description and optional the PIN through the card replacement endpoint.',
          content: { 'application/json': { schema: resolver(CardReplaceCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', CardReplaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry',
    describeRoute({
      tags: ['request-inquiry'],
      summary: '',
      operationId: 'List_all_RequestInquiry_for_User_MonetaryAccount',
      description:
        "Get all payment requests for a user's monetary account. bunqme_share_url is always null if the counterparty is a bunq user.",
      responses: {
        '200': {
          description:
            "RequestInquiry, aka 'RFP' (Request for Payment), is one of the innovative features that bunq offers. To request payment from another bunq account a new Request Inquiry is created. As with payments you can add attachments to a RFP. Requests for Payment are the foundation for a number of consumer features like 'Split the bill' and 'Request forwarding'. We invite you to invent your own based on the bunq api!",
          content: {
            'application/json': { schema: resolver(type(RequestInquiryListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry',
    describeRoute({
      tags: ['request-inquiry'],
      summary: '',
      operationId: 'CREATE_RequestInquiry_for_User_MonetaryAccount',
      description: 'Create a new payment request.',
      responses: {
        '200': {
          description:
            "RequestInquiry, aka 'RFP' (Request for Payment), is one of the innovative features that bunq offers. To request payment from another bunq account a new Request Inquiry is created. As with payments you can add attachments to a RFP. Requests for Payment are the foundation for a number of consumer features like 'Split the bill' and 'Request forwarding'. We invite you to invent your own based on the bunq api!",
          content: { 'application/json': { schema: resolver(RequestInquiryCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', RequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:itemId',
    describeRoute({
      tags: ['request-inquiry'],
      summary: '',
      operationId: 'READ_RequestInquiry_for_User_MonetaryAccount',
      description:
        'Get the details of a specific payment request, including its status. bunqme_share_url is always null if the counterparty is a bunq user.',
      responses: {
        '200': {
          description:
            "RequestInquiry, aka 'RFP' (Request for Payment), is one of the innovative features that bunq offers. To request payment from another bunq account a new Request Inquiry is created. As with payments you can add attachments to a RFP. Requests for Payment are the foundation for a number of consumer features like 'Split the bill' and 'Request forwarding'. We invite you to invent your own based on the bunq api!",
          content: { 'application/json': { schema: resolver(RequestInquiryReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:itemId',
    describeRoute({
      tags: ['request-inquiry'],
      summary: '',
      operationId: 'UPDATE_RequestInquiry_for_User_MonetaryAccount',
      description: 'Revoke a request for payment, by updating the status to REVOKED.',
      responses: {
        '200': {
          description:
            "RequestInquiry, aka 'RFP' (Request for Payment), is one of the innovative features that bunq offers. To request payment from another bunq account a new Request Inquiry is created. As with payments you can add attachments to a RFP. Requests for Payment are the foundation for a number of consumer features like 'Split the bill' and 'Request forwarding'. We invite you to invent your own based on the bunq api!",
          content: { 'application/json': { schema: resolver(RequestInquiryUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', RequestInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch',
    describeRoute({
      tags: ['request-inquiry-batch'],
      summary: '',
      operationId: 'List_all_RequestInquiryBatch_for_User_MonetaryAccount',
      description: 'Return all the request batches for a monetary account.',
      responses: {
        '200': {
          description:
            'Create a batch of requests for payment, or show the request batches of a monetary account.',
          content: {
            'application/json': {
              schema: resolver(type(RequestInquiryBatchListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch',
    describeRoute({
      tags: ['request-inquiry-batch'],
      summary: '',
      operationId: 'CREATE_RequestInquiryBatch_for_User_MonetaryAccount',
      description:
        'Create a request batch by sending an array of single request objects, that will become part of the batch.',
      responses: {
        '200': {
          description:
            'Create a batch of requests for payment, or show the request batches of a monetary account.',
          content: { 'application/json': { schema: resolver(RequestInquiryBatchCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', RequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:itemId',
    describeRoute({
      tags: ['request-inquiry-batch'],
      summary: '',
      operationId: 'READ_RequestInquiryBatch_for_User_MonetaryAccount',
      description: 'Return the details of a specific request batch.',
      responses: {
        '200': {
          description:
            'Create a batch of requests for payment, or show the request batches of a monetary account.',
          content: { 'application/json': { schema: resolver(RequestInquiryBatchReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:itemId',
    describeRoute({
      tags: ['request-inquiry-batch'],
      summary: '',
      operationId: 'UPDATE_RequestInquiryBatch_for_User_MonetaryAccount',
      description: 'Revoke a request batch. The status of all the requests will be set to REVOKED.',
      responses: {
        '200': {
          description:
            'Create a batch of requests for payment, or show the request batches of a monetary account.',
          content: { 'application/json': { schema: resolver(RequestInquiryBatchUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', RequestInquiryBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:itemId',
    describeRoute({
      tags: ['request-response'],
      summary: '',
      operationId: 'READ_RequestResponse_for_User_MonetaryAccount',
      description: 'Get the details for a specific existing RequestResponse.',
      responses: {
        '200': {
          description:
            'A RequestResponse is what a user on the other side of a RequestInquiry gets when he is sent one. So a RequestInquiry is the initiator and visible for the user that sent it and that wants to receive the money. A RequestResponse is what the other side sees, i.e. the user that pays the money to accept the request. The content is almost identical.',
          content: { 'application/json': { schema: resolver(RequestResponseReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:itemId',
    describeRoute({
      tags: ['request-response'],
      summary: '',
      operationId: 'UPDATE_RequestResponse_for_User_MonetaryAccount',
      description: 'Update the status to accept or reject the RequestResponse.',
      responses: {
        '200': {
          description:
            'A RequestResponse is what a user on the other side of a RequestInquiry gets when he is sent one. So a RequestInquiry is the initiator and visible for the user that sent it and that wants to receive the money. A RequestResponse is what the other side sees, i.e. the user that pays the money to accept the request. The content is almost identical.',
          content: { 'application/json': { schema: resolver(RequestResponseUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', RequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response',
    describeRoute({
      tags: ['request-response'],
      summary: '',
      operationId: 'List_all_RequestResponse_for_User_MonetaryAccount',
      description: 'Get all RequestResponses for a MonetaryAccount.',
      responses: {
        '200': {
          description:
            'A RequestResponse is what a user on the other side of a RequestInquiry gets when he is sent one. So a RequestInquiry is the initiator and visible for the user that sent it and that wants to receive the money. A RequestResponse is what the other side sees, i.e. the user that pays the money to accept the request. The content is almost identical.',
          content: {
            'application/json': { schema: resolver(type(RequestResponseListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:itemId',
    describeRoute({
      tags: ['schedule'],
      summary: '',
      operationId: 'READ_Schedule_for_User_MonetaryAccount',
      description: 'Get a specific schedule definition for a given monetary account.',
      responses: {
        '200': {
          description: 'view for reading the scheduled definitions.',
          content: { 'application/json': { schema: resolver(ScheduleReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule',
    describeRoute({
      tags: ['schedule'],
      summary: '',
      operationId: 'List_all_Schedule_for_User_MonetaryAccount',
      description:
        'Get a collection of scheduled definition for a given monetary account. You can add the parameter type to filter the response. When type={SCHEDULE_DEFINITION_PAYMENT,SCHEDULE_DEFINITION_PAYMENT_BATCH} is provided only schedule definition object that relate to these definitions are returned.',
      responses: {
        '200': {
          description: 'view for reading the scheduled definitions.',
          content: {
            'application/json': { schema: resolver(type(ScheduleListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/schedule',
    describeRoute({
      tags: ['schedule'],
      summary: '',
      operationId: 'List_all_Schedule_for_User',
      description:
        'Get a collection of scheduled definition for all accessible monetary accounts of the user. You can add the parameter type to filter the response. When type={SCHEDULE_DEFINITION_PAYMENT,SCHEDULE_DEFINITION_PAYMENT_BATCH} is provided only schedule definition object that relate to these definitions are returned.',
      responses: {
        '200': {
          description: 'view for reading the scheduled definitions.',
          content: {
            'application/json': { schema: resolver(type(ScheduleUserListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:itemId',
    describeRoute({
      tags: ['schedule-instance'],
      summary: '',
      operationId: 'READ_ScheduleInstance_for_User_MonetaryAccount_Schedule',
      description: 'view for reading, updating and listing the scheduled instance.',
      responses: {
        '200': {
          description: 'view for reading, updating and listing the scheduled instance.',
          content: { 'application/json': { schema: resolver(ScheduleInstanceReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:itemId',
    describeRoute({
      tags: ['schedule-instance'],
      summary: '',
      operationId: 'UPDATE_ScheduleInstance_for_User_MonetaryAccount_Schedule',
      description: 'view for reading, updating and listing the scheduled instance.',
      responses: {
        '200': {
          description: 'view for reading, updating and listing the scheduled instance.',
          content: { 'application/json': { schema: resolver(ScheduleInstanceUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ScheduleInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance',
    describeRoute({
      tags: ['schedule-instance'],
      summary: '',
      operationId: 'List_all_ScheduleInstance_for_User_MonetaryAccount_Schedule',
      description: 'view for reading, updating and listing the scheduled instance.',
      responses: {
        '200': {
          description: 'view for reading, updating and listing the scheduled instance.',
          content: {
            'application/json': { schema: resolver(type(ScheduleInstanceListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment',
    describeRoute({
      tags: ['schedule-payment'],
      summary: '',
      operationId: 'List_all_SchedulePayment_for_User_MonetaryAccount',
      description: 'Endpoint for schedule payments.',
      responses: {
        '200': {
          description: 'Endpoint for schedule payments.',
          content: {
            'application/json': { schema: resolver(type(SchedulePaymentListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment',
    describeRoute({
      tags: ['schedule-payment'],
      summary: '',
      operationId: 'CREATE_SchedulePayment_for_User_MonetaryAccount',
      description: 'Endpoint for schedule payments.',
      responses: {
        '200': {
          description: 'Endpoint for schedule payments.',
          content: { 'application/json': { schema: resolver(SchedulePaymentCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', SchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    describeRoute({
      tags: ['schedule-payment'],
      summary: '',
      operationId: 'READ_SchedulePayment_for_User_MonetaryAccount',
      description: 'Endpoint for schedule payments.',
      responses: {
        '200': {
          description: 'Endpoint for schedule payments.',
          content: { 'application/json': { schema: resolver(SchedulePaymentReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    describeRoute({
      tags: ['schedule-payment'],
      summary: '',
      operationId: 'UPDATE_SchedulePayment_for_User_MonetaryAccount',
      description: 'Endpoint for schedule payments.',
      responses: {
        '200': {
          description: 'Endpoint for schedule payments.',
          content: { 'application/json': { schema: resolver(SchedulePaymentUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', SchedulePaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    describeRoute({
      tags: ['schedule-payment'],
      summary: '',
      operationId: 'DELETE_SchedulePayment_for_User_MonetaryAccount',
      description: 'Endpoint for schedule payments.',
      responses: {
        '200': {
          description: 'Endpoint for schedule payments.',
          content: { 'application/json': { schema: resolver(SchedulePaymentDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    describeRoute({
      tags: ['schedule-payment-batch'],
      summary: '',
      operationId: 'READ_SchedulePaymentBatch_for_User_MonetaryAccount',
      description: 'Endpoint for schedule payment batches.',
      responses: {
        '200': {
          description: 'Endpoint for schedule payment batches.',
          content: { 'application/json': { schema: resolver(SchedulePaymentBatchReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    describeRoute({
      tags: ['schedule-payment-batch'],
      summary: '',
      operationId: 'UPDATE_SchedulePaymentBatch_for_User_MonetaryAccount',
      description: 'Endpoint for schedule payment batches.',
      responses: {
        '200': {
          description: 'Endpoint for schedule payment batches.',
          content: { 'application/json': { schema: resolver(SchedulePaymentBatchUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', SchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    describeRoute({
      tags: ['schedule-payment-batch'],
      summary: '',
      operationId: 'DELETE_SchedulePaymentBatch_for_User_MonetaryAccount',
      description: 'Endpoint for schedule payment batches.',
      responses: {
        '200': {
          description: 'Endpoint for schedule payment batches.',
          content: { 'application/json': { schema: resolver(SchedulePaymentBatchDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch',
    describeRoute({
      tags: ['schedule-payment-batch'],
      summary: '',
      operationId: 'CREATE_SchedulePaymentBatch_for_User_MonetaryAccount',
      description: 'Endpoint for schedule payment batches.',
      responses: {
        '200': {
          description: 'Endpoint for schedule payment batches.',
          content: { 'application/json': { schema: resolver(SchedulePaymentBatchCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', SchedulePaymentBatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry',
    describeRoute({
      tags: ['share-invite-monetary-account-inquiry'],
      summary: '',
      operationId: 'List_all_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccount',
      description:
        '[DEPRECATED - use /share-invite-monetary-account-response] Get a list with all the share inquiries for a monetary account, only if the requesting user has permission to change the details of the various ones.',
      responses: {
        '200': {
          description:
            "[DEPRECATED - use /share-invite-monetary-account-response] Used to share a monetary account with another bunq user, as in the 'Connect' feature in the bunq app. Allow the creation of share inquiries that, in the same way as request inquiries, can be revoked by the user creating them or accepted/rejected by the other party.",
          content: {
            'application/json': {
              schema: resolver(type(ShareInviteMonetaryAccountInquiryListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry',
    describeRoute({
      tags: ['share-invite-monetary-account-inquiry'],
      summary: '',
      operationId: 'CREATE_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccount',
      description:
        '[DEPRECATED - use /share-invite-monetary-account-response] Create a new share inquiry for a monetary account, specifying the permission the other bunq user will have on it.',
      responses: {
        '200': {
          description:
            "[DEPRECATED - use /share-invite-monetary-account-response] Used to share a monetary account with another bunq user, as in the 'Connect' feature in the bunq app. Allow the creation of share inquiries that, in the same way as request inquiries, can be revoked by the user creating them or accepted/rejected by the other party.",
          content: {
            'application/json': { schema: resolver(ShareInviteMonetaryAccountInquiryCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ShareInviteMonetaryAccountInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry/:itemId',
    describeRoute({
      tags: ['share-invite-monetary-account-inquiry'],
      summary: '',
      operationId: 'READ_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccount',
      description:
        '[DEPRECATED - use /share-invite-monetary-account-response] Get the details of a specific share inquiry.',
      responses: {
        '200': {
          description:
            "[DEPRECATED - use /share-invite-monetary-account-response] Used to share a monetary account with another bunq user, as in the 'Connect' feature in the bunq app. Allow the creation of share inquiries that, in the same way as request inquiries, can be revoked by the user creating them or accepted/rejected by the other party.",
          content: {
            'application/json': { schema: resolver(ShareInviteMonetaryAccountInquiryReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry/:itemId',
    describeRoute({
      tags: ['share-invite-monetary-account-inquiry'],
      summary: '',
      operationId: 'UPDATE_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccount',
      description:
        '[DEPRECATED - use /share-invite-monetary-account-response] Update the details of a share. This includes updating status (revoking or cancelling it), granted permission and validity period of this share.',
      responses: {
        '200': {
          description:
            "[DEPRECATED - use /share-invite-monetary-account-response] Used to share a monetary account with another bunq user, as in the 'Connect' feature in the bunq app. Allow the creation of share inquiries that, in the same way as request inquiries, can be revoked by the user creating them or accepted/rejected by the other party.",
          content: {
            'application/json': { schema: resolver(ShareInviteMonetaryAccountInquiryUpdateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ShareInviteMonetaryAccountInquirySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/share-invite-monetary-account-response/:itemId',
    describeRoute({
      tags: ['share-invite-monetary-account-response'],
      summary: '',
      operationId: 'READ_ShareInviteMonetaryAccountResponse_for_User',
      description: 'Return the details of a specific share a user was invited to.',
      responses: {
        '200': {
          description:
            "Used to view or respond to shares a user was invited to. See 'share-invite-bank-inquiry' for more information about the inquiring endpoint.",
          content: {
            'application/json': { schema: resolver(ShareInviteMonetaryAccountResponseReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/share-invite-monetary-account-response/:itemId',
    describeRoute({
      tags: ['share-invite-monetary-account-response'],
      summary: '',
      operationId: 'UPDATE_ShareInviteMonetaryAccountResponse_for_User',
      description: 'Accept or reject a share a user was invited to.',
      responses: {
        '200': {
          description:
            "Used to view or respond to shares a user was invited to. See 'share-invite-bank-inquiry' for more information about the inquiring endpoint.",
          content: {
            'application/json': {
              schema: resolver(ShareInviteMonetaryAccountResponseUpdateSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ShareInviteMonetaryAccountResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/share-invite-monetary-account-response',
    describeRoute({
      tags: ['share-invite-monetary-account-response'],
      summary: '',
      operationId: 'List_all_ShareInviteMonetaryAccountResponse_for_User',
      description: 'Return all the shares a user was invited to.',
      responses: {
        '200': {
          description:
            "Used to view or respond to shares a user was invited to. See 'share-invite-bank-inquiry' for more information about the inquiring endpoint.",
          content: {
            'application/json': {
              schema: resolver(type(ShareInviteMonetaryAccountResponseListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:itemId',
    describeRoute({
      tags: ['sofort-merchant-transaction'],
      summary: '',
      operationId: 'READ_SofortMerchantTransaction_for_User_MonetaryAccount',
      description: 'View for requesting Sofort transactions and polling their status.',
      responses: {
        '200': {
          description: 'View for requesting Sofort transactions and polling their status.',
          content: {
            'application/json': { schema: resolver(SofortMerchantTransactionReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction',
    describeRoute({
      tags: ['sofort-merchant-transaction'],
      summary: '',
      operationId: 'List_all_SofortMerchantTransaction_for_User_MonetaryAccount',
      description: 'View for requesting Sofort transactions and polling their status.',
      responses: {
        '200': {
          description: 'View for requesting Sofort transactions and polling their status.',
          content: {
            'application/json': {
              schema: resolver(type(SofortMerchantTransactionListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement',
    describeRoute({
      tags: ['statement'],
      summary: '',
      operationId: 'CREATE_Statement_for_User_MonetaryAccount_Event',
      description: 'Used to create a statement export of a single payment.',
      responses: {
        '200': {
          description: 'Used to create a statement export of a single payment.',
          content: { 'application/json': { schema: resolver(ExportStatementPaymentCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        eventID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', ExportStatementPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement/:itemId',
    describeRoute({
      tags: ['statement'],
      summary: '',
      operationId: 'READ_Statement_for_User_MonetaryAccount_Event',
      description: 'Used to create a statement export of a single payment.',
      responses: {
        '200': {
          description: 'Used to create a statement export of a single payment.',
          content: { 'application/json': { schema: resolver(ExportStatementPaymentReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        eventID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:itemId',
    describeRoute({
      tags: ['switch-service-payment'],
      summary: '',
      operationId: 'READ_SwitchServicePayment_for_User_MonetaryAccount',
      description:
        'An incoming payment made towards an account of an external bank and redirected to a bunq account via switch service.',
      responses: {
        '200': {
          description:
            'An incoming payment made towards an account of an external bank and redirected to a bunq account via switch service.',
          content: {
            'application/json': {
              schema: resolver(BankSwitchServiceNetherlandsIncomingPaymentReadSchema),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/token-qr-request-ideal',
    describeRoute({
      tags: ['token-qr-request-ideal'],
      summary: '',
      operationId: 'CREATE_TokenQrRequestIdeal_for_User',
      description: 'Create a request from an ideal transaction.',
      responses: {
        '200': {
          description:
            "Using this call you create a request for payment from an external token provided with an ideal transaction. Make sure your iDEAL payments are compliant with the iDEAL standards, by following the following manual: https:/www.bunq.com/terms-idealstandards. It's very important to keep these points in mind when you are using the endpoint to make iDEAL payments from your application.",
          content: { 'application/json': { schema: resolver(TokenQrRequestIdealCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', TokenQrRequestIdealSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/token-qr-request-sofort',
    describeRoute({
      tags: ['token-qr-request-sofort'],
      summary: '',
      operationId: 'CREATE_TokenQrRequestSofort_for_User',
      description: 'Create a request from an SOFORT transaction.',
      responses: {
        '200': {
          description:
            'Using this call you can create a SOFORT Request assigned to your User by providing the Token of the request.',
          content: { 'application/json': { schema: resolver(TokenQrRequestSofortCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', TokenQrRequestSofortSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-currency',
    describeRoute({
      tags: ['transferwise-currency'],
      summary: '',
      operationId: 'List_all_TransferwiseCurrency_for_User',
      description: 'Used to get a list of supported currencies for Transferwise.',
      responses: {
        '200': {
          description: 'Used to get a list of supported currencies for Transferwise.',
          content: {
            'application/json': {
              schema: resolver(type(TransferwiseCurrencyListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote',
    describeRoute({
      tags: ['transferwise-quote'],
      summary: '',
      operationId: 'CREATE_TransferwiseQuote_for_User',
      description: 'Used to get quotes from Transferwise. These can be used to initiate payments.',
      responses: {
        '200': {
          description:
            'Used to get quotes from Transferwise. These can be used to initiate payments.',
          content: { 'application/json': { schema: resolver(TransferwiseQuoteCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', TransferwiseQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:itemId',
    describeRoute({
      tags: ['transferwise-quote'],
      summary: '',
      operationId: 'READ_TransferwiseQuote_for_User',
      description: 'Used to get quotes from Transferwise. These can be used to initiate payments.',
      responses: {
        '200': {
          description:
            'Used to get quotes from Transferwise. These can be used to initiate payments.',
          content: { 'application/json': { schema: resolver(TransferwiseQuoteReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote-temporary',
    describeRoute({
      tags: ['transferwise-quote-temporary'],
      summary: '',
      operationId: 'CREATE_TransferwiseQuoteTemporary_for_User',
      description:
        'Used to get temporary quotes from Transferwise. These cannot be used to initiate payments',
      responses: {
        '200': {
          description:
            'Used to get temporary quotes from Transferwise. These cannot be used to initiate payments',
          content: {
            'application/json': { schema: resolver(TransferwiseQuoteTemporaryCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', TransferwiseQuoteTemporarySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote-temporary/:itemId',
    describeRoute({
      tags: ['transferwise-quote-temporary'],
      summary: '',
      operationId: 'READ_TransferwiseQuoteTemporary_for_User',
      description:
        'Used to get temporary quotes from Transferwise. These cannot be used to initiate payments',
      responses: {
        '200': {
          description:
            'Used to get temporary quotes from Transferwise. These cannot be used to initiate payments',
          content: {
            'application/json': { schema: resolver(TransferwiseQuoteTemporaryReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient',
    describeRoute({
      tags: ['transferwise-recipient'],
      summary: '',
      operationId: 'List_all_TransferwiseRecipient_for_User_TransferwiseQuote',
      description: 'Used to manage recipient accounts with Transferwise.',
      responses: {
        '200': {
          description: 'Used to manage recipient accounts with Transferwise.',
          content: {
            'application/json': {
              schema: resolver(type(TransferwiseAccountQuoteListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient',
    describeRoute({
      tags: ['transferwise-recipient'],
      summary: '',
      operationId: 'CREATE_TransferwiseRecipient_for_User_TransferwiseQuote',
      description: 'Used to manage recipient accounts with Transferwise.',
      responses: {
        '200': {
          description: 'Used to manage recipient accounts with Transferwise.',
          content: {
            'application/json': { schema: resolver(TransferwiseAccountQuoteCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', TransferwiseAccountQuoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient/:itemId',
    describeRoute({
      tags: ['transferwise-recipient'],
      summary: '',
      operationId: 'READ_TransferwiseRecipient_for_User_TransferwiseQuote',
      description: 'Used to manage recipient accounts with Transferwise.',
      responses: {
        '200': {
          description: 'Used to manage recipient accounts with Transferwise.',
          content: { 'application/json': { schema: resolver(TransferwiseAccountQuoteReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient/:itemId',
    describeRoute({
      tags: ['transferwise-recipient'],
      summary: '',
      operationId: 'DELETE_TransferwiseRecipient_for_User_TransferwiseQuote',
      description: 'Used to manage recipient accounts with Transferwise.',
      responses: {
        '200': {
          description: 'Used to manage recipient accounts with Transferwise.',
          content: {
            'application/json': { schema: resolver(TransferwiseAccountQuoteDeleteSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient-requirement',
    describeRoute({
      tags: ['transferwise-recipient-requirement'],
      summary: '',
      operationId: 'List_all_TransferwiseRecipientRequirement_for_User_TransferwiseQuote',
      description:
        'Used to determine the recipient account requirements for Transferwise transfers.',
      responses: {
        '200': {
          description:
            'Used to determine the recipient account requirements for Transferwise transfers.',
          content: {
            'application/json': {
              schema: resolver(type(TransferwiseAccountRequirementListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient-requirement',
    describeRoute({
      tags: ['transferwise-recipient-requirement'],
      summary: '',
      operationId: 'CREATE_TransferwiseRecipientRequirement_for_User_TransferwiseQuote',
      description:
        'Used to determine the recipient account requirements for Transferwise transfers.',
      responses: {
        '200': {
          description:
            'Used to determine the recipient account requirements for Transferwise transfers.',
          content: {
            'application/json': { schema: resolver(TransferwiseAccountRequirementCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', TransferwiseAccountRequirementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer',
    describeRoute({
      tags: ['transferwise-transfer'],
      summary: '',
      operationId: 'List_all_TransferwiseTransfer_for_User_TransferwiseQuote',
      description: 'Used to create Transferwise payments.',
      responses: {
        '200': {
          description: 'Used to create Transferwise payments.',
          content: {
            'application/json': {
              schema: resolver(type(TransferwiseTransferListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer',
    describeRoute({
      tags: ['transferwise-transfer'],
      summary: '',
      operationId: 'CREATE_TransferwiseTransfer_for_User_TransferwiseQuote',
      description: 'Used to create Transferwise payments.',
      responses: {
        '200': {
          description: 'Used to create Transferwise payments.',
          content: { 'application/json': { schema: resolver(TransferwiseTransferCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', TransferwiseTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer/:itemId',
    describeRoute({
      tags: ['transferwise-transfer'],
      summary: '',
      operationId: 'READ_TransferwiseTransfer_for_User_TransferwiseQuote',
      description: 'Used to create Transferwise payments.',
      responses: {
        '200': {
          description: 'Used to create Transferwise payments.',
          content: { 'application/json': { schema: resolver(TransferwiseTransferReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer-requirement',
    describeRoute({
      tags: ['transferwise-transfer-requirement'],
      summary: '',
      operationId: 'CREATE_TransferwiseTransferRequirement_for_User_TransferwiseQuote',
      description: 'Used to determine the account requirements for Transferwise transfers.',
      responses: {
        '200': {
          description: 'Used to determine the account requirements for Transferwise transfers.',
          content: {
            'application/json': { schema: resolver(TransferwiseTransferRequirementCreateSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', TransferwiseTransferRequirementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/transferwise-user',
    describeRoute({
      tags: ['transferwise-user'],
      summary: '',
      operationId: 'List_all_TransferwiseUser_for_User',
      description: 'Used to manage Transferwise users.',
      responses: {
        '200': {
          description: 'Used to manage Transferwise users.',
          content: {
            'application/json': { schema: resolver(type(TransferwiseUserListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/transferwise-user',
    describeRoute({
      tags: ['transferwise-user'],
      summary: '',
      operationId: 'CREATE_TransferwiseUser_for_User',
      description: 'Used to manage Transferwise users.',
      responses: {
        '200': {
          description: 'Used to manage Transferwise users.',
          content: { 'application/json': { schema: resolver(TransferwiseUserCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', TransferwiseUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/tree-progress',
    describeRoute({
      tags: ['tree-progress'],
      summary: '',
      operationId: 'List_all_TreeProgress_for_User',
      description: 'See how many trees this user has planted.',
      responses: {
        '200': {
          description: 'See how many trees this user has planted.',
          content: {
            'application/json': { schema: resolver(type(TreeProgressListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:itemId',
    describeRoute({
      tags: ['user'],
      summary: '',
      operationId: 'READ_User',
      description: 'Get a specific user.',
      responses: {
        '200': {
          description:
            'Using this call you can retrieve information of the user you are logged in as. This includes your user id, which is referred to in endpoints.',
          content: { 'application/json': { schema: resolver(UserReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user',
    describeRoute({
      tags: ['user'],
      summary: '',
      operationId: 'List_all_User',
      description: 'Get a collection of all available users.',
      responses: {
        '200': {
          description:
            'Using this call you can retrieve information of the user you are logged in as. This includes your user id, which is referred to in endpoints.',
          content: { 'application/json': { schema: resolver(type(UserListingSchema).array()) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd/:itemId',
    describeRoute({
      tags: ['whitelist-sdd'],
      summary: '',
      operationId: 'READ_WhitelistSdd_for_User',
      description: 'Get a specific recurring SDD whitelist entry.',
      responses: {
        '200': {
          description: 'Depreciated route, replaced with whitelist-sdd-recurring',
          content: { 'application/json': { schema: resolver(WhitelistSddReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd',
    describeRoute({
      tags: ['whitelist-sdd'],
      summary: '',
      operationId: 'List_all_WhitelistSdd_for_User',
      description:
        'Get a listing of all recurring SDD whitelist entries for a target monetary account.',
      responses: {
        '200': {
          description: 'Depreciated route, replaced with whitelist-sdd-recurring',
          content: {
            'application/json': { schema: resolver(type(WhitelistSddListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist-sdd/:itemId',
    describeRoute({
      tags: ['whitelist-sdd'],
      summary: '',
      operationId: 'READ_WhitelistSdd_for_User_MonetaryAccount',
      description: 'Get a specific SDD whitelist entry.',
      responses: {
        '200': {
          description: 'Whitelist an SDD so that when one comes in, it is automatically accepted.',
          content: {
            'application/json': { schema: resolver(WhitelistSddMonetaryAccountPayingReadSchema) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist-sdd',
    describeRoute({
      tags: ['whitelist-sdd'],
      summary: '',
      operationId: 'List_all_WhitelistSdd_for_User_MonetaryAccount',
      description: 'Get a listing of all SDD whitelist entries for a target monetary account.',
      responses: {
        '200': {
          description: 'Whitelist an SDD so that when one comes in, it is automatically accepted.',
          content: {
            'application/json': {
              schema: resolver(type(WhitelistSddMonetaryAccountPayingListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    describeRoute({
      tags: ['whitelist-sdd-one-off'],
      summary: '',
      operationId: 'READ_WhitelistSddOneOff_for_User',
      description: 'Get a specific one off SDD whitelist entry.',
      responses: {
        '200': {
          description:
            'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
          content: { 'application/json': { schema: resolver(WhitelistSddOneOffReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    describeRoute({
      tags: ['whitelist-sdd-one-off'],
      summary: '',
      operationId: 'UPDATE_WhitelistSddOneOff_for_User',
      description:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
      responses: {
        '200': {
          description:
            'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
          content: { 'application/json': { schema: resolver(WhitelistSddOneOffUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', WhitelistSddOneOffSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    describeRoute({
      tags: ['whitelist-sdd-one-off'],
      summary: '',
      operationId: 'DELETE_WhitelistSddOneOff_for_User',
      description:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
      responses: {
        '200': {
          description:
            'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
          content: { 'application/json': { schema: resolver(WhitelistSddOneOffDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-one-off',
    describeRoute({
      tags: ['whitelist-sdd-one-off'],
      summary: '',
      operationId: 'List_all_WhitelistSddOneOff_for_User',
      description:
        'Get a listing of all one off SDD whitelist entries for a target monetary account.',
      responses: {
        '200': {
          description:
            'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
          content: {
            'application/json': { schema: resolver(type(WhitelistSddOneOffListingSchema).array()) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/whitelist-sdd-one-off',
    describeRoute({
      tags: ['whitelist-sdd-one-off'],
      summary: '',
      operationId: 'CREATE_WhitelistSddOneOff_for_User',
      description: 'Create a new one off SDD whitelist entry.',
      responses: {
        '200': {
          description:
            'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
          content: { 'application/json': { schema: resolver(WhitelistSddOneOffCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', WhitelistSddOneOffSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    describeRoute({
      tags: ['whitelist-sdd-recurring'],
      summary: '',
      operationId: 'READ_WhitelistSddRecurring_for_User',
      description: 'Get a specific recurring SDD whitelist entry.',
      responses: {
        '200': {
          description:
            'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
          content: { 'application/json': { schema: resolver(WhitelistSddRecurringReadSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    describeRoute({
      tags: ['whitelist-sdd-recurring'],
      summary: '',
      operationId: 'UPDATE_WhitelistSddRecurring_for_User',
      description:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
      responses: {
        '200': {
          description:
            'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
          content: { 'application/json': { schema: resolver(WhitelistSddRecurringUpdateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', WhitelistSddRecurringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    describeRoute({
      tags: ['whitelist-sdd-recurring'],
      summary: '',
      operationId: 'DELETE_WhitelistSddRecurring_for_User',
      description:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
      responses: {
        '200': {
          description:
            'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
          content: { 'application/json': { schema: resolver(WhitelistSddRecurringDeleteSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userID/whitelist-sdd-recurring',
    describeRoute({
      tags: ['whitelist-sdd-recurring'],
      summary: '',
      operationId: 'List_all_WhitelistSddRecurring_for_User',
      description:
        'Get a listing of all recurring SDD whitelist entries for a target monetary account.',
      responses: {
        '200': {
          description:
            'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
          content: {
            'application/json': {
              schema: resolver(type(WhitelistSddRecurringListingSchema).array()),
            },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/:userID/whitelist-sdd-recurring',
    describeRoute({
      tags: ['whitelist-sdd-recurring'],
      summary: '',
      operationId: 'CREATE_WhitelistSddRecurring_for_User',
      description: 'Create a new recurring SDD whitelist entry.',
      responses: {
        '200': {
          description:
            'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
          content: { 'application/json': { schema: resolver(WhitelistSddRecurringCreateSchema) } },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      }),
    ),
    validator('json', WhitelistSddRecurringSchema),
    (c) => { throw new Error('Not implemented') },
  )
