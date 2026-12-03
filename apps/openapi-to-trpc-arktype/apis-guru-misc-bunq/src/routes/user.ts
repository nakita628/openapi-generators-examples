import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  AmountSchema,
  AttachmentConversationContentListingSchema,
  AttachmentMonetaryAccountContentListingSchema,
  AttachmentMonetaryAccountCreateSchema,
  AttachmentMonetaryAccountPaymentSchema,
  AttachmentMonetaryAccountSchema,
  AttachmentSchema,
  AttachmentUserContentListingSchema,
  AttachmentUserReadSchema,
  BankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  BillingContractSubscriptionListingSchema,
  BunqIdSchema,
  BunqMeFundraiserProfileUserListingSchema,
  BunqMeFundraiserProfileUserReadSchema,
  BunqMeFundraiserResultReadSchema,
  BunqMeTabCreateSchema,
  BunqMeTabEntrySchema,
  BunqMeTabListingSchema,
  BunqMeTabReadSchema,
  BunqMeTabResultResponseReadSchema,
  BunqMeTabUpdateSchema,
  CardBatchCreateSchema,
  CardBatchEntrySchema,
  CardBatchReplaceCreateSchema,
  CardBatchReplaceEntrySchema,
  CardCountryPermissionSchema,
  CardCreditCreateSchema,
  CardDebitCreateSchema,
  CardGeneratedCvc2CreateSchema,
  CardGeneratedCvc2ListingSchema,
  CardGeneratedCvc2ReadSchema,
  CardGeneratedCvc2UpdateSchema,
  CardListingSchema,
  CardNameListingSchema,
  CardPinAssignmentSchema,
  CardPrimaryAccountNumberSchema,
  CardReadSchema,
  CardReplaceCreateSchema,
  CardUpdateSchema,
  CertificatePinnedCreateSchema,
  CertificatePinnedDeleteSchema,
  CertificatePinnedListingSchema,
  CertificatePinnedReadSchema,
  CertificateSchema,
  CoOwnerSchema,
  CompanyCreateSchema,
  CompanyListingSchema,
  CompanyReadSchema,
  CompanyUpdateSchema,
  CompanyVatNumberSchema,
  ConfirmationOfFundsCreateSchema,
  CurrencyCloudBeneficiaryCreateSchema,
  CurrencyCloudBeneficiaryListingSchema,
  CurrencyCloudBeneficiaryReadSchema,
  CurrencyCloudBeneficiaryRequirementListingSchema,
  CurrencyCloudPaymentQuoteCreateSchema,
  CurrencyConversionListingSchema,
  CurrencyConversionQuoteCreateSchema,
  CurrencyConversionQuoteReadSchema,
  CurrencyConversionQuoteUpdateSchema,
  CurrencyConversionReadSchema,
  CustomerLimitListingSchema,
  DraftPaymentCreateSchema,
  DraftPaymentEntrySchema,
  DraftPaymentListingSchema,
  DraftPaymentReadSchema,
  DraftPaymentUpdateSchema,
  ErrorSchema,
  EventListingSchema,
  EventReadSchema,
  ExportAnnualOverviewContentListingSchema,
  ExportAnnualOverviewCreateSchema,
  ExportAnnualOverviewDeleteSchema,
  ExportAnnualOverviewListingSchema,
  ExportAnnualOverviewReadSchema,
  ExportRibContentListingSchema,
  ExportRibCreateSchema,
  ExportRibDeleteSchema,
  ExportRibListingSchema,
  ExportRibReadSchema,
  ExportRibSchema,
  ExportStatementCardContentListingSchema,
  ExportStatementCardCsvCreateSchema,
  ExportStatementCardCsvDeleteSchema,
  ExportStatementCardCsvListingSchema,
  ExportStatementCardCsvReadSchema,
  ExportStatementCardListingSchema,
  ExportStatementCardPdfCreateSchema,
  ExportStatementCardPdfDeleteSchema,
  ExportStatementCardPdfListingSchema,
  ExportStatementCardPdfReadSchema,
  ExportStatementCardReadSchema,
  ExportStatementContentListingSchema,
  ExportStatementCreateSchema,
  ExportStatementDeleteSchema,
  ExportStatementListingSchema,
  ExportStatementPaymentContentListingSchema,
  ExportStatementPaymentCreateSchema,
  ExportStatementPaymentReadSchema,
  ExportStatementPaymentSchema,
  ExportStatementReadSchema,
  FeatureAnnouncementReadSchema,
  GeolocationSchema,
  IdealMerchantTransactionCreateSchema,
  IdealMerchantTransactionListingSchema,
  IdealMerchantTransactionReadSchema,
  InsightEventListingSchema,
  InsightListingSchema,
  InsightPreferenceDateListingSchema,
  InvoiceByUserListingSchema,
  InvoiceByUserReadSchema,
  InvoiceExportPdfContentListingSchema,
  InvoiceListingSchema,
  InvoiceReadSchema,
  LabelMonetaryAccountSchema,
  LabelUserSchema,
  MasterCardActionListingSchema,
  MasterCardActionReadSchema,
  MasterCardIdentityCheckChallengeRequestUserReadSchema,
  MasterCardIdentityCheckChallengeRequestUserUpdateSchema,
  MasterCardPaymentListingSchema,
  MonetaryAccountBankCreateSchema,
  MonetaryAccountBankListingSchema,
  MonetaryAccountBankReadSchema,
  MonetaryAccountBankUpdateSchema,
  MonetaryAccountExternalListingSchema,
  MonetaryAccountExternalReadSchema,
  MonetaryAccountJointCreateSchema,
  MonetaryAccountJointListingSchema,
  MonetaryAccountJointReadSchema,
  MonetaryAccountJointUpdateSchema,
  MonetaryAccountListingSchema,
  MonetaryAccountReadSchema,
  MonetaryAccountSavingsCreateSchema,
  MonetaryAccountSavingsListingSchema,
  MonetaryAccountSavingsReadSchema,
  MonetaryAccountSavingsUpdateSchema,
  MonetaryAccountSettingSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema,
  NoteAttachmentBunqMeFundraiserResultCreateSchema,
  NoteAttachmentBunqMeFundraiserResultDeleteSchema,
  NoteAttachmentBunqMeFundraiserResultListingSchema,
  NoteAttachmentBunqMeFundraiserResultReadSchema,
  NoteAttachmentBunqMeFundraiserResultUpdateSchema,
  NoteAttachmentDraftPaymentCreateSchema,
  NoteAttachmentDraftPaymentDeleteSchema,
  NoteAttachmentDraftPaymentListingSchema,
  NoteAttachmentDraftPaymentReadSchema,
  NoteAttachmentDraftPaymentUpdateSchema,
  NoteAttachmentIdealMerchantTransactionCreateSchema,
  NoteAttachmentIdealMerchantTransactionDeleteSchema,
  NoteAttachmentIdealMerchantTransactionListingSchema,
  NoteAttachmentIdealMerchantTransactionReadSchema,
  NoteAttachmentIdealMerchantTransactionUpdateSchema,
  NoteAttachmentMasterCardActionCreateSchema,
  NoteAttachmentMasterCardActionDeleteSchema,
  NoteAttachmentMasterCardActionListingSchema,
  NoteAttachmentMasterCardActionReadSchema,
  NoteAttachmentMasterCardActionUpdateSchema,
  NoteAttachmentPaymentBatchCreateSchema,
  NoteAttachmentPaymentBatchDeleteSchema,
  NoteAttachmentPaymentBatchListingSchema,
  NoteAttachmentPaymentBatchReadSchema,
  NoteAttachmentPaymentBatchUpdateSchema,
  NoteAttachmentPaymentCreateSchema,
  NoteAttachmentPaymentDeleteSchema,
  NoteAttachmentPaymentListingSchema,
  NoteAttachmentPaymentReadSchema,
  NoteAttachmentPaymentUpdateSchema,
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
  NoteAttachmentRequestResponseCreateSchema,
  NoteAttachmentRequestResponseDeleteSchema,
  NoteAttachmentRequestResponseListingSchema,
  NoteAttachmentRequestResponseReadSchema,
  NoteAttachmentRequestResponseUpdateSchema,
  NoteAttachmentScheduleInstanceCreateSchema,
  NoteAttachmentScheduleInstanceDeleteSchema,
  NoteAttachmentScheduleInstanceListingSchema,
  NoteAttachmentScheduleInstanceReadSchema,
  NoteAttachmentScheduleInstanceUpdateSchema,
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
  NoteAttachmentSofortMerchantTransactionCreateSchema,
  NoteAttachmentSofortMerchantTransactionDeleteSchema,
  NoteAttachmentSofortMerchantTransactionListingSchema,
  NoteAttachmentSofortMerchantTransactionReadSchema,
  NoteAttachmentSofortMerchantTransactionUpdateSchema,
  NoteAttachmentWhitelistResultCreateSchema,
  NoteAttachmentWhitelistResultDeleteSchema,
  NoteAttachmentWhitelistResultListingSchema,
  NoteAttachmentWhitelistResultReadSchema,
  NoteAttachmentWhitelistResultUpdateSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema,
  NoteTextBunqMeFundraiserResultCreateSchema,
  NoteTextBunqMeFundraiserResultDeleteSchema,
  NoteTextBunqMeFundraiserResultListingSchema,
  NoteTextBunqMeFundraiserResultReadSchema,
  NoteTextBunqMeFundraiserResultUpdateSchema,
  NoteTextDraftPaymentCreateSchema,
  NoteTextDraftPaymentDeleteSchema,
  NoteTextDraftPaymentListingSchema,
  NoteTextDraftPaymentReadSchema,
  NoteTextDraftPaymentUpdateSchema,
  NoteTextIdealMerchantTransactionCreateSchema,
  NoteTextIdealMerchantTransactionDeleteSchema,
  NoteTextIdealMerchantTransactionListingSchema,
  NoteTextIdealMerchantTransactionReadSchema,
  NoteTextIdealMerchantTransactionUpdateSchema,
  NoteTextMasterCardActionCreateSchema,
  NoteTextMasterCardActionDeleteSchema,
  NoteTextMasterCardActionListingSchema,
  NoteTextMasterCardActionReadSchema,
  NoteTextMasterCardActionUpdateSchema,
  NoteTextPaymentBatchCreateSchema,
  NoteTextPaymentBatchDeleteSchema,
  NoteTextPaymentBatchListingSchema,
  NoteTextPaymentBatchReadSchema,
  NoteTextPaymentBatchUpdateSchema,
  NoteTextPaymentCreateSchema,
  NoteTextPaymentDeleteSchema,
  NoteTextPaymentListingSchema,
  NoteTextPaymentReadSchema,
  NoteTextPaymentUpdateSchema,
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
  NoteTextRequestResponseCreateSchema,
  NoteTextRequestResponseDeleteSchema,
  NoteTextRequestResponseListingSchema,
  NoteTextRequestResponseReadSchema,
  NoteTextRequestResponseUpdateSchema,
  NoteTextScheduleInstanceCreateSchema,
  NoteTextScheduleInstanceDeleteSchema,
  NoteTextScheduleInstanceListingSchema,
  NoteTextScheduleInstanceReadSchema,
  NoteTextScheduleInstanceUpdateSchema,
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
  NoteTextSofortMerchantTransactionCreateSchema,
  NoteTextSofortMerchantTransactionDeleteSchema,
  NoteTextSofortMerchantTransactionListingSchema,
  NoteTextSofortMerchantTransactionReadSchema,
  NoteTextSofortMerchantTransactionUpdateSchema,
  NoteTextWhitelistResultCreateSchema,
  NoteTextWhitelistResultDeleteSchema,
  NoteTextWhitelistResultListingSchema,
  NoteTextWhitelistResultReadSchema,
  NoteTextWhitelistResultUpdateSchema,
  NotificationFilterEmailCreateSchema,
  NotificationFilterEmailListingSchema,
  NotificationFilterEmailSchema,
  NotificationFilterPushCreateSchema,
  NotificationFilterPushListingSchema,
  NotificationFilterPushSchema,
  NotificationFilterUrlCreateSchema,
  NotificationFilterUrlListingSchema,
  NotificationFilterUrlMonetaryAccountCreateSchema,
  NotificationFilterUrlMonetaryAccountListingSchema,
  NotificationFilterUrlSchema,
  OauthCallbackUrlCreateSchema,
  OauthCallbackUrlDeleteSchema,
  OauthCallbackUrlListingSchema,
  OauthCallbackUrlReadSchema,
  OauthCallbackUrlUpdateSchema,
  OauthClientCreateSchema,
  OauthClientListingSchema,
  OauthClientReadSchema,
  OauthClientUpdateSchema,
  PaymentAutoAllocateCreateSchema,
  PaymentAutoAllocateDefinitionListingSchema,
  PaymentAutoAllocateDefinitionSchema,
  PaymentAutoAllocateDeleteSchema,
  PaymentAutoAllocateInstanceListingSchema,
  PaymentAutoAllocateInstanceReadSchema,
  PaymentAutoAllocateInstanceSchema,
  PaymentAutoAllocateListingSchema,
  PaymentAutoAllocateReadSchema,
  PaymentAutoAllocateUpdateSchema,
  PaymentAutoAllocateUserListingSchema,
  PaymentBatchAnchoredPaymentSchema,
  PaymentBatchCreateSchema,
  PaymentBatchListingSchema,
  PaymentBatchReadSchema,
  PaymentBatchUpdateSchema,
  PaymentCreateSchema,
  PaymentListingSchema,
  PaymentReadSchema,
  PaymentSchema,
  PaymentServiceProviderDraftPaymentCreateSchema,
  PaymentServiceProviderDraftPaymentListingSchema,
  PaymentServiceProviderDraftPaymentReadSchema,
  PaymentServiceProviderDraftPaymentUpdateSchema,
  PermittedIpCreateSchema,
  PermittedIpListingSchema,
  PermittedIpReadSchema,
  PermittedIpUpdateSchema,
  PointerSchema,
  RegistrySettlementCreateSchema,
  RegistrySettlementListingSchema,
  RegistrySettlementReadSchema,
  RegistrySettlementSchema,
  RelationUserSchema,
  RequestInquiryBatchCreateSchema,
  RequestInquiryBatchListingSchema,
  RequestInquiryBatchReadSchema,
  RequestInquiryBatchUpdateSchema,
  RequestInquiryCreateSchema,
  RequestInquiryListingSchema,
  RequestInquiryReadSchema,
  RequestInquiryReferenceSchema,
  RequestInquirySchema,
  RequestInquiryUpdateSchema,
  RequestReferenceSplitTheBillAnchorObjectSchema,
  RequestResponseListingSchema,
  RequestResponseReadSchema,
  RequestResponseUpdateSchema,
  RewardListingSchema,
  RewardReadSchema,
  RewardRecipientListingSchema,
  RewardRecipientReadSchema,
  RewardSenderListingSchema,
  RewardSenderReadSchema,
  ScheduleAnchorObjectSchema,
  ScheduleInstanceAnchorObjectSchema,
  ScheduleInstanceListingSchema,
  ScheduleInstanceReadSchema,
  ScheduleInstanceUpdateSchema,
  ScheduleListingSchema,
  SchedulePaymentBatchCreateSchema,
  SchedulePaymentBatchDeleteSchema,
  SchedulePaymentBatchReadSchema,
  SchedulePaymentBatchUpdateSchema,
  SchedulePaymentCreateSchema,
  SchedulePaymentDeleteSchema,
  SchedulePaymentEntrySchema,
  SchedulePaymentListingSchema,
  SchedulePaymentReadSchema,
  SchedulePaymentUpdateSchema,
  ScheduleReadSchema,
  ScheduleSchema,
  ScheduleUserListingSchema,
  ShareDetailSchema,
  ShareInviteMonetaryAccountInquiryCreateSchema,
  ShareInviteMonetaryAccountInquiryListingSchema,
  ShareInviteMonetaryAccountInquiryReadSchema,
  ShareInviteMonetaryAccountInquiryUpdateSchema,
  ShareInviteMonetaryAccountResponseListingSchema,
  ShareInviteMonetaryAccountResponseReadSchema,
  ShareInviteMonetaryAccountResponseUpdateSchema,
  SofortMerchantTransactionListingSchema,
  SofortMerchantTransactionReadSchema,
  TokenQrRequestIdealCreateSchema,
  TokenQrRequestSofortCreateSchema,
  TransferwiseAccountQuoteCreateSchema,
  TransferwiseAccountQuoteDeleteSchema,
  TransferwiseAccountQuoteListingSchema,
  TransferwiseAccountQuoteReadSchema,
  TransferwiseAccountRequirementCreateSchema,
  TransferwiseAccountRequirementListingSchema,
  TransferwiseCurrencyListingSchema,
  TransferwiseQuoteCreateSchema,
  TransferwiseQuoteReadSchema,
  TransferwiseQuoteSchema,
  TransferwiseQuoteTemporaryCreateSchema,
  TransferwiseQuoteTemporaryReadSchema,
  TransferwiseRequirementFieldSchema,
  TransferwiseTransferCreateSchema,
  TransferwiseTransferListingSchema,
  TransferwiseTransferReadSchema,
  TransferwiseTransferRequirementCreateSchema,
  TransferwiseUserCreateSchema,
  TransferwiseUserListingSchema,
  TranslinkTransactionCreateSchema,
  TranslinkTransactionListingSchema,
  TranslinkTransactionReadSchema,
  TreeProgressListingSchema,
  UboSchema,
  UserCredentialPasswordIpListingSchema,
  UserCredentialPasswordIpReadSchema,
  UserLegalNameListingSchema,
  UserListingSchema,
  UserReadSchema,
  WhitelistSddListingSchema,
  WhitelistSddMonetaryAccountPayingListingSchema,
  WhitelistSddMonetaryAccountPayingReadSchema,
  WhitelistSddOneOffCreateSchema,
  WhitelistSddOneOffDeleteSchema,
  WhitelistSddOneOffListingSchema,
  WhitelistSddOneOffReadSchema,
  WhitelistSddOneOffUpdateSchema,
  WhitelistSddReadSchema,
  WhitelistSddRecurringCreateSchema,
  WhitelistSddRecurringDeleteSchema,
  WhitelistSddRecurringListingSchema,
  WhitelistSddRecurringReadSchema,
  WhitelistSddRecurringUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(type(UserListingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(UserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDAttachmentAttachmentIDContent: t.procedure
    .input(type({ userID: 'number.integer', attachmentID: 'number.integer' }))
    .output(type(AttachmentUserContentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDAttachmentItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(AttachmentUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBillingContractSubscription: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(BillingContractSubscriptionListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBunqmeFundraiserProfile: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(BunqMeFundraiserProfileUserListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDBunqmeFundraiserProfileItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(BunqMeFundraiserProfileUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCard: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(CardListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardBatch: t.procedure
    .input(
      type({
        userID: 'number.integer',
        cards: type(CardBatchEntrySchema).array().describe('The cards that need to be updated.'),
      }),
    )
    .output(CardBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardBatchReplace: t.procedure
    .input(
      type({
        userID: 'number.integer',
        cards: type(CardBatchReplaceEntrySchema)
          .array()
          .describe('The cards that need to be replaced.'),
      }),
    )
    .output(CardBatchReplaceCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCredit: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'alias?': PointerSchema.describe(
          'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
        ),
        'monetary_account_id_fallback?': type('number.integer').describe(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        name_on_card: type('string').describe(
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        ),
        'order_status?': type('string').describe(
          'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
        ),
        'pin_code_assignment?': type(CardPinAssignmentSchema)
          .array()
          .describe('Array of Types, PINs, account IDs assigned to the card.'),
        'preferred_name_on_card?': type('string').describe(
          "The user's preferred name that can be put on the card.",
        ),
        product_type: type('string').describe('The product type of the card to order.'),
        second_line: type('string').describe(
          'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
        ),
        type: type('string').describe('The type of card to order. Can be MASTERCARD.'),
      }),
    )
    .output(CardCreditCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardDebit: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'alias?': PointerSchema.describe(
          'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
        ),
        'monetary_account_id_fallback?': type('number.integer').describe(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        name_on_card: type('string').describe(
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        ),
        'order_status?': type('string').describe(
          'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
        ),
        'pin_code_assignment?': type(CardPinAssignmentSchema)
          .array()
          .describe('Array of Types, PINs, account IDs assigned to the card.'),
        'preferred_name_on_card?': type('string').describe(
          "The user's preferred name that can be put on the card.",
        ),
        product_type: type('string').describe('The product type of the card to order.'),
        second_line: type('string').describe(
          'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
        ),
        type: type('string').describe('The type of card to order. Can be MAESTRO or MASTERCARD.'),
      }),
    )
    .output(CardDebitCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardName: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(CardNameListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCard: t.procedure
    .input(type({ userID: 'number.integer', cardID: 'number.integer' }))
    .output(type(ExportStatementCardListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardCsv: t.procedure
    .input(type({ userID: 'number.integer', cardID: 'number.integer' }))
    .output(type(ExportStatementCardCsvListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDExportStatementCardCsv: t.procedure
    .input(
      type({
        userID: 'number.integer',
        cardID: 'number.integer',
        date_end: type('string').describe('The end date for making statements.'),
        date_start: type('string').describe('The start date for making statements.'),
        regional_format: type('string').describe(
          'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
        ),
      }),
    )
    .output(ExportStatementCardCsvCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardCsvItemId: t.procedure
    .input(type({ userID: 'number.integer', cardID: 'number.integer', itemId: 'number.integer' }))
    .output(ExportStatementCardCsvReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCardCardIDExportStatementCardCsvItemId: t.procedure
    .input(type({ userID: 'number.integer', cardID: 'number.integer', itemId: 'number.integer' }))
    .output(ExportStatementCardCsvDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardPdf: t.procedure
    .input(type({ userID: 'number.integer', cardID: 'number.integer' }))
    .output(type(ExportStatementCardPdfListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDExportStatementCardPdf: t.procedure
    .input(
      type({
        userID: 'number.integer',
        cardID: 'number.integer',
        date_end: type('string').describe('The end date for making statements.'),
        date_start: type('string').describe('The start date for making statements.'),
      }),
    )
    .output(ExportStatementCardPdfCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardPdfItemId: t.procedure
    .input(type({ userID: 'number.integer', cardID: 'number.integer', itemId: 'number.integer' }))
    .output(ExportStatementCardPdfReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCardCardIDExportStatementCardPdfItemId: t.procedure
    .input(type({ userID: 'number.integer', cardID: 'number.integer', itemId: 'number.integer' }))
    .output(ExportStatementCardPdfDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardExportStatementCardIDContent: t.procedure
    .input(
      type({
        userID: 'number.integer',
        cardID: 'number.integer',
        'export-statement-cardID': 'number.integer',
      }),
    )
    .output(type(ExportStatementCardContentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDExportStatementCardItemId: t.procedure
    .input(type({ userID: 'number.integer', cardID: 'number.integer', itemId: 'number.integer' }))
    .output(ExportStatementCardReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDGeneratedCvc2: t.procedure
    .input(type({ userID: 'number.integer', cardID: 'number.integer' }))
    .output(type(CardGeneratedCvc2ListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDGeneratedCvc2: t.procedure
    .input(
      type({
        userID: 'number.integer',
        cardID: 'number.integer',
        'type?': type('string').describe('The type of generated cvc2. Can be STATIC or GENERATED.'),
      }),
    )
    .output(CardGeneratedCvc2CreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardCardIDGeneratedCvc2ItemId: t.procedure
    .input(type({ userID: 'number.integer', cardID: 'number.integer', itemId: 'number.integer' }))
    .output(CardGeneratedCvc2ReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCardCardIDGeneratedCvc2ItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        cardID: 'number.integer',
        itemId: 'number.integer',
        'type?': type('string').describe('The type of generated cvc2. Can be STATIC or GENERATED.'),
      }),
    )
    .output(CardGeneratedCvc2UpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCardCardIDReplace: t.procedure
    .input(
      type({
        userID: 'number.integer',
        cardID: 'number.integer',
        'name_on_card?': type('string').describe(
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        ),
        'pin_code_assignment?': type(CardPinAssignmentSchema)
          .array()
          .describe('Array of Types, PINs, account IDs assigned to the card.'),
        'preferred_name_on_card?': type('string').describe(
          "The user's preferred name that can be put on the card.",
        ),
        'second_line?': type('string').describe('The second line on the card.'),
      }),
    )
    .output(CardReplaceCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCardItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(CardReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCardItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        'activation_code?': type('string').describe(
          'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
        ),
        'card_limit?': AmountSchema.describe('The spending limit for the card.'),
        'card_limit_atm?': AmountSchema.describe('The ATM spending limit for the card.'),
        'country_permission?': type(CardCountryPermissionSchema)
          .array()
          .describe('The countries for which to grant (temporary) permissions to use the card.'),
        'monetary_account_id_fallback?': type('number.integer').describe(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        'order_status?': type('string').describe(
          'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
        ),
        'pin_code?': type('string').describe(
          'The plaintext pin code. Requests require encryption to be enabled.',
        ),
        'pin_code_assignment?': type(CardPinAssignmentSchema)
          .array()
          .describe('Array of Types, PINs, account IDs assigned to the card.'),
        'primary_account_numbers?': type(CardPrimaryAccountNumberSchema)
          .array()
          .describe('Array of PANs and their attributes.'),
        'status?': type('string').describe(
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
        ),
      }),
    )
    .output(CardUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCertificatePinned: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(CertificatePinnedListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCertificatePinned: t.procedure
    .input(
      type({
        userID: 'number.integer',
        certificate_chain: type(CertificateSchema)
          .array()
          .describe('The certificate chain in .PEM format.'),
      }),
    )
    .output(CertificatePinnedCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCertificatePinnedItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(CertificatePinnedReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDCertificatePinnedItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(CertificatePinnedDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDChallengeRequestItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(MasterCardIdentityCheckChallengeRequestUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDChallengeRequestItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        status: type('string').describe(
          'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
        ),
      }),
    )
    .output(MasterCardIdentityCheckChallengeRequestUserUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDChatConversationChatConversationIDAttachmentAttachmentIDContent: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'chat-conversationID': 'number.integer',
        attachmentID: 'number.integer',
      }),
    )
    .output(type(AttachmentConversationContentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCompany: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(CompanyListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCompany: t.procedure
    .input(
      type({
        userID: 'number.integer',
        address_main: AddressSchema.describe("The company's main address."),
        address_postal: AddressSchema.describe("The company's postal address."),
        'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
        'chamber_of_commerce_number?': type('string').describe(
          "The company's chamber of commerce number.",
        ),
        country: type('string').describe('The country where the company is registered.'),
        legal_form: type('string').describe("The company's legal form."),
        name: type('string').describe('The company name.'),
        'signup_track_type?': type('string').describe(
          'The type of signup track the user is following.',
        ),
        subscription_type: type('string').describe('The subscription type for the company.'),
        'ubo?': type(UboSchema)
          .array()
          .describe(
            "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
          ),
        'vat_number?': CompanyVatNumberSchema.describe('All the vat numbers of the company'),
      }),
    )
    .output(CompanyCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCompanyItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(CompanyReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCompanyItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        address_main: AddressSchema.describe("The company's main address."),
        address_postal: AddressSchema.describe("The company's postal address."),
        'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
        'chamber_of_commerce_number?': type('string').describe(
          "The company's chamber of commerce number.",
        ),
        country: type('string').describe('The country where the company is registered.'),
        legal_form: type('string').describe("The company's legal form."),
        name: type('string').describe('The company name.'),
        'signup_track_type?': type('string').describe(
          'The type of signup track the user is following.',
        ),
        subscription_type: type('string').describe('The subscription type for the company.'),
        'ubo?': type(UboSchema)
          .array()
          .describe(
            "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
          ),
        'vat_number?': CompanyVatNumberSchema.describe('All the vat numbers of the company'),
      }),
    )
    .output(CompanyUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDConfirmationOfFunds: t.procedure
    .input(
      type({
        userID: 'number.integer',
        amount: AmountSchema.describe('The amount we want to check for.'),
        pointer_iban: PointerSchema.describe("The pointer (IBAN) of the account we're querying."),
      }),
    )
    .output(ConfirmationOfFundsCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIp: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(UserCredentialPasswordIpListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp: t.procedure
    .input(type({ userID: 'number.integer', 'credential-password-ipID': 'number.integer' }))
    .output(type(PermittedIpListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCredentialPasswordIpCredentialPasswordIpIDIp: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'credential-password-ipID': 'number.integer',
        ip: type('string').describe('The IP address.'),
        'status?': type('string').describe(
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        ),
      }),
    )
    .output(PermittedIpCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'credential-password-ipID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(PermittedIpReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'credential-password-ipID': 'number.integer',
        itemId: 'number.integer',
        ip: type('string').describe('The IP address.'),
        'status?': type('string').describe(
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        ),
      }),
    )
    .output(PermittedIpUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCredentialPasswordIpItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(UserCredentialPasswordIpReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiary: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(CurrencyCloudBeneficiaryListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDCurrencyCloudBeneficiary: t.procedure
    .input(
      type({
        userID: 'number.integer',
        all_field: type('string[]').describe(
          'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
        ),
        country: type('string').describe('The country of the beneficiary.'),
        currency: type('string').describe('The currency of the beneficiary.'),
        legal_entity_type: type('string').describe('The legal entity type of the beneficiary.'),
        name: type('string').describe('The name of the beneficiary.'),
        payment_type: type('string').describe('The payment type this requirement is for.'),
      }),
    )
    .output(CurrencyCloudBeneficiaryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiaryRequirement: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(CurrencyCloudBeneficiaryRequirementListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDCurrencyCloudBeneficiaryItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(CurrencyCloudBeneficiaryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDEvent: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(EventListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDEventItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(EventReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverview: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(ExportAnnualOverviewListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDExportAnnualOverview: t.procedure
    .input(
      type({
        userID: 'number.integer',
        year: type('number.integer').describe('The year for which the overview is.'),
      }),
    )
    .output(ExportAnnualOverviewCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverviewExportAnnualOverviewIDContent: t.procedure
    .input(type({ userID: 'number.integer', 'export-annual-overviewID': 'number.integer' }))
    .output(type(ExportAnnualOverviewContentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDExportAnnualOverviewItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(ExportAnnualOverviewReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDExportAnnualOverviewItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(ExportAnnualOverviewDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDFeatureAnnouncementItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(FeatureAnnouncementReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsightPreferenceDate: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(InsightPreferenceDateListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsights: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(InsightListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInsightsSearch: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(InsightEventListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoice: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(InvoiceByUserListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoiceInvoiceIDPdfContent: t.procedure
    .input(type({ userID: 'number.integer', invoiceID: 'number.integer' }))
    .output(type(InvoiceExportPdfContentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDInvoiceItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(InvoiceByUserReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDLegalName: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(UserLegalNameListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDLimit: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(CustomerLimitListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccount: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(MonetaryAccountListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountBank: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(MonetaryAccountBankListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountBank: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountBank.',
        ),
        'country_iban?': type('string').describe('The country of the monetary account IBAN.'),
        currency: type('string').describe(
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        ),
        'daily_limit?': AmountSchema.describe(
          "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
        ),
        'display_name?': type('string').describe(
          'The legal name of the user / company using this monetary account.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
        ),
        'setting?': MonetaryAccountSettingSchema.describe(
          'The settings of the MonetaryAccountBank.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountBank. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountBank. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
      }),
    )
    .output(MonetaryAccountBankCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountBankItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(MonetaryAccountBankReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountBankItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountBank.',
        ),
        'country_iban?': type('string').describe('The country of the monetary account IBAN.'),
        currency: type('string').describe(
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        ),
        'daily_limit?': AmountSchema.describe(
          "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
        ),
        'display_name?': type('string').describe(
          'The legal name of the user / company using this monetary account.',
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
        ),
        'setting?': MonetaryAccountSettingSchema.describe(
          'The settings of the MonetaryAccountBank.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountBank. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountBank. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
      }),
    )
    .output(MonetaryAccountBankUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternal: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(MonetaryAccountExternalListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountExternalItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(MonetaryAccountExternalReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountJoint: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(MonetaryAccountJointListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountJoint: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'alias?': type(PointerSchema)
          .array()
          .describe(
            'The Aliases to add to MonetaryAccountJoint. Must all be confirmed first. Can mostly be ignored.',
          ),
        all_co_owner: type(CoOwnerSchema)
          .array()
          .describe('The users the account will be joint with.'),
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountJoint.',
        ),
        currency: type('string').describe(
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        ),
        'daily_limit?': AmountSchema.describe(
          "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
        ),
        'overdraft_limit?': AmountSchema.describe(
          "The maximum Amount the MonetaryAccountJoint can be 'in the red'. Must be 0 EUR or omitted.",
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
        ),
        'setting?': MonetaryAccountSettingSchema.describe(
          'The settings of the MonetaryAccountJoint.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountJoint. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountJoint. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
      }),
    )
    .output(MonetaryAccountJointCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountJointItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(MonetaryAccountJointReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountJointItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        'alias?': type(PointerSchema)
          .array()
          .describe(
            'The Aliases to add to MonetaryAccountJoint. Must all be confirmed first. Can mostly be ignored.',
          ),
        all_co_owner: type(CoOwnerSchema)
          .array()
          .describe('The users the account will be joint with.'),
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountJoint.',
        ),
        currency: type('string').describe(
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        ),
        'daily_limit?': AmountSchema.describe(
          "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
        ),
        'overdraft_limit?': AmountSchema.describe(
          "The maximum Amount the MonetaryAccountJoint can be 'in the red'. Must be 0 EUR or omitted.",
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
        ),
        'setting?': MonetaryAccountSettingSchema.describe(
          'The settings of the MonetaryAccountJoint.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountJoint. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountJoint. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
      }),
    )
    .output(MonetaryAccountJointUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountSavings: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(MonetaryAccountSavingsListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountSavings: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'all_co_owner?': type(CoOwnerSchema)
          .array()
          .describe('The users the account will be joint with.'),
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountSavings.',
        ),
        currency: type('string').describe(
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        ),
        'daily_limit?': AmountSchema.describe(
          "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
        ),
        'savings_goal?': AmountSchema.describe(
          'The Savings Goal set for this MonetaryAccountSavings.',
        ),
        'setting?': MonetaryAccountSettingSchema.describe(
          'The settings of the MonetaryAccountSavings.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountSavings. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountSavings. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
      }),
    )
    .output(MonetaryAccountSavingsCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountSavingsItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(MonetaryAccountSavingsReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountSavingsItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        'all_co_owner?': type(CoOwnerSchema)
          .array()
          .describe('The users the account will be joint with.'),
        'avatar_uuid?': type('string').describe(
          'The UUID of the Avatar of the MonetaryAccountSavings.',
        ),
        currency: type('string').describe(
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        ),
        'daily_limit?': AmountSchema.describe(
          "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
        ),
        'description?': type('string').describe(
          "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
        ),
        'reason?': type('string').describe(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
        ),
        'reason_description?': type('string').describe(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
        ),
        'savings_goal?': AmountSchema.describe(
          'The Savings Goal set for this MonetaryAccountSavings.',
        ),
        'setting?': MonetaryAccountSettingSchema.describe(
          'The settings of the MonetaryAccountSavings.',
        ),
        'status?': type('string').describe(
          'The status of the MonetaryAccountSavings. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountSavings. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        'sub_status?': type('string').describe(
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
      }),
    )
    .output(MonetaryAccountSavingsUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(MonetaryAccountReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDAttachment: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        body: AttachmentMonetaryAccountSchema,
      }),
    )
    .output(AttachmentMonetaryAccountCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDAttachmentAttachmentIDContent: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        attachmentID: 'number.integer',
      }),
    )
    .output(type(AttachmentMonetaryAccountContentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'bunqme-fundraiser-resultID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentBunqMeFundraiserResultListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'bunqme-fundraiser-resultID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'bunqme-fundraiser-resultID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'bunqme-fundraiser-resultID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'bunqme-fundraiser-resultID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentBunqMeFundraiserResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'bunqme-fundraiser-resultID': 'number.integer',
        }),
      )
      .output(type(NoteTextBunqMeFundraiserResultListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'bunqme-fundraiser-resultID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'bunqme-fundraiser-resultID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextBunqMeFundraiserResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'bunqme-fundraiser-resultID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextBunqMeFundraiserResultUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'bunqme-fundraiser-resultID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextBunqMeFundraiserResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(BunqMeFundraiserResultReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(BunqMeTabListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTab: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        bunqme_tab_entry: BunqMeTabEntrySchema.describe(
          'The bunq.me entry containing the payment information.',
        ),
        'status?': type('string').describe(
          'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
        ),
      }),
    )
    .output(BunqMeTabCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabResultResponseItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(BunqMeTabResultResponseReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(BunqMeTabReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        bunqme_tab_entry: BunqMeTabEntrySchema.describe(
          'The bunq.me entry containing the payment information.',
        ),
        'status?': type('string').describe(
          'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
        ),
      }),
    )
    .output(BunqMeTabUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyCloudPaymentQuote: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        pointers: type(PointerSchema).array().describe('The points we want to know the fees for.'),
      }),
    )
    .output(CurrencyCloudPaymentQuoteCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversion: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(CurrencyConversionListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuote: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        amount: AmountSchema.describe('The amount to convert.'),
        counterparty_alias: PointerSchema.describe(
          'The Alias of the party we are transferring the money to.',
        ),
        currency_source: type('string').describe('The currency we are converting.'),
        currency_target: type('string').describe('The currency we are converting towards.'),
        'status?': type('string').describe('The status of the quote.'),
      }),
    )
    .output(CurrencyConversionQuoteCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(CurrencyConversionQuoteReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        amount: AmountSchema.describe('The amount to convert.'),
        counterparty_alias: PointerSchema.describe(
          'The Alias of the party we are transferring the money to.',
        ),
        currency_source: type('string').describe('The currency we are converting.'),
        currency_target: type('string').describe('The currency we are converting towards.'),
        'status?': type('string').describe('The status of the quote.'),
      }),
    )
    .output(CurrencyConversionQuoteUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(CurrencyConversionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(ExportStatementListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatement: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        date_end: type('string').describe('The end date for making statements.'),
        date_start: type('string').describe('The start date for making statements.'),
        'include_attachment?': type('boolean').describe(
          'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
        ),
        'regional_format?': type('string').describe(
          'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
        ),
        statement_format: type('string').describe(
          'The format type of statement. Allowed values: MT940, CSV, PDF.',
        ),
      }),
    )
    .output(ExportStatementCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementCustomerStatementIDContent:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'customer-statementID': 'number.integer',
        }),
      )
      .output(type(ExportStatementContentListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(ExportStatementReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(ExportStatementDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(DraftPaymentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPayment: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        entries: type(DraftPaymentEntrySchema)
          .array()
          .describe(
            'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
          ),
        number_of_required_accepts: type('number.integer').describe(
          'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
        ),
        'previous_updated_timestamp?': type('string').describe(
          'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
        ),
        'schedule?': ScheduleSchema.describe(
          'The schedule details when creating or updating a scheduled payment.',
        ),
        'status?': type('string').describe('The status of the DraftPayment.'),
      }),
    )
    .output(DraftPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'draft-paymentID': 'number.integer',
      }),
    )
    .output(type(NoteAttachmentDraftPaymentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'draft-paymentID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentDraftPaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'draft-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentDraftPaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'draft-paymentID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentDraftPaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'draft-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentDraftPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'draft-paymentID': 'number.integer',
      }),
    )
    .output(type(NoteTextDraftPaymentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteText: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'draft-paymentID': 'number.integer',
        'content?': type('string').describe('The content of the note.'),
      }),
    )
    .output(NoteTextDraftPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'draft-paymentID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(NoteTextDraftPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'draft-paymentID': 'number.integer',
        itemId: 'number.integer',
        'content?': type('string').describe('The content of the note.'),
      }),
    )
    .output(NoteTextDraftPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'draft-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextDraftPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(DraftPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        entries: type(DraftPaymentEntrySchema)
          .array()
          .describe(
            'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
          ),
        number_of_required_accepts: type('number.integer').describe(
          'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
        ),
        'previous_updated_timestamp?': type('string').describe(
          'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
        ),
        'schedule?': ScheduleSchema.describe(
          'The schedule details when creating or updating a scheduled payment.',
        ),
        'status?': type('string').describe('The status of the DraftPayment.'),
      }),
    )
    .output(DraftPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatement: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        eventID: 'number.integer',
        body: ExportStatementPaymentSchema,
      }),
    )
    .output(ExportStatementPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        eventID: 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(ExportStatementPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementStatementIDContent: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        eventID: 'number.integer',
        statementID: 'number.integer',
      }),
    )
    .output(type(ExportStatementPaymentContentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRib: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(ExportRibListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDExportRib: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        body: ExportRibSchema,
      }),
    )
    .output(ExportRibCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibExportRibIDContent: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'export-ribID': 'number.integer',
      }),
    )
    .output(type(ExportRibContentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(ExportRibReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(ExportRibDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(IdealMerchantTransactionListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransaction: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'alias?': LabelMonetaryAccountSchema.describe(
          'The alias of the monetary account to add money to.',
        ),
        'amount_guaranteed?': AmountSchema.describe(
          'In case of a successful transaction, the amount of money that will be transferred.',
        ),
        'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
        'counterparty_alias?': LabelMonetaryAccountSchema.describe(
          'The alias of the monetary account the money comes from.',
        ),
        'expiration?': type('string').describe('When the transaction will expire.'),
        'issuer?': type('string').describe('The BIC of the issuer.'),
        'issuer_authentication_url?': type('string').describe('The URL to visit to '),
        'issuer_name?': type('string').describe('The Name of the issuer.'),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account this ideal merchant transaction links to.',
        ),
        'purchase_identifier?': type('string').describe(
          "The 'purchase ID' of the iDEAL transaction.",
        ),
        'status?': type('string').describe('The status of the transaction.'),
        'status_timestamp?': type('string').describe('When the status was last updated.'),
        'transaction_identifier?': type('string').describe(
          "The 'transaction ID' of the iDEAL transaction.",
        ),
      }),
    )
    .output(IdealMerchantTransactionCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'ideal-merchant-transactionID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentIdealMerchantTransactionListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'ideal-merchant-transactionID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'ideal-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'ideal-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'ideal-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentIdealMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'ideal-merchant-transactionID': 'number.integer',
        }),
      )
      .output(type(NoteTextIdealMerchantTransactionListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'ideal-merchant-transactionID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextIdealMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'ideal-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextIdealMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'ideal-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextIdealMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'ideal-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextIdealMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(IdealMerchantTransactionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoice: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(InvoiceListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(InvoiceReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardAction: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(MasterCardActionListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(MasterCardActionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentMasterCardActionListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentMasterCardActionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentMasterCardActionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentMasterCardActionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentMasterCardActionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
        }),
      )
      .output(type(NoteTextMasterCardActionListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextMasterCardActionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextMasterCardActionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextMasterCardActionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextMasterCardActionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDPayment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'mastercard-actionID': 'number.integer',
        }),
      )
      .output(type(MasterCardPaymentListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(NotificationFilterUrlMonetaryAccountListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrl: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'notification_filters?': type(NotificationFilterUrlSchema)
          .array()
          .describe(
            'The types of notifications that will result in a url notification for this monetary account.',
          ),
      }),
    )
    .output(NotificationFilterUrlMonetaryAccountCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPayment: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(PaymentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPayment: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'address_billing?': AddressSchema.describe(
          'A billing Address provided with the Payment, currently unused.',
        ),
        'address_shipping?': AddressSchema.describe(
          'A shipping Address provided with the Payment, currently unused.',
        ),
        'alias?': LabelMonetaryAccountSchema.describe(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        'allow_bunqto?': type('boolean').describe(
          'Whether or not sending a bunq.to payment is allowed.',
        ),
        'amount?': AmountSchema.describe(
          'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
        ),
        'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
          .array()
          .describe('The Attachments attached to the Payment.'),
        'balance_after_mutation?': AmountSchema.describe(
          'The new balance of the monetary account after the mutation.',
        ),
        'batch_id?': type('number.integer').describe(
          'The id of the PaymentBatch if this Payment was part of one.',
        ),
        'bunqto_expiry?': type('string').describe('When bunq.to payment is about to expire.'),
        'bunqto_share_url?': type('string').describe('The status of the bunq.to payment.'),
        'bunqto_status?': type('string').describe('The status of the bunq.to payment.'),
        'bunqto_sub_status?': type('string').describe('The sub status of the bunq.to payment.'),
        'bunqto_time_responded?': type('string').describe(
          'The timestamp of when the bunq.to payment was responded to.',
        ),
        'counterparty_alias?': LabelMonetaryAccountSchema.describe(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
        ),
        'created?': type('string').describe('The timestamp when the Payment was done.'),
        'description?': type('string').describe(
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        ),
        'geolocation?': GeolocationSchema.describe(
          'The Geolocation where the Payment was done from.',
        ),
        'id?': type('number.integer').describe('The id of the created Payment.'),
        'merchant_reference?': type('string').describe(
          'Optional data included with the Payment specific to the merchant.',
        ),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        ),
        'payment_auto_allocate_instance?': PaymentAutoAllocateInstanceSchema.describe(
          'A reference to the PaymentAutoAllocateInstance if it exists.',
        ),
        'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
          .array()
          .describe(
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          ),
        'scheduled_id?': type('number.integer').describe(
          'The id of the JobScheduled if the Payment was scheduled.',
        ),
        'sub_type?': type('string').describe(
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        ),
        'type?': type('string').describe(
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        ),
        'updated?': type('string').describe(
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        ),
      }),
    )
    .output(PaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(PaymentAutoAllocateListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocate: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        definition: type(PaymentAutoAllocateDefinitionSchema)
          .array()
          .describe('The definition of how the money should be allocated.'),
        payment_id: type('number.integer').describe(
          'The payment that should be used to define the triggers for the payment auto allocate.',
        ),
        type: type('string').describe('Whether a payment should be sorted ONCE or RECURRING.'),
      }),
    )
    .output(PaymentAutoAllocateCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(PaymentAutoAllocateReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        definition: type(PaymentAutoAllocateDefinitionSchema)
          .array()
          .describe('The definition of how the money should be allocated.'),
        payment_id: type('number.integer').describe(
          'The payment that should be used to define the triggers for the payment auto allocate.',
        ),
        type: type('string').describe('Whether a payment should be sorted ONCE or RECURRING.'),
      }),
    )
    .output(PaymentAutoAllocateUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(PaymentAutoAllocateDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDDefinition:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'payment-auto-allocateID': 'number.integer',
        }),
      )
      .output(type(PaymentAutoAllocateDefinitionListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstance:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'payment-auto-allocateID': 'number.integer',
        }),
      )
      .output(type(PaymentAutoAllocateInstanceListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'payment-auto-allocateID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(PaymentAutoAllocateInstanceReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(PaymentBatchListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatch: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'payments?': PaymentBatchAnchoredPaymentSchema.describe(
          'The list of mutations that were made.',
        ),
      }),
    )
    .output(PaymentBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(PaymentBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        'payments?': PaymentBatchAnchoredPaymentSchema.describe(
          'The list of mutations that were made.',
        ),
      }),
    )
    .output(PaymentBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'payment-batchID': 'number.integer',
      }),
    )
    .output(type(NoteAttachmentPaymentBatchListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'payment-batchID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentPaymentBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'payment-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentPaymentBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'payment-batchID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentPaymentBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'payment-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentPaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'payment-batchID': 'number.integer',
      }),
    )
    .output(type(NoteTextPaymentBatchListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteText: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'payment-batchID': 'number.integer',
        'content?': type('string').describe('The content of the note.'),
      }),
    )
    .output(NoteTextPaymentBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'payment-batchID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(NoteTextPaymentBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'payment-batchID': 'number.integer',
        itemId: 'number.integer',
        'content?': type('string').describe('The content of the note.'),
      }),
    )
    .output(NoteTextPaymentBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'payment-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextPaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(PaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        paymentID: 'number.integer',
      }),
    )
    .output(type(NoteAttachmentPaymentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachment: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        paymentID: 'number.integer',
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
      }),
    )
    .output(NoteAttachmentPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        paymentID: 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(NoteAttachmentPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        paymentID: 'number.integer',
        itemId: 'number.integer',
        attachment_id: type('number.integer').describe(
          'The reference to the uploaded file to attach to this note.',
        ),
        'description?': type('string').describe('Optional description of the attachment.'),
      }),
    )
    .output(NoteAttachmentPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        paymentID: 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(NoteAttachmentPaymentDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        paymentID: 'number.integer',
      }),
    )
    .output(type(NoteTextPaymentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteText: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        paymentID: 'number.integer',
        'content?': type('string').describe('The content of the note.'),
      }),
    )
    .output(NoteTextPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        paymentID: 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(NoteTextPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        paymentID: 'number.integer',
        itemId: 'number.integer',
        'content?': type('string').describe('The content of the note.'),
      }),
    )
    .output(NoteTextPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        paymentID: 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(NoteTextPaymentDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(RequestInquiryListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiry: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'address_billing?': AddressSchema.describe(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        'address_shipping?': AddressSchema.describe(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        'allow_amount_higher?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
        ),
        'allow_amount_lower?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
        ),
        allow_bunqme: type('boolean').describe(
          'Whether or not sending a bunq.me request is allowed.',
        ),
        'amount_inquired?': AmountSchema.describe('The requested amount.'),
        'amount_responded?': AmountSchema.describe('The responded amount.'),
        'attachment?': type(BunqIdSchema)
          .array()
          .describe('The attachments attached to the payment.'),
        'batch_id?': type('number.integer').describe(
          'The id of the batch if the request was part of a batch.',
        ),
        'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
        'counterparty_alias?': LabelMonetaryAccountSchema.describe(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
        ),
        'created?': type('string').describe("The timestamp of the payment request's creation."),
        'description?': type('string').describe('The description of the inquiry.'),
        'event_id?': type('number.integer').describe(
          "The ID of the associated event if the request was made using 'split the bill'.",
        ),
        'geolocation?': GeolocationSchema.describe('The geolocation where the payment was done.'),
        'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
        'merchant_reference?': type('string').describe(
          "The client's custom reference that was attached to the request and the mutation.",
        ),
        'minimum_age?': type('number.integer').describe(
          'The minimum age the user accepting the RequestInquiry must have.',
        ),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the request response applies to.',
        ),
        'redirect_url?': type('string').describe(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        'require_address?': type('string').describe(
          'Whether or not an address must be provided on accept.',
        ),
        'scheduled_id?': type('number.integer').describe(
          'The id of the scheduled job if the request was scheduled.',
        ),
        'status?': type('string').describe('The status of the request.'),
        'time_expiry?': type('string').describe(
          'The timestamp of when the payment request expired.',
        ),
        'time_responded?': type('string').describe(
          'The timestamp of when the payment request was responded to.',
        ),
        'updated?': type('string').describe("The timestamp of the payment request's last update."),
        'user_alias_created?': LabelUserSchema.describe(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        'user_alias_revoked?': LabelUserSchema.describe(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        'want_tip?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
        ),
      }),
    )
    .output(RequestInquiryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(RequestInquiryBatchListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatch: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'event_id?': type('number.integer').describe(
          "The ID of the associated event if the request batch was made using 'split the bill'.",
        ),
        'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        'request_inquiries?': type(RequestInquirySchema)
          .array()
          .describe('The list of requests that were made.'),
        'status?': type('string').describe('The status of the request.'),
        'total_amount_inquired?': AmountSchema.describe(
          'The total amount originally inquired for this batch.',
        ),
      }),
    )
    .output(RequestInquiryBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(RequestInquiryBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        'event_id?': type('number.integer').describe(
          "The ID of the associated event if the request batch was made using 'split the bill'.",
        ),
        'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        'request_inquiries?': type(RequestInquirySchema)
          .array()
          .describe('The list of requests that were made.'),
        'status?': type('string').describe('The status of the request.'),
        'total_amount_inquired?': AmountSchema.describe(
          'The total amount originally inquired for this batch.',
        ),
      }),
    )
    .output(RequestInquiryBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiry-batchID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentRequestInquiryBatchListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiry-batchID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiry-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiry-batchID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiry-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentRequestInquiryBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiry-batchID': 'number.integer',
        }),
      )
      .output(type(NoteTextRequestInquiryBatchListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiry-batchID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextRequestInquiryBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiry-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextRequestInquiryBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiry-batchID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextRequestInquiryBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiry-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextRequestInquiryBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(RequestInquiryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        'address_billing?': AddressSchema.describe(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        'address_shipping?': AddressSchema.describe(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        'allow_amount_higher?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
        ),
        'allow_amount_lower?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
        ),
        allow_bunqme: type('boolean').describe(
          'Whether or not sending a bunq.me request is allowed.',
        ),
        'amount_inquired?': AmountSchema.describe('The requested amount.'),
        'amount_responded?': AmountSchema.describe('The responded amount.'),
        'attachment?': type(BunqIdSchema)
          .array()
          .describe('The attachments attached to the payment.'),
        'batch_id?': type('number.integer').describe(
          'The id of the batch if the request was part of a batch.',
        ),
        'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
        'counterparty_alias?': LabelMonetaryAccountSchema.describe(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
        ),
        'created?': type('string').describe("The timestamp of the payment request's creation."),
        'description?': type('string').describe('The description of the inquiry.'),
        'event_id?': type('number.integer').describe(
          "The ID of the associated event if the request was made using 'split the bill'.",
        ),
        'geolocation?': GeolocationSchema.describe('The geolocation where the payment was done.'),
        'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
        'merchant_reference?': type('string').describe(
          "The client's custom reference that was attached to the request and the mutation.",
        ),
        'minimum_age?': type('number.integer').describe(
          'The minimum age the user accepting the RequestInquiry must have.',
        ),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the request response applies to.',
        ),
        'redirect_url?': type('string').describe(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        'require_address?': type('string').describe(
          'Whether or not an address must be provided on accept.',
        ),
        'scheduled_id?': type('number.integer').describe(
          'The id of the scheduled job if the request was scheduled.',
        ),
        'status?': type('string').describe('The status of the request.'),
        'time_expiry?': type('string').describe(
          'The timestamp of when the payment request expired.',
        ),
        'time_responded?': type('string').describe(
          'The timestamp of when the payment request was responded to.',
        ),
        'updated?': type('string').describe("The timestamp of the payment request's last update."),
        'user_alias_created?': LabelUserSchema.describe(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        'user_alias_revoked?': LabelUserSchema.describe(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        'want_tip?': type('boolean').describe(
          '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
        ),
      }),
    )
    .output(RequestInquiryUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiryID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentRequestInquiryListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiryID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentRequestInquiryCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiryID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentRequestInquiryReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiryID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentRequestInquiryUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiryID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentRequestInquiryDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'request-inquiryID': 'number.integer',
      }),
    )
    .output(type(NoteTextRequestInquiryListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteText: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'request-inquiryID': 'number.integer',
        'content?': type('string').describe('The content of the note.'),
      }),
    )
    .output(NoteTextRequestInquiryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiryID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextRequestInquiryReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiryID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextRequestInquiryUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-inquiryID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextRequestInquiryDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponse: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(RequestResponseListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(RequestResponseReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        'address_billing?': AddressSchema.describe(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        'address_shipping?': AddressSchema.describe(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        'alias?': LabelMonetaryAccountSchema.describe(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
        ),
        'amount_inquired?': AmountSchema.describe('The requested Amount.'),
        'amount_responded?': AmountSchema.describe(
          'The Amount the RequestResponse was accepted with.',
        ),
        'attachment?': type(AttachmentSchema)
          .array()
          .describe('The Attachments attached to the RequestResponse.'),
        'counterparty_alias?': LabelMonetaryAccountSchema.describe(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
        ),
        'created?': type('string').describe('The timestamp when the Request Response was created.'),
        'credit_scheme_identifier?': type('string').describe(
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        ),
        'description?': type('string').describe(
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        ),
        'eligible_whitelist_id?': type('number.integer').describe(
          'The whitelist id for this action or null.',
        ),
        'event_id?': type('number.integer').describe('The ID of the latest event for the request.'),
        'geolocation?': GeolocationSchema.describe(
          'The Geolocation where the RequestResponse was created.',
        ),
        'id?': type('number.integer').describe('The id of the Request Response.'),
        'mandate_identifier?': type('string').describe(
          'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
        ),
        'minimum_age?': type('number.integer').describe(
          'The minimum age the user accepting the RequestResponse must have.',
        ),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the MonetaryAccount the RequestResponse was received on.',
        ),
        'redirect_url?': type('string').describe(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
          .array()
          .describe(
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          ),
        'require_address?': type('string').describe(
          'Whether or not an address must be provided on accept.',
        ),
        'status?': type('string').describe(
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        ),
        'sub_type?': type('string').describe(
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        ),
        'time_expiry?': type('string').describe(
          'The timestamp of when the RequestResponse expired or will expire.',
        ),
        'time_refund_requested?': type('string').describe(
          'The timestamp of when a refund request for the RequestResponse was claimed.',
        ),
        'time_refunded?': type('string').describe(
          'The timestamp of when the RequestResponse was refunded.',
        ),
        'time_responded?': type('string').describe(
          'The timestamp of when the RequestResponse was responded to.',
        ),
        'type?': type('string').describe(
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        ),
        'updated?': type('string').describe(
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        ),
        'user_refund_requested?': LabelUserSchema.describe(
          'The label of the user that requested the refund.',
        ),
      }),
    )
    .output(RequestResponseUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-responseID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentRequestResponseListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-responseID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentRequestResponseCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-responseID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentRequestResponseReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-responseID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentRequestResponseUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-responseID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentRequestResponseDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'request-responseID': 'number.integer',
      }),
    )
    .output(type(NoteTextRequestResponseListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-responseID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextRequestResponseCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-responseID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextRequestResponseReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-responseID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextRequestResponseUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'request-responseID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextRequestResponseDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedule: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(ScheduleListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(SchedulePaymentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePayment: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'payment?': SchedulePaymentEntrySchema.describe('The payment details.'),
        'schedule?': ScheduleSchema.describe('The schedule details.'),
        'status?': type('string').describe(
          'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        ),
      }),
    )
    .output(SchedulePaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatch: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'payments?': type(SchedulePaymentEntrySchema).array().describe('The payment details.'),
        'schedule?': ScheduleSchema.describe('The schedule details.'),
      }),
    )
    .output(SchedulePaymentBatchCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(SchedulePaymentBatchReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        'payments?': type(SchedulePaymentEntrySchema).array().describe('The payment details.'),
        'schedule?': ScheduleSchema.describe('The schedule details.'),
      }),
    )
    .output(SchedulePaymentBatchUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(SchedulePaymentBatchDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-payment-batchID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentSchedulePaymentBatchListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-payment-batchID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-payment-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-payment-batchID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-payment-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentSchedulePaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-payment-batchID': 'number.integer',
        }),
      )
      .output(type(NoteTextSchedulePaymentBatchListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-payment-batchID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextSchedulePaymentBatchCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-payment-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextSchedulePaymentBatchReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-payment-batchID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextSchedulePaymentBatchUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-payment-batchID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextSchedulePaymentBatchDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(SchedulePaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        'payment?': SchedulePaymentEntrySchema.describe('The payment details.'),
        'schedule?': ScheduleSchema.describe('The schedule details.'),
        'status?': type('string').describe(
          'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        ),
      }),
    )
    .output(SchedulePaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(SchedulePaymentDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-paymentID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentSchedulePaymentListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-paymentID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentSchedulePaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentSchedulePaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-paymentID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentSchedulePaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentSchedulePaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'schedule-paymentID': 'number.integer',
      }),
    )
    .output(type(NoteTextSchedulePaymentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-paymentID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextSchedulePaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextSchedulePaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-paymentID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextSchedulePaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'schedule-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextSchedulePaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(ScheduleReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstance: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        scheduleID: 'number.integer',
      }),
    )
    .output(type(ScheduleInstanceListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        scheduleID: 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(ScheduleInstanceReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        scheduleID: 'number.integer',
        itemId: 'number.integer',
        'error_message?': type(ErrorSchema)
          .array()
          .describe(
            'The message when the scheduled instance has run and failed due to user error.',
          ),
        'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
          .array()
          .describe(
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          ),
        'result_object?': ScheduleInstanceAnchorObjectSchema.describe(
          'The result object of this schedule instance. (Payment, PaymentBatch)',
        ),
        'scheduled_object?': ScheduleAnchorObjectSchema.describe(
          'The scheduled object. (Payment, PaymentBatch)',
        ),
        'state?': type('string').describe(
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        ),
        'time_end?': type('string').describe('The schedule end time (UTC).'),
        'time_start?': type('string').describe('The schedule start time (UTC).'),
      }),
    )
    .output(ScheduleInstanceUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          scheduleID: 'number.integer',
          'schedule-instanceID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentScheduleInstanceListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          scheduleID: 'number.integer',
          'schedule-instanceID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentScheduleInstanceCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          scheduleID: 'number.integer',
          'schedule-instanceID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentScheduleInstanceReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          scheduleID: 'number.integer',
          'schedule-instanceID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentScheduleInstanceUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          scheduleID: 'number.integer',
          'schedule-instanceID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentScheduleInstanceDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          scheduleID: 'number.integer',
          'schedule-instanceID': 'number.integer',
        }),
      )
      .output(type(NoteTextScheduleInstanceListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          scheduleID: 'number.integer',
          'schedule-instanceID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextScheduleInstanceCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          scheduleID: 'number.integer',
          'schedule-instanceID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextScheduleInstanceReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          scheduleID: 'number.integer',
          'schedule-instanceID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextScheduleInstanceUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          scheduleID: 'number.integer',
          'schedule-instanceID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextScheduleInstanceDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(ShareInviteMonetaryAccountInquiryListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiry: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        'access_type?': type('string').describe('Type of access that is in place.'),
        'alias?': LabelMonetaryAccountSchema.describe(
          "The label of the monetary account that's being shared.",
        ),
        'counter_user_alias?': LabelUserSchema.describe('The label of the user to share with.'),
        'draft_share_invite_bank_id?': type('number.integer').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
        ),
        'end_date?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
        ),
        'id?': type('number.integer').describe('The id of the newly created share invite.'),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the share applies to.',
        ),
        'relationship?': type('string').describe(
          'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        ),
        'share_detail?': ShareDetailSchema.describe(
          'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
        ),
        'share_type?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
        ),
        'start_date?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
        ),
        'status?': type('string').describe(
          'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        ),
        'user_alias_created?': LabelUserSchema.describe('The user who created the share.'),
        'user_alias_revoked?': LabelUserSchema.describe('The user who revoked the share.'),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
        'access_type?': type('string').describe('Type of access that is in place.'),
        'alias?': LabelMonetaryAccountSchema.describe(
          "The label of the monetary account that's being shared.",
        ),
        'counter_user_alias?': LabelUserSchema.describe('The label of the user to share with.'),
        'draft_share_invite_bank_id?': type('number.integer').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
        ),
        'end_date?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
        ),
        'id?': type('number.integer').describe('The id of the newly created share invite.'),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the share applies to.',
        ),
        'relationship?': type('string').describe(
          'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        ),
        'share_detail?': ShareDetailSchema.describe(
          'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
        ),
        'share_type?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
        ),
        'start_date?': type('string').describe(
          'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
        ),
        'status?': type('string').describe(
          'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        ),
        'user_alias_created?': LabelUserSchema.describe('The user who created the share.'),
        'user_alias_revoked?': LabelUserSchema.describe('The user who revoked the share.'),
      }),
    )
    .output(ShareInviteMonetaryAccountInquiryUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransaction: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(SofortMerchantTransactionListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(SofortMerchantTransactionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'sofort-merchant-transactionID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentSofortMerchantTransactionListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'sofort-merchant-transactionID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'sofort-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'sofort-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'sofort-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentSofortMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'sofort-merchant-transactionID': 'number.integer',
        }),
      )
      .output(type(NoteTextSofortMerchantTransactionListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'sofort-merchant-transactionID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextSofortMerchantTransactionCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'sofort-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextSofortMerchantTransactionReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'sofort-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextSofortMerchantTransactionUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'sofort-merchant-transactionID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextSofortMerchantTransactionDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(BankSwitchServiceNetherlandsIncomingPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'switch-service-paymentID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'switch-service-paymentID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'switch-service-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'switch-service-paymentID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'switch-service-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'switch-service-paymentID': 'number.integer',
        }),
      )
      .output(type(NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'switch-service-paymentID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'switch-service-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'switch-service-paymentID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          'switch-service-paymentID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransaction: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(TranslinkTransactionListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransaction: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        description: type('string').describe('Description of the payment request.'),
        payments: type(PaymentSchema)
          .array()
          .describe('The list of payments we want to send in a single transaction.'),
        reference: type('string').describe('The request reference.'),
        type: type('string').describe(
          'Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.',
        ),
      }),
    )
    .output(TranslinkTransactionCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(TranslinkTransactionReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSdd: t.procedure
    .input(type({ userID: 'number.integer', 'monetary-accountID': 'number.integer' }))
    .output(type(WhitelistSddMonetaryAccountPayingListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'monetary-accountID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(WhitelistSddMonetaryAccountPayingReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          whitelistID: 'number.integer',
          'whitelist-resultID': 'number.integer',
        }),
      )
      .output(type(NoteAttachmentWhitelistResultListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachment:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          whitelistID: 'number.integer',
          'whitelist-resultID': 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentWhitelistResultCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          whitelistID: 'number.integer',
          'whitelist-resultID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentWhitelistResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          whitelistID: 'number.integer',
          'whitelist-resultID': 'number.integer',
          itemId: 'number.integer',
          attachment_id: type('number.integer').describe(
            'The reference to the uploaded file to attach to this note.',
          ),
          'description?': type('string').describe('Optional description of the attachment.'),
        }),
      )
      .output(NoteAttachmentWhitelistResultUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          whitelistID: 'number.integer',
          'whitelist-resultID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteAttachmentWhitelistResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          whitelistID: 'number.integer',
          'whitelist-resultID': 'number.integer',
        }),
      )
      .output(type(NoteTextWhitelistResultListingSchema).array())
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteText:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          whitelistID: 'number.integer',
          'whitelist-resultID': 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextWhitelistResultCreateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          whitelistID: 'number.integer',
          'whitelist-resultID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextWhitelistResultReadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          whitelistID: 'number.integer',
          'whitelist-resultID': 'number.integer',
          itemId: 'number.integer',
          'content?': type('string').describe('The content of the note.'),
        }),
      )
      .output(NoteTextWhitelistResultUpdateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemId:
    t.procedure
      .input(
        type({
          userID: 'number.integer',
          'monetary-accountID': 'number.integer',
          whitelistID: 'number.integer',
          'whitelist-resultID': 'number.integer',
          itemId: 'number.integer',
        }),
      )
      .output(NoteTextWhitelistResultDeleteSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUserUserIDNotificationFilterEmail: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(NotificationFilterEmailListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterEmail: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'notification_filters?': type(NotificationFilterEmailSchema)
          .array()
          .describe(
            'The types of notifications that will result in a email notification for this user.',
          ),
      }),
    )
    .output(NotificationFilterEmailCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDNotificationFilterPush: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(NotificationFilterPushListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterPush: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'notification_filters?': type(NotificationFilterPushSchema)
          .array()
          .describe(
            'The types of notifications that will result in a push notification for this user.',
          ),
      }),
    )
    .output(NotificationFilterPushCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDNotificationFilterUrl: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(NotificationFilterUrlListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDNotificationFilterUrl: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'notification_filters?': type(NotificationFilterUrlSchema)
          .array()
          .describe(
            'The types of notifications that will result in a url notification for this user.',
          ),
      }),
    )
    .output(NotificationFilterUrlCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClient: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(OauthClientListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDOauthClient: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'status?': type('string').describe(
          'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
        ),
      }),
    )
    .output(OauthClientCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(OauthClientReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDOauthClientItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        'status?': type('string').describe(
          'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
        ),
      }),
    )
    .output(OauthClientUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientOauthClientIDCallbackUrl: t.procedure
    .input(type({ userID: 'number.integer', 'oauth-clientID': 'number.integer' }))
    .output(type(OauthCallbackUrlListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDOauthClientOauthClientIDCallbackUrl: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'oauth-clientID': 'number.integer',
        url: type('string').describe('The URL for this callback.'),
      }),
    )
    .output(OauthCallbackUrlCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'oauth-clientID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(OauthCallbackUrlReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'oauth-clientID': 'number.integer',
        itemId: 'number.integer',
        url: type('string').describe('The URL for this callback.'),
      }),
    )
    .output(OauthCallbackUrlUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDOauthClientOauthClientIDCallbackUrlItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'oauth-clientID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(OauthCallbackUrlDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentAutoAllocate: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(PaymentAutoAllocateUserListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderDraftPayment: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(PaymentServiceProviderDraftPaymentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDPaymentServiceProviderDraftPayment: t.procedure
    .input(
      type({
        userID: 'number.integer',
        amount: AmountSchema.describe(
          'The Amount to transfer with the Payment. Must be bigger than 0.',
        ),
        counterparty_iban: type('string').describe('The IBAN of the counterparty.'),
        counterparty_name: type('string').describe('The name of the counterparty.'),
        description: type('string').describe('Description of the payment.'),
        sender_iban: type('string').describe('The IBAN of the sender.'),
        'sender_name?': type('string').describe('The name of the sender.'),
        'status?': type('string').describe(
          'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
        ),
      }),
    )
    .output(PaymentServiceProviderDraftPaymentCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDPaymentServiceProviderDraftPaymentItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(PaymentServiceProviderDraftPaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDPaymentServiceProviderDraftPaymentItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        amount: AmountSchema.describe(
          'The Amount to transfer with the Payment. Must be bigger than 0.',
        ),
        counterparty_iban: type('string').describe('The IBAN of the counterparty.'),
        counterparty_name: type('string').describe('The name of the counterparty.'),
        description: type('string').describe('Description of the payment.'),
        sender_iban: type('string').describe('The IBAN of the sender.'),
        'sender_name?': type('string').describe('The name of the sender.'),
        'status?': type('string').describe(
          'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
        ),
      }),
    )
    .output(PaymentServiceProviderDraftPaymentUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRegistryRegistryIDRegistrySettlement: t.procedure
    .input(type({ userID: 'number.integer', registryID: 'number.integer' }))
    .output(type(RegistrySettlementListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDRegistryRegistryIDRegistrySettlement: t.procedure
    .input(
      type({
        userID: 'number.integer',
        registryID: 'number.integer',
        body: RegistrySettlementSchema,
      }),
    )
    .output(RegistrySettlementCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRegistryRegistryIDRegistrySettlementItemId: t.procedure
    .input(
      type({ userID: 'number.integer', registryID: 'number.integer', itemId: 'number.integer' }),
    )
    .output(RegistrySettlementReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDReward: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(RewardListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRewardRecipient: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(RewardRecipientListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRewardRecipientItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(RewardRecipientReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRewardSender: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(RewardSenderListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRewardSenderItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(RewardSenderReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDRewardItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(RewardReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDSchedule: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(ScheduleUserListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDShareInviteMonetaryAccountResponse: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(ShareInviteMonetaryAccountResponseListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDShareInviteMonetaryAccountResponseItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(ShareInviteMonetaryAccountResponseReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDShareInviteMonetaryAccountResponseItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        'access_type?': type('string').describe(
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        ),
        'card_id?': type('number.integer').describe(
          'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
        ),
        'counter_alias?': LabelMonetaryAccountSchema.describe(
          'The monetary account and user who created the share.',
        ),
        'created?': type('string').describe(
          'The timestamp of the ShareInviteBankResponse creation.',
        ),
        'description?': type('string').describe(
          'The description of this share. It is basically the monetary account description.',
        ),
        'draft_share_invite_bank_id?': type('number.integer').describe(
          'The id of the draft share invite bank.',
        ),
        'end_date?': type('string').describe('The expiration date of this share.'),
        'id?': type('number.integer').describe('The id of the ShareInviteBankResponse.'),
        'monetary_account_id?': type('number.integer').describe(
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        ),
        'relation_user?': RelationUserSchema.describe('All of the relation users towards this MA.'),
        'share_detail?': ShareDetailSchema.describe('The share details.'),
        'share_type?': type('string').describe('The share type, either STANDARD or MUTUAL.'),
        'start_date?': type('string').describe('The start date of this share.'),
        'status?': type('string').describe(
          'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        ),
        'updated?': type('string').describe(
          'The timestamp of the ShareInviteBankResponse last update.',
        ),
        'user_alias_cancelled?': LabelUserSchema.describe(
          'The user who cancelled the share if it has been revoked or rejected.',
        ),
      }),
    )
    .output(ShareInviteMonetaryAccountResponseUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTokenQrRequestIdeal: t.procedure
    .input(
      type({
        userID: 'number.integer',
        token: type('string').describe('The token passed from a site or read from a QR code.'),
      }),
    )
    .output(TokenQrRequestIdealCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTokenQrRequestSofort: t.procedure
    .input(
      type({
        userID: 'number.integer',
        token: type('string').describe('The token passed from a site or read from a QR code.'),
      }),
    )
    .output(TokenQrRequestSofortCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseCurrency: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(TransferwiseCurrencyListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuote: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'amount_fee?': AmountSchema.describe('The fee amount.'),
        'amount_source?': AmountSchema.describe('The source amount.'),
        'amount_target?': AmountSchema.describe('The target amount.'),
        'created?': type('string').describe("The timestamp of the quote's creation."),
        currency_source: type('string').describe('The source currency.'),
        currency_target: type('string').describe('The target currency.'),
        'id?': type('number.integer').describe('The id of the quote.'),
        'quote_id?': type('string').describe('The quote id Transferwise needs.'),
        'rate?': type('string').describe('The rate.'),
        'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
        'time_expiry?': type('string').describe('The expiration timestamp of the quote.'),
        'updated?': type('string').describe("The timestamp of the quote's last update."),
      }),
    )
    .output(TransferwiseQuoteCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTemporary: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'amount_source?': AmountSchema.describe(
          'The source amount. Required if target amount is left empty.',
        ),
        'amount_target?': AmountSchema.describe(
          'The target amount. Required if source amount is left empty.',
        ),
        currency_source: type('string').describe('The source currency.'),
        currency_target: type('string').describe('The target currency.'),
      }),
    )
    .output(TransferwiseQuoteTemporaryCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTemporaryItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(TransferwiseQuoteTemporaryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(TransferwiseQuoteReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: t.procedure
    .input(type({ userID: 'number.integer', 'transferwise-quoteID': 'number.integer' }))
    .output(type(TransferwiseAccountQuoteListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipient: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'transferwise-quoteID': 'number.integer',
        'country?': type('string').describe('The country of the receiving account.'),
        'detail?': type(TransferwiseRequirementFieldSchema)
          .array()
          .describe(
            'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
          ),
        name_account_holder: type('string').describe('The name of the account holder.'),
        type: type('string').describe(
          'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
        ),
      }),
    )
    .output(TransferwiseAccountQuoteCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement: t.procedure
    .input(type({ userID: 'number.integer', 'transferwise-quoteID': 'number.integer' }))
    .output(type(TransferwiseAccountRequirementListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirement: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'transferwise-quoteID': 'number.integer',
        'country?': type('string').describe('The country of the receiving account.'),
        'detail?': type(TransferwiseRequirementFieldSchema)
          .array()
          .describe(
            'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
          ),
        name_account_holder: type('string').describe('The name of the account holder.'),
        type: type('string').describe(
          'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
        ),
      }),
    )
    .output(TransferwiseAccountRequirementCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'transferwise-quoteID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(TransferwiseAccountQuoteReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'transferwise-quoteID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(TransferwiseAccountQuoteDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: t.procedure
    .input(type({ userID: 'number.integer', 'transferwise-quoteID': 'number.integer' }))
    .output(type(TransferwiseTransferListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransfer: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'transferwise-quoteID': 'number.integer',
        'alias?': LabelMonetaryAccountSchema.describe(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        'amount_source?': AmountSchema.describe('The source amount.'),
        'amount_target?': AmountSchema.describe('The target amount.'),
        'counterparty_alias?': LabelMonetaryAccountSchema.describe(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
        ),
        monetary_account_id: type('string').describe(
          'The id of the monetary account the payment should be made from.',
        ),
        'pay_in_reference?': type('string').describe('The Pay-In reference of the payment.'),
        'quote?': TransferwiseQuoteSchema.describe(
          'The quote details used to created the payment.',
        ),
        'rate?': type('string').describe('The rate of the payment.'),
        recipient_id: type('string').describe('The id of the target account.'),
        'reference?': type('string').describe('The reference of the payment.'),
        'status?': type('string').describe('The status.'),
        'status_transferwise?': type('string').describe('The status as Transferwise reports it.'),
        'status_transferwise_issue?': type('string').describe(
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        ),
        'sub_status?': type('string').describe('The subStatus.'),
        'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
      }),
    )
    .output(TransferwiseTransferCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferRequirement: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'transferwise-quoteID': 'number.integer',
        'detail?': type(TransferwiseRequirementFieldSchema)
          .array()
          .describe(
            'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
          ),
        recipient_id: type('string').describe('The id of the target account.'),
      }),
    )
    .output(TransferwiseTransferRequirementCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'transferwise-quoteID': 'number.integer',
        itemId: 'number.integer',
      }),
    )
    .output(TransferwiseTransferReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTransferwiseUser: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(TransferwiseUserListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDTransferwiseUser: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'oauth_code?': type('string').describe(
          "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
        ),
      }),
    )
    .output(TransferwiseUserCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDTreeProgress: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(TreeProgressListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSdd: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(WhitelistSddListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddOneOff: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(WhitelistSddOneOffListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDWhitelistSddOneOff: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'maximum_amount_per_month?': AmountSchema.describe(
          'The maximum amount of money that is allowed to be deducted based on the whitelist.',
        ),
        monetary_account_paying_id: type('number.integer').describe(
          'ID of the monetary account of which you want to pay from.',
        ),
        request_id: type('number.integer').describe(
          'ID of the request for which you want to whitelist the originating SDD.',
        ),
      }),
    )
    .output(WhitelistSddOneOffCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(WhitelistSddOneOffReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        'maximum_amount_per_month?': AmountSchema.describe(
          'The maximum amount of money that is allowed to be deducted based on the whitelist.',
        ),
        monetary_account_paying_id: type('number.integer').describe(
          'ID of the monetary account of which you want to pay from.',
        ),
        request_id: type('number.integer').describe(
          'ID of the request for which you want to whitelist the originating SDD.',
        ),
      }),
    )
    .output(WhitelistSddOneOffUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDWhitelistSddOneOffItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(WhitelistSddOneOffDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddRecurring: t.procedure
    .input(type({ userID: 'number.integer' }))
    .output(type(WhitelistSddRecurringListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUserIDWhitelistSddRecurring: t.procedure
    .input(
      type({
        userID: 'number.integer',
        'maximum_amount_per_month?': AmountSchema.describe(
          'The maximum amount of money that is allowed to be deducted based on the whitelist.',
        ),
        monetary_account_paying_id: type('number.integer').describe(
          'ID of the monetary account of which you want to pay from.',
        ),
        request_id: type('number.integer').describe(
          'ID of the request for which you want to whitelist the originating SDD.',
        ),
      }),
    )
    .output(WhitelistSddRecurringCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(WhitelistSddRecurringReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(
      type({
        userID: 'number.integer',
        itemId: 'number.integer',
        'maximum_amount_per_month?': AmountSchema.describe(
          'The maximum amount of money that is allowed to be deducted based on the whitelist.',
        ),
        monetary_account_paying_id: type('number.integer').describe(
          'ID of the monetary account of which you want to pay from.',
        ),
        request_id: type('number.integer').describe(
          'ID of the request for which you want to whitelist the originating SDD.',
        ),
      }),
    )
    .output(WhitelistSddRecurringUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIDWhitelistSddRecurringItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(WhitelistSddRecurringDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIDWhitelistSddItemId: t.procedure
    .input(type({ userID: 'number.integer', itemId: 'number.integer' }))
    .output(WhitelistSddReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
