import { Elysia } from 'elysia'
import {
  AdditionalInformationSchema,
  AdditionalTransactionInformationCategorySchema,
  AdditionalTransactionInformationCategoryListingSchema,
  AdditionalTransactionInformationCategoryUserDefinedSchema,
  AdditionalTransactionInformationCategoryUserDefinedCreateSchema,
  AddressSchema,
  AmountSchema,
  AttachmentSchema,
  AttachmentConversationContentListingSchema,
  AttachmentMasterCardActionRefundSchema,
  AttachmentMonetaryAccountSchema,
  AttachmentMonetaryAccountContentListingSchema,
  AttachmentMonetaryAccountCreateSchema,
  AttachmentMonetaryAccountPaymentSchema,
  AttachmentPublicSchema,
  AttachmentUrlSchema,
  AttachmentUserContentListingSchema,
  AttachmentUserReadSchema,
  AvatarSchema,
  BankSwitchServiceNetherlandsIncomingSchema,
  BankSwitchServiceNetherlandsIncomingPaymentSchema,
  BankSwitchServiceNetherlandsIncomingPaymentReadSchema,
  BillingContractSubscriptionSchema,
  BillingContractSubscriptionListingSchema,
  BirdeeInvestmentPortfolioSchema,
  BirdeeInvestmentPortfolioBalanceSchema,
  BirdeeInvestmentPortfolioGoalSchema,
  BirdeePortfolioAllocationSchema,
  BunqIdSchema,
  BunqMeFundraiserProfileSchema,
  BunqMeFundraiserProfileUserListingSchema,
  BunqMeFundraiserProfileUserReadSchema,
  BunqMeFundraiserResultSchema,
  BunqMeFundraiserResultReadSchema,
  BunqMeMerchantAvailableSchema,
  BunqMeTabSchema,
  BunqMeTabCreateSchema,
  BunqMeTabEntrySchema,
  BunqMeTabListingSchema,
  BunqMeTabReadSchema,
  BunqMeTabResultInquirySchema,
  BunqMeTabResultResponseSchema,
  BunqMeTabResultResponseReadSchema,
  BunqMeTabUpdateSchema,
  CardSchema,
  CardBatchSchema,
  CardBatchCreateSchema,
  CardBatchEntrySchema,
  CardBatchReplaceSchema,
  CardBatchReplaceCreateSchema,
  CardBatchReplaceEntrySchema,
  CardCountryPermissionSchema,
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
  CardPinAssignmentSchema,
  CardPrimaryAccountNumberSchema,
  CardReadSchema,
  CardReplaceSchema,
  CardReplaceCreateSchema,
  CardReplacementSchema,
  CardUpdateSchema,
  CashbackPayoutItemSchema,
  CertificateSchema,
  CertificatePinnedSchema,
  CertificatePinnedCreateSchema,
  CertificatePinnedDeleteSchema,
  CertificatePinnedListingSchema,
  CertificatePinnedReadSchema,
  CoOwnerSchema,
  CoOwnerInviteResponseSchema,
  CompanySchema,
  CompanyCreateSchema,
  CompanyEmployeeCardSchema,
  CompanyEmployeeCardReceiptSchema,
  CompanyEmployeeSettingAdyenCardTransactionSchema,
  CompanyListingSchema,
  CompanyReadSchema,
  CompanyUpdateSchema,
  CompanyVatNumberSchema,
  ConfirmationOfFundsSchema,
  ConfirmationOfFundsCreateSchema,
  CurrencyCloudBeneficiarySchema,
  CurrencyCloudBeneficiaryCreateSchema,
  CurrencyCloudBeneficiaryListingSchema,
  CurrencyCloudBeneficiaryReadSchema,
  CurrencyCloudBeneficiaryRequirementFieldSchema,
  CurrencyCloudBeneficiaryRequirementListingSchema,
  CurrencyCloudPaymentQuoteSchema,
  CurrencyCloudPaymentQuoteCreateSchema,
  CurrencyConversionSchema,
  CurrencyConversionListingSchema,
  CurrencyConversionQuoteSchema,
  CurrencyConversionQuoteCreateSchema,
  CurrencyConversionQuoteReadSchema,
  CurrencyConversionQuoteUpdateSchema,
  CurrencyConversionReadSchema,
  CustomerSchema,
  CustomerLimitSchema,
  CustomerLimitListingSchema,
  DraftPaymentSchema,
  DraftPaymentAnchorObjectSchema,
  DraftPaymentCreateSchema,
  DraftPaymentEntrySchema,
  DraftPaymentListingSchema,
  DraftPaymentReadSchema,
  DraftPaymentResponseSchema,
  DraftPaymentUpdateSchema,
  ErrorSchema,
  EventSchema,
  EventListingSchema,
  EventObjectSchema,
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
  FeatureAnnouncementSchema,
  FeatureAnnouncementReadSchema,
  FulfillmentSchema,
  GeolocationSchema,
  GinmonTransactionSchema,
  IdealMerchantTransactionSchema,
  IdealMerchantTransactionCreateSchema,
  IdealMerchantTransactionListingSchema,
  IdealMerchantTransactionReadSchema,
  ImageSchema,
  InsightEventListingSchema,
  InsightListingSchema,
  InsightPreferenceDateListingSchema,
  InvoiceSchema,
  InvoiceByUserListingSchema,
  InvoiceByUserReadSchema,
  InvoiceExportPdfSchema,
  InvoiceExportPdfContentListingSchema,
  InvoiceExportPdfCreateSchema,
  InvoiceExportPdfDeleteSchema,
  InvoiceExportPdfReadSchema,
  InvoiceExportPdfUpdateSchema,
  InvoiceItemSchema,
  InvoiceItemGroupSchema,
  InvoiceListingSchema,
  InvoiceReadSchema,
  IssuerSchema,
  LabelCardSchema,
  LabelMonetaryAccountSchema,
  LabelUserSchema,
  MasterCardActionSchema,
  MasterCardActionListingSchema,
  MasterCardActionReadSchema,
  MasterCardActionReferenceSchema,
  MasterCardActionRefundSchema,
  MasterCardActionReportSchema,
  MasterCardIdentityCheckChallengeRequestUserSchema,
  MasterCardIdentityCheckChallengeRequestUserReadSchema,
  MasterCardIdentityCheckChallengeRequestUserUpdateSchema,
  MasterCardPaymentListingSchema,
  MonetaryAccountSchema,
  MonetaryAccountBankSchema,
  MonetaryAccountBankCreateSchema,
  MonetaryAccountBankListingSchema,
  MonetaryAccountBankReadSchema,
  MonetaryAccountBankUpdateSchema,
  MonetaryAccountBudgetSchema,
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
  MonetaryAccountInvestmentSchema,
  MonetaryAccountJointSchema,
  MonetaryAccountJointCreateSchema,
  MonetaryAccountJointListingSchema,
  MonetaryAccountJointReadSchema,
  MonetaryAccountJointUpdateSchema,
  MonetaryAccountLightSchema,
  MonetaryAccountListingSchema,
  MonetaryAccountProfileSchema,
  MonetaryAccountProfileDrainSchema,
  MonetaryAccountProfileFillSchema,
  MonetaryAccountReadSchema,
  MonetaryAccountSavingsSchema,
  MonetaryAccountSavingsCreateSchema,
  MonetaryAccountSavingsListingSchema,
  MonetaryAccountSavingsReadSchema,
  MonetaryAccountSavingsUpdateSchema,
  MonetaryAccountSettingSchema,
  MonetaryAccountSwitchServiceSchema,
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
  NotificationFilterSchema,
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
  OpenBankingAccountSchema,
  OpenBankingProviderBankSchema,
  PartnerPromotionCashbackSchema,
  PaymentSchema,
  PaymentArrivalExpectedSchema,
  PaymentAutoAllocateSchema,
  PaymentAutoAllocateCreateSchema,
  PaymentAutoAllocateDefinitionSchema,
  PaymentAutoAllocateDefinitionListingSchema,
  PaymentAutoAllocateDeleteSchema,
  PaymentAutoAllocateInstanceSchema,
  PaymentAutoAllocateInstanceListingSchema,
  PaymentAutoAllocateInstanceReadSchema,
  PaymentAutoAllocateListingSchema,
  PaymentAutoAllocateReadSchema,
  PaymentAutoAllocateUpdateSchema,
  PaymentAutoAllocateUserListingSchema,
  PaymentBatchSchema,
  PaymentBatchAnchoredPaymentSchema,
  PaymentBatchCreateSchema,
  PaymentBatchListingSchema,
  PaymentBatchReadSchema,
  PaymentBatchUpdateSchema,
  PaymentCreateSchema,
  PaymentFeeSchema,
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
  PaymentSuspendedOutgoingSchema,
  PermittedDeviceSchema,
  PermittedIpSchema,
  PermittedIpCreateSchema,
  PermittedIpListingSchema,
  PermittedIpReadSchema,
  PermittedIpUpdateSchema,
  PointMutationSchema,
  PointerSchema,
  RelationUserSchema,
  RequestInquirySchema,
  RequestInquiryBatchSchema,
  RequestInquiryBatchCreateSchema,
  RequestInquiryBatchListingSchema,
  RequestInquiryBatchReadSchema,
  RequestInquiryBatchUpdateSchema,
  RequestInquiryCreateSchema,
  RequestInquiryListingSchema,
  RequestInquiryReadSchema,
  RequestInquiryReferenceSchema,
  RequestInquiryUpdateSchema,
  RequestReferenceSplitTheBillAnchorObjectSchema,
  RequestResponseSchema,
  RequestResponseListingSchema,
  RequestResponseReadSchema,
  RequestResponseUpdateSchema,
  ScheduleSchema,
  ScheduleAnchorObjectSchema,
  ScheduleInstanceSchema,
  ScheduleInstanceAnchorObjectSchema,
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
  SchedulePaymentEntrySchema,
  SchedulePaymentListingSchema,
  SchedulePaymentReadSchema,
  SchedulePaymentUpdateSchema,
  ScheduleReadSchema,
  ScheduleUserListingSchema,
  ShareDetailSchema,
  ShareDetailDraftPaymentSchema,
  ShareDetailPaymentSchema,
  ShareDetailReadOnlySchema,
  ShareInviteMonetaryAccountInquirySchema,
  ShareInviteMonetaryAccountInquiryCreateSchema,
  ShareInviteMonetaryAccountInquiryListingSchema,
  ShareInviteMonetaryAccountInquiryReadSchema,
  ShareInviteMonetaryAccountInquiryUpdateSchema,
  ShareInviteMonetaryAccountResponseSchema,
  ShareInviteMonetaryAccountResponseListingSchema,
  ShareInviteMonetaryAccountResponseReadSchema,
  ShareInviteMonetaryAccountResponseUpdateSchema,
  SofortMerchantTransactionSchema,
  SofortMerchantTransactionListingSchema,
  SofortMerchantTransactionReadSchema,
  TaxResidentSchema,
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
  TransferwiseRequirementFieldSchema,
  TransferwiseRequirementFieldGroupSchema,
  TransferwiseRequirementFieldGroupValidationAsyncSchema,
  TransferwiseRequirementFieldGroupValidationAsyncParamsSchema,
  TransferwiseRequirementFieldGroupValuesAllowedSchema,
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
  UboSchema,
  UserApiKeySchema,
  UserApiKeyAnchoredUserSchema,
  UserBlocklistMasterCardMerchantSchema,
  UserCompanySchema,
  UserCredentialPasswordIpListingSchema,
  UserCredentialPasswordIpReadSchema,
  UserLegalNameListingSchema,
  UserListingSchema,
  UserPartnerPromotionCashbackSchema,
  UserPaymentServiceProviderSchema,
  UserPersonSchema,
  UserReadSchema,
  WhitelistSchema,
  WhitelistResultSchema,
  WhitelistResultViewAnchoredObjectSchema,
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
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    AdditionalInformation: AdditionalInformationSchema,
    AdditionalTransactionInformationCategory: AdditionalTransactionInformationCategorySchema,
    AdditionalTransactionInformationCategoryListing:
      AdditionalTransactionInformationCategoryListingSchema,
    AdditionalTransactionInformationCategoryUserDefined:
      AdditionalTransactionInformationCategoryUserDefinedSchema,
    AdditionalTransactionInformationCategoryUserDefinedCreate:
      AdditionalTransactionInformationCategoryUserDefinedCreateSchema,
    Address: AddressSchema,
    Amount: AmountSchema,
    Attachment: AttachmentSchema,
    AttachmentConversationContentListing: AttachmentConversationContentListingSchema,
    AttachmentMasterCardActionRefund: AttachmentMasterCardActionRefundSchema,
    AttachmentMonetaryAccount: AttachmentMonetaryAccountSchema,
    AttachmentMonetaryAccountContentListing: AttachmentMonetaryAccountContentListingSchema,
    AttachmentMonetaryAccountCreate: AttachmentMonetaryAccountCreateSchema,
    AttachmentMonetaryAccountPayment: AttachmentMonetaryAccountPaymentSchema,
    AttachmentPublic: AttachmentPublicSchema,
    AttachmentUrl: AttachmentUrlSchema,
    AttachmentUserContentListing: AttachmentUserContentListingSchema,
    AttachmentUserRead: AttachmentUserReadSchema,
    Avatar: AvatarSchema,
    BankSwitchServiceNetherlandsIncoming: BankSwitchServiceNetherlandsIncomingSchema,
    BankSwitchServiceNetherlandsIncomingPayment: BankSwitchServiceNetherlandsIncomingPaymentSchema,
    BankSwitchServiceNetherlandsIncomingPaymentRead:
      BankSwitchServiceNetherlandsIncomingPaymentReadSchema,
    BillingContractSubscription: BillingContractSubscriptionSchema,
    BillingContractSubscriptionListing: BillingContractSubscriptionListingSchema,
    BirdeeInvestmentPortfolio: BirdeeInvestmentPortfolioSchema,
    BirdeeInvestmentPortfolioBalance: BirdeeInvestmentPortfolioBalanceSchema,
    BirdeeInvestmentPortfolioGoal: BirdeeInvestmentPortfolioGoalSchema,
    BirdeePortfolioAllocation: BirdeePortfolioAllocationSchema,
    BunqId: BunqIdSchema,
    BunqMeFundraiserProfile: BunqMeFundraiserProfileSchema,
    BunqMeFundraiserProfileUserListing: BunqMeFundraiserProfileUserListingSchema,
    BunqMeFundraiserProfileUserRead: BunqMeFundraiserProfileUserReadSchema,
    BunqMeFundraiserResult: BunqMeFundraiserResultSchema,
    BunqMeFundraiserResultRead: BunqMeFundraiserResultReadSchema,
    BunqMeMerchantAvailable: BunqMeMerchantAvailableSchema,
    BunqMeTab: BunqMeTabSchema,
    BunqMeTabCreate: BunqMeTabCreateSchema,
    BunqMeTabEntry: BunqMeTabEntrySchema,
    BunqMeTabListing: BunqMeTabListingSchema,
    BunqMeTabRead: BunqMeTabReadSchema,
    BunqMeTabResultInquiry: BunqMeTabResultInquirySchema,
    BunqMeTabResultResponse: BunqMeTabResultResponseSchema,
    BunqMeTabResultResponseRead: BunqMeTabResultResponseReadSchema,
    BunqMeTabUpdate: BunqMeTabUpdateSchema,
    Card: CardSchema,
    CardBatch: CardBatchSchema,
    CardBatchCreate: CardBatchCreateSchema,
    CardBatchEntry: CardBatchEntrySchema,
    CardBatchReplace: CardBatchReplaceSchema,
    CardBatchReplaceCreate: CardBatchReplaceCreateSchema,
    CardBatchReplaceEntry: CardBatchReplaceEntrySchema,
    CardCountryPermission: CardCountryPermissionSchema,
    CardCredit: CardCreditSchema,
    CardCreditCreate: CardCreditCreateSchema,
    CardDebit: CardDebitSchema,
    CardDebitCreate: CardDebitCreateSchema,
    CardGeneratedCvc2: CardGeneratedCvc2Schema,
    CardGeneratedCvc2Create: CardGeneratedCvc2CreateSchema,
    CardGeneratedCvc2Listing: CardGeneratedCvc2ListingSchema,
    CardGeneratedCvc2Read: CardGeneratedCvc2ReadSchema,
    CardGeneratedCvc2Update: CardGeneratedCvc2UpdateSchema,
    CardListing: CardListingSchema,
    CardNameListing: CardNameListingSchema,
    CardPinAssignment: CardPinAssignmentSchema,
    CardPrimaryAccountNumber: CardPrimaryAccountNumberSchema,
    CardRead: CardReadSchema,
    CardReplace: CardReplaceSchema,
    CardReplaceCreate: CardReplaceCreateSchema,
    CardReplacement: CardReplacementSchema,
    CardUpdate: CardUpdateSchema,
    CashbackPayoutItem: CashbackPayoutItemSchema,
    Certificate: CertificateSchema,
    CertificatePinned: CertificatePinnedSchema,
    CertificatePinnedCreate: CertificatePinnedCreateSchema,
    CertificatePinnedDelete: CertificatePinnedDeleteSchema,
    CertificatePinnedListing: CertificatePinnedListingSchema,
    CertificatePinnedRead: CertificatePinnedReadSchema,
    CoOwner: CoOwnerSchema,
    CoOwnerInviteResponse: CoOwnerInviteResponseSchema,
    Company: CompanySchema,
    CompanyCreate: CompanyCreateSchema,
    CompanyEmployeeCard: CompanyEmployeeCardSchema,
    CompanyEmployeeCardReceipt: CompanyEmployeeCardReceiptSchema,
    CompanyEmployeeSettingAdyenCardTransaction: CompanyEmployeeSettingAdyenCardTransactionSchema,
    CompanyListing: CompanyListingSchema,
    CompanyRead: CompanyReadSchema,
    CompanyUpdate: CompanyUpdateSchema,
    CompanyVatNumber: CompanyVatNumberSchema,
    ConfirmationOfFunds: ConfirmationOfFundsSchema,
    ConfirmationOfFundsCreate: ConfirmationOfFundsCreateSchema,
    CurrencyCloudBeneficiary: CurrencyCloudBeneficiarySchema,
    CurrencyCloudBeneficiaryCreate: CurrencyCloudBeneficiaryCreateSchema,
    CurrencyCloudBeneficiaryListing: CurrencyCloudBeneficiaryListingSchema,
    CurrencyCloudBeneficiaryRead: CurrencyCloudBeneficiaryReadSchema,
    CurrencyCloudBeneficiaryRequirementField: CurrencyCloudBeneficiaryRequirementFieldSchema,
    CurrencyCloudBeneficiaryRequirementListing: CurrencyCloudBeneficiaryRequirementListingSchema,
    CurrencyCloudPaymentQuote: CurrencyCloudPaymentQuoteSchema,
    CurrencyCloudPaymentQuoteCreate: CurrencyCloudPaymentQuoteCreateSchema,
    CurrencyConversion: CurrencyConversionSchema,
    CurrencyConversionListing: CurrencyConversionListingSchema,
    CurrencyConversionQuote: CurrencyConversionQuoteSchema,
    CurrencyConversionQuoteCreate: CurrencyConversionQuoteCreateSchema,
    CurrencyConversionQuoteRead: CurrencyConversionQuoteReadSchema,
    CurrencyConversionQuoteUpdate: CurrencyConversionQuoteUpdateSchema,
    CurrencyConversionRead: CurrencyConversionReadSchema,
    Customer: CustomerSchema,
    CustomerLimit: CustomerLimitSchema,
    CustomerLimitListing: CustomerLimitListingSchema,
    DraftPayment: DraftPaymentSchema,
    DraftPaymentAnchorObject: DraftPaymentAnchorObjectSchema,
    DraftPaymentCreate: DraftPaymentCreateSchema,
    DraftPaymentEntry: DraftPaymentEntrySchema,
    DraftPaymentListing: DraftPaymentListingSchema,
    DraftPaymentRead: DraftPaymentReadSchema,
    DraftPaymentResponse: DraftPaymentResponseSchema,
    DraftPaymentUpdate: DraftPaymentUpdateSchema,
    Error: ErrorSchema,
    Event: EventSchema,
    EventListing: EventListingSchema,
    EventObject: EventObjectSchema,
    EventRead: EventReadSchema,
    ExportAnnualOverview: ExportAnnualOverviewSchema,
    ExportAnnualOverviewContentListing: ExportAnnualOverviewContentListingSchema,
    ExportAnnualOverviewCreate: ExportAnnualOverviewCreateSchema,
    ExportAnnualOverviewDelete: ExportAnnualOverviewDeleteSchema,
    ExportAnnualOverviewListing: ExportAnnualOverviewListingSchema,
    ExportAnnualOverviewRead: ExportAnnualOverviewReadSchema,
    ExportRib: ExportRibSchema,
    ExportRibContentListing: ExportRibContentListingSchema,
    ExportRibCreate: ExportRibCreateSchema,
    ExportRibDelete: ExportRibDeleteSchema,
    ExportRibListing: ExportRibListingSchema,
    ExportRibRead: ExportRibReadSchema,
    ExportStatement: ExportStatementSchema,
    ExportStatementCardContentListing: ExportStatementCardContentListingSchema,
    ExportStatementCardCsv: ExportStatementCardCsvSchema,
    ExportStatementCardCsvCreate: ExportStatementCardCsvCreateSchema,
    ExportStatementCardCsvDelete: ExportStatementCardCsvDeleteSchema,
    ExportStatementCardCsvListing: ExportStatementCardCsvListingSchema,
    ExportStatementCardCsvRead: ExportStatementCardCsvReadSchema,
    ExportStatementCardListing: ExportStatementCardListingSchema,
    ExportStatementCardPdf: ExportStatementCardPdfSchema,
    ExportStatementCardPdfCreate: ExportStatementCardPdfCreateSchema,
    ExportStatementCardPdfDelete: ExportStatementCardPdfDeleteSchema,
    ExportStatementCardPdfListing: ExportStatementCardPdfListingSchema,
    ExportStatementCardPdfRead: ExportStatementCardPdfReadSchema,
    ExportStatementCardRead: ExportStatementCardReadSchema,
    ExportStatementContentListing: ExportStatementContentListingSchema,
    ExportStatementCreate: ExportStatementCreateSchema,
    ExportStatementDelete: ExportStatementDeleteSchema,
    ExportStatementListing: ExportStatementListingSchema,
    ExportStatementPayment: ExportStatementPaymentSchema,
    ExportStatementPaymentContentListing: ExportStatementPaymentContentListingSchema,
    ExportStatementPaymentCreate: ExportStatementPaymentCreateSchema,
    ExportStatementPaymentRead: ExportStatementPaymentReadSchema,
    ExportStatementRead: ExportStatementReadSchema,
    FeatureAnnouncement: FeatureAnnouncementSchema,
    FeatureAnnouncementRead: FeatureAnnouncementReadSchema,
    Fulfillment: FulfillmentSchema,
    Geolocation: GeolocationSchema,
    GinmonTransaction: GinmonTransactionSchema,
    IdealMerchantTransaction: IdealMerchantTransactionSchema,
    IdealMerchantTransactionCreate: IdealMerchantTransactionCreateSchema,
    IdealMerchantTransactionListing: IdealMerchantTransactionListingSchema,
    IdealMerchantTransactionRead: IdealMerchantTransactionReadSchema,
    Image: ImageSchema,
    InsightEventListing: InsightEventListingSchema,
    InsightListing: InsightListingSchema,
    InsightPreferenceDateListing: InsightPreferenceDateListingSchema,
    Invoice: InvoiceSchema,
    InvoiceByUserListing: InvoiceByUserListingSchema,
    InvoiceByUserRead: InvoiceByUserReadSchema,
    InvoiceExportPdf: InvoiceExportPdfSchema,
    InvoiceExportPdfContentListing: InvoiceExportPdfContentListingSchema,
    InvoiceExportPdfCreate: InvoiceExportPdfCreateSchema,
    InvoiceExportPdfDelete: InvoiceExportPdfDeleteSchema,
    InvoiceExportPdfRead: InvoiceExportPdfReadSchema,
    InvoiceExportPdfUpdate: InvoiceExportPdfUpdateSchema,
    InvoiceItem: InvoiceItemSchema,
    InvoiceItemGroup: InvoiceItemGroupSchema,
    InvoiceListing: InvoiceListingSchema,
    InvoiceRead: InvoiceReadSchema,
    Issuer: IssuerSchema,
    LabelCard: LabelCardSchema,
    LabelMonetaryAccount: LabelMonetaryAccountSchema,
    LabelUser: LabelUserSchema,
    MasterCardAction: MasterCardActionSchema,
    MasterCardActionListing: MasterCardActionListingSchema,
    MasterCardActionRead: MasterCardActionReadSchema,
    MasterCardActionReference: MasterCardActionReferenceSchema,
    MasterCardActionRefund: MasterCardActionRefundSchema,
    MasterCardActionReport: MasterCardActionReportSchema,
    MasterCardIdentityCheckChallengeRequestUser: MasterCardIdentityCheckChallengeRequestUserSchema,
    MasterCardIdentityCheckChallengeRequestUserRead:
      MasterCardIdentityCheckChallengeRequestUserReadSchema,
    MasterCardIdentityCheckChallengeRequestUserUpdate:
      MasterCardIdentityCheckChallengeRequestUserUpdateSchema,
    MasterCardPaymentListing: MasterCardPaymentListingSchema,
    MonetaryAccount: MonetaryAccountSchema,
    MonetaryAccountBank: MonetaryAccountBankSchema,
    MonetaryAccountBankCreate: MonetaryAccountBankCreateSchema,
    MonetaryAccountBankListing: MonetaryAccountBankListingSchema,
    MonetaryAccountBankRead: MonetaryAccountBankReadSchema,
    MonetaryAccountBankUpdate: MonetaryAccountBankUpdateSchema,
    MonetaryAccountBudget: MonetaryAccountBudgetSchema,
    MonetaryAccountCard: MonetaryAccountCardSchema,
    MonetaryAccountCardListing: MonetaryAccountCardListingSchema,
    MonetaryAccountCardRead: MonetaryAccountCardReadSchema,
    MonetaryAccountCardUpdate: MonetaryAccountCardUpdateSchema,
    MonetaryAccountExternal: MonetaryAccountExternalSchema,
    MonetaryAccountExternalCreate: MonetaryAccountExternalCreateSchema,
    MonetaryAccountExternalListing: MonetaryAccountExternalListingSchema,
    MonetaryAccountExternalRead: MonetaryAccountExternalReadSchema,
    MonetaryAccountExternalSavings: MonetaryAccountExternalSavingsSchema,
    MonetaryAccountExternalSavingsCreate: MonetaryAccountExternalSavingsCreateSchema,
    MonetaryAccountExternalSavingsListing: MonetaryAccountExternalSavingsListingSchema,
    MonetaryAccountExternalSavingsRead: MonetaryAccountExternalSavingsReadSchema,
    MonetaryAccountExternalSavingsUpdate: MonetaryAccountExternalSavingsUpdateSchema,
    MonetaryAccountExternalUpdate: MonetaryAccountExternalUpdateSchema,
    MonetaryAccountInvestment: MonetaryAccountInvestmentSchema,
    MonetaryAccountJoint: MonetaryAccountJointSchema,
    MonetaryAccountJointCreate: MonetaryAccountJointCreateSchema,
    MonetaryAccountJointListing: MonetaryAccountJointListingSchema,
    MonetaryAccountJointRead: MonetaryAccountJointReadSchema,
    MonetaryAccountJointUpdate: MonetaryAccountJointUpdateSchema,
    MonetaryAccountLight: MonetaryAccountLightSchema,
    MonetaryAccountListing: MonetaryAccountListingSchema,
    MonetaryAccountProfile: MonetaryAccountProfileSchema,
    MonetaryAccountProfileDrain: MonetaryAccountProfileDrainSchema,
    MonetaryAccountProfileFill: MonetaryAccountProfileFillSchema,
    MonetaryAccountRead: MonetaryAccountReadSchema,
    MonetaryAccountSavings: MonetaryAccountSavingsSchema,
    MonetaryAccountSavingsCreate: MonetaryAccountSavingsCreateSchema,
    MonetaryAccountSavingsListing: MonetaryAccountSavingsListingSchema,
    MonetaryAccountSavingsRead: MonetaryAccountSavingsReadSchema,
    MonetaryAccountSavingsUpdate: MonetaryAccountSavingsUpdateSchema,
    MonetaryAccountSetting: MonetaryAccountSettingSchema,
    MonetaryAccountSwitchService: MonetaryAccountSwitchServiceSchema,
    NoteAttachmentAdyenCardTransaction: NoteAttachmentAdyenCardTransactionSchema,
    NoteAttachmentAdyenCardTransactionCreate: NoteAttachmentAdyenCardTransactionCreateSchema,
    NoteAttachmentAdyenCardTransactionDelete: NoteAttachmentAdyenCardTransactionDeleteSchema,
    NoteAttachmentAdyenCardTransactionListing: NoteAttachmentAdyenCardTransactionListingSchema,
    NoteAttachmentAdyenCardTransactionRead: NoteAttachmentAdyenCardTransactionReadSchema,
    NoteAttachmentAdyenCardTransactionUpdate: NoteAttachmentAdyenCardTransactionUpdateSchema,
    NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment:
      NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema,
    NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate:
      NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema,
    NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete:
      NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema,
    NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListing:
      NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema,
    NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead:
      NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema,
    NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate:
      NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema,
    NoteAttachmentBunqMeFundraiserResult: NoteAttachmentBunqMeFundraiserResultSchema,
    NoteAttachmentBunqMeFundraiserResultCreate: NoteAttachmentBunqMeFundraiserResultCreateSchema,
    NoteAttachmentBunqMeFundraiserResultDelete: NoteAttachmentBunqMeFundraiserResultDeleteSchema,
    NoteAttachmentBunqMeFundraiserResultListing: NoteAttachmentBunqMeFundraiserResultListingSchema,
    NoteAttachmentBunqMeFundraiserResultRead: NoteAttachmentBunqMeFundraiserResultReadSchema,
    NoteAttachmentBunqMeFundraiserResultUpdate: NoteAttachmentBunqMeFundraiserResultUpdateSchema,
    NoteAttachmentDraftPayment: NoteAttachmentDraftPaymentSchema,
    NoteAttachmentDraftPaymentCreate: NoteAttachmentDraftPaymentCreateSchema,
    NoteAttachmentDraftPaymentDelete: NoteAttachmentDraftPaymentDeleteSchema,
    NoteAttachmentDraftPaymentListing: NoteAttachmentDraftPaymentListingSchema,
    NoteAttachmentDraftPaymentRead: NoteAttachmentDraftPaymentReadSchema,
    NoteAttachmentDraftPaymentUpdate: NoteAttachmentDraftPaymentUpdateSchema,
    NoteAttachmentIdealMerchantTransaction: NoteAttachmentIdealMerchantTransactionSchema,
    NoteAttachmentIdealMerchantTransactionCreate:
      NoteAttachmentIdealMerchantTransactionCreateSchema,
    NoteAttachmentIdealMerchantTransactionDelete:
      NoteAttachmentIdealMerchantTransactionDeleteSchema,
    NoteAttachmentIdealMerchantTransactionListing:
      NoteAttachmentIdealMerchantTransactionListingSchema,
    NoteAttachmentIdealMerchantTransactionRead: NoteAttachmentIdealMerchantTransactionReadSchema,
    NoteAttachmentIdealMerchantTransactionUpdate:
      NoteAttachmentIdealMerchantTransactionUpdateSchema,
    NoteAttachmentMasterCardAction: NoteAttachmentMasterCardActionSchema,
    NoteAttachmentMasterCardActionCreate: NoteAttachmentMasterCardActionCreateSchema,
    NoteAttachmentMasterCardActionDelete: NoteAttachmentMasterCardActionDeleteSchema,
    NoteAttachmentMasterCardActionListing: NoteAttachmentMasterCardActionListingSchema,
    NoteAttachmentMasterCardActionRead: NoteAttachmentMasterCardActionReadSchema,
    NoteAttachmentMasterCardActionUpdate: NoteAttachmentMasterCardActionUpdateSchema,
    NoteAttachmentOpenBankingMerchantTransaction:
      NoteAttachmentOpenBankingMerchantTransactionSchema,
    NoteAttachmentOpenBankingMerchantTransactionCreate:
      NoteAttachmentOpenBankingMerchantTransactionCreateSchema,
    NoteAttachmentOpenBankingMerchantTransactionDelete:
      NoteAttachmentOpenBankingMerchantTransactionDeleteSchema,
    NoteAttachmentOpenBankingMerchantTransactionListing:
      NoteAttachmentOpenBankingMerchantTransactionListingSchema,
    NoteAttachmentOpenBankingMerchantTransactionRead:
      NoteAttachmentOpenBankingMerchantTransactionReadSchema,
    NoteAttachmentOpenBankingMerchantTransactionUpdate:
      NoteAttachmentOpenBankingMerchantTransactionUpdateSchema,
    NoteAttachmentPayment: NoteAttachmentPaymentSchema,
    NoteAttachmentPaymentBatch: NoteAttachmentPaymentBatchSchema,
    NoteAttachmentPaymentBatchCreate: NoteAttachmentPaymentBatchCreateSchema,
    NoteAttachmentPaymentBatchDelete: NoteAttachmentPaymentBatchDeleteSchema,
    NoteAttachmentPaymentBatchListing: NoteAttachmentPaymentBatchListingSchema,
    NoteAttachmentPaymentBatchRead: NoteAttachmentPaymentBatchReadSchema,
    NoteAttachmentPaymentBatchUpdate: NoteAttachmentPaymentBatchUpdateSchema,
    NoteAttachmentPaymentCreate: NoteAttachmentPaymentCreateSchema,
    NoteAttachmentPaymentDelayed: NoteAttachmentPaymentDelayedSchema,
    NoteAttachmentPaymentDelayedCreate: NoteAttachmentPaymentDelayedCreateSchema,
    NoteAttachmentPaymentDelayedDelete: NoteAttachmentPaymentDelayedDeleteSchema,
    NoteAttachmentPaymentDelayedListing: NoteAttachmentPaymentDelayedListingSchema,
    NoteAttachmentPaymentDelayedRead: NoteAttachmentPaymentDelayedReadSchema,
    NoteAttachmentPaymentDelayedUpdate: NoteAttachmentPaymentDelayedUpdateSchema,
    NoteAttachmentPaymentDelete: NoteAttachmentPaymentDeleteSchema,
    NoteAttachmentPaymentListing: NoteAttachmentPaymentListingSchema,
    NoteAttachmentPaymentRead: NoteAttachmentPaymentReadSchema,
    NoteAttachmentPaymentUpdate: NoteAttachmentPaymentUpdateSchema,
    NoteAttachmentRequestInquiry: NoteAttachmentRequestInquirySchema,
    NoteAttachmentRequestInquiryBatch: NoteAttachmentRequestInquiryBatchSchema,
    NoteAttachmentRequestInquiryBatchCreate: NoteAttachmentRequestInquiryBatchCreateSchema,
    NoteAttachmentRequestInquiryBatchDelete: NoteAttachmentRequestInquiryBatchDeleteSchema,
    NoteAttachmentRequestInquiryBatchListing: NoteAttachmentRequestInquiryBatchListingSchema,
    NoteAttachmentRequestInquiryBatchRead: NoteAttachmentRequestInquiryBatchReadSchema,
    NoteAttachmentRequestInquiryBatchUpdate: NoteAttachmentRequestInquiryBatchUpdateSchema,
    NoteAttachmentRequestInquiryCreate: NoteAttachmentRequestInquiryCreateSchema,
    NoteAttachmentRequestInquiryDelete: NoteAttachmentRequestInquiryDeleteSchema,
    NoteAttachmentRequestInquiryListing: NoteAttachmentRequestInquiryListingSchema,
    NoteAttachmentRequestInquiryRead: NoteAttachmentRequestInquiryReadSchema,
    NoteAttachmentRequestInquiryUpdate: NoteAttachmentRequestInquiryUpdateSchema,
    NoteAttachmentRequestResponse: NoteAttachmentRequestResponseSchema,
    NoteAttachmentRequestResponseCreate: NoteAttachmentRequestResponseCreateSchema,
    NoteAttachmentRequestResponseDelete: NoteAttachmentRequestResponseDeleteSchema,
    NoteAttachmentRequestResponseListing: NoteAttachmentRequestResponseListingSchema,
    NoteAttachmentRequestResponseRead: NoteAttachmentRequestResponseReadSchema,
    NoteAttachmentRequestResponseUpdate: NoteAttachmentRequestResponseUpdateSchema,
    NoteAttachmentScheduleInstance: NoteAttachmentScheduleInstanceSchema,
    NoteAttachmentScheduleInstanceCreate: NoteAttachmentScheduleInstanceCreateSchema,
    NoteAttachmentScheduleInstanceDelete: NoteAttachmentScheduleInstanceDeleteSchema,
    NoteAttachmentScheduleInstanceListing: NoteAttachmentScheduleInstanceListingSchema,
    NoteAttachmentScheduleInstanceRead: NoteAttachmentScheduleInstanceReadSchema,
    NoteAttachmentScheduleInstanceUpdate: NoteAttachmentScheduleInstanceUpdateSchema,
    NoteAttachmentSchedulePayment: NoteAttachmentSchedulePaymentSchema,
    NoteAttachmentSchedulePaymentBatch: NoteAttachmentSchedulePaymentBatchSchema,
    NoteAttachmentSchedulePaymentBatchCreate: NoteAttachmentSchedulePaymentBatchCreateSchema,
    NoteAttachmentSchedulePaymentBatchDelete: NoteAttachmentSchedulePaymentBatchDeleteSchema,
    NoteAttachmentSchedulePaymentBatchListing: NoteAttachmentSchedulePaymentBatchListingSchema,
    NoteAttachmentSchedulePaymentBatchRead: NoteAttachmentSchedulePaymentBatchReadSchema,
    NoteAttachmentSchedulePaymentBatchUpdate: NoteAttachmentSchedulePaymentBatchUpdateSchema,
    NoteAttachmentSchedulePaymentCreate: NoteAttachmentSchedulePaymentCreateSchema,
    NoteAttachmentSchedulePaymentDelete: NoteAttachmentSchedulePaymentDeleteSchema,
    NoteAttachmentSchedulePaymentListing: NoteAttachmentSchedulePaymentListingSchema,
    NoteAttachmentSchedulePaymentRead: NoteAttachmentSchedulePaymentReadSchema,
    NoteAttachmentSchedulePaymentUpdate: NoteAttachmentSchedulePaymentUpdateSchema,
    NoteAttachmentScheduleRequest: NoteAttachmentScheduleRequestSchema,
    NoteAttachmentScheduleRequestBatch: NoteAttachmentScheduleRequestBatchSchema,
    NoteAttachmentScheduleRequestBatchCreate: NoteAttachmentScheduleRequestBatchCreateSchema,
    NoteAttachmentScheduleRequestBatchDelete: NoteAttachmentScheduleRequestBatchDeleteSchema,
    NoteAttachmentScheduleRequestBatchListing: NoteAttachmentScheduleRequestBatchListingSchema,
    NoteAttachmentScheduleRequestBatchRead: NoteAttachmentScheduleRequestBatchReadSchema,
    NoteAttachmentScheduleRequestBatchUpdate: NoteAttachmentScheduleRequestBatchUpdateSchema,
    NoteAttachmentScheduleRequestCreate: NoteAttachmentScheduleRequestCreateSchema,
    NoteAttachmentScheduleRequestDelete: NoteAttachmentScheduleRequestDeleteSchema,
    NoteAttachmentScheduleRequestListing: NoteAttachmentScheduleRequestListingSchema,
    NoteAttachmentScheduleRequestRead: NoteAttachmentScheduleRequestReadSchema,
    NoteAttachmentScheduleRequestUpdate: NoteAttachmentScheduleRequestUpdateSchema,
    NoteAttachmentSofortMerchantTransaction: NoteAttachmentSofortMerchantTransactionSchema,
    NoteAttachmentSofortMerchantTransactionCreate:
      NoteAttachmentSofortMerchantTransactionCreateSchema,
    NoteAttachmentSofortMerchantTransactionDelete:
      NoteAttachmentSofortMerchantTransactionDeleteSchema,
    NoteAttachmentSofortMerchantTransactionListing:
      NoteAttachmentSofortMerchantTransactionListingSchema,
    NoteAttachmentSofortMerchantTransactionRead: NoteAttachmentSofortMerchantTransactionReadSchema,
    NoteAttachmentSofortMerchantTransactionUpdate:
      NoteAttachmentSofortMerchantTransactionUpdateSchema,
    NoteAttachmentWhitelistResult: NoteAttachmentWhitelistResultSchema,
    NoteAttachmentWhitelistResultCreate: NoteAttachmentWhitelistResultCreateSchema,
    NoteAttachmentWhitelistResultDelete: NoteAttachmentWhitelistResultDeleteSchema,
    NoteAttachmentWhitelistResultListing: NoteAttachmentWhitelistResultListingSchema,
    NoteAttachmentWhitelistResultRead: NoteAttachmentWhitelistResultReadSchema,
    NoteAttachmentWhitelistResultUpdate: NoteAttachmentWhitelistResultUpdateSchema,
    NoteTextAdyenCardTransaction: NoteTextAdyenCardTransactionSchema,
    NoteTextAdyenCardTransactionCreate: NoteTextAdyenCardTransactionCreateSchema,
    NoteTextAdyenCardTransactionDelete: NoteTextAdyenCardTransactionDeleteSchema,
    NoteTextAdyenCardTransactionListing: NoteTextAdyenCardTransactionListingSchema,
    NoteTextAdyenCardTransactionRead: NoteTextAdyenCardTransactionReadSchema,
    NoteTextAdyenCardTransactionUpdate: NoteTextAdyenCardTransactionUpdateSchema,
    NoteTextBankSwitchServiceNetherlandsIncomingPayment:
      NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema,
    NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate:
      NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema,
    NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete:
      NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema,
    NoteTextBankSwitchServiceNetherlandsIncomingPaymentListing:
      NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema,
    NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead:
      NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema,
    NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate:
      NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema,
    NoteTextBunqMeFundraiserResult: NoteTextBunqMeFundraiserResultSchema,
    NoteTextBunqMeFundraiserResultCreate: NoteTextBunqMeFundraiserResultCreateSchema,
    NoteTextBunqMeFundraiserResultDelete: NoteTextBunqMeFundraiserResultDeleteSchema,
    NoteTextBunqMeFundraiserResultListing: NoteTextBunqMeFundraiserResultListingSchema,
    NoteTextBunqMeFundraiserResultRead: NoteTextBunqMeFundraiserResultReadSchema,
    NoteTextBunqMeFundraiserResultUpdate: NoteTextBunqMeFundraiserResultUpdateSchema,
    NoteTextDraftPayment: NoteTextDraftPaymentSchema,
    NoteTextDraftPaymentCreate: NoteTextDraftPaymentCreateSchema,
    NoteTextDraftPaymentDelete: NoteTextDraftPaymentDeleteSchema,
    NoteTextDraftPaymentListing: NoteTextDraftPaymentListingSchema,
    NoteTextDraftPaymentRead: NoteTextDraftPaymentReadSchema,
    NoteTextDraftPaymentUpdate: NoteTextDraftPaymentUpdateSchema,
    NoteTextIdealMerchantTransaction: NoteTextIdealMerchantTransactionSchema,
    NoteTextIdealMerchantTransactionCreate: NoteTextIdealMerchantTransactionCreateSchema,
    NoteTextIdealMerchantTransactionDelete: NoteTextIdealMerchantTransactionDeleteSchema,
    NoteTextIdealMerchantTransactionListing: NoteTextIdealMerchantTransactionListingSchema,
    NoteTextIdealMerchantTransactionRead: NoteTextIdealMerchantTransactionReadSchema,
    NoteTextIdealMerchantTransactionUpdate: NoteTextIdealMerchantTransactionUpdateSchema,
    NoteTextMasterCardAction: NoteTextMasterCardActionSchema,
    NoteTextMasterCardActionCreate: NoteTextMasterCardActionCreateSchema,
    NoteTextMasterCardActionDelete: NoteTextMasterCardActionDeleteSchema,
    NoteTextMasterCardActionListing: NoteTextMasterCardActionListingSchema,
    NoteTextMasterCardActionRead: NoteTextMasterCardActionReadSchema,
    NoteTextMasterCardActionUpdate: NoteTextMasterCardActionUpdateSchema,
    NoteTextOpenBankingMerchantTransaction: NoteTextOpenBankingMerchantTransactionSchema,
    NoteTextOpenBankingMerchantTransactionCreate:
      NoteTextOpenBankingMerchantTransactionCreateSchema,
    NoteTextOpenBankingMerchantTransactionDelete:
      NoteTextOpenBankingMerchantTransactionDeleteSchema,
    NoteTextOpenBankingMerchantTransactionListing:
      NoteTextOpenBankingMerchantTransactionListingSchema,
    NoteTextOpenBankingMerchantTransactionRead: NoteTextOpenBankingMerchantTransactionReadSchema,
    NoteTextOpenBankingMerchantTransactionUpdate:
      NoteTextOpenBankingMerchantTransactionUpdateSchema,
    NoteTextPayment: NoteTextPaymentSchema,
    NoteTextPaymentBatch: NoteTextPaymentBatchSchema,
    NoteTextPaymentBatchCreate: NoteTextPaymentBatchCreateSchema,
    NoteTextPaymentBatchDelete: NoteTextPaymentBatchDeleteSchema,
    NoteTextPaymentBatchListing: NoteTextPaymentBatchListingSchema,
    NoteTextPaymentBatchRead: NoteTextPaymentBatchReadSchema,
    NoteTextPaymentBatchUpdate: NoteTextPaymentBatchUpdateSchema,
    NoteTextPaymentCreate: NoteTextPaymentCreateSchema,
    NoteTextPaymentDelayed: NoteTextPaymentDelayedSchema,
    NoteTextPaymentDelayedCreate: NoteTextPaymentDelayedCreateSchema,
    NoteTextPaymentDelayedDelete: NoteTextPaymentDelayedDeleteSchema,
    NoteTextPaymentDelayedListing: NoteTextPaymentDelayedListingSchema,
    NoteTextPaymentDelayedRead: NoteTextPaymentDelayedReadSchema,
    NoteTextPaymentDelayedUpdate: NoteTextPaymentDelayedUpdateSchema,
    NoteTextPaymentDelete: NoteTextPaymentDeleteSchema,
    NoteTextPaymentListing: NoteTextPaymentListingSchema,
    NoteTextPaymentRead: NoteTextPaymentReadSchema,
    NoteTextPaymentUpdate: NoteTextPaymentUpdateSchema,
    NoteTextRequestInquiry: NoteTextRequestInquirySchema,
    NoteTextRequestInquiryBatch: NoteTextRequestInquiryBatchSchema,
    NoteTextRequestInquiryBatchCreate: NoteTextRequestInquiryBatchCreateSchema,
    NoteTextRequestInquiryBatchDelete: NoteTextRequestInquiryBatchDeleteSchema,
    NoteTextRequestInquiryBatchListing: NoteTextRequestInquiryBatchListingSchema,
    NoteTextRequestInquiryBatchRead: NoteTextRequestInquiryBatchReadSchema,
    NoteTextRequestInquiryBatchUpdate: NoteTextRequestInquiryBatchUpdateSchema,
    NoteTextRequestInquiryCreate: NoteTextRequestInquiryCreateSchema,
    NoteTextRequestInquiryDelete: NoteTextRequestInquiryDeleteSchema,
    NoteTextRequestInquiryListing: NoteTextRequestInquiryListingSchema,
    NoteTextRequestInquiryRead: NoteTextRequestInquiryReadSchema,
    NoteTextRequestInquiryUpdate: NoteTextRequestInquiryUpdateSchema,
    NoteTextRequestResponse: NoteTextRequestResponseSchema,
    NoteTextRequestResponseCreate: NoteTextRequestResponseCreateSchema,
    NoteTextRequestResponseDelete: NoteTextRequestResponseDeleteSchema,
    NoteTextRequestResponseListing: NoteTextRequestResponseListingSchema,
    NoteTextRequestResponseRead: NoteTextRequestResponseReadSchema,
    NoteTextRequestResponseUpdate: NoteTextRequestResponseUpdateSchema,
    NoteTextScheduleInstance: NoteTextScheduleInstanceSchema,
    NoteTextScheduleInstanceCreate: NoteTextScheduleInstanceCreateSchema,
    NoteTextScheduleInstanceDelete: NoteTextScheduleInstanceDeleteSchema,
    NoteTextScheduleInstanceListing: NoteTextScheduleInstanceListingSchema,
    NoteTextScheduleInstanceRead: NoteTextScheduleInstanceReadSchema,
    NoteTextScheduleInstanceUpdate: NoteTextScheduleInstanceUpdateSchema,
    NoteTextSchedulePayment: NoteTextSchedulePaymentSchema,
    NoteTextSchedulePaymentBatch: NoteTextSchedulePaymentBatchSchema,
    NoteTextSchedulePaymentBatchCreate: NoteTextSchedulePaymentBatchCreateSchema,
    NoteTextSchedulePaymentBatchDelete: NoteTextSchedulePaymentBatchDeleteSchema,
    NoteTextSchedulePaymentBatchListing: NoteTextSchedulePaymentBatchListingSchema,
    NoteTextSchedulePaymentBatchRead: NoteTextSchedulePaymentBatchReadSchema,
    NoteTextSchedulePaymentBatchUpdate: NoteTextSchedulePaymentBatchUpdateSchema,
    NoteTextSchedulePaymentCreate: NoteTextSchedulePaymentCreateSchema,
    NoteTextSchedulePaymentDelete: NoteTextSchedulePaymentDeleteSchema,
    NoteTextSchedulePaymentListing: NoteTextSchedulePaymentListingSchema,
    NoteTextSchedulePaymentRead: NoteTextSchedulePaymentReadSchema,
    NoteTextSchedulePaymentUpdate: NoteTextSchedulePaymentUpdateSchema,
    NoteTextScheduleRequest: NoteTextScheduleRequestSchema,
    NoteTextScheduleRequestBatch: NoteTextScheduleRequestBatchSchema,
    NoteTextScheduleRequestBatchCreate: NoteTextScheduleRequestBatchCreateSchema,
    NoteTextScheduleRequestBatchDelete: NoteTextScheduleRequestBatchDeleteSchema,
    NoteTextScheduleRequestBatchListing: NoteTextScheduleRequestBatchListingSchema,
    NoteTextScheduleRequestBatchRead: NoteTextScheduleRequestBatchReadSchema,
    NoteTextScheduleRequestBatchUpdate: NoteTextScheduleRequestBatchUpdateSchema,
    NoteTextScheduleRequestCreate: NoteTextScheduleRequestCreateSchema,
    NoteTextScheduleRequestDelete: NoteTextScheduleRequestDeleteSchema,
    NoteTextScheduleRequestListing: NoteTextScheduleRequestListingSchema,
    NoteTextScheduleRequestRead: NoteTextScheduleRequestReadSchema,
    NoteTextScheduleRequestUpdate: NoteTextScheduleRequestUpdateSchema,
    NoteTextSofortMerchantTransaction: NoteTextSofortMerchantTransactionSchema,
    NoteTextSofortMerchantTransactionCreate: NoteTextSofortMerchantTransactionCreateSchema,
    NoteTextSofortMerchantTransactionDelete: NoteTextSofortMerchantTransactionDeleteSchema,
    NoteTextSofortMerchantTransactionListing: NoteTextSofortMerchantTransactionListingSchema,
    NoteTextSofortMerchantTransactionRead: NoteTextSofortMerchantTransactionReadSchema,
    NoteTextSofortMerchantTransactionUpdate: NoteTextSofortMerchantTransactionUpdateSchema,
    NoteTextWhitelistResult: NoteTextWhitelistResultSchema,
    NoteTextWhitelistResultCreate: NoteTextWhitelistResultCreateSchema,
    NoteTextWhitelistResultDelete: NoteTextWhitelistResultDeleteSchema,
    NoteTextWhitelistResultListing: NoteTextWhitelistResultListingSchema,
    NoteTextWhitelistResultRead: NoteTextWhitelistResultReadSchema,
    NoteTextWhitelistResultUpdate: NoteTextWhitelistResultUpdateSchema,
    NotificationFilter: NotificationFilterSchema,
    NotificationFilterEmail: NotificationFilterEmailSchema,
    NotificationFilterEmailCreate: NotificationFilterEmailCreateSchema,
    NotificationFilterEmailListing: NotificationFilterEmailListingSchema,
    NotificationFilterFailure: NotificationFilterFailureSchema,
    NotificationFilterFailureCreate: NotificationFilterFailureCreateSchema,
    NotificationFilterFailureListing: NotificationFilterFailureListingSchema,
    NotificationFilterPush: NotificationFilterPushSchema,
    NotificationFilterPushCreate: NotificationFilterPushCreateSchema,
    NotificationFilterPushListing: NotificationFilterPushListingSchema,
    NotificationFilterUrl: NotificationFilterUrlSchema,
    NotificationFilterUrlCreate: NotificationFilterUrlCreateSchema,
    NotificationFilterUrlListing: NotificationFilterUrlListingSchema,
    NotificationFilterUrlMonetaryAccount: NotificationFilterUrlMonetaryAccountSchema,
    NotificationFilterUrlMonetaryAccountCreate: NotificationFilterUrlMonetaryAccountCreateSchema,
    NotificationFilterUrlMonetaryAccountListing: NotificationFilterUrlMonetaryAccountListingSchema,
    OauthCallbackUrl: OauthCallbackUrlSchema,
    OauthCallbackUrlCreate: OauthCallbackUrlCreateSchema,
    OauthCallbackUrlDelete: OauthCallbackUrlDeleteSchema,
    OauthCallbackUrlListing: OauthCallbackUrlListingSchema,
    OauthCallbackUrlRead: OauthCallbackUrlReadSchema,
    OauthCallbackUrlUpdate: OauthCallbackUrlUpdateSchema,
    OauthClient: OauthClientSchema,
    OauthClientCreate: OauthClientCreateSchema,
    OauthClientListing: OauthClientListingSchema,
    OauthClientRead: OauthClientReadSchema,
    OauthClientUpdate: OauthClientUpdateSchema,
    OpenBankingAccount: OpenBankingAccountSchema,
    OpenBankingProviderBank: OpenBankingProviderBankSchema,
    PartnerPromotionCashback: PartnerPromotionCashbackSchema,
    Payment: PaymentSchema,
    PaymentArrivalExpected: PaymentArrivalExpectedSchema,
    PaymentAutoAllocate: PaymentAutoAllocateSchema,
    PaymentAutoAllocateCreate: PaymentAutoAllocateCreateSchema,
    PaymentAutoAllocateDefinition: PaymentAutoAllocateDefinitionSchema,
    PaymentAutoAllocateDefinitionListing: PaymentAutoAllocateDefinitionListingSchema,
    PaymentAutoAllocateDelete: PaymentAutoAllocateDeleteSchema,
    PaymentAutoAllocateInstance: PaymentAutoAllocateInstanceSchema,
    PaymentAutoAllocateInstanceListing: PaymentAutoAllocateInstanceListingSchema,
    PaymentAutoAllocateInstanceRead: PaymentAutoAllocateInstanceReadSchema,
    PaymentAutoAllocateListing: PaymentAutoAllocateListingSchema,
    PaymentAutoAllocateRead: PaymentAutoAllocateReadSchema,
    PaymentAutoAllocateUpdate: PaymentAutoAllocateUpdateSchema,
    PaymentAutoAllocateUserListing: PaymentAutoAllocateUserListingSchema,
    PaymentBatch: PaymentBatchSchema,
    PaymentBatchAnchoredPayment: PaymentBatchAnchoredPaymentSchema,
    PaymentBatchCreate: PaymentBatchCreateSchema,
    PaymentBatchListing: PaymentBatchListingSchema,
    PaymentBatchRead: PaymentBatchReadSchema,
    PaymentBatchUpdate: PaymentBatchUpdateSchema,
    PaymentCreate: PaymentCreateSchema,
    PaymentFee: PaymentFeeSchema,
    PaymentListing: PaymentListingSchema,
    PaymentRead: PaymentReadSchema,
    PaymentServiceProviderDraftPayment: PaymentServiceProviderDraftPaymentSchema,
    PaymentServiceProviderDraftPaymentCreate: PaymentServiceProviderDraftPaymentCreateSchema,
    PaymentServiceProviderDraftPaymentListing: PaymentServiceProviderDraftPaymentListingSchema,
    PaymentServiceProviderDraftPaymentRead: PaymentServiceProviderDraftPaymentReadSchema,
    PaymentServiceProviderDraftPaymentUpdate: PaymentServiceProviderDraftPaymentUpdateSchema,
    PaymentServiceProviderIssuerTransaction: PaymentServiceProviderIssuerTransactionSchema,
    PaymentServiceProviderIssuerTransactionCreate:
      PaymentServiceProviderIssuerTransactionCreateSchema,
    PaymentServiceProviderIssuerTransactionListing:
      PaymentServiceProviderIssuerTransactionListingSchema,
    PaymentServiceProviderIssuerTransactionRead: PaymentServiceProviderIssuerTransactionReadSchema,
    PaymentServiceProviderIssuerTransactionUpdate:
      PaymentServiceProviderIssuerTransactionUpdateSchema,
    PaymentSuspendedOutgoing: PaymentSuspendedOutgoingSchema,
    PermittedDevice: PermittedDeviceSchema,
    PermittedIp: PermittedIpSchema,
    PermittedIpCreate: PermittedIpCreateSchema,
    PermittedIpListing: PermittedIpListingSchema,
    PermittedIpRead: PermittedIpReadSchema,
    PermittedIpUpdate: PermittedIpUpdateSchema,
    PointMutation: PointMutationSchema,
    Pointer: PointerSchema,
    RelationUser: RelationUserSchema,
    RequestInquiry: RequestInquirySchema,
    RequestInquiryBatch: RequestInquiryBatchSchema,
    RequestInquiryBatchCreate: RequestInquiryBatchCreateSchema,
    RequestInquiryBatchListing: RequestInquiryBatchListingSchema,
    RequestInquiryBatchRead: RequestInquiryBatchReadSchema,
    RequestInquiryBatchUpdate: RequestInquiryBatchUpdateSchema,
    RequestInquiryCreate: RequestInquiryCreateSchema,
    RequestInquiryListing: RequestInquiryListingSchema,
    RequestInquiryRead: RequestInquiryReadSchema,
    RequestInquiryReference: RequestInquiryReferenceSchema,
    RequestInquiryUpdate: RequestInquiryUpdateSchema,
    RequestReferenceSplitTheBillAnchorObject: RequestReferenceSplitTheBillAnchorObjectSchema,
    RequestResponse: RequestResponseSchema,
    RequestResponseListing: RequestResponseListingSchema,
    RequestResponseRead: RequestResponseReadSchema,
    RequestResponseUpdate: RequestResponseUpdateSchema,
    Schedule: ScheduleSchema,
    ScheduleAnchorObject: ScheduleAnchorObjectSchema,
    ScheduleInstance: ScheduleInstanceSchema,
    ScheduleInstanceAnchorObject: ScheduleInstanceAnchorObjectSchema,
    ScheduleInstanceListing: ScheduleInstanceListingSchema,
    ScheduleInstanceRead: ScheduleInstanceReadSchema,
    ScheduleInstanceUpdate: ScheduleInstanceUpdateSchema,
    ScheduleListing: ScheduleListingSchema,
    SchedulePayment: SchedulePaymentSchema,
    SchedulePaymentBatch: SchedulePaymentBatchSchema,
    SchedulePaymentBatchCreate: SchedulePaymentBatchCreateSchema,
    SchedulePaymentBatchDelete: SchedulePaymentBatchDeleteSchema,
    SchedulePaymentBatchRead: SchedulePaymentBatchReadSchema,
    SchedulePaymentBatchUpdate: SchedulePaymentBatchUpdateSchema,
    SchedulePaymentCreate: SchedulePaymentCreateSchema,
    SchedulePaymentDelete: SchedulePaymentDeleteSchema,
    SchedulePaymentEntry: SchedulePaymentEntrySchema,
    SchedulePaymentListing: SchedulePaymentListingSchema,
    SchedulePaymentRead: SchedulePaymentReadSchema,
    SchedulePaymentUpdate: SchedulePaymentUpdateSchema,
    ScheduleRead: ScheduleReadSchema,
    ScheduleUserListing: ScheduleUserListingSchema,
    ShareDetail: ShareDetailSchema,
    ShareDetailDraftPayment: ShareDetailDraftPaymentSchema,
    ShareDetailPayment: ShareDetailPaymentSchema,
    ShareDetailReadOnly: ShareDetailReadOnlySchema,
    ShareInviteMonetaryAccountInquiry: ShareInviteMonetaryAccountInquirySchema,
    ShareInviteMonetaryAccountInquiryCreate: ShareInviteMonetaryAccountInquiryCreateSchema,
    ShareInviteMonetaryAccountInquiryListing: ShareInviteMonetaryAccountInquiryListingSchema,
    ShareInviteMonetaryAccountInquiryRead: ShareInviteMonetaryAccountInquiryReadSchema,
    ShareInviteMonetaryAccountInquiryUpdate: ShareInviteMonetaryAccountInquiryUpdateSchema,
    ShareInviteMonetaryAccountResponse: ShareInviteMonetaryAccountResponseSchema,
    ShareInviteMonetaryAccountResponseListing: ShareInviteMonetaryAccountResponseListingSchema,
    ShareInviteMonetaryAccountResponseRead: ShareInviteMonetaryAccountResponseReadSchema,
    ShareInviteMonetaryAccountResponseUpdate: ShareInviteMonetaryAccountResponseUpdateSchema,
    SofortMerchantTransaction: SofortMerchantTransactionSchema,
    SofortMerchantTransactionListing: SofortMerchantTransactionListingSchema,
    SofortMerchantTransactionRead: SofortMerchantTransactionReadSchema,
    TaxResident: TaxResidentSchema,
    TokenQrRequestIdeal: TokenQrRequestIdealSchema,
    TokenQrRequestIdealCreate: TokenQrRequestIdealCreateSchema,
    TokenQrRequestSofort: TokenQrRequestSofortSchema,
    TokenQrRequestSofortCreate: TokenQrRequestSofortCreateSchema,
    TransferwiseAccountQuote: TransferwiseAccountQuoteSchema,
    TransferwiseAccountQuoteCreate: TransferwiseAccountQuoteCreateSchema,
    TransferwiseAccountQuoteDelete: TransferwiseAccountQuoteDeleteSchema,
    TransferwiseAccountQuoteListing: TransferwiseAccountQuoteListingSchema,
    TransferwiseAccountQuoteRead: TransferwiseAccountQuoteReadSchema,
    TransferwiseAccountRequirement: TransferwiseAccountRequirementSchema,
    TransferwiseAccountRequirementCreate: TransferwiseAccountRequirementCreateSchema,
    TransferwiseAccountRequirementListing: TransferwiseAccountRequirementListingSchema,
    TransferwiseCurrencyListing: TransferwiseCurrencyListingSchema,
    TransferwiseQuote: TransferwiseQuoteSchema,
    TransferwiseQuoteCreate: TransferwiseQuoteCreateSchema,
    TransferwiseQuoteRead: TransferwiseQuoteReadSchema,
    TransferwiseQuoteTemporary: TransferwiseQuoteTemporarySchema,
    TransferwiseQuoteTemporaryCreate: TransferwiseQuoteTemporaryCreateSchema,
    TransferwiseQuoteTemporaryRead: TransferwiseQuoteTemporaryReadSchema,
    TransferwiseRequirementField: TransferwiseRequirementFieldSchema,
    TransferwiseRequirementFieldGroup: TransferwiseRequirementFieldGroupSchema,
    TransferwiseRequirementFieldGroupValidationAsync:
      TransferwiseRequirementFieldGroupValidationAsyncSchema,
    TransferwiseRequirementFieldGroupValidationAsyncParams:
      TransferwiseRequirementFieldGroupValidationAsyncParamsSchema,
    TransferwiseRequirementFieldGroupValuesAllowed:
      TransferwiseRequirementFieldGroupValuesAllowedSchema,
    TransferwiseTransfer: TransferwiseTransferSchema,
    TransferwiseTransferCreate: TransferwiseTransferCreateSchema,
    TransferwiseTransferListing: TransferwiseTransferListingSchema,
    TransferwiseTransferRead: TransferwiseTransferReadSchema,
    TransferwiseTransferRequirement: TransferwiseTransferRequirementSchema,
    TransferwiseTransferRequirementCreate: TransferwiseTransferRequirementCreateSchema,
    TransferwiseUser: TransferwiseUserSchema,
    TransferwiseUserCreate: TransferwiseUserCreateSchema,
    TransferwiseUserListing: TransferwiseUserListingSchema,
    TreeProgressListing: TreeProgressListingSchema,
    Ubo: UboSchema,
    UserApiKey: UserApiKeySchema,
    UserApiKeyAnchoredUser: UserApiKeyAnchoredUserSchema,
    UserBlocklistMasterCardMerchant: UserBlocklistMasterCardMerchantSchema,
    UserCompany: UserCompanySchema,
    UserCredentialPasswordIpListing: UserCredentialPasswordIpListingSchema,
    UserCredentialPasswordIpRead: UserCredentialPasswordIpReadSchema,
    UserLegalNameListing: UserLegalNameListingSchema,
    UserListing: UserListingSchema,
    UserPartnerPromotionCashback: UserPartnerPromotionCashbackSchema,
    UserPaymentServiceProvider: UserPaymentServiceProviderSchema,
    UserPerson: UserPersonSchema,
    UserRead: UserReadSchema,
    Whitelist: WhitelistSchema,
    WhitelistResult: WhitelistResultSchema,
    WhitelistResultViewAnchoredObject: WhitelistResultViewAnchoredObjectSchema,
    WhitelistSddListing: WhitelistSddListingSchema,
    WhitelistSddMonetaryAccountPayingListing: WhitelistSddMonetaryAccountPayingListingSchema,
    WhitelistSddMonetaryAccountPayingRead: WhitelistSddMonetaryAccountPayingReadSchema,
    WhitelistSddOneOff: WhitelistSddOneOffSchema,
    WhitelistSddOneOffCreate: WhitelistSddOneOffCreateSchema,
    WhitelistSddOneOffDelete: WhitelistSddOneOffDeleteSchema,
    WhitelistSddOneOffListing: WhitelistSddOneOffListingSchema,
    WhitelistSddOneOffRead: WhitelistSddOneOffReadSchema,
    WhitelistSddOneOffUpdate: WhitelistSddOneOffUpdateSchema,
    WhitelistSddRead: WhitelistSddReadSchema,
    WhitelistSddRecurring: WhitelistSddRecurringSchema,
    WhitelistSddRecurringCreate: WhitelistSddRecurringCreateSchema,
    WhitelistSddRecurringDelete: WhitelistSddRecurringDeleteSchema,
    WhitelistSddRecurringListing: WhitelistSddRecurringListingSchema,
    WhitelistSddRecurringRead: WhitelistSddRecurringReadSchema,
    WhitelistSddRecurringUpdate: WhitelistSddRecurringUpdateSchema,
  })
  .get('/user/:itemId/additional-transaction-information-category', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_AdditionalTransactionInformationCategory_for_UserParams,
    headers: UserModel.List_all_AdditionalTransactionInformationCategory_for_UserHeaders,
    response: {
      200: UserModel.List_all_AdditionalTransactionInformationCategory_for_UserResponse200,
      400: UserModel.List_all_AdditionalTransactionInformationCategory_for_UserResponse400,
    },
    detail: {
      tags: ['additional-transaction-information-category'],
      description: 'Get the available categories.',
      operationId: 'List_all_AdditionalTransactionInformationCategory_for_User',
    },
  })
  .post(
    '/user/:itemId/additional-transaction-information-category-user-defined',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_AdditionalTransactionInformationCategoryUserDefined_for_UserParams,
      headers: UserModel.CREATE_AdditionalTransactionInformationCategoryUserDefined_for_UserHeaders,
      body: 'AdditionalTransactionInformationCategoryUserDefined',
      response: {
        200: 'AdditionalTransactionInformationCategoryUserDefinedCreate',
        400: UserModel.CREATE_AdditionalTransactionInformationCategoryUserDefined_for_UserResponse400,
      },
      detail: {
        tags: ['additional-transaction-information-category-user-defined'],
        description: 'Manage user-defined categories.',
        operationId: 'CREATE_AdditionalTransactionInformationCategoryUserDefined_for_User',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_Attachment_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_Attachment_for_User_MonetaryAccountHeaders,
      body: 'AttachmentMonetaryAccount',
      response: {
        200: 'AttachmentMonetaryAccountCreate',
        400: UserModel.CREATE_Attachment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['attachment'],
        description:
          'Create a new monetary account attachment. Create a POST request with a payload that contains the binary representation of the file, without any JSON wrapping. Make sure you define the MIME type (i.e. image/jpeg) in the Content-Type header. You are required to provide a description of the attachment using the X-Bunq-Attachment-Description header.',
        operationId: 'CREATE_Attachment_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/attachment/:attachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_Attachment_for_UserParams,
    headers: UserModel.READ_Attachment_for_UserHeaders,
    response: { 200: 'AttachmentUserRead', 400: UserModel.READ_Attachment_for_UserResponse400 },
    detail: {
      tags: ['attachment'],
      description:
        'Get a specific attachment. The header of the response contains the content-type of the attachment.',
      operationId: 'READ_Attachment_for_User',
    },
  })
  .get('/user/:itemId/billing-contract-subscription', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_BillingContractSubscription_for_UserParams,
    headers: UserModel.List_all_BillingContractSubscription_for_UserHeaders,
    response: {
      200: UserModel.List_all_BillingContractSubscription_for_UserResponse200,
      400: UserModel.List_all_BillingContractSubscription_for_UserResponse400,
    },
    detail: {
      tags: ['billing-contract-subscription'],
      description: 'Get all subscription billing contract for the authenticated user.',
      operationId: 'List_all_BillingContractSubscription_for_User',
    },
  })
  .get('/user/:itemId/bunqme-fundraiser-profile/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_BunqmeFundraiserProfile_for_UserParams,
    headers: UserModel.READ_BunqmeFundraiserProfile_for_UserHeaders,
    response: {
      200: 'BunqMeFundraiserProfileUserRead',
      400: UserModel.READ_BunqmeFundraiserProfile_for_UserResponse400,
    },
    detail: {
      tags: ['bunqme-fundraiser-profile'],
      description: 'bunq.me public profile of the user.',
      operationId: 'READ_BunqmeFundraiserProfile_for_User',
    },
  })
  .get('/user/:itemId/bunqme-fundraiser-profile', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_BunqmeFundraiserProfile_for_UserParams,
    headers: UserModel.List_all_BunqmeFundraiserProfile_for_UserHeaders,
    response: {
      200: UserModel.List_all_BunqmeFundraiserProfile_for_UserResponse200,
      400: UserModel.List_all_BunqmeFundraiserProfile_for_UserResponse400,
    },
    detail: {
      tags: ['bunqme-fundraiser-profile'],
      description: 'bunq.me public profile of the user.',
      operationId: 'List_all_BunqmeFundraiserProfile_for_User',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_BunqmeFundraiserResult_for_User_MonetaryAccountParams,
      headers: UserModel.READ_BunqmeFundraiserResult_for_User_MonetaryAccountHeaders,
      response: {
        200: 'BunqMeFundraiserResultRead',
        400: UserModel.READ_BunqmeFundraiserResult_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['bunqme-fundraiser-result'],
        description: 'bunq.me fundraiser result containing all payments.',
        operationId: 'READ_BunqmeFundraiserResult_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-tab',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_BunqmeTab_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_BunqmeTab_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_BunqmeTab_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_BunqmeTab_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['bunqme-tab'],
        description:
          'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
        operationId: 'List_all_BunqmeTab_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-tab',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_BunqmeTab_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_BunqmeTab_for_User_MonetaryAccountHeaders,
      body: 'BunqMeTab',
      response: {
        200: 'BunqMeTabCreate',
        400: UserModel.CREATE_BunqmeTab_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['bunqme-tab'],
        description:
          'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
        operationId: 'CREATE_BunqmeTab_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-tab/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_BunqmeTab_for_User_MonetaryAccountParams,
      headers: UserModel.READ_BunqmeTab_for_User_MonetaryAccountHeaders,
      response: {
        200: 'BunqMeTabRead',
        400: UserModel.READ_BunqmeTab_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['bunqme-tab'],
        description:
          'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
        operationId: 'READ_BunqmeTab_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-tab/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_BunqmeTab_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_BunqmeTab_for_User_MonetaryAccountHeaders,
      body: 'BunqMeTab',
      response: {
        200: 'BunqMeTabUpdate',
        400: UserModel.UPDATE_BunqmeTab_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['bunqme-tab'],
        description:
          'bunq.me tabs allows you to create a payment request and share the link through e-mail, chat, etc. Multiple persons are able to respond to the payment request and pay through bunq, iDeal or SOFORT.',
        operationId: 'UPDATE_BunqmeTab_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-tab-result-response/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_BunqmeTabResultResponse_for_User_MonetaryAccountParams,
      headers: UserModel.READ_BunqmeTabResultResponse_for_User_MonetaryAccountHeaders,
      response: {
        200: 'BunqMeTabResultResponseRead',
        400: UserModel.READ_BunqmeTabResultResponse_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['bunqme-tab-result-response'],
        description:
          'Used to view bunq.me TabResultResponse objects belonging to a tab. A TabResultResponse is an object that holds details on a tab which has been paid from the provided monetary account.',
        operationId: 'READ_BunqmeTabResultResponse_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/oauth-client/:oauth-clientID/callback-url/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_CallbackUrl_for_User_OauthClientParams,
      headers: UserModel.READ_CallbackUrl_for_User_OauthClientHeaders,
      response: {
        200: 'OauthCallbackUrlRead',
        400: UserModel.READ_CallbackUrl_for_User_OauthClientResponse400,
      },
      detail: {
        tags: ['callback-url'],
        description: 'Used for managing OAuth Client Callback URLs.',
        operationId: 'READ_CallbackUrl_for_User_OauthClient',
      },
    },
  )
  .put(
    '/user/:itemId/oauth-client/:oauth-clientID/callback-url/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_CallbackUrl_for_User_OauthClientParams,
      headers: UserModel.UPDATE_CallbackUrl_for_User_OauthClientHeaders,
      body: 'OauthCallbackUrl',
      response: {
        200: 'OauthCallbackUrlUpdate',
        400: UserModel.UPDATE_CallbackUrl_for_User_OauthClientResponse400,
      },
      detail: {
        tags: ['callback-url'],
        description: 'Used for managing OAuth Client Callback URLs.',
        operationId: 'UPDATE_CallbackUrl_for_User_OauthClient',
      },
    },
  )
  .delete(
    '/user/:itemId/oauth-client/:oauth-clientID/callback-url/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_CallbackUrl_for_User_OauthClientParams,
      headers: UserModel.DELETE_CallbackUrl_for_User_OauthClientHeaders,
      response: {
        200: 'OauthCallbackUrlDelete',
        400: UserModel.DELETE_CallbackUrl_for_User_OauthClientResponse400,
      },
      detail: {
        tags: ['callback-url'],
        description: 'Used for managing OAuth Client Callback URLs.',
        operationId: 'DELETE_CallbackUrl_for_User_OauthClient',
      },
    },
  )
  .get('/user/:itemId/oauth-client/:oauth-clientID/callback-url', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_CallbackUrl_for_User_OauthClientParams,
    headers: UserModel.List_all_CallbackUrl_for_User_OauthClientHeaders,
    response: {
      200: UserModel.List_all_CallbackUrl_for_User_OauthClientResponse200,
      400: UserModel.List_all_CallbackUrl_for_User_OauthClientResponse400,
    },
    detail: {
      tags: ['callback-url'],
      description: 'Used for managing OAuth Client Callback URLs.',
      operationId: 'List_all_CallbackUrl_for_User_OauthClient',
    },
  })
  .post(
    '/user/:itemId/oauth-client/:oauth-clientID/callback-url',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_CallbackUrl_for_User_OauthClientParams,
      headers: UserModel.CREATE_CallbackUrl_for_User_OauthClientHeaders,
      body: 'OauthCallbackUrl',
      response: {
        200: 'OauthCallbackUrlCreate',
        400: UserModel.CREATE_CallbackUrl_for_User_OauthClientResponse400,
      },
      detail: {
        tags: ['callback-url'],
        description: 'Used for managing OAuth Client Callback URLs.',
        operationId: 'CREATE_CallbackUrl_for_User_OauthClient',
      },
    },
  )
  .get('/user/:itemId/card/:cardID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_Card_for_UserParams,
    headers: UserModel.READ_Card_for_UserHeaders,
    response: { 200: 'CardRead', 400: UserModel.READ_Card_for_UserResponse400 },
    detail: {
      tags: ['card'],
      description: 'Return the details of a specific card.',
      operationId: 'READ_Card_for_User',
    },
  })
  .put('/user/:itemId/card/:cardID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_Card_for_UserParams,
    headers: UserModel.UPDATE_Card_for_UserHeaders,
    body: 'Card',
    response: { 200: 'CardUpdate', 400: UserModel.UPDATE_Card_for_UserResponse400 },
    detail: {
      tags: ['card'],
      description:
        'Update the card details. Allow to change pin code, status, limits, country permissions and the monetary account connected to the card. When the card has been received, it can be also activated through this endpoint.',
      operationId: 'UPDATE_Card_for_User',
    },
  })
  .get('/user/:itemId/card', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Card_for_UserParams,
    headers: UserModel.List_all_Card_for_UserHeaders,
    response: {
      200: UserModel.List_all_Card_for_UserResponse200,
      400: UserModel.List_all_Card_for_UserResponse400,
    },
    detail: {
      tags: ['card'],
      description: 'Return all the cards available to the user.',
      operationId: 'List_all_Card_for_User',
    },
  })
  .post('/user/:itemId/card-batch', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_CardBatch_for_UserParams,
    headers: UserModel.CREATE_CardBatch_for_UserHeaders,
    body: 'CardBatch',
    response: { 200: 'CardBatchCreate', 400: UserModel.CREATE_CardBatch_for_UserResponse400 },
    detail: {
      tags: ['card-batch'],
      description: 'Used to update multiple cards in a batch.',
      operationId: 'CREATE_CardBatch_for_User',
    },
  })
  .post('/user/:itemId/card-batch-replace', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_CardBatchReplace_for_UserParams,
    headers: UserModel.CREATE_CardBatchReplace_for_UserHeaders,
    body: 'CardBatchReplace',
    response: {
      200: 'CardBatchReplaceCreate',
      400: UserModel.CREATE_CardBatchReplace_for_UserResponse400,
    },
    detail: {
      tags: ['card-batch-replace'],
      description: 'Used to replace multiple cards in a batch.',
      operationId: 'CREATE_CardBatchReplace_for_User',
    },
  })
  .post('/user/:itemId/card-credit', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_CardCredit_for_UserParams,
    headers: UserModel.CREATE_CardCredit_for_UserHeaders,
    body: 'CardCredit',
    response: { 200: 'CardCreditCreate', 400: UserModel.CREATE_CardCredit_for_UserResponse400 },
    detail: {
      tags: ['card-credit'],
      description: 'Create a new credit card request.',
      operationId: 'CREATE_CardCredit_for_User',
    },
  })
  .post('/user/:itemId/card-debit', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_CardDebit_for_UserParams,
    headers: UserModel.CREATE_CardDebit_for_UserHeaders,
    body: 'CardDebit',
    response: { 200: 'CardDebitCreate', 400: UserModel.CREATE_CardDebit_for_UserResponse400 },
    detail: {
      tags: ['card-debit'],
      description: 'Create a new debit card request.',
      operationId: 'CREATE_CardDebit_for_User',
    },
  })
  .get('/user/:itemId/card-name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_CardName_for_UserParams,
    headers: UserModel.List_all_CardName_for_UserHeaders,
    response: {
      200: UserModel.List_all_CardName_for_UserResponse200,
      400: UserModel.List_all_CardName_for_UserResponse400,
    },
    detail: {
      tags: ['card-name'],
      description: 'Return all the accepted card names for a specific user.',
      operationId: 'List_all_CardName_for_User',
    },
  })
  .get('/user/:itemId/certificate-pinned', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_CertificatePinned_for_UserParams,
    headers: UserModel.List_all_CertificatePinned_for_UserHeaders,
    response: {
      200: UserModel.List_all_CertificatePinned_for_UserResponse200,
      400: UserModel.List_all_CertificatePinned_for_UserResponse400,
    },
    detail: {
      tags: ['certificate-pinned'],
      description: 'List all the pinned certificate chain for the given user.',
      operationId: 'List_all_CertificatePinned_for_User',
    },
  })
  .post('/user/:itemId/certificate-pinned', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_CertificatePinned_for_UserParams,
    headers: UserModel.CREATE_CertificatePinned_for_UserHeaders,
    body: 'CertificatePinned',
    response: {
      200: 'CertificatePinnedCreate',
      400: UserModel.CREATE_CertificatePinned_for_UserResponse400,
    },
    detail: {
      tags: ['certificate-pinned'],
      description: 'Pin the certificate chain.',
      operationId: 'CREATE_CertificatePinned_for_User',
    },
  })
  .get('/user/:itemId/certificate-pinned/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_CertificatePinned_for_UserParams,
    headers: UserModel.READ_CertificatePinned_for_UserHeaders,
    response: {
      200: 'CertificatePinnedRead',
      400: UserModel.READ_CertificatePinned_for_UserResponse400,
    },
    detail: {
      tags: ['certificate-pinned'],
      description: 'Get the pinned certificate chain with the specified ID.',
      operationId: 'READ_CertificatePinned_for_User',
    },
  })
  .delete('/user/:itemId/certificate-pinned/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.DELETE_CertificatePinned_for_UserParams,
    headers: UserModel.DELETE_CertificatePinned_for_UserHeaders,
    response: {
      200: 'CertificatePinnedDelete',
      400: UserModel.DELETE_CertificatePinned_for_UserResponse400,
    },
    detail: {
      tags: ['certificate-pinned'],
      description: 'Remove the pinned certificate chain with the specific ID.',
      operationId: 'DELETE_CertificatePinned_for_User',
    },
  })
  .get('/user/:itemId/challenge-request/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_ChallengeRequest_for_UserParams,
    headers: UserModel.READ_ChallengeRequest_for_UserHeaders,
    response: {
      200: 'MasterCardIdentityCheckChallengeRequestUserRead',
      400: UserModel.READ_ChallengeRequest_for_UserResponse400,
    },
    detail: {
      tags: ['challenge-request'],
      description: 'Endpoint for apps to fetch a challenge request.',
      operationId: 'READ_ChallengeRequest_for_User',
    },
  })
  .put('/user/:itemId/challenge-request/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_ChallengeRequest_for_UserParams,
    headers: UserModel.UPDATE_ChallengeRequest_for_UserHeaders,
    body: 'MasterCardIdentityCheckChallengeRequestUser',
    response: {
      200: 'MasterCardIdentityCheckChallengeRequestUserUpdate',
      400: UserModel.UPDATE_ChallengeRequest_for_UserResponse400,
    },
    detail: {
      tags: ['challenge-request'],
      description: 'Endpoint for apps to fetch a challenge request.',
      operationId: 'UPDATE_ChallengeRequest_for_User',
    },
  })
  .get('/user/:itemId/company', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Company_for_UserParams,
    headers: UserModel.List_all_Company_for_UserHeaders,
    response: {
      200: UserModel.List_all_Company_for_UserResponse200,
      400: UserModel.List_all_Company_for_UserResponse400,
    },
    detail: {
      tags: ['company'],
      description: 'Create and manage companies.',
      operationId: 'List_all_Company_for_User',
    },
  })
  .post('/user/:itemId/company', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_Company_for_UserParams,
    headers: UserModel.CREATE_Company_for_UserHeaders,
    body: 'Company',
    response: { 200: 'CompanyCreate', 400: UserModel.CREATE_Company_for_UserResponse400 },
    detail: {
      tags: ['company'],
      description: 'Create and manage companies.',
      operationId: 'CREATE_Company_for_User',
    },
  })
  .get('/user/:itemId/company/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_Company_for_UserParams,
    headers: UserModel.READ_Company_for_UserHeaders,
    response: { 200: 'CompanyRead', 400: UserModel.READ_Company_for_UserResponse400 },
    detail: {
      tags: ['company'],
      description: 'Create and manage companies.',
      operationId: 'READ_Company_for_User',
    },
  })
  .put('/user/:itemId/company/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_Company_for_UserParams,
    headers: UserModel.UPDATE_Company_for_UserHeaders,
    body: 'Company',
    response: { 200: 'CompanyUpdate', 400: UserModel.UPDATE_Company_for_UserResponse400 },
    detail: {
      tags: ['company'],
      description: 'Create and manage companies.',
      operationId: 'UPDATE_Company_for_User',
    },
  })
  .post('/user/:itemId/confirmation-of-funds', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_ConfirmationOfFunds_for_UserParams,
    headers: UserModel.CREATE_ConfirmationOfFunds_for_UserHeaders,
    body: 'ConfirmationOfFunds',
    response: {
      200: 'ConfirmationOfFundsCreate',
      400: UserModel.CREATE_ConfirmationOfFunds_for_UserResponse400,
    },
    detail: {
      tags: ['confirmation-of-funds'],
      description: 'Used to confirm availability of funds on an account.',
      operationId: 'CREATE_ConfirmationOfFunds_for_User',
    },
  })
  .get(
    '/user/:itemId/chat-conversation/:chat-conversationID/attachment/:attachmentID/content',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Content_for_User_ChatConversation_AttachmentParams,
      headers: UserModel.List_all_Content_for_User_ChatConversation_AttachmentHeaders,
      response: {
        200: UserModel.List_all_Content_for_User_ChatConversation_AttachmentResponse200,
        400: UserModel.List_all_Content_for_User_ChatConversation_AttachmentResponse400,
      },
      detail: {
        tags: ['content'],
        description: 'Get the raw content of a specific attachment.',
        operationId: 'List_all_Content_for_User_ChatConversation_Attachment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/attachment/:attachmentID/content',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Content_for_User_MonetaryAccount_AttachmentParams,
      headers: UserModel.List_all_Content_for_User_MonetaryAccount_AttachmentHeaders,
      response: {
        200: UserModel.List_all_Content_for_User_MonetaryAccount_AttachmentResponse200,
        400: UserModel.List_all_Content_for_User_MonetaryAccount_AttachmentResponse400,
      },
      detail: {
        tags: ['content'],
        description: 'Get the raw content of a specific attachment.',
        operationId: 'List_all_Content_for_User_MonetaryAccount_Attachment',
      },
    },
  )
  .get('/user/:itemId/attachment/:attachmentID/content', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Content_for_User_AttachmentParams,
    headers: UserModel.List_all_Content_for_User_AttachmentHeaders,
    response: {
      200: UserModel.List_all_Content_for_User_AttachmentResponse200,
      400: UserModel.List_all_Content_for_User_AttachmentResponse400,
    },
    detail: {
      tags: ['content'],
      description: 'Get the raw content of a specific attachment.',
      operationId: 'List_all_Content_for_User_Attachment',
    },
  })
  .get(
    '/user/:itemId/export-annual-overview/:export-annual-overviewID/content',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Content_for_User_ExportAnnualOverviewParams,
      headers: UserModel.List_all_Content_for_User_ExportAnnualOverviewHeaders,
      response: {
        200: UserModel.List_all_Content_for_User_ExportAnnualOverviewResponse200,
        400: UserModel.List_all_Content_for_User_ExportAnnualOverviewResponse400,
      },
      detail: {
        tags: ['content'],
        description: 'Used to retrieve the raw content of an annual overview.',
        operationId: 'List_all_Content_for_User_ExportAnnualOverview',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/export-rib/:export-ribID/content',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Content_for_User_MonetaryAccount_ExportRibParams,
      headers: UserModel.List_all_Content_for_User_MonetaryAccount_ExportRibHeaders,
      response: {
        200: UserModel.List_all_Content_for_User_MonetaryAccount_ExportRibResponse200,
        400: UserModel.List_all_Content_for_User_MonetaryAccount_ExportRibResponse400,
      },
      detail: {
        tags: ['content'],
        description: 'Used to retrieve the raw content of an RIB.',
        operationId: 'List_all_Content_for_User_MonetaryAccount_ExportRib',
      },
    },
  )
  .get(
    '/user/:itemId/card/:cardID/export-statement-card/:export-statement-cardID/content',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Content_for_User_Card_ExportStatementCardParams,
      headers: UserModel.List_all_Content_for_User_Card_ExportStatementCardHeaders,
      response: {
        200: UserModel.List_all_Content_for_User_Card_ExportStatementCardResponse200,
        400: UserModel.List_all_Content_for_User_Card_ExportStatementCardResponse400,
      },
      detail: {
        tags: ['content'],
        description:
          "Fetch the raw content of a card statement export. The returned file format could be CSV or PDF depending on the statement format specified during the statement creation. The doc won't display the response of a request to get the content of a statement export.",
        operationId: 'List_all_Content_for_User_Card_ExportStatementCard',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/customer-statement/:customer-statementID/content',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Content_for_User_MonetaryAccount_CustomerStatementParams,
      headers: UserModel.List_all_Content_for_User_MonetaryAccount_CustomerStatementHeaders,
      response: {
        200: UserModel.List_all_Content_for_User_MonetaryAccount_CustomerStatementResponse200,
        400: UserModel.List_all_Content_for_User_MonetaryAccount_CustomerStatementResponse400,
      },
      detail: {
        tags: ['content'],
        description:
          "Fetch the raw content of a statement export. The returned file format could be MT940, CSV or PDF depending on the statement format specified during the statement creation. The doc won't display the response of a request to get the content of a statement export.",
        operationId: 'List_all_Content_for_User_MonetaryAccount_CustomerStatement',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/event/:eventID/statement/:statementID/content',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Content_for_User_MonetaryAccount_Event_StatementParams,
      headers: UserModel.List_all_Content_for_User_MonetaryAccount_Event_StatementHeaders,
      response: {
        200: UserModel.List_all_Content_for_User_MonetaryAccount_Event_StatementResponse200,
        400: UserModel.List_all_Content_for_User_MonetaryAccount_Event_StatementResponse400,
      },
      detail: {
        tags: ['content'],
        description: 'Fetch the raw content of a payment statement export.',
        operationId: 'List_all_Content_for_User_MonetaryAccount_Event_Statement',
      },
    },
  )
  .get('/user/:itemId/credential-password-ip/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_CredentialPasswordIp_for_UserParams,
    headers: UserModel.READ_CredentialPasswordIp_for_UserHeaders,
    response: {
      200: 'UserCredentialPasswordIpRead',
      400: UserModel.READ_CredentialPasswordIp_for_UserResponse400,
    },
    detail: {
      tags: ['credential-password-ip'],
      description:
        'Create a credential of a user for server authentication, or delete the credential of a user for server authentication.',
      operationId: 'READ_CredentialPasswordIp_for_User',
    },
  })
  .get('/user/:itemId/credential-password-ip', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_CredentialPasswordIp_for_UserParams,
    headers: UserModel.List_all_CredentialPasswordIp_for_UserHeaders,
    response: {
      200: UserModel.List_all_CredentialPasswordIp_for_UserResponse200,
      400: UserModel.List_all_CredentialPasswordIp_for_UserResponse400,
    },
    detail: {
      tags: ['credential-password-ip'],
      description:
        'Create a credential of a user for server authentication, or delete the credential of a user for server authentication.',
      operationId: 'List_all_CredentialPasswordIp_for_User',
    },
  })
  .get('/user/:itemId/currency-cloud-beneficiary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_CurrencyCloudBeneficiary_for_UserParams,
    headers: UserModel.List_all_CurrencyCloudBeneficiary_for_UserHeaders,
    response: {
      200: UserModel.List_all_CurrencyCloudBeneficiary_for_UserResponse200,
      400: UserModel.List_all_CurrencyCloudBeneficiary_for_UserResponse400,
    },
    detail: {
      tags: ['currency-cloud-beneficiary'],
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      operationId: 'List_all_CurrencyCloudBeneficiary_for_User',
    },
  })
  .post('/user/:itemId/currency-cloud-beneficiary', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_CurrencyCloudBeneficiary_for_UserParams,
    headers: UserModel.CREATE_CurrencyCloudBeneficiary_for_UserHeaders,
    body: 'CurrencyCloudBeneficiary',
    response: {
      200: 'CurrencyCloudBeneficiaryCreate',
      400: UserModel.CREATE_CurrencyCloudBeneficiary_for_UserResponse400,
    },
    detail: {
      tags: ['currency-cloud-beneficiary'],
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      operationId: 'CREATE_CurrencyCloudBeneficiary_for_User',
    },
  })
  .get('/user/:itemId/currency-cloud-beneficiary/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_CurrencyCloudBeneficiary_for_UserParams,
    headers: UserModel.READ_CurrencyCloudBeneficiary_for_UserHeaders,
    response: {
      200: 'CurrencyCloudBeneficiaryRead',
      400: UserModel.READ_CurrencyCloudBeneficiary_for_UserResponse400,
    },
    detail: {
      tags: ['currency-cloud-beneficiary'],
      description: 'Endpoint to manage CurrencyCloud beneficiaries.',
      operationId: 'READ_CurrencyCloudBeneficiary_for_User',
    },
  })
  .get('/user/:itemId/currency-cloud-beneficiary-requirement', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_CurrencyCloudBeneficiaryRequirement_for_UserParams,
    headers: UserModel.List_all_CurrencyCloudBeneficiaryRequirement_for_UserHeaders,
    response: {
      200: UserModel.List_all_CurrencyCloudBeneficiaryRequirement_for_UserResponse200,
      400: UserModel.List_all_CurrencyCloudBeneficiaryRequirement_for_UserResponse400,
    },
    detail: {
      tags: ['currency-cloud-beneficiary-requirement'],
      description: 'Endpoint to list requirements for CurrencyCloud beneficiaries.',
      operationId: 'List_all_CurrencyCloudBeneficiaryRequirement_for_User',
    },
  })
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/currency-cloud-payment-quote',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_CurrencyCloudPaymentQuote_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_CurrencyCloudPaymentQuote_for_User_MonetaryAccountHeaders,
      body: 'CurrencyCloudPaymentQuote',
      response: {
        200: 'CurrencyCloudPaymentQuoteCreate',
        400: UserModel.CREATE_CurrencyCloudPaymentQuote_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['currency-cloud-payment-quote'],
        description: 'Endpoint for managing currency conversions.',
        operationId: 'CREATE_CurrencyCloudPaymentQuote_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/currency-conversion',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_CurrencyConversion_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_CurrencyConversion_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_CurrencyConversion_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_CurrencyConversion_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['currency-conversion'],
        description: 'Endpoint for managing currency conversions.',
        operationId: 'List_all_CurrencyConversion_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/currency-conversion/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_CurrencyConversion_for_User_MonetaryAccountParams,
      headers: UserModel.READ_CurrencyConversion_for_User_MonetaryAccountHeaders,
      response: {
        200: 'CurrencyConversionRead',
        400: UserModel.READ_CurrencyConversion_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['currency-conversion'],
        description: 'Endpoint for managing currency conversions.',
        operationId: 'READ_CurrencyConversion_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/currency-conversion-quote',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_CurrencyConversionQuote_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_CurrencyConversionQuote_for_User_MonetaryAccountHeaders,
      body: 'CurrencyConversionQuote',
      response: {
        200: 'CurrencyConversionQuoteCreate',
        400: UserModel.CREATE_CurrencyConversionQuote_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['currency-conversion-quote'],
        description: 'Endpoint to create a quote for currency conversions.',
        operationId: 'CREATE_CurrencyConversionQuote_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/currency-conversion-quote/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_CurrencyConversionQuote_for_User_MonetaryAccountParams,
      headers: UserModel.READ_CurrencyConversionQuote_for_User_MonetaryAccountHeaders,
      response: {
        200: 'CurrencyConversionQuoteRead',
        400: UserModel.READ_CurrencyConversionQuote_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['currency-conversion-quote'],
        description: 'Endpoint to create a quote for currency conversions.',
        operationId: 'READ_CurrencyConversionQuote_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/currency-conversion-quote/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_CurrencyConversionQuote_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_CurrencyConversionQuote_for_User_MonetaryAccountHeaders,
      body: 'CurrencyConversionQuote',
      response: {
        200: 'CurrencyConversionQuoteUpdate',
        400: UserModel.UPDATE_CurrencyConversionQuote_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['currency-conversion-quote'],
        description: 'Endpoint to create a quote for currency conversions.',
        operationId: 'UPDATE_CurrencyConversionQuote_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/customer-statement',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_CustomerStatement_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_CustomerStatement_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_CustomerStatement_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_CustomerStatement_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['customer-statement'],
        description:
          'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
        operationId: 'List_all_CustomerStatement_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/customer-statement',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_CustomerStatement_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_CustomerStatement_for_User_MonetaryAccountHeaders,
      body: 'ExportStatement',
      response: {
        200: 'ExportStatementCreate',
        400: UserModel.CREATE_CustomerStatement_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['customer-statement'],
        description:
          'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
        operationId: 'CREATE_CustomerStatement_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/customer-statement/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_CustomerStatement_for_User_MonetaryAccountParams,
      headers: UserModel.READ_CustomerStatement_for_User_MonetaryAccountHeaders,
      response: {
        200: 'ExportStatementRead',
        400: UserModel.READ_CustomerStatement_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['customer-statement'],
        description:
          'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
        operationId: 'READ_CustomerStatement_for_User_MonetaryAccount',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/customer-statement/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_CustomerStatement_for_User_MonetaryAccountParams,
      headers: UserModel.DELETE_CustomerStatement_for_User_MonetaryAccountHeaders,
      response: {
        200: 'ExportStatementDelete',
        400: UserModel.DELETE_CustomerStatement_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['customer-statement'],
        description:
          'Used to create new and read existing statement exports. Statement exports can be created in either CSV, MT940 or PDF file format.',
        operationId: 'DELETE_CustomerStatement_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/definition',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Definition_for_User_MonetaryAccount_PaymentAutoAllocateParams,
      headers: UserModel.List_all_Definition_for_User_MonetaryAccount_PaymentAutoAllocateHeaders,
      response: {
        200: UserModel.List_all_Definition_for_User_MonetaryAccount_PaymentAutoAllocateResponse200,
        400: UserModel.List_all_Definition_for_User_MonetaryAccount_PaymentAutoAllocateResponse400,
      },
      detail: {
        tags: ['definition'],
        description: 'List all the definitions in a payment auto allocate.',
        operationId: 'List_all_Definition_for_User_MonetaryAccount_PaymentAutoAllocate',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_DraftPayment_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_DraftPayment_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_DraftPayment_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_DraftPayment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['draft-payment'],
        description: 'Get a listing of all DraftPayments from a given MonetaryAccount.',
        operationId: 'List_all_DraftPayment_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_DraftPayment_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_DraftPayment_for_User_MonetaryAccountHeaders,
      body: 'DraftPayment',
      response: {
        200: 'DraftPaymentCreate',
        400: UserModel.CREATE_DraftPayment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['draft-payment'],
        description: 'Create a new DraftPayment.',
        operationId: 'CREATE_DraftPayment_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_DraftPayment_for_User_MonetaryAccountParams,
      headers: UserModel.READ_DraftPayment_for_User_MonetaryAccountHeaders,
      response: {
        200: 'DraftPaymentRead',
        400: UserModel.READ_DraftPayment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['draft-payment'],
        description: 'Get a specific DraftPayment.',
        operationId: 'READ_DraftPayment_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_DraftPayment_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_DraftPayment_for_User_MonetaryAccountHeaders,
      body: 'DraftPayment',
      response: {
        200: 'DraftPaymentUpdate',
        400: UserModel.UPDATE_DraftPayment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['draft-payment'],
        description: 'Update a DraftPayment.',
        operationId: 'UPDATE_DraftPayment_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/event/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_Event_for_UserParams,
    headers: UserModel.READ_Event_for_UserHeaders,
    response: { 200: 'EventRead', 400: UserModel.READ_Event_for_UserResponse400 },
    detail: {
      tags: ['event'],
      description: 'Get a specific event for a given user.',
      operationId: 'READ_Event_for_User',
    },
  })
  .get('/user/:itemId/event', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Event_for_UserParams,
    headers: UserModel.List_all_Event_for_UserHeaders,
    response: {
      200: UserModel.List_all_Event_for_UserResponse200,
      400: UserModel.List_all_Event_for_UserResponse400,
    },
    detail: {
      tags: ['event'],
      description:
        'Get a collection of events for a given user. You can add query the parameters monetary_account_id, status and/or display_user_event to filter the response. When monetary_account_id={id,id} is provided only events that relate to these monetary account ids are returned. When status={AWAITING_REPLY/FINALIZED} is provided the response only contains events with the status AWAITING_REPLY or FINALIZED. When display_user_event={true/false} is set to false user events are excluded from the response, when not provided user events are displayed. User events are events that are not related to a monetary account (for example: connect invites).',
      operationId: 'List_all_Event_for_User',
    },
  })
  .get('/user/:itemId/export-annual-overview', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_ExportAnnualOverview_for_UserParams,
    headers: UserModel.List_all_ExportAnnualOverview_for_UserHeaders,
    response: {
      200: UserModel.List_all_ExportAnnualOverview_for_UserResponse200,
      400: UserModel.List_all_ExportAnnualOverview_for_UserResponse400,
    },
    detail: {
      tags: ['export-annual-overview'],
      description: 'List all the annual overviews for a user.',
      operationId: 'List_all_ExportAnnualOverview_for_User',
    },
  })
  .post('/user/:itemId/export-annual-overview', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_ExportAnnualOverview_for_UserParams,
    headers: UserModel.CREATE_ExportAnnualOverview_for_UserHeaders,
    body: 'ExportAnnualOverview',
    response: {
      200: 'ExportAnnualOverviewCreate',
      400: UserModel.CREATE_ExportAnnualOverview_for_UserResponse400,
    },
    detail: {
      tags: ['export-annual-overview'],
      description:
        'Create a new annual overview for a specific year. An overview can be generated only for a past year.',
      operationId: 'CREATE_ExportAnnualOverview_for_User',
    },
  })
  .get('/user/:itemId/export-annual-overview/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_ExportAnnualOverview_for_UserParams,
    headers: UserModel.READ_ExportAnnualOverview_for_UserHeaders,
    response: {
      200: 'ExportAnnualOverviewRead',
      400: UserModel.READ_ExportAnnualOverview_for_UserResponse400,
    },
    detail: {
      tags: ['export-annual-overview'],
      description: 'Get an annual overview for a user by its id.',
      operationId: 'READ_ExportAnnualOverview_for_User',
    },
  })
  .delete('/user/:itemId/export-annual-overview/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.DELETE_ExportAnnualOverview_for_UserParams,
    headers: UserModel.DELETE_ExportAnnualOverview_for_UserHeaders,
    response: {
      200: 'ExportAnnualOverviewDelete',
      400: UserModel.DELETE_ExportAnnualOverview_for_UserResponse400,
    },
    detail: {
      tags: ['export-annual-overview'],
      description:
        "Used to create new and read existing annual overviews of all the user's monetary accounts. Once created, annual overviews can be downloaded in PDF format via the 'export-annual-overview/{id}/content' endpoint.",
      operationId: 'DELETE_ExportAnnualOverview_for_User',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/export-rib',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_ExportRib_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_ExportRib_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_ExportRib_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_ExportRib_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['export-rib'],
        description: 'List all the RIBs for a monetary account.',
        operationId: 'List_all_ExportRib_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/export-rib',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_ExportRib_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_ExportRib_for_User_MonetaryAccountHeaders,
      body: 'ExportRib',
      response: {
        200: 'ExportRibCreate',
        400: UserModel.CREATE_ExportRib_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['export-rib'],
        description: 'Create a new RIB.',
        operationId: 'CREATE_ExportRib_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/export-rib/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_ExportRib_for_User_MonetaryAccountParams,
      headers: UserModel.READ_ExportRib_for_User_MonetaryAccountHeaders,
      response: {
        200: 'ExportRibRead',
        400: UserModel.READ_ExportRib_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['export-rib'],
        description: 'Get a RIB for a monetary account by its id.',
        operationId: 'READ_ExportRib_for_User_MonetaryAccount',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/export-rib/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_ExportRib_for_User_MonetaryAccountParams,
      headers: UserModel.DELETE_ExportRib_for_User_MonetaryAccountHeaders,
      response: {
        200: 'ExportRibDelete',
        400: UserModel.DELETE_ExportRib_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['export-rib'],
        description: 'Used to create new and read existing RIBs of a monetary account',
        operationId: 'DELETE_ExportRib_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/card/:cardID/export-statement-card/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_ExportStatementCard_for_User_CardParams,
    headers: UserModel.READ_ExportStatementCard_for_User_CardHeaders,
    response: {
      200: 'ExportStatementCardRead',
      400: UserModel.READ_ExportStatementCard_for_User_CardResponse400,
    },
    detail: {
      tags: ['export-statement-card'],
      description:
        'Used to create new and read existing card statement exports. Statement exports can be created in either CSV or PDF file format.',
      operationId: 'READ_ExportStatementCard_for_User_Card',
    },
  })
  .get('/user/:itemId/card/:cardID/export-statement-card', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_ExportStatementCard_for_User_CardParams,
    headers: UserModel.List_all_ExportStatementCard_for_User_CardHeaders,
    response: {
      200: UserModel.List_all_ExportStatementCard_for_User_CardResponse200,
      400: UserModel.List_all_ExportStatementCard_for_User_CardResponse400,
    },
    detail: {
      tags: ['export-statement-card'],
      description:
        'Used to create new and read existing card statement exports. Statement exports can be created in either CSV or PDF file format.',
      operationId: 'List_all_ExportStatementCard_for_User_Card',
    },
  })
  .get('/user/:itemId/card/:cardID/export-statement-card-csv', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_ExportStatementCardCsv_for_User_CardParams,
    headers: UserModel.List_all_ExportStatementCardCsv_for_User_CardHeaders,
    response: {
      200: UserModel.List_all_ExportStatementCardCsv_for_User_CardResponse200,
      400: UserModel.List_all_ExportStatementCardCsv_for_User_CardResponse400,
    },
    detail: {
      tags: ['export-statement-card-csv'],
      description: 'Used to serialize ExportStatementCardCsv',
      operationId: 'List_all_ExportStatementCardCsv_for_User_Card',
    },
  })
  .post('/user/:itemId/card/:cardID/export-statement-card-csv', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_ExportStatementCardCsv_for_User_CardParams,
    headers: UserModel.CREATE_ExportStatementCardCsv_for_User_CardHeaders,
    body: 'ExportStatementCardCsv',
    response: {
      200: 'ExportStatementCardCsvCreate',
      400: UserModel.CREATE_ExportStatementCardCsv_for_User_CardResponse400,
    },
    detail: {
      tags: ['export-statement-card-csv'],
      description: 'Used to serialize ExportStatementCardCsv',
      operationId: 'CREATE_ExportStatementCardCsv_for_User_Card',
    },
  })
  .get(
    '/user/:itemId/card/:cardID/export-statement-card-csv/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_ExportStatementCardCsv_for_User_CardParams,
      headers: UserModel.READ_ExportStatementCardCsv_for_User_CardHeaders,
      response: {
        200: 'ExportStatementCardCsvRead',
        400: UserModel.READ_ExportStatementCardCsv_for_User_CardResponse400,
      },
      detail: {
        tags: ['export-statement-card-csv'],
        description: 'Used to serialize ExportStatementCardCsv',
        operationId: 'READ_ExportStatementCardCsv_for_User_Card',
      },
    },
  )
  .delete(
    '/user/:itemId/card/:cardID/export-statement-card-csv/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_ExportStatementCardCsv_for_User_CardParams,
      headers: UserModel.DELETE_ExportStatementCardCsv_for_User_CardHeaders,
      response: {
        200: 'ExportStatementCardCsvDelete',
        400: UserModel.DELETE_ExportStatementCardCsv_for_User_CardResponse400,
      },
      detail: {
        tags: ['export-statement-card-csv'],
        description: 'Used to serialize ExportStatementCardCsv',
        operationId: 'DELETE_ExportStatementCardCsv_for_User_Card',
      },
    },
  )
  .get('/user/:itemId/card/:cardID/export-statement-card-pdf', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_ExportStatementCardPdf_for_User_CardParams,
    headers: UserModel.List_all_ExportStatementCardPdf_for_User_CardHeaders,
    response: {
      200: UserModel.List_all_ExportStatementCardPdf_for_User_CardResponse200,
      400: UserModel.List_all_ExportStatementCardPdf_for_User_CardResponse400,
    },
    detail: {
      tags: ['export-statement-card-pdf'],
      description: 'Used to serialize ExportStatementCardPdf',
      operationId: 'List_all_ExportStatementCardPdf_for_User_Card',
    },
  })
  .post('/user/:itemId/card/:cardID/export-statement-card-pdf', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_ExportStatementCardPdf_for_User_CardParams,
    headers: UserModel.CREATE_ExportStatementCardPdf_for_User_CardHeaders,
    body: 'ExportStatementCardPdf',
    response: {
      200: 'ExportStatementCardPdfCreate',
      400: UserModel.CREATE_ExportStatementCardPdf_for_User_CardResponse400,
    },
    detail: {
      tags: ['export-statement-card-pdf'],
      description: 'Used to serialize ExportStatementCardPdf',
      operationId: 'CREATE_ExportStatementCardPdf_for_User_Card',
    },
  })
  .get(
    '/user/:itemId/card/:cardID/export-statement-card-pdf/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_ExportStatementCardPdf_for_User_CardParams,
      headers: UserModel.READ_ExportStatementCardPdf_for_User_CardHeaders,
      response: {
        200: 'ExportStatementCardPdfRead',
        400: UserModel.READ_ExportStatementCardPdf_for_User_CardResponse400,
      },
      detail: {
        tags: ['export-statement-card-pdf'],
        description: 'Used to serialize ExportStatementCardPdf',
        operationId: 'READ_ExportStatementCardPdf_for_User_Card',
      },
    },
  )
  .delete(
    '/user/:itemId/card/:cardID/export-statement-card-pdf/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_ExportStatementCardPdf_for_User_CardParams,
      headers: UserModel.DELETE_ExportStatementCardPdf_for_User_CardHeaders,
      response: {
        200: 'ExportStatementCardPdfDelete',
        400: UserModel.DELETE_ExportStatementCardPdf_for_User_CardResponse400,
      },
      detail: {
        tags: ['export-statement-card-pdf'],
        description: 'Used to serialize ExportStatementCardPdf',
        operationId: 'DELETE_ExportStatementCardPdf_for_User_Card',
      },
    },
  )
  .get('/user/:itemId/feature-announcement/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_FeatureAnnouncement_for_UserParams,
    headers: UserModel.READ_FeatureAnnouncement_for_UserHeaders,
    response: {
      200: 'FeatureAnnouncementRead',
      400: UserModel.READ_FeatureAnnouncement_for_UserResponse400,
    },
    detail: {
      tags: ['feature-announcement'],
      description: 'view for updating the feature display.',
      operationId: 'READ_FeatureAnnouncement_for_User',
    },
  })
  .get('/user/:itemId/card/:cardID/generated-cvc2', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_GeneratedCvc2_for_User_CardParams,
    headers: UserModel.List_all_GeneratedCvc2_for_User_CardHeaders,
    response: {
      200: UserModel.List_all_GeneratedCvc2_for_User_CardResponse200,
      400: UserModel.List_all_GeneratedCvc2_for_User_CardResponse400,
    },
    detail: {
      tags: ['generated-cvc2'],
      description: 'Get all generated CVC2 codes for a card.',
      operationId: 'List_all_GeneratedCvc2_for_User_Card',
    },
  })
  .post('/user/:itemId/card/:cardID/generated-cvc2', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_GeneratedCvc2_for_User_CardParams,
    headers: UserModel.CREATE_GeneratedCvc2_for_User_CardHeaders,
    body: 'CardGeneratedCvc2',
    response: {
      200: 'CardGeneratedCvc2Create',
      400: UserModel.CREATE_GeneratedCvc2_for_User_CardResponse400,
    },
    detail: {
      tags: ['generated-cvc2'],
      description: 'Generate a new CVC2 code for a card.',
      operationId: 'CREATE_GeneratedCvc2_for_User_Card',
    },
  })
  .get('/user/:itemId/card/:cardID/generated-cvc2/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_GeneratedCvc2_for_User_CardParams,
    headers: UserModel.READ_GeneratedCvc2_for_User_CardHeaders,
    response: {
      200: 'CardGeneratedCvc2Read',
      400: UserModel.READ_GeneratedCvc2_for_User_CardResponse400,
    },
    detail: {
      tags: ['generated-cvc2'],
      description: 'Get the details for a specific generated CVC2 code.',
      operationId: 'READ_GeneratedCvc2_for_User_Card',
    },
  })
  .put('/user/:itemId/card/:cardID/generated-cvc2/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_GeneratedCvc2_for_User_CardParams,
    headers: UserModel.UPDATE_GeneratedCvc2_for_User_CardHeaders,
    body: 'CardGeneratedCvc2',
    response: {
      200: 'CardGeneratedCvc2Update',
      400: UserModel.UPDATE_GeneratedCvc2_for_User_CardResponse400,
    },
    detail: {
      tags: ['generated-cvc2'],
      description: 'Endpoint for generating and retrieving a new CVC2 code.',
      operationId: 'UPDATE_GeneratedCvc2_for_User_Card',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_IdealMerchantTransaction_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_IdealMerchantTransaction_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_IdealMerchantTransaction_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_IdealMerchantTransaction_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['ideal-merchant-transaction'],
        description: 'View for requesting iDEAL transactions and polling their status.',
        operationId: 'List_all_IdealMerchantTransaction_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_IdealMerchantTransaction_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_IdealMerchantTransaction_for_User_MonetaryAccountHeaders,
      body: 'IdealMerchantTransaction',
      response: {
        200: 'IdealMerchantTransactionCreate',
        400: UserModel.CREATE_IdealMerchantTransaction_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['ideal-merchant-transaction'],
        description: 'View for requesting iDEAL transactions and polling their status.',
        operationId: 'CREATE_IdealMerchantTransaction_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_IdealMerchantTransaction_for_User_MonetaryAccountParams,
      headers: UserModel.READ_IdealMerchantTransaction_for_User_MonetaryAccountHeaders,
      response: {
        200: 'IdealMerchantTransactionRead',
        400: UserModel.READ_IdealMerchantTransaction_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['ideal-merchant-transaction'],
        description: 'View for requesting iDEAL transactions and polling their status.',
        operationId: 'READ_IdealMerchantTransaction_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/insight-preference-date', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_InsightPreferenceDate_for_UserParams,
    headers: UserModel.List_all_InsightPreferenceDate_for_UserHeaders,
    response: {
      200: UserModel.List_all_InsightPreferenceDate_for_UserResponse200,
      400: UserModel.List_all_InsightPreferenceDate_for_UserResponse400,
    },
    detail: {
      tags: ['insight-preference-date'],
      description: 'Used to allow users to set insight/budget preferences.',
      operationId: 'List_all_InsightPreferenceDate_for_User',
    },
  })
  .get('/user/:itemId/insights', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Insights_for_UserParams,
    headers: UserModel.List_all_Insights_for_UserHeaders,
    response: {
      200: UserModel.List_all_Insights_for_UserResponse200,
      400: UserModel.List_all_Insights_for_UserResponse400,
    },
    detail: {
      tags: ['insights'],
      description: 'Used to get insights about transactions between given time range.',
      operationId: 'List_all_Insights_for_User',
    },
  })
  .get('/user/:itemId/insights-search', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_InsightsSearch_for_UserParams,
    headers: UserModel.List_all_InsightsSearch_for_UserHeaders,
    response: {
      200: UserModel.List_all_InsightsSearch_for_UserResponse200,
      400: UserModel.List_all_InsightsSearch_for_UserResponse400,
    },
    detail: {
      tags: ['insights-search'],
      description: 'Used to get events based on time and insight category.',
      operationId: 'List_all_InsightsSearch_for_User',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/instance',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Instance_for_User_MonetaryAccount_PaymentAutoAllocateParams,
      headers: UserModel.List_all_Instance_for_User_MonetaryAccount_PaymentAutoAllocateHeaders,
      response: {
        200: UserModel.List_all_Instance_for_User_MonetaryAccount_PaymentAutoAllocateResponse200,
        400: UserModel.List_all_Instance_for_User_MonetaryAccount_PaymentAutoAllocateResponse400,
      },
      detail: {
        tags: ['instance'],
        description: 'List all the times a users payment was automatically allocated.',
        operationId: 'List_all_Instance_for_User_MonetaryAccount_PaymentAutoAllocate',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/instance/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_Instance_for_User_MonetaryAccount_PaymentAutoAllocateParams,
      headers: UserModel.READ_Instance_for_User_MonetaryAccount_PaymentAutoAllocateHeaders,
      response: {
        200: 'PaymentAutoAllocateInstanceRead',
        400: UserModel.READ_Instance_for_User_MonetaryAccount_PaymentAutoAllocateResponse400,
      },
      detail: {
        tags: ['instance'],
        description: 'List all the times a users payment was automatically allocated.',
        operationId: 'READ_Instance_for_User_MonetaryAccount_PaymentAutoAllocate',
      },
    },
  )
  .get('/user/:itemId/monetary-account/:monetary-accountID/invoice', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Invoice_for_User_MonetaryAccountParams,
    headers: UserModel.List_all_Invoice_for_User_MonetaryAccountHeaders,
    response: {
      200: UserModel.List_all_Invoice_for_User_MonetaryAccountResponse200,
      400: UserModel.List_all_Invoice_for_User_MonetaryAccountResponse400,
    },
    detail: {
      tags: ['invoice'],
      description: 'Used to view a bunq invoice.',
      operationId: 'List_all_Invoice_for_User_MonetaryAccount',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/invoice/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_Invoice_for_User_MonetaryAccountParams,
      headers: UserModel.READ_Invoice_for_User_MonetaryAccountHeaders,
      response: {
        200: 'InvoiceRead',
        400: UserModel.READ_Invoice_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['invoice'],
        description: 'Used to view a bunq invoice.',
        operationId: 'READ_Invoice_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/invoice', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Invoice_for_UserParams,
    headers: UserModel.List_all_Invoice_for_UserHeaders,
    response: {
      200: UserModel.List_all_Invoice_for_UserResponse200,
      400: UserModel.List_all_Invoice_for_UserResponse400,
    },
    detail: {
      tags: ['invoice'],
      description: 'Used to list bunq invoices by user.',
      operationId: 'List_all_Invoice_for_User',
    },
  })
  .get('/user/:itemId/invoice/:invoiceID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_Invoice_for_UserParams,
    headers: UserModel.READ_Invoice_for_UserHeaders,
    response: { 200: 'InvoiceByUserRead', 400: UserModel.READ_Invoice_for_UserResponse400 },
    detail: {
      tags: ['invoice'],
      description: 'Used to list bunq invoices by user.',
      operationId: 'READ_Invoice_for_User',
    },
  })
  .get('/user/:itemId/invoice/:invoiceID/invoice-export/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_InvoiceExport_for_User_InvoiceParams,
    headers: UserModel.READ_InvoiceExport_for_User_InvoiceHeaders,
    response: {
      200: 'InvoiceExportPdfRead',
      400: UserModel.READ_InvoiceExport_for_User_InvoiceResponse400,
    },
    detail: {
      tags: ['invoice-export'],
      description: 'Get a PDF export of an invoice.',
      operationId: 'READ_InvoiceExport_for_User_Invoice',
    },
  })
  .put(
    '/user/:itemId/invoice/:invoiceID/invoice-export/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_InvoiceExport_for_User_InvoiceParams,
      headers: UserModel.UPDATE_InvoiceExport_for_User_InvoiceHeaders,
      body: 'InvoiceExportPdf',
      response: {
        200: 'InvoiceExportPdfUpdate',
        400: UserModel.UPDATE_InvoiceExport_for_User_InvoiceResponse400,
      },
      detail: {
        tags: ['invoice-export'],
        description: 'Get a PDF export of an invoice.',
        operationId: 'UPDATE_InvoiceExport_for_User_Invoice',
      },
    },
  )
  .delete('/user/:itemId/invoice/:invoiceID/invoice-export/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.DELETE_InvoiceExport_for_User_InvoiceParams,
    headers: UserModel.DELETE_InvoiceExport_for_User_InvoiceHeaders,
    response: {
      200: 'InvoiceExportPdfDelete',
      400: UserModel.DELETE_InvoiceExport_for_User_InvoiceResponse400,
    },
    detail: {
      tags: ['invoice-export'],
      description: 'Get a PDF export of an invoice.',
      operationId: 'DELETE_InvoiceExport_for_User_Invoice',
    },
  })
  .post('/user/:itemId/invoice/:invoiceID/invoice-export', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_InvoiceExport_for_User_InvoiceParams,
    headers: UserModel.CREATE_InvoiceExport_for_User_InvoiceHeaders,
    body: 'InvoiceExportPdf',
    response: {
      200: 'InvoiceExportPdfCreate',
      400: UserModel.CREATE_InvoiceExport_for_User_InvoiceResponse400,
    },
    detail: {
      tags: ['invoice-export'],
      description: 'Get a PDF export of an invoice.',
      operationId: 'CREATE_InvoiceExport_for_User_Invoice',
    },
  })
  .get(
    '/user/:itemId/credential-password-ip/:credential-password-ipID/ip/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_Ip_for_User_CredentialPasswordIpParams,
      headers: UserModel.READ_Ip_for_User_CredentialPasswordIpHeaders,
      response: {
        200: 'PermittedIpRead',
        400: UserModel.READ_Ip_for_User_CredentialPasswordIpResponse400,
      },
      detail: {
        tags: ['ip'],
        description:
          'Manage the IPs which may be used for a credential of a user for server authentication.',
        operationId: 'READ_Ip_for_User_CredentialPasswordIp',
      },
    },
  )
  .put(
    '/user/:itemId/credential-password-ip/:credential-password-ipID/ip/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_Ip_for_User_CredentialPasswordIpParams,
      headers: UserModel.UPDATE_Ip_for_User_CredentialPasswordIpHeaders,
      body: 'PermittedIp',
      response: {
        200: 'PermittedIpUpdate',
        400: UserModel.UPDATE_Ip_for_User_CredentialPasswordIpResponse400,
      },
      detail: {
        tags: ['ip'],
        description:
          'Manage the IPs which may be used for a credential of a user for server authentication.',
        operationId: 'UPDATE_Ip_for_User_CredentialPasswordIp',
      },
    },
  )
  .get(
    '/user/:itemId/credential-password-ip/:credential-password-ipID/ip',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Ip_for_User_CredentialPasswordIpParams,
      headers: UserModel.List_all_Ip_for_User_CredentialPasswordIpHeaders,
      response: {
        200: UserModel.List_all_Ip_for_User_CredentialPasswordIpResponse200,
        400: UserModel.List_all_Ip_for_User_CredentialPasswordIpResponse400,
      },
      detail: {
        tags: ['ip'],
        description:
          'Manage the IPs which may be used for a credential of a user for server authentication.',
        operationId: 'List_all_Ip_for_User_CredentialPasswordIp',
      },
    },
  )
  .post(
    '/user/:itemId/credential-password-ip/:credential-password-ipID/ip',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_Ip_for_User_CredentialPasswordIpParams,
      headers: UserModel.CREATE_Ip_for_User_CredentialPasswordIpHeaders,
      body: 'PermittedIp',
      response: {
        200: 'PermittedIpCreate',
        400: UserModel.CREATE_Ip_for_User_CredentialPasswordIpResponse400,
      },
      detail: {
        tags: ['ip'],
        description:
          'Manage the IPs which may be used for a credential of a user for server authentication.',
        operationId: 'CREATE_Ip_for_User_CredentialPasswordIp',
      },
    },
  )
  .get('/user/:itemId/legal-name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_LegalName_for_UserParams,
    headers: UserModel.List_all_LegalName_for_UserHeaders,
    response: {
      200: UserModel.List_all_LegalName_for_UserResponse200,
      400: UserModel.List_all_LegalName_for_UserResponse400,
    },
    detail: {
      tags: ['legal-name'],
      description: 'Endpoint for getting available legal names that can be used by the user.',
      operationId: 'List_all_LegalName_for_User',
    },
  })
  .get('/user/:itemId/limit', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Limit_for_UserParams,
    headers: UserModel.List_all_Limit_for_UserHeaders,
    response: {
      200: UserModel.List_all_Limit_for_UserResponse200,
      400: UserModel.List_all_Limit_for_UserResponse400,
    },
    detail: {
      tags: ['limit'],
      description: 'Get all limits for the authenticated user.',
      operationId: 'List_all_Limit_for_User',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_MastercardAction_for_User_MonetaryAccountParams,
      headers: UserModel.READ_MastercardAction_for_User_MonetaryAccountHeaders,
      response: {
        200: 'MasterCardActionRead',
        400: UserModel.READ_MastercardAction_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['mastercard-action'],
        description: 'MasterCard transaction view.',
        operationId: 'READ_MastercardAction_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_MastercardAction_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_MastercardAction_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_MastercardAction_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_MastercardAction_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['mastercard-action'],
        description: 'MasterCard transaction view.',
        operationId: 'List_all_MastercardAction_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/monetary-account/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_MonetaryAccount_for_UserParams,
    headers: UserModel.READ_MonetaryAccount_for_UserHeaders,
    response: {
      200: 'MonetaryAccountRead',
      400: UserModel.READ_MonetaryAccount_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account'],
      description: 'Get a specific MonetaryAccount.',
      operationId: 'READ_MonetaryAccount_for_User',
    },
  })
  .get('/user/:itemId/monetary-account', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_MonetaryAccount_for_UserParams,
    headers: UserModel.List_all_MonetaryAccount_for_UserHeaders,
    response: {
      200: UserModel.List_all_MonetaryAccount_for_UserResponse200,
      400: UserModel.List_all_MonetaryAccount_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account'],
      description: 'Get a collection of all your MonetaryAccounts.',
      operationId: 'List_all_MonetaryAccount_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-bank', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_MonetaryAccountBank_for_UserParams,
    headers: UserModel.List_all_MonetaryAccountBank_for_UserHeaders,
    response: {
      200: UserModel.List_all_MonetaryAccountBank_for_UserResponse200,
      400: UserModel.List_all_MonetaryAccountBank_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-bank'],
      description: 'Gets a listing of all MonetaryAccountBanks of a given user.',
      operationId: 'List_all_MonetaryAccountBank_for_User',
    },
  })
  .post('/user/:itemId/monetary-account-bank', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_MonetaryAccountBank_for_UserParams,
    headers: UserModel.CREATE_MonetaryAccountBank_for_UserHeaders,
    body: 'MonetaryAccountBank',
    response: {
      200: 'MonetaryAccountBankCreate',
      400: UserModel.CREATE_MonetaryAccountBank_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-bank'],
      description: 'Create new MonetaryAccountBank.',
      operationId: 'CREATE_MonetaryAccountBank_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-bank/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_MonetaryAccountBank_for_UserParams,
    headers: UserModel.READ_MonetaryAccountBank_for_UserHeaders,
    response: {
      200: 'MonetaryAccountBankRead',
      400: UserModel.READ_MonetaryAccountBank_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-bank'],
      description: 'Get a specific MonetaryAccountBank.',
      operationId: 'READ_MonetaryAccountBank_for_User',
    },
  })
  .put('/user/:itemId/monetary-account-bank/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_MonetaryAccountBank_for_UserParams,
    headers: UserModel.UPDATE_MonetaryAccountBank_for_UserHeaders,
    body: 'MonetaryAccountBank',
    response: {
      200: 'MonetaryAccountBankUpdate',
      400: UserModel.UPDATE_MonetaryAccountBank_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-bank'],
      description: 'Update a specific existing MonetaryAccountBank.',
      operationId: 'UPDATE_MonetaryAccountBank_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-card/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_MonetaryAccountCard_for_UserParams,
    headers: UserModel.READ_MonetaryAccountCard_for_UserHeaders,
    response: {
      200: 'MonetaryAccountCardRead',
      400: UserModel.READ_MonetaryAccountCard_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-card'],
      description: 'Get a specific MonetaryAccountCard.',
      operationId: 'READ_MonetaryAccountCard_for_User',
    },
  })
  .put('/user/:itemId/monetary-account-card/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_MonetaryAccountCard_for_UserParams,
    headers: UserModel.UPDATE_MonetaryAccountCard_for_UserHeaders,
    body: 'MonetaryAccountCard',
    response: {
      200: 'MonetaryAccountCardUpdate',
      400: UserModel.UPDATE_MonetaryAccountCard_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-card'],
      description: 'Update a specific existing MonetaryAccountCard.',
      operationId: 'UPDATE_MonetaryAccountCard_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-card', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_MonetaryAccountCard_for_UserParams,
    headers: UserModel.List_all_MonetaryAccountCard_for_UserHeaders,
    response: {
      200: UserModel.List_all_MonetaryAccountCard_for_UserResponse200,
      400: UserModel.List_all_MonetaryAccountCard_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-card'],
      description: 'Gets a listing of all MonetaryAccountCard of a given user.',
      operationId: 'List_all_MonetaryAccountCard_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-external', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_MonetaryAccountExternal_for_UserParams,
    headers: UserModel.List_all_MonetaryAccountExternal_for_UserHeaders,
    response: {
      200: UserModel.List_all_MonetaryAccountExternal_for_UserResponse200,
      400: UserModel.List_all_MonetaryAccountExternal_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-external'],
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      operationId: 'List_all_MonetaryAccountExternal_for_User',
    },
  })
  .post('/user/:itemId/monetary-account-external', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_MonetaryAccountExternal_for_UserParams,
    headers: UserModel.CREATE_MonetaryAccountExternal_for_UserHeaders,
    body: 'MonetaryAccountExternal',
    response: {
      200: 'MonetaryAccountExternalCreate',
      400: UserModel.CREATE_MonetaryAccountExternal_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-external'],
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      operationId: 'CREATE_MonetaryAccountExternal_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-external/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_MonetaryAccountExternal_for_UserParams,
    headers: UserModel.READ_MonetaryAccountExternal_for_UserHeaders,
    response: {
      200: 'MonetaryAccountExternalRead',
      400: UserModel.READ_MonetaryAccountExternal_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-external'],
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      operationId: 'READ_MonetaryAccountExternal_for_User',
    },
  })
  .put('/user/:itemId/monetary-account-external/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_MonetaryAccountExternal_for_UserParams,
    headers: UserModel.UPDATE_MonetaryAccountExternal_for_UserHeaders,
    body: 'MonetaryAccountExternal',
    response: {
      200: 'MonetaryAccountExternalUpdate',
      400: UserModel.UPDATE_MonetaryAccountExternal_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-external'],
      description:
        'Endpoint for managing monetary accounts which are connected to external services.',
      operationId: 'UPDATE_MonetaryAccountExternal_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-external-savings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_MonetaryAccountExternalSavings_for_UserParams,
    headers: UserModel.List_all_MonetaryAccountExternalSavings_for_UserHeaders,
    response: {
      200: UserModel.List_all_MonetaryAccountExternalSavings_for_UserResponse200,
      400: UserModel.List_all_MonetaryAccountExternalSavings_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-external-savings'],
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      operationId: 'List_all_MonetaryAccountExternalSavings_for_User',
    },
  })
  .post('/user/:itemId/monetary-account-external-savings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_MonetaryAccountExternalSavings_for_UserParams,
    headers: UserModel.CREATE_MonetaryAccountExternalSavings_for_UserHeaders,
    body: 'MonetaryAccountExternalSavings',
    response: {
      200: 'MonetaryAccountExternalSavingsCreate',
      400: UserModel.CREATE_MonetaryAccountExternalSavings_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-external-savings'],
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      operationId: 'CREATE_MonetaryAccountExternalSavings_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-external-savings/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_MonetaryAccountExternalSavings_for_UserParams,
    headers: UserModel.READ_MonetaryAccountExternalSavings_for_UserHeaders,
    response: {
      200: 'MonetaryAccountExternalSavingsRead',
      400: UserModel.READ_MonetaryAccountExternalSavings_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-external-savings'],
      description:
        'Endpoint for managing monetary account savings which are connected to external services.',
      operationId: 'READ_MonetaryAccountExternalSavings_for_User',
    },
  })
  .put(
    '/user/:itemId/monetary-account-external-savings/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_MonetaryAccountExternalSavings_for_UserParams,
      headers: UserModel.UPDATE_MonetaryAccountExternalSavings_for_UserHeaders,
      body: 'MonetaryAccountExternalSavings',
      response: {
        200: 'MonetaryAccountExternalSavingsUpdate',
        400: UserModel.UPDATE_MonetaryAccountExternalSavings_for_UserResponse400,
      },
      detail: {
        tags: ['monetary-account-external-savings'],
        description:
          'Endpoint for managing monetary account savings which are connected to external services.',
        operationId: 'UPDATE_MonetaryAccountExternalSavings_for_User',
      },
    },
  )
  .get('/user/:itemId/monetary-account-joint', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_MonetaryAccountJoint_for_UserParams,
    headers: UserModel.List_all_MonetaryAccountJoint_for_UserHeaders,
    response: {
      200: UserModel.List_all_MonetaryAccountJoint_for_UserResponse200,
      400: UserModel.List_all_MonetaryAccountJoint_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-joint'],
      description: 'The endpoint for joint monetary accounts.',
      operationId: 'List_all_MonetaryAccountJoint_for_User',
    },
  })
  .post('/user/:itemId/monetary-account-joint', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_MonetaryAccountJoint_for_UserParams,
    headers: UserModel.CREATE_MonetaryAccountJoint_for_UserHeaders,
    body: 'MonetaryAccountJoint',
    response: {
      200: 'MonetaryAccountJointCreate',
      400: UserModel.CREATE_MonetaryAccountJoint_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-joint'],
      description: 'The endpoint for joint monetary accounts.',
      operationId: 'CREATE_MonetaryAccountJoint_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-joint/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_MonetaryAccountJoint_for_UserParams,
    headers: UserModel.READ_MonetaryAccountJoint_for_UserHeaders,
    response: {
      200: 'MonetaryAccountJointRead',
      400: UserModel.READ_MonetaryAccountJoint_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-joint'],
      description: 'The endpoint for joint monetary accounts.',
      operationId: 'READ_MonetaryAccountJoint_for_User',
    },
  })
  .put('/user/:itemId/monetary-account-joint/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_MonetaryAccountJoint_for_UserParams,
    headers: UserModel.UPDATE_MonetaryAccountJoint_for_UserHeaders,
    body: 'MonetaryAccountJoint',
    response: {
      200: 'MonetaryAccountJointUpdate',
      400: UserModel.UPDATE_MonetaryAccountJoint_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-joint'],
      description: 'The endpoint for joint monetary accounts.',
      operationId: 'UPDATE_MonetaryAccountJoint_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-savings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_MonetaryAccountSavings_for_UserParams,
    headers: UserModel.List_all_MonetaryAccountSavings_for_UserHeaders,
    response: {
      200: UserModel.List_all_MonetaryAccountSavings_for_UserResponse200,
      400: UserModel.List_all_MonetaryAccountSavings_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-savings'],
      description: 'Gets a listing of all MonetaryAccountSavingss of a given user.',
      operationId: 'List_all_MonetaryAccountSavings_for_User',
    },
  })
  .post('/user/:itemId/monetary-account-savings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_MonetaryAccountSavings_for_UserParams,
    headers: UserModel.CREATE_MonetaryAccountSavings_for_UserHeaders,
    body: 'MonetaryAccountSavings',
    response: {
      200: 'MonetaryAccountSavingsCreate',
      400: UserModel.CREATE_MonetaryAccountSavings_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-savings'],
      description: 'Create new MonetaryAccountSavings.',
      operationId: 'CREATE_MonetaryAccountSavings_for_User',
    },
  })
  .get('/user/:itemId/monetary-account-savings/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_MonetaryAccountSavings_for_UserParams,
    headers: UserModel.READ_MonetaryAccountSavings_for_UserHeaders,
    response: {
      200: 'MonetaryAccountSavingsRead',
      400: UserModel.READ_MonetaryAccountSavings_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-savings'],
      description: 'Get a specific MonetaryAccountSavings.',
      operationId: 'READ_MonetaryAccountSavings_for_User',
    },
  })
  .put('/user/:itemId/monetary-account-savings/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_MonetaryAccountSavings_for_UserParams,
    headers: UserModel.UPDATE_MonetaryAccountSavings_for_UserHeaders,
    body: 'MonetaryAccountSavings',
    response: {
      200: 'MonetaryAccountSavingsUpdate',
      400: UserModel.UPDATE_MonetaryAccountSavings_for_UserResponse400,
    },
    detail: {
      tags: ['monetary-account-savings'],
      description: 'Update a specific existing MonetaryAccountSavings.',
      operationId: 'UPDATE_MonetaryAccountSavings_for_User',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransaction',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionHeaders,
      body: 'NoteAttachmentAdyenCardTransaction',
      response: {
        200: 'NoteAttachmentAdyenCardTransactionCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionHeaders,
      response: {
        200: 'NoteAttachmentAdyenCardTransactionRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransaction',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionHeaders,
      body: 'NoteAttachmentAdyenCardTransaction',
      response: {
        200: 'NoteAttachmentAdyenCardTransactionUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransaction',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionHeaders,
      response: {
        200: 'NoteAttachmentAdyenCardTransactionDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_AdyenCardTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_SwitchServicePayment',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentHeaders,
      body: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment',
      response: {
        200: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentHeaders,
      response: {
        200: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_SwitchServicePayment',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentHeaders,
      body: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment',
      response: {
        200: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePayment',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentHeaders,
      response: {
        200: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_SwitchServicePayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResult',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultParams,
      headers:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultHeaders,
      body: 'NoteAttachmentBunqMeFundraiserResult',
      response: {
        200: 'NoteAttachmentBunqMeFundraiserResultCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResult',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultHeaders,
      response: {
        200: 'NoteAttachmentBunqMeFundraiserResultRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResult',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultParams,
      headers:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultHeaders,
      body: 'NoteAttachmentBunqMeFundraiserResult',
      response: {
        200: 'NoteAttachmentBunqMeFundraiserResultUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResult',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultParams,
      headers:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultHeaders,
      response: {
        200: 'NoteAttachmentBunqMeFundraiserResultDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResultResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_BunqmeFundraiserResult',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_DraftPaymentParams,
      headers: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_DraftPaymentHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_DraftPaymentResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_DraftPaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_DraftPayment',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_DraftPaymentParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_DraftPaymentHeaders,
      body: 'NoteAttachmentDraftPayment',
      response: {
        200: 'NoteAttachmentDraftPaymentCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_DraftPaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_DraftPayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_DraftPaymentParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_DraftPaymentHeaders,
      response: {
        200: 'NoteAttachmentDraftPaymentRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_DraftPaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_DraftPayment',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_DraftPaymentParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_DraftPaymentHeaders,
      body: 'NoteAttachmentDraftPayment',
      response: {
        200: 'NoteAttachmentDraftPaymentUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_DraftPaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_DraftPayment',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_DraftPaymentParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_DraftPaymentHeaders,
      response: {
        200: 'NoteAttachmentDraftPaymentDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_DraftPaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_DraftPayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransaction',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionParams,
      headers:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionHeaders,
      body: 'NoteAttachmentIdealMerchantTransaction',
      response: {
        200: 'NoteAttachmentIdealMerchantTransactionCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionParams,
      headers:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionHeaders,
      response: {
        200: 'NoteAttachmentIdealMerchantTransactionRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransaction',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionParams,
      headers:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionHeaders,
      body: 'NoteAttachmentIdealMerchantTransaction',
      response: {
        200: 'NoteAttachmentIdealMerchantTransactionUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransaction',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionParams,
      headers:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionHeaders,
      response: {
        200: 'NoteAttachmentIdealMerchantTransactionDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_IdealMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_MastercardActionHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_MastercardActionResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_MastercardActionHeaders,
      body: 'NoteAttachmentMasterCardAction',
      response: {
        200: 'NoteAttachmentMasterCardActionCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_MastercardActionHeaders,
      response: {
        200: 'NoteAttachmentMasterCardActionRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_MastercardActionHeaders,
      body: 'NoteAttachmentMasterCardAction',
      response: {
        200: 'NoteAttachmentMasterCardActionUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_MastercardActionHeaders,
      response: {
        200: 'NoteAttachmentMasterCardActionDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId:
          'List_all_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionParams,
      headers:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionHeaders,
      body: 'NoteAttachmentOpenBankingMerchantTransaction',
      response: {
        200: 'NoteAttachmentOpenBankingMerchantTransactionCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId:
          'CREATE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionParams,
      headers:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionHeaders,
      response: {
        200: 'NoteAttachmentOpenBankingMerchantTransactionRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionParams,
      headers:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionHeaders,
      body: 'NoteAttachmentOpenBankingMerchantTransaction',
      response: {
        200: 'NoteAttachmentOpenBankingMerchantTransactionUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId:
          'UPDATE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionParams,
      headers:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionHeaders,
      response: {
        200: 'NoteAttachmentOpenBankingMerchantTransactionDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId:
          'DELETE_NoteAttachment_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentBatchParams,
      headers: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentBatchHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentBatchResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_PaymentBatch',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentBatchParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentBatchHeaders,
      body: 'NoteAttachmentPaymentBatch',
      response: {
        200: 'NoteAttachmentPaymentBatchCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_PaymentBatchParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_PaymentBatchHeaders,
      response: {
        200: 'NoteAttachmentPaymentBatchRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_PaymentBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_PaymentBatch',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentBatchParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentBatchHeaders,
      body: 'NoteAttachmentPaymentBatch',
      response: {
        200: 'NoteAttachmentPaymentBatchUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentBatch',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentBatchParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentBatchHeaders,
      response: {
        200: 'NoteAttachmentPaymentBatchDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedParams,
      headers: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_PaymentDelayed',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedHeaders,
      body: 'NoteAttachmentPaymentDelayed',
      response: {
        200: 'NoteAttachmentPaymentDelayedCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayed',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedHeaders,
      response: {
        200: 'NoteAttachmentPaymentDelayedRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_PaymentDelayed',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedHeaders,
      body: 'NoteAttachmentPaymentDelayed',
      response: {
        200: 'NoteAttachmentPaymentDelayedUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayed',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedHeaders,
      response: {
        200: 'NoteAttachmentPaymentDelayedDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayedResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentDelayed',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentParams,
      headers: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_PaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_Payment',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentHeaders,
      body: 'NoteAttachmentPayment',
      response: {
        200: 'NoteAttachmentPaymentCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_PaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_Payment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_PaymentParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_PaymentHeaders,
      response: {
        200: 'NoteAttachmentPaymentRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_PaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_Payment',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentHeaders,
      body: 'NoteAttachmentPayment',
      response: {
        200: 'NoteAttachmentPaymentUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_PaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_Payment',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentHeaders,
      response: {
        200: 'NoteAttachmentPaymentDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_PaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_Payment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatch',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchHeaders,
      body: 'NoteAttachmentRequestInquiryBatch',
      response: {
        200: 'NoteAttachmentRequestInquiryBatchCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchHeaders,
      response: {
        200: 'NoteAttachmentRequestInquiryBatchRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatch',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchHeaders,
      body: 'NoteAttachmentRequestInquiryBatch',
      response: {
        200: 'NoteAttachmentRequestInquiryBatchUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatch',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchHeaders,
      response: {
        200: 'NoteAttachmentRequestInquiryBatchDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiryParams,
      headers: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiryHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiryResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiryResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_RequestInquiry',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryHeaders,
      body: 'NoteAttachmentRequestInquiry',
      response: {
        200: 'NoteAttachmentRequestInquiryCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiry',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_RequestInquiryParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_RequestInquiryHeaders,
      response: {
        200: 'NoteAttachmentRequestInquiryRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_RequestInquiryResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_RequestInquiry',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryHeaders,
      body: 'NoteAttachmentRequestInquiry',
      response: {
        200: 'NoteAttachmentRequestInquiryUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestInquiry',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryHeaders,
      response: {
        200: 'NoteAttachmentRequestInquiryDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_RequestInquiryResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_RequestInquiry',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestResponseParams,
      headers: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestResponseHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestResponseResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_RequestResponseResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_RequestResponse',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_RequestResponseParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_RequestResponseHeaders,
      body: 'NoteAttachmentRequestResponse',
      response: {
        200: 'NoteAttachmentRequestResponseCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_RequestResponseResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_RequestResponse',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_RequestResponseParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_RequestResponseHeaders,
      response: {
        200: 'NoteAttachmentRequestResponseRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_RequestResponseResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_RequestResponse',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestResponseParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestResponseHeaders,
      body: 'NoteAttachmentRequestResponse',
      response: {
        200: 'NoteAttachmentRequestResponseUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestResponseResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_RequestResponse',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_RequestResponseParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_RequestResponseHeaders,
      response: {
        200: 'NoteAttachmentRequestResponseDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_RequestResponseResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_RequestResponse',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceParams,
      headers:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceHeaders,
      body: 'NoteAttachmentScheduleInstance',
      response: {
        200: 'NoteAttachmentScheduleInstanceCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceParams,
      headers:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceHeaders,
      response: {
        200: 'NoteAttachmentScheduleInstanceRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceParams,
      headers:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceHeaders,
      body: 'NoteAttachmentScheduleInstance',
      response: {
        200: 'NoteAttachmentScheduleInstanceUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceParams,
      headers:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceHeaders,
      response: {
        200: 'NoteAttachmentScheduleInstanceDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatch',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchHeaders,
      body: 'NoteAttachmentSchedulePaymentBatch',
      response: {
        200: 'NoteAttachmentSchedulePaymentBatchCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchHeaders,
      response: {
        200: 'NoteAttachmentSchedulePaymentBatchRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatch',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchHeaders,
      body: 'NoteAttachmentSchedulePaymentBatch',
      response: {
        200: 'NoteAttachmentSchedulePaymentBatchUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatch',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchHeaders,
      response: {
        200: 'NoteAttachmentSchedulePaymentBatchDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentParams,
      headers: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_SchedulePayment',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentParams,
      headers: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentHeaders,
      body: 'NoteAttachmentSchedulePayment',
      response: {
        200: 'NoteAttachmentSchedulePaymentCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_SchedulePayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentHeaders,
      response: {
        200: 'NoteAttachmentSchedulePaymentRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_SchedulePayment',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentParams,
      headers: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentHeaders,
      body: 'NoteAttachmentSchedulePayment',
      response: {
        200: 'NoteAttachmentSchedulePaymentUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_SchedulePayment',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentParams,
      headers: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentHeaders,
      response: {
        200: 'NoteAttachmentSchedulePaymentDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SchedulePaymentResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_SchedulePayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a scheduled request.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchParams,
      headers:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchHeaders,
      body: 'NoteAttachmentScheduleRequestBatch',
      response: {
        200: 'NoteAttachmentScheduleRequestBatchCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchParams,
      headers:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchHeaders,
      response: {
        200: 'NoteAttachmentScheduleRequestBatchRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchParams,
      headers:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchHeaders,
      body: 'NoteAttachmentScheduleRequestBatch',
      response: {
        200: 'NoteAttachmentScheduleRequestBatchUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchParams,
      headers:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchHeaders,
      response: {
        200: 'NoteAttachmentScheduleRequestBatchDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a scheduled request.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiry',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryParams,
      headers:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryHeaders,
      body: 'NoteAttachmentScheduleRequest',
      response: {
        200: 'NoteAttachmentScheduleRequestCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiry',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryParams,
      headers: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryHeaders,
      response: {
        200: 'NoteAttachmentScheduleRequestRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiry',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryParams,
      headers:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryHeaders,
      body: 'NoteAttachmentScheduleRequest',
      response: {
        200: 'NoteAttachmentScheduleRequestUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiry',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryParams,
      headers:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryHeaders,
      response: {
        200: 'NoteAttachmentScheduleRequestDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiryResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes for a scheduled request.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_ScheduleRequestInquiry',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransaction',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionParams,
      headers:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionHeaders,
      body: 'NoteAttachmentSofortMerchantTransaction',
      response: {
        200: 'NoteAttachmentSofortMerchantTransactionCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionParams,
      headers:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionHeaders,
      response: {
        200: 'NoteAttachmentSofortMerchantTransactionRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransaction',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionParams,
      headers:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionHeaders,
      body: 'NoteAttachmentSofortMerchantTransaction',
      response: {
        200: 'NoteAttachmentSofortMerchantTransactionUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransaction',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionParams,
      headers:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionHeaders,
      response: {
        200: 'NoteAttachmentSofortMerchantTransactionDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_SofortMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultParams,
      headers:
        UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultHeaders,
      response: {
        200: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse200,
        400: UserModel.List_all_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultParams,
      headers:
        UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultHeaders,
      body: 'NoteAttachmentWhitelistResult',
      response: {
        200: 'NoteAttachmentWhitelistResultCreate',
        400: UserModel.CREATE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'CREATE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultParams,
      headers:
        UserModel.READ_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultHeaders,
      response: {
        200: 'NoteAttachmentWhitelistResultRead',
        400: UserModel.READ_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'READ_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultParams,
      headers:
        UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultHeaders,
      body: 'NoteAttachmentWhitelistResult',
      response: {
        200: 'NoteAttachmentWhitelistResultUpdate',
        400: UserModel.UPDATE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'UPDATE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultParams,
      headers:
        UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultHeaders,
      response: {
        200: 'NoteAttachmentWhitelistResultDelete',
        400: UserModel.DELETE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse400,
      },
      detail: {
        tags: ['note-attachment'],
        description: 'Used to manage attachment notes.',
        operationId: 'DELETE_NoteAttachment_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_AdyenCardTransactionParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_AdyenCardTransactionHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_AdyenCardTransactionResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_AdyenCardTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_AdyenCardTransaction',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_AdyenCardTransactionParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_AdyenCardTransactionHeaders,
      body: 'NoteTextAdyenCardTransaction',
      response: {
        200: 'NoteTextAdyenCardTransactionCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_AdyenCardTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_AdyenCardTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_AdyenCardTransactionParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_AdyenCardTransactionHeaders,
      response: {
        200: 'NoteTextAdyenCardTransactionRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_AdyenCardTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_AdyenCardTransaction',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_AdyenCardTransactionParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_AdyenCardTransactionHeaders,
      body: 'NoteTextAdyenCardTransaction',
      response: {
        200: 'NoteTextAdyenCardTransactionUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_AdyenCardTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_AdyenCardTransaction',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/adyen-card-transaction/:adyen-card-transactionID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_AdyenCardTransactionParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_AdyenCardTransactionHeaders,
      response: {
        200: 'NoteTextAdyenCardTransactionDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_AdyenCardTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_AdyenCardTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_SwitchServicePaymentParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_SwitchServicePaymentHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_SwitchServicePaymentResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_SwitchServicePaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_SwitchServicePayment',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SwitchServicePaymentParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SwitchServicePaymentHeaders,
      body: 'NoteTextBankSwitchServiceNetherlandsIncomingPayment',
      response: {
        200: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SwitchServicePaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_SwitchServicePayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_SwitchServicePaymentParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_SwitchServicePaymentHeaders,
      response: {
        200: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_SwitchServicePaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_SwitchServicePayment',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SwitchServicePaymentParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SwitchServicePaymentHeaders,
      body: 'NoteTextBankSwitchServiceNetherlandsIncomingPayment',
      response: {
        200: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SwitchServicePaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_SwitchServicePayment',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SwitchServicePaymentParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SwitchServicePaymentHeaders,
      response: {
        200: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SwitchServicePaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_SwitchServicePayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResult',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultHeaders,
      body: 'NoteTextBunqMeFundraiserResult',
      response: {
        200: 'NoteTextBunqMeFundraiserResultCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResult',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultHeaders,
      response: {
        200: 'NoteTextBunqMeFundraiserResultRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResult',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultHeaders,
      body: 'NoteTextBunqMeFundraiserResult',
      response: {
        200: 'NoteTextBunqMeFundraiserResultUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResult',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultHeaders,
      response: {
        200: 'NoteTextBunqMeFundraiserResultDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResultResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_BunqmeFundraiserResult',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_DraftPaymentParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_DraftPaymentHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_DraftPaymentResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_DraftPaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_DraftPayment',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_DraftPaymentParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_DraftPaymentHeaders,
      body: 'NoteTextDraftPayment',
      response: {
        200: 'NoteTextDraftPaymentCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_DraftPaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_DraftPayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_DraftPaymentParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_DraftPaymentHeaders,
      response: {
        200: 'NoteTextDraftPaymentRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_DraftPaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_DraftPayment',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_DraftPaymentParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_DraftPaymentHeaders,
      body: 'NoteTextDraftPayment',
      response: {
        200: 'NoteTextDraftPaymentUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_DraftPaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_DraftPayment',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_DraftPaymentParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_DraftPaymentHeaders,
      response: {
        200: 'NoteTextDraftPaymentDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_DraftPaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_DraftPayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_IdealMerchantTransaction',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionHeaders,
      body: 'NoteTextIdealMerchantTransaction',
      response: {
        200: 'NoteTextIdealMerchantTransactionCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_IdealMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionHeaders,
      response: {
        200: 'NoteTextIdealMerchantTransactionRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_IdealMerchantTransaction',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionHeaders,
      body: 'NoteTextIdealMerchantTransaction',
      response: {
        200: 'NoteTextIdealMerchantTransactionUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_IdealMerchantTransaction',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionHeaders,
      response: {
        200: 'NoteTextIdealMerchantTransactionDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_IdealMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_IdealMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_MastercardActionHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_MastercardActionResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_MastercardActionHeaders,
      body: 'NoteTextMasterCardAction',
      response: {
        200: 'NoteTextMasterCardActionCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_MastercardActionHeaders,
      response: {
        200: 'NoteTextMasterCardActionRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_MastercardActionHeaders,
      body: 'NoteTextMasterCardAction',
      response: {
        200: 'NoteTextMasterCardActionUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_MastercardActionHeaders,
      response: {
        200: 'NoteTextMasterCardActionDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.List_all_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionParams,
      headers:
        UserModel.List_all_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.CREATE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionParams,
      headers:
        UserModel.CREATE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionHeaders,
      body: 'NoteTextOpenBankingMerchantTransaction',
      response: {
        200: 'NoteTextOpenBankingMerchantTransactionCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionParams,
      headers:
        UserModel.READ_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionHeaders,
      response: {
        200: 'NoteTextOpenBankingMerchantTransactionRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.UPDATE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionParams,
      headers:
        UserModel.UPDATE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionHeaders,
      body: 'NoteTextOpenBankingMerchantTransaction',
      response: {
        200: 'NoteTextOpenBankingMerchantTransactionUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/open-banking-merchant-transaction/:open-banking-merchant-transactionID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.DELETE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionParams,
      headers:
        UserModel.DELETE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionHeaders,
      response: {
        200: 'NoteTextOpenBankingMerchantTransactionDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_OpenBankingMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentBatchParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentBatchHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentBatchResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_PaymentBatch',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_PaymentBatchParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_PaymentBatchHeaders,
      body: 'NoteTextPaymentBatch',
      response: {
        200: 'NoteTextPaymentBatchCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_PaymentBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_PaymentBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_PaymentBatchParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_PaymentBatchHeaders,
      response: {
        200: 'NoteTextPaymentBatchRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_PaymentBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_PaymentBatch',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_PaymentBatchParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_PaymentBatchHeaders,
      body: 'NoteTextPaymentBatch',
      response: {
        200: 'NoteTextPaymentBatchUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_PaymentBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_PaymentBatch',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_PaymentBatchParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_PaymentBatchHeaders,
      response: {
        200: 'NoteTextPaymentBatchDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_PaymentBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_PaymentBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentDelayedParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentDelayedHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentDelayedResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentDelayedResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_PaymentDelayed',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_PaymentDelayedParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_PaymentDelayedHeaders,
      body: 'NoteTextPaymentDelayed',
      response: {
        200: 'NoteTextPaymentDelayedCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_PaymentDelayedResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_PaymentDelayed',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_PaymentDelayedParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_PaymentDelayedHeaders,
      response: {
        200: 'NoteTextPaymentDelayedRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_PaymentDelayedResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_PaymentDelayed',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_PaymentDelayedParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_PaymentDelayedHeaders,
      body: 'NoteTextPaymentDelayed',
      response: {
        200: 'NoteTextPaymentDelayedUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_PaymentDelayedResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_PaymentDelayed',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-delayed/:payment-delayedID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_PaymentDelayedParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_PaymentDelayedHeaders,
      response: {
        200: 'NoteTextPaymentDelayedDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_PaymentDelayedResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_PaymentDelayed',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_PaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_Payment',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_PaymentParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_PaymentHeaders,
      body: 'NoteTextPayment',
      response: {
        200: 'NoteTextPaymentCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_PaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_Payment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_PaymentParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_PaymentHeaders,
      response: {
        200: 'NoteTextPaymentRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_PaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_Payment',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_PaymentParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_PaymentHeaders,
      body: 'NoteTextPayment',
      response: {
        200: 'NoteTextPaymentUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_PaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_Payment',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_PaymentParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_PaymentHeaders,
      response: {
        200: 'NoteTextPaymentDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_PaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_Payment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestInquiryBatchParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestInquiryBatchHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestInquiryBatchResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_RequestInquiryBatch',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_RequestInquiryBatchParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_RequestInquiryBatchHeaders,
      body: 'NoteTextRequestInquiryBatch',
      response: {
        200: 'NoteTextRequestInquiryBatchCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_RequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_RequestInquiryBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_RequestInquiryBatchParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_RequestInquiryBatchHeaders,
      response: {
        200: 'NoteTextRequestInquiryBatchRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_RequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_RequestInquiryBatch',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_RequestInquiryBatchParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_RequestInquiryBatchHeaders,
      body: 'NoteTextRequestInquiryBatch',
      response: {
        200: 'NoteTextRequestInquiryBatchUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_RequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_RequestInquiryBatch',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_RequestInquiryBatchParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_RequestInquiryBatchHeaders,
      response: {
        200: 'NoteTextRequestInquiryBatchDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_RequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_RequestInquiryBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestInquiryParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestInquiryHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestInquiryResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestInquiryResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_RequestInquiry',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_RequestInquiryParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_RequestInquiryHeaders,
      body: 'NoteTextRequestInquiry',
      response: {
        200: 'NoteTextRequestInquiryCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_RequestInquiryResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_RequestInquiry',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_RequestInquiryParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_RequestInquiryHeaders,
      response: {
        200: 'NoteTextRequestInquiryRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_RequestInquiryResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_RequestInquiry',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_RequestInquiryParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_RequestInquiryHeaders,
      body: 'NoteTextRequestInquiry',
      response: {
        200: 'NoteTextRequestInquiryUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_RequestInquiryResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_RequestInquiry',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_RequestInquiryParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_RequestInquiryHeaders,
      response: {
        200: 'NoteTextRequestInquiryDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_RequestInquiryResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_RequestInquiry',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestResponseParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestResponseHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestResponseResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_RequestResponseResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_RequestResponse',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_RequestResponseParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_RequestResponseHeaders,
      body: 'NoteTextRequestResponse',
      response: {
        200: 'NoteTextRequestResponseCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_RequestResponseResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_RequestResponse',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_RequestResponseParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_RequestResponseHeaders,
      response: {
        200: 'NoteTextRequestResponseRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_RequestResponseResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_RequestResponse',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_RequestResponseParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_RequestResponseHeaders,
      body: 'NoteTextRequestResponse',
      response: {
        200: 'NoteTextRequestResponseUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_RequestResponseResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_RequestResponse',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_RequestResponseParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_RequestResponseHeaders,
      response: {
        200: 'NoteTextRequestResponseDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_RequestResponseResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_RequestResponse',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceParams,
      headers:
        UserModel.List_all_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceHeaders,
      body: 'NoteTextScheduleInstance',
      response: {
        200: 'NoteTextScheduleInstanceCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceHeaders,
      response: {
        200: 'NoteTextScheduleInstanceRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceHeaders,
      body: 'NoteTextScheduleInstance',
      response: {
        200: 'NoteTextScheduleInstanceUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceHeaders,
      response: {
        200: 'NoteTextScheduleInstanceDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstanceResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_Schedule_ScheduleInstance',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_SchedulePaymentBatch',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchHeaders,
      body: 'NoteTextSchedulePaymentBatch',
      response: {
        200: 'NoteTextSchedulePaymentBatchCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchHeaders,
      response: {
        200: 'NoteTextSchedulePaymentBatchRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_SchedulePaymentBatch',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchHeaders,
      body: 'NoteTextSchedulePaymentBatch',
      response: {
        200: 'NoteTextSchedulePaymentBatchUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatch',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchHeaders,
      response: {
        200: 'NoteTextSchedulePaymentBatchDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_SchedulePaymentBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_SchedulePaymentParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_SchedulePaymentHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_SchedulePaymentResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_SchedulePaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_SchedulePayment',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SchedulePaymentParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SchedulePaymentHeaders,
      body: 'NoteTextSchedulePayment',
      response: {
        200: 'NoteTextSchedulePaymentCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SchedulePaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_SchedulePayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_SchedulePaymentParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_SchedulePaymentHeaders,
      response: {
        200: 'NoteTextSchedulePaymentRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_SchedulePaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_SchedulePayment',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SchedulePaymentParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SchedulePaymentHeaders,
      body: 'NoteTextSchedulePayment',
      response: {
        200: 'NoteTextSchedulePaymentUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SchedulePaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_SchedulePayment',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SchedulePaymentParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SchedulePaymentHeaders,
      response: {
        200: 'NoteTextSchedulePaymentDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SchedulePaymentResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_SchedulePayment',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        UserModel.List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchParams,
      headers:
        UserModel.List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given schedule request.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchParams,
      headers:
        UserModel.CREATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchHeaders,
      body: 'NoteTextScheduleRequestBatch',
      response: {
        200: 'NoteTextScheduleRequestBatchCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchHeaders,
      response: {
        200: 'NoteTextScheduleRequestBatchRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchParams,
      headers:
        UserModel.UPDATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchHeaders,
      body: 'NoteTextScheduleRequestBatch',
      response: {
        200: 'NoteTextScheduleRequestBatchUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry-batch/:schedule-request-inquiry-batchID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchParams,
      headers:
        UserModel.DELETE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchHeaders,
      response: {
        200: 'NoteTextScheduleRequestBatchDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatchResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryBatch',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryParams,
      headers: UserModel.List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given schedule request.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiry',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryHeaders,
      body: 'NoteTextScheduleRequest',
      response: {
        200: 'NoteTextScheduleRequestCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiry',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryHeaders,
      response: {
        200: 'NoteTextScheduleRequestRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiry',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryHeaders,
      body: 'NoteTextScheduleRequest',
      response: {
        200: 'NoteTextScheduleRequestUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiry',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-request-inquiry/:schedule-request-inquiryID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryHeaders,
      response: {
        200: 'NoteTextScheduleRequestDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiryResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes for a scheduled request.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_ScheduleRequestInquiry',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionParams,
      headers:
        UserModel.List_all_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_SofortMerchantTransaction',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionHeaders,
      body: 'NoteTextSofortMerchantTransaction',
      response: {
        200: 'NoteTextSofortMerchantTransactionCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_SofortMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionHeaders,
      response: {
        200: 'NoteTextSofortMerchantTransactionRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_SofortMerchantTransaction',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionHeaders,
      body: 'NoteTextSofortMerchantTransaction',
      response: {
        200: 'NoteTextSofortMerchantTransactionUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_SofortMerchantTransaction',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionHeaders,
      response: {
        200: 'NoteTextSofortMerchantTransactionDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_SofortMerchantTransactionResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_SofortMerchantTransaction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultParams,
      headers:
        UserModel.List_all_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultHeaders,
      response: {
        200: UserModel.List_all_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse200,
        400: UserModel.List_all_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Manage the notes for a given user.',
        operationId: 'List_all_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultParams,
      headers: UserModel.CREATE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultHeaders,
      body: 'NoteTextWhitelistResult',
      response: {
        200: 'NoteTextWhitelistResultCreate',
        400: UserModel.CREATE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'CREATE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultParams,
      headers: UserModel.READ_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultHeaders,
      response: {
        200: 'NoteTextWhitelistResultRead',
        400: UserModel.READ_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'READ_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultParams,
      headers: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultHeaders,
      body: 'NoteTextWhitelistResult',
      response: {
        200: 'NoteTextWhitelistResultUpdate',
        400: UserModel.UPDATE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'UPDATE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultParams,
      headers: UserModel.DELETE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultHeaders,
      response: {
        200: 'NoteTextWhitelistResultDelete',
        400: UserModel.DELETE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResultResponse400,
      },
      detail: {
        tags: ['note-text'],
        description: 'Used to manage text notes.',
        operationId: 'DELETE_NoteText_for_User_MonetaryAccount_Whitelist_WhitelistResult',
      },
    },
  )
  .get('/user/:itemId/notification-filter-email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_NotificationFilterEmail_for_UserParams,
    headers: UserModel.List_all_NotificationFilterEmail_for_UserHeaders,
    response: {
      200: UserModel.List_all_NotificationFilterEmail_for_UserResponse200,
      400: UserModel.List_all_NotificationFilterEmail_for_UserResponse400,
    },
    detail: {
      tags: ['notification-filter-email'],
      description: 'Manage the email notification filters for a user.',
      operationId: 'List_all_NotificationFilterEmail_for_User',
    },
  })
  .post('/user/:itemId/notification-filter-email', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_NotificationFilterEmail_for_UserParams,
    headers: UserModel.CREATE_NotificationFilterEmail_for_UserHeaders,
    body: 'NotificationFilterEmail',
    response: {
      200: 'NotificationFilterEmailCreate',
      400: UserModel.CREATE_NotificationFilterEmail_for_UserResponse400,
    },
    detail: {
      tags: ['notification-filter-email'],
      description: 'Manage the email notification filters for a user.',
      operationId: 'CREATE_NotificationFilterEmail_for_User',
    },
  })
  .get('/user/:itemId/notification-filter-failure', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_NotificationFilterFailure_for_UserParams,
    headers: UserModel.List_all_NotificationFilterFailure_for_UserHeaders,
    response: {
      200: UserModel.List_all_NotificationFilterFailure_for_UserResponse200,
      400: UserModel.List_all_NotificationFilterFailure_for_UserResponse400,
    },
    detail: {
      tags: ['notification-filter-failure'],
      description: 'Manage the url notification filters for a user.',
      operationId: 'List_all_NotificationFilterFailure_for_User',
    },
  })
  .post('/user/:itemId/notification-filter-failure', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_NotificationFilterFailure_for_UserParams,
    headers: UserModel.CREATE_NotificationFilterFailure_for_UserHeaders,
    body: 'NotificationFilterFailure',
    response: {
      200: 'NotificationFilterFailureCreate',
      400: UserModel.CREATE_NotificationFilterFailure_for_UserResponse400,
    },
    detail: {
      tags: ['notification-filter-failure'],
      description: 'Manage the url notification filters for a user.',
      operationId: 'CREATE_NotificationFilterFailure_for_User',
    },
  })
  .get('/user/:itemId/notification-filter-push', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_NotificationFilterPush_for_UserParams,
    headers: UserModel.List_all_NotificationFilterPush_for_UserHeaders,
    response: {
      200: UserModel.List_all_NotificationFilterPush_for_UserResponse200,
      400: UserModel.List_all_NotificationFilterPush_for_UserResponse400,
    },
    detail: {
      tags: ['notification-filter-push'],
      description: 'Manage the push notification filters for a user.',
      operationId: 'List_all_NotificationFilterPush_for_User',
    },
  })
  .post('/user/:itemId/notification-filter-push', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_NotificationFilterPush_for_UserParams,
    headers: UserModel.CREATE_NotificationFilterPush_for_UserHeaders,
    body: 'NotificationFilterPush',
    response: {
      200: 'NotificationFilterPushCreate',
      400: UserModel.CREATE_NotificationFilterPush_for_UserResponse400,
    },
    detail: {
      tags: ['notification-filter-push'],
      description: 'Manage the push notification filters for a user.',
      operationId: 'CREATE_NotificationFilterPush_for_User',
    },
  })
  .get('/user/:itemId/notification-filter-url', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_NotificationFilterUrl_for_UserParams,
    headers: UserModel.List_all_NotificationFilterUrl_for_UserHeaders,
    response: {
      200: UserModel.List_all_NotificationFilterUrl_for_UserResponse200,
      400: UserModel.List_all_NotificationFilterUrl_for_UserResponse400,
    },
    detail: {
      tags: ['notification-filter-url'],
      description: 'Manage the url notification filters for a user.',
      operationId: 'List_all_NotificationFilterUrl_for_User',
    },
  })
  .post('/user/:itemId/notification-filter-url', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_NotificationFilterUrl_for_UserParams,
    headers: UserModel.CREATE_NotificationFilterUrl_for_UserHeaders,
    body: 'NotificationFilterUrl',
    response: {
      200: 'NotificationFilterUrlCreate',
      400: UserModel.CREATE_NotificationFilterUrl_for_UserResponse400,
    },
    detail: {
      tags: ['notification-filter-url'],
      description: 'Manage the url notification filters for a user.',
      operationId: 'CREATE_NotificationFilterUrl_for_User',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/notification-filter-url',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_NotificationFilterUrl_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_NotificationFilterUrl_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_NotificationFilterUrl_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_NotificationFilterUrl_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['notification-filter-url'],
        description: 'Manage the url notification filters for a user.',
        operationId: 'List_all_NotificationFilterUrl_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/notification-filter-url',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_NotificationFilterUrl_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_NotificationFilterUrl_for_User_MonetaryAccountHeaders,
      body: 'NotificationFilterUrlMonetaryAccount',
      response: {
        200: 'NotificationFilterUrlMonetaryAccountCreate',
        400: UserModel.CREATE_NotificationFilterUrl_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['notification-filter-url'],
        description: 'Manage the url notification filters for a user.',
        operationId: 'CREATE_NotificationFilterUrl_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/oauth-client/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_OauthClient_for_UserParams,
    headers: UserModel.READ_OauthClient_for_UserHeaders,
    response: { 200: 'OauthClientRead', 400: UserModel.READ_OauthClient_for_UserResponse400 },
    detail: {
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      operationId: 'READ_OauthClient_for_User',
    },
  })
  .put('/user/:itemId/oauth-client/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_OauthClient_for_UserParams,
    headers: UserModel.UPDATE_OauthClient_for_UserHeaders,
    body: 'OauthClient',
    response: { 200: 'OauthClientUpdate', 400: UserModel.UPDATE_OauthClient_for_UserResponse400 },
    detail: {
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      operationId: 'UPDATE_OauthClient_for_User',
    },
  })
  .get('/user/:itemId/oauth-client', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_OauthClient_for_UserParams,
    headers: UserModel.List_all_OauthClient_for_UserHeaders,
    response: {
      200: UserModel.List_all_OauthClient_for_UserResponse200,
      400: UserModel.List_all_OauthClient_for_UserResponse400,
    },
    detail: {
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      operationId: 'List_all_OauthClient_for_User',
    },
  })
  .post('/user/:itemId/oauth-client', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_OauthClient_for_UserParams,
    headers: UserModel.CREATE_OauthClient_for_UserHeaders,
    body: 'OauthClient',
    response: { 200: 'OauthClientCreate', 400: UserModel.CREATE_OauthClient_for_UserResponse400 },
    detail: {
      tags: ['oauth-client'],
      description: 'Used for managing OAuth Clients.',
      operationId: 'CREATE_OauthClient_for_User',
    },
  })
  .get('/user/:itemId/monetary-account/:monetary-accountID/payment', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Payment_for_User_MonetaryAccountParams,
    headers: UserModel.List_all_Payment_for_User_MonetaryAccountHeaders,
    response: {
      200: UserModel.List_all_Payment_for_User_MonetaryAccountResponse200,
      400: UserModel.List_all_Payment_for_User_MonetaryAccountResponse400,
    },
    detail: {
      tags: ['payment'],
      description:
        'Get a listing of all Payments performed on a given MonetaryAccount (incoming and outgoing).',
      operationId: 'List_all_Payment_for_User_MonetaryAccount',
    },
  })
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/payment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_Payment_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_Payment_for_User_MonetaryAccountHeaders,
      body: 'Payment',
      response: {
        200: 'PaymentCreate',
        400: UserModel.CREATE_Payment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment'],
        description: 'Create a new Payment.',
        operationId: 'CREATE_Payment_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment/:paymentID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_Payment_for_User_MonetaryAccountParams,
      headers: UserModel.READ_Payment_for_User_MonetaryAccountHeaders,
      response: {
        200: 'PaymentRead',
        400: UserModel.READ_Payment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment'],
        description: 'Get a specific previous Payment.',
        operationId: 'READ_Payment_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/payment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_Payment_for_User_MonetaryAccount_MastercardActionParams,
      headers: UserModel.List_all_Payment_for_User_MonetaryAccount_MastercardActionHeaders,
      response: {
        200: UserModel.List_all_Payment_for_User_MonetaryAccount_MastercardActionResponse200,
        400: UserModel.List_all_Payment_for_User_MonetaryAccount_MastercardActionResponse400,
      },
      detail: {
        tags: ['payment'],
        description: 'MasterCard transaction view.',
        operationId: 'List_all_Payment_for_User_MonetaryAccount_MastercardAction',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-auto-allocate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_PaymentAutoAllocate_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_PaymentAutoAllocate_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_PaymentAutoAllocate_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_PaymentAutoAllocate_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment-auto-allocate'],
        description: 'Manage a users automatic payment auto allocated settings.',
        operationId: 'List_all_PaymentAutoAllocate_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-auto-allocate',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_PaymentAutoAllocate_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_PaymentAutoAllocate_for_User_MonetaryAccountHeaders,
      body: 'PaymentAutoAllocate',
      response: {
        200: 'PaymentAutoAllocateCreate',
        400: UserModel.CREATE_PaymentAutoAllocate_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment-auto-allocate'],
        description: 'Manage a users automatic payment auto allocated settings.',
        operationId: 'CREATE_PaymentAutoAllocate_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_PaymentAutoAllocate_for_User_MonetaryAccountParams,
      headers: UserModel.READ_PaymentAutoAllocate_for_User_MonetaryAccountHeaders,
      response: {
        200: 'PaymentAutoAllocateRead',
        400: UserModel.READ_PaymentAutoAllocate_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment-auto-allocate'],
        description: 'Manage a users automatic payment auto allocated settings.',
        operationId: 'READ_PaymentAutoAllocate_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_PaymentAutoAllocate_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_PaymentAutoAllocate_for_User_MonetaryAccountHeaders,
      body: 'PaymentAutoAllocate',
      response: {
        200: 'PaymentAutoAllocateUpdate',
        400: UserModel.UPDATE_PaymentAutoAllocate_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment-auto-allocate'],
        description: 'Manage a users automatic payment auto allocated settings.',
        operationId: 'UPDATE_PaymentAutoAllocate_for_User_MonetaryAccount',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_PaymentAutoAllocate_for_User_MonetaryAccountParams,
      headers: UserModel.DELETE_PaymentAutoAllocate_for_User_MonetaryAccountHeaders,
      response: {
        200: 'PaymentAutoAllocateDelete',
        400: UserModel.DELETE_PaymentAutoAllocate_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment-auto-allocate'],
        description: 'Manage a users automatic payment auto allocated settings.',
        operationId: 'DELETE_PaymentAutoAllocate_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/payment-auto-allocate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_PaymentAutoAllocate_for_UserParams,
    headers: UserModel.List_all_PaymentAutoAllocate_for_UserHeaders,
    response: {
      200: UserModel.List_all_PaymentAutoAllocate_for_UserResponse200,
      400: UserModel.List_all_PaymentAutoAllocate_for_UserResponse400,
    },
    detail: {
      tags: ['payment-auto-allocate'],
      description: 'List a users automatic payment auto allocated settings.',
      operationId: 'List_all_PaymentAutoAllocate_for_User',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_PaymentBatch_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_PaymentBatch_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_PaymentBatch_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_PaymentBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment-batch'],
        description: 'Return all the payment batches for a monetary account.',
        operationId: 'List_all_PaymentBatch_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_PaymentBatch_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_PaymentBatch_for_User_MonetaryAccountHeaders,
      body: 'PaymentBatch',
      response: {
        200: 'PaymentBatchCreate',
        400: UserModel.CREATE_PaymentBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment-batch'],
        description:
          'Create a payment batch by sending an array of single payment objects, that will become part of the batch.',
        operationId: 'CREATE_PaymentBatch_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_PaymentBatch_for_User_MonetaryAccountParams,
      headers: UserModel.READ_PaymentBatch_for_User_MonetaryAccountHeaders,
      response: {
        200: 'PaymentBatchRead',
        400: UserModel.READ_PaymentBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment-batch'],
        description: 'Return the details of a specific payment batch.',
        operationId: 'READ_PaymentBatch_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/payment-batch/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_PaymentBatch_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_PaymentBatch_for_User_MonetaryAccountHeaders,
      body: 'PaymentBatch',
      response: {
        200: 'PaymentBatchUpdate',
        400: UserModel.UPDATE_PaymentBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['payment-batch'],
        description:
          'Revoke a bunq.to payment batch. The status of all the payments will be set to REVOKED.',
        operationId: 'UPDATE_PaymentBatch_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/payment-service-provider-draft-payment', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_PaymentServiceProviderDraftPayment_for_UserParams,
    headers: UserModel.List_all_PaymentServiceProviderDraftPayment_for_UserHeaders,
    response: {
      200: UserModel.List_all_PaymentServiceProviderDraftPayment_for_UserResponse200,
      400: UserModel.List_all_PaymentServiceProviderDraftPayment_for_UserResponse400,
    },
    detail: {
      tags: ['payment-service-provider-draft-payment'],
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      operationId: 'List_all_PaymentServiceProviderDraftPayment_for_User',
    },
  })
  .post('/user/:itemId/payment-service-provider-draft-payment', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_PaymentServiceProviderDraftPayment_for_UserParams,
    headers: UserModel.CREATE_PaymentServiceProviderDraftPayment_for_UserHeaders,
    body: 'PaymentServiceProviderDraftPayment',
    response: {
      200: 'PaymentServiceProviderDraftPaymentCreate',
      400: UserModel.CREATE_PaymentServiceProviderDraftPayment_for_UserResponse400,
    },
    detail: {
      tags: ['payment-service-provider-draft-payment'],
      description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
      operationId: 'CREATE_PaymentServiceProviderDraftPayment_for_User',
    },
  })
  .get(
    '/user/:itemId/payment-service-provider-draft-payment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_PaymentServiceProviderDraftPayment_for_UserParams,
      headers: UserModel.READ_PaymentServiceProviderDraftPayment_for_UserHeaders,
      response: {
        200: 'PaymentServiceProviderDraftPaymentRead',
        400: UserModel.READ_PaymentServiceProviderDraftPayment_for_UserResponse400,
      },
      detail: {
        tags: ['payment-service-provider-draft-payment'],
        description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
        operationId: 'READ_PaymentServiceProviderDraftPayment_for_User',
      },
    },
  )
  .put(
    '/user/:itemId/payment-service-provider-draft-payment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_PaymentServiceProviderDraftPayment_for_UserParams,
      headers: UserModel.UPDATE_PaymentServiceProviderDraftPayment_for_UserHeaders,
      body: 'PaymentServiceProviderDraftPayment',
      response: {
        200: 'PaymentServiceProviderDraftPaymentUpdate',
        400: UserModel.UPDATE_PaymentServiceProviderDraftPayment_for_UserResponse400,
      },
      detail: {
        tags: ['payment-service-provider-draft-payment'],
        description: "Manage the PaymentServiceProviderDraftPayment's for a PISP.",
        operationId: 'UPDATE_PaymentServiceProviderDraftPayment_for_User',
      },
    },
  )
  .get('/user/:itemId/payment-service-provider-issuer-transaction', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_PaymentServiceProviderIssuerTransaction_for_UserParams,
    headers: UserModel.List_all_PaymentServiceProviderIssuerTransaction_for_UserHeaders,
    response: {
      200: UserModel.List_all_PaymentServiceProviderIssuerTransaction_for_UserResponse200,
      400: UserModel.List_all_PaymentServiceProviderIssuerTransaction_for_UserResponse400,
    },
    detail: {
      tags: ['payment-service-provider-issuer-transaction'],
      description: 'The endpoint for payment service provider issuer transactions',
      operationId: 'List_all_PaymentServiceProviderIssuerTransaction_for_User',
    },
  })
  .post(
    '/user/:itemId/payment-service-provider-issuer-transaction',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_PaymentServiceProviderIssuerTransaction_for_UserParams,
      headers: UserModel.CREATE_PaymentServiceProviderIssuerTransaction_for_UserHeaders,
      body: 'PaymentServiceProviderIssuerTransaction',
      response: {
        200: 'PaymentServiceProviderIssuerTransactionCreate',
        400: UserModel.CREATE_PaymentServiceProviderIssuerTransaction_for_UserResponse400,
      },
      detail: {
        tags: ['payment-service-provider-issuer-transaction'],
        description: 'The endpoint for payment service provider issuer transactions',
        operationId: 'CREATE_PaymentServiceProviderIssuerTransaction_for_User',
      },
    },
  )
  .get(
    '/user/:itemId/payment-service-provider-issuer-transaction/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_PaymentServiceProviderIssuerTransaction_for_UserParams,
      headers: UserModel.READ_PaymentServiceProviderIssuerTransaction_for_UserHeaders,
      response: {
        200: 'PaymentServiceProviderIssuerTransactionRead',
        400: UserModel.READ_PaymentServiceProviderIssuerTransaction_for_UserResponse400,
      },
      detail: {
        tags: ['payment-service-provider-issuer-transaction'],
        description: 'The endpoint for payment service provider issuer transactions',
        operationId: 'READ_PaymentServiceProviderIssuerTransaction_for_User',
      },
    },
  )
  .put(
    '/user/:itemId/payment-service-provider-issuer-transaction/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_PaymentServiceProviderIssuerTransaction_for_UserParams,
      headers: UserModel.UPDATE_PaymentServiceProviderIssuerTransaction_for_UserHeaders,
      body: 'PaymentServiceProviderIssuerTransaction',
      response: {
        200: 'PaymentServiceProviderIssuerTransactionUpdate',
        400: UserModel.UPDATE_PaymentServiceProviderIssuerTransaction_for_UserResponse400,
      },
      detail: {
        tags: ['payment-service-provider-issuer-transaction'],
        description: 'The endpoint for payment service provider issuer transactions',
        operationId: 'UPDATE_PaymentServiceProviderIssuerTransaction_for_User',
      },
    },
  )
  .get('/user/:itemId/invoice/:invoiceID/pdf-content', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_PdfContent_for_User_InvoiceParams,
    headers: UserModel.List_all_PdfContent_for_User_InvoiceHeaders,
    response: {
      200: UserModel.List_all_PdfContent_for_User_InvoiceResponse200,
      400: UserModel.List_all_PdfContent_for_User_InvoiceResponse400,
    },
    detail: {
      tags: ['pdf-content'],
      description: 'Get a PDF export of an invoice.',
      operationId: 'List_all_PdfContent_for_User_Invoice',
    },
  })
  .post('/user/:itemId/card/:cardID/replace', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_Replace_for_User_CardParams,
    headers: UserModel.CREATE_Replace_for_User_CardHeaders,
    body: 'CardReplace',
    response: { 200: 'CardReplaceCreate', 400: UserModel.CREATE_Replace_for_User_CardResponse400 },
    detail: {
      tags: ['replace'],
      description: 'Request a card replacement.',
      operationId: 'CREATE_Replace_for_User_Card',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_RequestInquiry_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_RequestInquiry_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_RequestInquiry_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_RequestInquiry_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-inquiry'],
        description:
          "Get all payment requests for a user's monetary account. bunqme_share_url is always null if the counterparty is a bunq user.",
        operationId: 'List_all_RequestInquiry_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_RequestInquiry_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_RequestInquiry_for_User_MonetaryAccountHeaders,
      body: 'RequestInquiry',
      response: {
        200: 'RequestInquiryCreate',
        400: UserModel.CREATE_RequestInquiry_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-inquiry'],
        description: 'Create a new payment request.',
        operationId: 'CREATE_RequestInquiry_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_RequestInquiry_for_User_MonetaryAccountParams,
      headers: UserModel.READ_RequestInquiry_for_User_MonetaryAccountHeaders,
      response: {
        200: 'RequestInquiryRead',
        400: UserModel.READ_RequestInquiry_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-inquiry'],
        description:
          'Get the details of a specific payment request, including its status. bunqme_share_url is always null if the counterparty is a bunq user.',
        operationId: 'READ_RequestInquiry_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_RequestInquiry_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_RequestInquiry_for_User_MonetaryAccountHeaders,
      body: 'RequestInquiry',
      response: {
        200: 'RequestInquiryUpdate',
        400: UserModel.UPDATE_RequestInquiry_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-inquiry'],
        description: 'Revoke a request for payment, by updating the status to REVOKED.',
        operationId: 'UPDATE_RequestInquiry_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_RequestInquiryBatch_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_RequestInquiryBatch_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_RequestInquiryBatch_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_RequestInquiryBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-inquiry-batch'],
        description: 'Return all the request batches for a monetary account.',
        operationId: 'List_all_RequestInquiryBatch_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_RequestInquiryBatch_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_RequestInquiryBatch_for_User_MonetaryAccountHeaders,
      body: 'RequestInquiryBatch',
      response: {
        200: 'RequestInquiryBatchCreate',
        400: UserModel.CREATE_RequestInquiryBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-inquiry-batch'],
        description:
          'Create a request batch by sending an array of single request objects, that will become part of the batch.',
        operationId: 'CREATE_RequestInquiryBatch_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_RequestInquiryBatch_for_User_MonetaryAccountParams,
      headers: UserModel.READ_RequestInquiryBatch_for_User_MonetaryAccountHeaders,
      response: {
        200: 'RequestInquiryBatchRead',
        400: UserModel.READ_RequestInquiryBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-inquiry-batch'],
        description: 'Return the details of a specific request batch.',
        operationId: 'READ_RequestInquiryBatch_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/request-inquiry-batch/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_RequestInquiryBatch_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_RequestInquiryBatch_for_User_MonetaryAccountHeaders,
      body: 'RequestInquiryBatch',
      response: {
        200: 'RequestInquiryBatchUpdate',
        400: UserModel.UPDATE_RequestInquiryBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-inquiry-batch'],
        description:
          'Revoke a request batch. The status of all the requests will be set to REVOKED.',
        operationId: 'UPDATE_RequestInquiryBatch_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_RequestResponse_for_User_MonetaryAccountParams,
      headers: UserModel.READ_RequestResponse_for_User_MonetaryAccountHeaders,
      response: {
        200: 'RequestResponseRead',
        400: UserModel.READ_RequestResponse_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-response'],
        description: 'Get the details for a specific existing RequestResponse.',
        operationId: 'READ_RequestResponse_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_RequestResponse_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_RequestResponse_for_User_MonetaryAccountHeaders,
      body: 'RequestResponse',
      response: {
        200: 'RequestResponseUpdate',
        400: UserModel.UPDATE_RequestResponse_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-response'],
        description: 'Update the status to accept or reject the RequestResponse.',
        operationId: 'UPDATE_RequestResponse_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/request-response',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_RequestResponse_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_RequestResponse_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_RequestResponse_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_RequestResponse_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['request-response'],
        description: 'Get all RequestResponses for a MonetaryAccount.',
        operationId: 'List_all_RequestResponse_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_Schedule_for_User_MonetaryAccountParams,
      headers: UserModel.READ_Schedule_for_User_MonetaryAccountHeaders,
      response: {
        200: 'ScheduleRead',
        400: UserModel.READ_Schedule_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['schedule'],
        description: 'Get a specific schedule definition for a given monetary account.',
        operationId: 'READ_Schedule_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/monetary-account/:monetary-accountID/schedule', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Schedule_for_User_MonetaryAccountParams,
    headers: UserModel.List_all_Schedule_for_User_MonetaryAccountHeaders,
    response: {
      200: UserModel.List_all_Schedule_for_User_MonetaryAccountResponse200,
      400: UserModel.List_all_Schedule_for_User_MonetaryAccountResponse400,
    },
    detail: {
      tags: ['schedule'],
      description:
        'Get a collection of scheduled definition for a given monetary account. You can add the parameter type to filter the response. When type={SCHEDULE_DEFINITION_PAYMENT,SCHEDULE_DEFINITION_PAYMENT_BATCH} is provided only schedule definition object that relate to these definitions are returned.',
      operationId: 'List_all_Schedule_for_User_MonetaryAccount',
    },
  })
  .get('/user/:itemId/schedule', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_Schedule_for_UserParams,
    headers: UserModel.List_all_Schedule_for_UserHeaders,
    response: {
      200: UserModel.List_all_Schedule_for_UserResponse200,
      400: UserModel.List_all_Schedule_for_UserResponse400,
    },
    detail: {
      tags: ['schedule'],
      description:
        'Get a collection of scheduled definition for all accessible monetary accounts of the user. You can add the parameter type to filter the response. When type={SCHEDULE_DEFINITION_PAYMENT,SCHEDULE_DEFINITION_PAYMENT_BATCH} is provided only schedule definition object that relate to these definitions are returned.',
      operationId: 'List_all_Schedule_for_User',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_ScheduleInstance_for_User_MonetaryAccount_ScheduleParams,
      headers: UserModel.READ_ScheduleInstance_for_User_MonetaryAccount_ScheduleHeaders,
      response: {
        200: 'ScheduleInstanceRead',
        400: UserModel.READ_ScheduleInstance_for_User_MonetaryAccount_ScheduleResponse400,
      },
      detail: {
        tags: ['schedule-instance'],
        description: 'view for reading, updating and listing the scheduled instance.',
        operationId: 'READ_ScheduleInstance_for_User_MonetaryAccount_Schedule',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_ScheduleInstance_for_User_MonetaryAccount_ScheduleParams,
      headers: UserModel.UPDATE_ScheduleInstance_for_User_MonetaryAccount_ScheduleHeaders,
      body: 'ScheduleInstance',
      response: {
        200: 'ScheduleInstanceUpdate',
        400: UserModel.UPDATE_ScheduleInstance_for_User_MonetaryAccount_ScheduleResponse400,
      },
      detail: {
        tags: ['schedule-instance'],
        description: 'view for reading, updating and listing the scheduled instance.',
        operationId: 'UPDATE_ScheduleInstance_for_User_MonetaryAccount_Schedule',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_ScheduleInstance_for_User_MonetaryAccount_ScheduleParams,
      headers: UserModel.List_all_ScheduleInstance_for_User_MonetaryAccount_ScheduleHeaders,
      response: {
        200: UserModel.List_all_ScheduleInstance_for_User_MonetaryAccount_ScheduleResponse200,
        400: UserModel.List_all_ScheduleInstance_for_User_MonetaryAccount_ScheduleResponse400,
      },
      detail: {
        tags: ['schedule-instance'],
        description: 'view for reading, updating and listing the scheduled instance.',
        operationId: 'List_all_ScheduleInstance_for_User_MonetaryAccount_Schedule',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_SchedulePayment_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_SchedulePayment_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_SchedulePayment_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_SchedulePayment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['schedule-payment'],
        description: 'Endpoint for schedule payments.',
        operationId: 'List_all_SchedulePayment_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_SchedulePayment_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_SchedulePayment_for_User_MonetaryAccountHeaders,
      body: 'SchedulePayment',
      response: {
        200: 'SchedulePaymentCreate',
        400: UserModel.CREATE_SchedulePayment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['schedule-payment'],
        description: 'Endpoint for schedule payments.',
        operationId: 'CREATE_SchedulePayment_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_SchedulePayment_for_User_MonetaryAccountParams,
      headers: UserModel.READ_SchedulePayment_for_User_MonetaryAccountHeaders,
      response: {
        200: 'SchedulePaymentRead',
        400: UserModel.READ_SchedulePayment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['schedule-payment'],
        description: 'Endpoint for schedule payments.',
        operationId: 'READ_SchedulePayment_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_SchedulePayment_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_SchedulePayment_for_User_MonetaryAccountHeaders,
      body: 'SchedulePayment',
      response: {
        200: 'SchedulePaymentUpdate',
        400: UserModel.UPDATE_SchedulePayment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['schedule-payment'],
        description: 'Endpoint for schedule payments.',
        operationId: 'UPDATE_SchedulePayment_for_User_MonetaryAccount',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_SchedulePayment_for_User_MonetaryAccountParams,
      headers: UserModel.DELETE_SchedulePayment_for_User_MonetaryAccountHeaders,
      response: {
        200: 'SchedulePaymentDelete',
        400: UserModel.DELETE_SchedulePayment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['schedule-payment'],
        description: 'Endpoint for schedule payments.',
        operationId: 'DELETE_SchedulePayment_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_SchedulePaymentBatch_for_User_MonetaryAccountParams,
      headers: UserModel.READ_SchedulePaymentBatch_for_User_MonetaryAccountHeaders,
      response: {
        200: 'SchedulePaymentBatchRead',
        400: UserModel.READ_SchedulePaymentBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['schedule-payment-batch'],
        description: 'Endpoint for schedule payment batches.',
        operationId: 'READ_SchedulePaymentBatch_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_SchedulePaymentBatch_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_SchedulePaymentBatch_for_User_MonetaryAccountHeaders,
      body: 'SchedulePaymentBatch',
      response: {
        200: 'SchedulePaymentBatchUpdate',
        400: UserModel.UPDATE_SchedulePaymentBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['schedule-payment-batch'],
        description: 'Endpoint for schedule payment batches.',
        operationId: 'UPDATE_SchedulePaymentBatch_for_User_MonetaryAccount',
      },
    },
  )
  .delete(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_SchedulePaymentBatch_for_User_MonetaryAccountParams,
      headers: UserModel.DELETE_SchedulePaymentBatch_for_User_MonetaryAccountHeaders,
      response: {
        200: 'SchedulePaymentBatchDelete',
        400: UserModel.DELETE_SchedulePaymentBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['schedule-payment-batch'],
        description: 'Endpoint for schedule payment batches.',
        operationId: 'DELETE_SchedulePaymentBatch_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/schedule-payment-batch',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_SchedulePaymentBatch_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_SchedulePaymentBatch_for_User_MonetaryAccountHeaders,
      body: 'SchedulePaymentBatch',
      response: {
        200: 'SchedulePaymentBatchCreate',
        400: UserModel.CREATE_SchedulePaymentBatch_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['schedule-payment-batch'],
        description: 'Endpoint for schedule payment batches.',
        operationId: 'CREATE_SchedulePaymentBatch_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['share-invite-monetary-account-inquiry'],
        description:
          '[DEPRECATED - use /share-invite-monetary-account-response] Get a list with all the share inquiries for a monetary account, only if the requesting user has permission to change the details of the various ones.',
        operationId: 'List_all_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountParams,
      headers: UserModel.CREATE_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountHeaders,
      body: 'ShareInviteMonetaryAccountInquiry',
      response: {
        200: 'ShareInviteMonetaryAccountInquiryCreate',
        400: UserModel.CREATE_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['share-invite-monetary-account-inquiry'],
        description:
          '[DEPRECATED - use /share-invite-monetary-account-response] Create a new share inquiry for a monetary account, specifying the permission the other bunq user will have on it.',
        operationId: 'CREATE_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountParams,
      headers: UserModel.READ_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountHeaders,
      response: {
        200: 'ShareInviteMonetaryAccountInquiryRead',
        400: UserModel.READ_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['share-invite-monetary-account-inquiry'],
        description:
          '[DEPRECATED - use /share-invite-monetary-account-response] Get the details of a specific share inquiry.',
        operationId: 'READ_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccount',
      },
    },
  )
  .put(
    '/user/:itemId/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountParams,
      headers: UserModel.UPDATE_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountHeaders,
      body: 'ShareInviteMonetaryAccountInquiry',
      response: {
        200: 'ShareInviteMonetaryAccountInquiryUpdate',
        400: UserModel.UPDATE_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['share-invite-monetary-account-inquiry'],
        description:
          '[DEPRECATED - use /share-invite-monetary-account-response] Update the details of a share. This includes updating status (revoking or cancelling it), granted permission and validity period of this share.',
        operationId: 'UPDATE_ShareInviteMonetaryAccountInquiry_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/share-invite-monetary-account-response/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_ShareInviteMonetaryAccountResponse_for_UserParams,
      headers: UserModel.READ_ShareInviteMonetaryAccountResponse_for_UserHeaders,
      response: {
        200: 'ShareInviteMonetaryAccountResponseRead',
        400: UserModel.READ_ShareInviteMonetaryAccountResponse_for_UserResponse400,
      },
      detail: {
        tags: ['share-invite-monetary-account-response'],
        description: 'Return the details of a specific share a user was invited to.',
        operationId: 'READ_ShareInviteMonetaryAccountResponse_for_User',
      },
    },
  )
  .put(
    '/user/:itemId/share-invite-monetary-account-response/:itemId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.UPDATE_ShareInviteMonetaryAccountResponse_for_UserParams,
      headers: UserModel.UPDATE_ShareInviteMonetaryAccountResponse_for_UserHeaders,
      body: 'ShareInviteMonetaryAccountResponse',
      response: {
        200: 'ShareInviteMonetaryAccountResponseUpdate',
        400: UserModel.UPDATE_ShareInviteMonetaryAccountResponse_for_UserResponse400,
      },
      detail: {
        tags: ['share-invite-monetary-account-response'],
        description: 'Accept or reject a share a user was invited to.',
        operationId: 'UPDATE_ShareInviteMonetaryAccountResponse_for_User',
      },
    },
  )
  .get('/user/:itemId/share-invite-monetary-account-response', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_ShareInviteMonetaryAccountResponse_for_UserParams,
    headers: UserModel.List_all_ShareInviteMonetaryAccountResponse_for_UserHeaders,
    response: {
      200: UserModel.List_all_ShareInviteMonetaryAccountResponse_for_UserResponse200,
      400: UserModel.List_all_ShareInviteMonetaryAccountResponse_for_UserResponse400,
    },
    detail: {
      tags: ['share-invite-monetary-account-response'],
      description: 'Return all the shares a user was invited to.',
      operationId: 'List_all_ShareInviteMonetaryAccountResponse_for_User',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_SofortMerchantTransaction_for_User_MonetaryAccountParams,
      headers: UserModel.READ_SofortMerchantTransaction_for_User_MonetaryAccountHeaders,
      response: {
        200: 'SofortMerchantTransactionRead',
        400: UserModel.READ_SofortMerchantTransaction_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['sofort-merchant-transaction'],
        description: 'View for requesting Sofort transactions and polling their status.',
        operationId: 'READ_SofortMerchantTransaction_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/sofort-merchant-transaction',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_SofortMerchantTransaction_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_SofortMerchantTransaction_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_SofortMerchantTransaction_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_SofortMerchantTransaction_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['sofort-merchant-transaction'],
        description: 'View for requesting Sofort transactions and polling their status.',
        operationId: 'List_all_SofortMerchantTransaction_for_User_MonetaryAccount',
      },
    },
  )
  .post(
    '/user/:itemId/monetary-account/:monetary-accountID/event/:eventID/statement',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_Statement_for_User_MonetaryAccount_EventParams,
      headers: UserModel.CREATE_Statement_for_User_MonetaryAccount_EventHeaders,
      body: 'ExportStatementPayment',
      response: {
        200: 'ExportStatementPaymentCreate',
        400: UserModel.CREATE_Statement_for_User_MonetaryAccount_EventResponse400,
      },
      detail: {
        tags: ['statement'],
        description: 'Used to create a statement export of a single payment.',
        operationId: 'CREATE_Statement_for_User_MonetaryAccount_Event',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/event/:eventID/statement/:statementID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_Statement_for_User_MonetaryAccount_EventParams,
      headers: UserModel.READ_Statement_for_User_MonetaryAccount_EventHeaders,
      response: {
        200: 'ExportStatementPaymentRead',
        400: UserModel.READ_Statement_for_User_MonetaryAccount_EventResponse400,
      },
      detail: {
        tags: ['statement'],
        description: 'Used to create a statement export of a single payment.',
        operationId: 'READ_Statement_for_User_MonetaryAccount_Event',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/switch-service-payment/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_SwitchServicePayment_for_User_MonetaryAccountParams,
      headers: UserModel.READ_SwitchServicePayment_for_User_MonetaryAccountHeaders,
      response: {
        200: 'BankSwitchServiceNetherlandsIncomingPaymentRead',
        400: UserModel.READ_SwitchServicePayment_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['switch-service-payment'],
        description:
          'An incoming payment made towards an account of an external bank and redirected to a bunq account via switch service.',
        operationId: 'READ_SwitchServicePayment_for_User_MonetaryAccount',
      },
    },
  )
  .post('/user/:itemId/token-qr-request-ideal', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_TokenQrRequestIdeal_for_UserParams,
    headers: UserModel.CREATE_TokenQrRequestIdeal_for_UserHeaders,
    body: 'TokenQrRequestIdeal',
    response: {
      200: 'TokenQrRequestIdealCreate',
      400: UserModel.CREATE_TokenQrRequestIdeal_for_UserResponse400,
    },
    detail: {
      tags: ['token-qr-request-ideal'],
      description: 'Create a request from an ideal transaction.',
      operationId: 'CREATE_TokenQrRequestIdeal_for_User',
    },
  })
  .post('/user/:itemId/token-qr-request-sofort', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_TokenQrRequestSofort_for_UserParams,
    headers: UserModel.CREATE_TokenQrRequestSofort_for_UserHeaders,
    body: 'TokenQrRequestSofort',
    response: {
      200: 'TokenQrRequestSofortCreate',
      400: UserModel.CREATE_TokenQrRequestSofort_for_UserResponse400,
    },
    detail: {
      tags: ['token-qr-request-sofort'],
      description: 'Create a request from an SOFORT transaction.',
      operationId: 'CREATE_TokenQrRequestSofort_for_User',
    },
  })
  .get('/user/:itemId/transferwise-currency', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_TransferwiseCurrency_for_UserParams,
    headers: UserModel.List_all_TransferwiseCurrency_for_UserHeaders,
    response: {
      200: UserModel.List_all_TransferwiseCurrency_for_UserResponse200,
      400: UserModel.List_all_TransferwiseCurrency_for_UserResponse400,
    },
    detail: {
      tags: ['transferwise-currency'],
      description: 'Used to get a list of supported currencies for Transferwise.',
      operationId: 'List_all_TransferwiseCurrency_for_User',
    },
  })
  .post('/user/:itemId/transferwise-quote', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_TransferwiseQuote_for_UserParams,
    headers: UserModel.CREATE_TransferwiseQuote_for_UserHeaders,
    body: 'TransferwiseQuote',
    response: {
      200: 'TransferwiseQuoteCreate',
      400: UserModel.CREATE_TransferwiseQuote_for_UserResponse400,
    },
    detail: {
      tags: ['transferwise-quote'],
      description: 'Used to get quotes from Transferwise. These can be used to initiate payments.',
      operationId: 'CREATE_TransferwiseQuote_for_User',
    },
  })
  .get('/user/:itemId/transferwise-quote/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_TransferwiseQuote_for_UserParams,
    headers: UserModel.READ_TransferwiseQuote_for_UserHeaders,
    response: {
      200: 'TransferwiseQuoteRead',
      400: UserModel.READ_TransferwiseQuote_for_UserResponse400,
    },
    detail: {
      tags: ['transferwise-quote'],
      description: 'Used to get quotes from Transferwise. These can be used to initiate payments.',
      operationId: 'READ_TransferwiseQuote_for_User',
    },
  })
  .post('/user/:itemId/transferwise-quote-temporary', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_TransferwiseQuoteTemporary_for_UserParams,
    headers: UserModel.CREATE_TransferwiseQuoteTemporary_for_UserHeaders,
    body: 'TransferwiseQuoteTemporary',
    response: {
      200: 'TransferwiseQuoteTemporaryCreate',
      400: UserModel.CREATE_TransferwiseQuoteTemporary_for_UserResponse400,
    },
    detail: {
      tags: ['transferwise-quote-temporary'],
      description:
        'Used to get temporary quotes from Transferwise. These cannot be used to initiate payments',
      operationId: 'CREATE_TransferwiseQuoteTemporary_for_User',
    },
  })
  .get('/user/:itemId/transferwise-quote-temporary/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_TransferwiseQuoteTemporary_for_UserParams,
    headers: UserModel.READ_TransferwiseQuoteTemporary_for_UserHeaders,
    response: {
      200: 'TransferwiseQuoteTemporaryRead',
      400: UserModel.READ_TransferwiseQuoteTemporary_for_UserResponse400,
    },
    detail: {
      tags: ['transferwise-quote-temporary'],
      description:
        'Used to get temporary quotes from Transferwise. These cannot be used to initiate payments',
      operationId: 'READ_TransferwiseQuoteTemporary_for_User',
    },
  })
  .get(
    '/user/:itemId/transferwise-quote/:transferwise-quoteID/transferwise-recipient',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_TransferwiseRecipient_for_User_TransferwiseQuoteParams,
      headers: UserModel.List_all_TransferwiseRecipient_for_User_TransferwiseQuoteHeaders,
      response: {
        200: UserModel.List_all_TransferwiseRecipient_for_User_TransferwiseQuoteResponse200,
        400: UserModel.List_all_TransferwiseRecipient_for_User_TransferwiseQuoteResponse400,
      },
      detail: {
        tags: ['transferwise-recipient'],
        description: 'Used to manage recipient accounts with Transferwise.',
        operationId: 'List_all_TransferwiseRecipient_for_User_TransferwiseQuote',
      },
    },
  )
  .post(
    '/user/:itemId/transferwise-quote/:transferwise-quoteID/transferwise-recipient',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_TransferwiseRecipient_for_User_TransferwiseQuoteParams,
      headers: UserModel.CREATE_TransferwiseRecipient_for_User_TransferwiseQuoteHeaders,
      body: 'TransferwiseAccountQuote',
      response: {
        200: 'TransferwiseAccountQuoteCreate',
        400: UserModel.CREATE_TransferwiseRecipient_for_User_TransferwiseQuoteResponse400,
      },
      detail: {
        tags: ['transferwise-recipient'],
        description: 'Used to manage recipient accounts with Transferwise.',
        operationId: 'CREATE_TransferwiseRecipient_for_User_TransferwiseQuote',
      },
    },
  )
  .get(
    '/user/:itemId/transferwise-quote/:transferwise-quoteID/transferwise-recipient/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_TransferwiseRecipient_for_User_TransferwiseQuoteParams,
      headers: UserModel.READ_TransferwiseRecipient_for_User_TransferwiseQuoteHeaders,
      response: {
        200: 'TransferwiseAccountQuoteRead',
        400: UserModel.READ_TransferwiseRecipient_for_User_TransferwiseQuoteResponse400,
      },
      detail: {
        tags: ['transferwise-recipient'],
        description: 'Used to manage recipient accounts with Transferwise.',
        operationId: 'READ_TransferwiseRecipient_for_User_TransferwiseQuote',
      },
    },
  )
  .delete(
    '/user/:itemId/transferwise-quote/:transferwise-quoteID/transferwise-recipient/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.DELETE_TransferwiseRecipient_for_User_TransferwiseQuoteParams,
      headers: UserModel.DELETE_TransferwiseRecipient_for_User_TransferwiseQuoteHeaders,
      response: {
        200: 'TransferwiseAccountQuoteDelete',
        400: UserModel.DELETE_TransferwiseRecipient_for_User_TransferwiseQuoteResponse400,
      },
      detail: {
        tags: ['transferwise-recipient'],
        description: 'Used to manage recipient accounts with Transferwise.',
        operationId: 'DELETE_TransferwiseRecipient_for_User_TransferwiseQuote',
      },
    },
  )
  .get(
    '/user/:itemId/transferwise-quote/:transferwise-quoteID/transferwise-recipient-requirement',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_TransferwiseRecipientRequirement_for_User_TransferwiseQuoteParams,
      headers:
        UserModel.List_all_TransferwiseRecipientRequirement_for_User_TransferwiseQuoteHeaders,
      response: {
        200: UserModel.List_all_TransferwiseRecipientRequirement_for_User_TransferwiseQuoteResponse200,
        400: UserModel.List_all_TransferwiseRecipientRequirement_for_User_TransferwiseQuoteResponse400,
      },
      detail: {
        tags: ['transferwise-recipient-requirement'],
        description:
          'Used to determine the recipient account requirements for Transferwise transfers.',
        operationId: 'List_all_TransferwiseRecipientRequirement_for_User_TransferwiseQuote',
      },
    },
  )
  .post(
    '/user/:itemId/transferwise-quote/:transferwise-quoteID/transferwise-recipient-requirement',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_TransferwiseRecipientRequirement_for_User_TransferwiseQuoteParams,
      headers: UserModel.CREATE_TransferwiseRecipientRequirement_for_User_TransferwiseQuoteHeaders,
      body: 'TransferwiseAccountRequirement',
      response: {
        200: 'TransferwiseAccountRequirementCreate',
        400: UserModel.CREATE_TransferwiseRecipientRequirement_for_User_TransferwiseQuoteResponse400,
      },
      detail: {
        tags: ['transferwise-recipient-requirement'],
        description:
          'Used to determine the recipient account requirements for Transferwise transfers.',
        operationId: 'CREATE_TransferwiseRecipientRequirement_for_User_TransferwiseQuote',
      },
    },
  )
  .get(
    '/user/:itemId/transferwise-quote/:transferwise-quoteID/transferwise-transfer',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_TransferwiseTransfer_for_User_TransferwiseQuoteParams,
      headers: UserModel.List_all_TransferwiseTransfer_for_User_TransferwiseQuoteHeaders,
      response: {
        200: UserModel.List_all_TransferwiseTransfer_for_User_TransferwiseQuoteResponse200,
        400: UserModel.List_all_TransferwiseTransfer_for_User_TransferwiseQuoteResponse400,
      },
      detail: {
        tags: ['transferwise-transfer'],
        description: 'Used to create Transferwise payments.',
        operationId: 'List_all_TransferwiseTransfer_for_User_TransferwiseQuote',
      },
    },
  )
  .post(
    '/user/:itemId/transferwise-quote/:transferwise-quoteID/transferwise-transfer',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_TransferwiseTransfer_for_User_TransferwiseQuoteParams,
      headers: UserModel.CREATE_TransferwiseTransfer_for_User_TransferwiseQuoteHeaders,
      body: 'TransferwiseTransfer',
      response: {
        200: 'TransferwiseTransferCreate',
        400: UserModel.CREATE_TransferwiseTransfer_for_User_TransferwiseQuoteResponse400,
      },
      detail: {
        tags: ['transferwise-transfer'],
        description: 'Used to create Transferwise payments.',
        operationId: 'CREATE_TransferwiseTransfer_for_User_TransferwiseQuote',
      },
    },
  )
  .get(
    '/user/:itemId/transferwise-quote/:transferwise-quoteID/transferwise-transfer/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_TransferwiseTransfer_for_User_TransferwiseQuoteParams,
      headers: UserModel.READ_TransferwiseTransfer_for_User_TransferwiseQuoteHeaders,
      response: {
        200: 'TransferwiseTransferRead',
        400: UserModel.READ_TransferwiseTransfer_for_User_TransferwiseQuoteResponse400,
      },
      detail: {
        tags: ['transferwise-transfer'],
        description: 'Used to create Transferwise payments.',
        operationId: 'READ_TransferwiseTransfer_for_User_TransferwiseQuote',
      },
    },
  )
  .post(
    '/user/:itemId/transferwise-quote/:transferwise-quoteID/transferwise-transfer-requirement',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: UserModel.CREATE_TransferwiseTransferRequirement_for_User_TransferwiseQuoteParams,
      headers: UserModel.CREATE_TransferwiseTransferRequirement_for_User_TransferwiseQuoteHeaders,
      body: 'TransferwiseTransferRequirement',
      response: {
        200: 'TransferwiseTransferRequirementCreate',
        400: UserModel.CREATE_TransferwiseTransferRequirement_for_User_TransferwiseQuoteResponse400,
      },
      detail: {
        tags: ['transferwise-transfer-requirement'],
        description: 'Used to determine the account requirements for Transferwise transfers.',
        operationId: 'CREATE_TransferwiseTransferRequirement_for_User_TransferwiseQuote',
      },
    },
  )
  .get('/user/:itemId/transferwise-user', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_TransferwiseUser_for_UserParams,
    headers: UserModel.List_all_TransferwiseUser_for_UserHeaders,
    response: {
      200: UserModel.List_all_TransferwiseUser_for_UserResponse200,
      400: UserModel.List_all_TransferwiseUser_for_UserResponse400,
    },
    detail: {
      tags: ['transferwise-user'],
      description: 'Used to manage Transferwise users.',
      operationId: 'List_all_TransferwiseUser_for_User',
    },
  })
  .post('/user/:itemId/transferwise-user', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_TransferwiseUser_for_UserParams,
    headers: UserModel.CREATE_TransferwiseUser_for_UserHeaders,
    body: 'TransferwiseUser',
    response: {
      200: 'TransferwiseUserCreate',
      400: UserModel.CREATE_TransferwiseUser_for_UserResponse400,
    },
    detail: {
      tags: ['transferwise-user'],
      description: 'Used to manage Transferwise users.',
      operationId: 'CREATE_TransferwiseUser_for_User',
    },
  })
  .get('/user/:itemId/tree-progress', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_TreeProgress_for_UserParams,
    headers: UserModel.List_all_TreeProgress_for_UserHeaders,
    response: {
      200: UserModel.List_all_TreeProgress_for_UserResponse200,
      400: UserModel.List_all_TreeProgress_for_UserResponse400,
    },
    detail: {
      tags: ['tree-progress'],
      description: 'See how many trees this user has planted.',
      operationId: 'List_all_TreeProgress_for_User',
    },
  })
  .get('/user/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_UserParams,
    headers: UserModel.READ_UserHeaders,
    response: { 200: 'UserRead', 400: UserModel.READ_UserResponse400 },
    detail: { tags: ['user'], description: 'Get a specific user.', operationId: 'READ_User' },
  })
  .get('/user', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.List_all_UserHeaders,
    response: { 200: UserModel.List_all_UserResponse200, 400: UserModel.List_all_UserResponse400 },
    detail: {
      tags: ['user'],
      description: 'Get a collection of all available users.',
      operationId: 'List_all_User',
    },
  })
  .get('/user/:itemId/whitelist-sdd/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_WhitelistSdd_for_UserParams,
    headers: UserModel.READ_WhitelistSdd_for_UserHeaders,
    response: { 200: 'WhitelistSddRead', 400: UserModel.READ_WhitelistSdd_for_UserResponse400 },
    detail: {
      tags: ['whitelist-sdd'],
      description: 'Get a specific recurring SDD whitelist entry.',
      operationId: 'READ_WhitelistSdd_for_User',
    },
  })
  .get('/user/:itemId/whitelist-sdd', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_WhitelistSdd_for_UserParams,
    headers: UserModel.List_all_WhitelistSdd_for_UserHeaders,
    response: {
      200: UserModel.List_all_WhitelistSdd_for_UserResponse200,
      400: UserModel.List_all_WhitelistSdd_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd'],
      description:
        'Get a listing of all recurring SDD whitelist entries for a target monetary account.',
      operationId: 'List_all_WhitelistSdd_for_User',
    },
  })
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist-sdd/:itemId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.READ_WhitelistSdd_for_User_MonetaryAccountParams,
      headers: UserModel.READ_WhitelistSdd_for_User_MonetaryAccountHeaders,
      response: {
        200: 'WhitelistSddMonetaryAccountPayingRead',
        400: UserModel.READ_WhitelistSdd_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['whitelist-sdd'],
        description: 'Get a specific SDD whitelist entry.',
        operationId: 'READ_WhitelistSdd_for_User_MonetaryAccount',
      },
    },
  )
  .get(
    '/user/:itemId/monetary-account/:monetary-accountID/whitelist-sdd',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: UserModel.List_all_WhitelistSdd_for_User_MonetaryAccountParams,
      headers: UserModel.List_all_WhitelistSdd_for_User_MonetaryAccountHeaders,
      response: {
        200: UserModel.List_all_WhitelistSdd_for_User_MonetaryAccountResponse200,
        400: UserModel.List_all_WhitelistSdd_for_User_MonetaryAccountResponse400,
      },
      detail: {
        tags: ['whitelist-sdd'],
        description: 'Get a listing of all SDD whitelist entries for a target monetary account.',
        operationId: 'List_all_WhitelistSdd_for_User_MonetaryAccount',
      },
    },
  )
  .get('/user/:itemId/whitelist-sdd-one-off/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_WhitelistSddOneOff_for_UserParams,
    headers: UserModel.READ_WhitelistSddOneOff_for_UserHeaders,
    response: {
      200: 'WhitelistSddOneOffRead',
      400: UserModel.READ_WhitelistSddOneOff_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd-one-off'],
      description: 'Get a specific one off SDD whitelist entry.',
      operationId: 'READ_WhitelistSddOneOff_for_User',
    },
  })
  .put('/user/:itemId/whitelist-sdd-one-off/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_WhitelistSddOneOff_for_UserParams,
    headers: UserModel.UPDATE_WhitelistSddOneOff_for_UserHeaders,
    body: 'WhitelistSddOneOff',
    response: {
      200: 'WhitelistSddOneOffUpdate',
      400: UserModel.UPDATE_WhitelistSddOneOff_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd-one-off'],
      description:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
      operationId: 'UPDATE_WhitelistSddOneOff_for_User',
    },
  })
  .delete('/user/:itemId/whitelist-sdd-one-off/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.DELETE_WhitelistSddOneOff_for_UserParams,
    headers: UserModel.DELETE_WhitelistSddOneOff_for_UserHeaders,
    response: {
      200: 'WhitelistSddOneOffDelete',
      400: UserModel.DELETE_WhitelistSddOneOff_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd-one-off'],
      description:
        'Whitelist an one off SDD so that when another one off SDD from the creditor comes in, it is automatically accepted.',
      operationId: 'DELETE_WhitelistSddOneOff_for_User',
    },
  })
  .get('/user/:itemId/whitelist-sdd-one-off', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_WhitelistSddOneOff_for_UserParams,
    headers: UserModel.List_all_WhitelistSddOneOff_for_UserHeaders,
    response: {
      200: UserModel.List_all_WhitelistSddOneOff_for_UserResponse200,
      400: UserModel.List_all_WhitelistSddOneOff_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd-one-off'],
      description:
        'Get a listing of all one off SDD whitelist entries for a target monetary account.',
      operationId: 'List_all_WhitelistSddOneOff_for_User',
    },
  })
  .post('/user/:itemId/whitelist-sdd-one-off', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_WhitelistSddOneOff_for_UserParams,
    headers: UserModel.CREATE_WhitelistSddOneOff_for_UserHeaders,
    body: 'WhitelistSddOneOff',
    response: {
      200: 'WhitelistSddOneOffCreate',
      400: UserModel.CREATE_WhitelistSddOneOff_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd-one-off'],
      description: 'Create a new one off SDD whitelist entry.',
      operationId: 'CREATE_WhitelistSddOneOff_for_User',
    },
  })
  .get('/user/:itemId/whitelist-sdd-recurring/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.READ_WhitelistSddRecurring_for_UserParams,
    headers: UserModel.READ_WhitelistSddRecurring_for_UserHeaders,
    response: {
      200: 'WhitelistSddRecurringRead',
      400: UserModel.READ_WhitelistSddRecurring_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd-recurring'],
      description: 'Get a specific recurring SDD whitelist entry.',
      operationId: 'READ_WhitelistSddRecurring_for_User',
    },
  })
  .put('/user/:itemId/whitelist-sdd-recurring/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.UPDATE_WhitelistSddRecurring_for_UserParams,
    headers: UserModel.UPDATE_WhitelistSddRecurring_for_UserHeaders,
    body: 'WhitelistSddRecurring',
    response: {
      200: 'WhitelistSddRecurringUpdate',
      400: UserModel.UPDATE_WhitelistSddRecurring_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd-recurring'],
      description:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
      operationId: 'UPDATE_WhitelistSddRecurring_for_User',
    },
  })
  .delete('/user/:itemId/whitelist-sdd-recurring/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.DELETE_WhitelistSddRecurring_for_UserParams,
    headers: UserModel.DELETE_WhitelistSddRecurring_for_UserHeaders,
    response: {
      200: 'WhitelistSddRecurringDelete',
      400: UserModel.DELETE_WhitelistSddRecurring_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd-recurring'],
      description:
        'Whitelist a recurring SDD so that when another recurrence comes in, it is automatically accepted.',
      operationId: 'DELETE_WhitelistSddRecurring_for_User',
    },
  })
  .get('/user/:itemId/whitelist-sdd-recurring', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.List_all_WhitelistSddRecurring_for_UserParams,
    headers: UserModel.List_all_WhitelistSddRecurring_for_UserHeaders,
    response: {
      200: UserModel.List_all_WhitelistSddRecurring_for_UserResponse200,
      400: UserModel.List_all_WhitelistSddRecurring_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd-recurring'],
      description:
        'Get a listing of all recurring SDD whitelist entries for a target monetary account.',
      operationId: 'List_all_WhitelistSddRecurring_for_User',
    },
  })
  .post('/user/:itemId/whitelist-sdd-recurring', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.CREATE_WhitelistSddRecurring_for_UserParams,
    headers: UserModel.CREATE_WhitelistSddRecurring_for_UserHeaders,
    body: 'WhitelistSddRecurring',
    response: {
      200: 'WhitelistSddRecurringCreate',
      400: UserModel.CREATE_WhitelistSddRecurring_for_UserResponse400,
    },
    detail: {
      tags: ['whitelist-sdd-recurring'],
      description: 'Create a new recurring SDD whitelist entry.',
      operationId: 'CREATE_WhitelistSddRecurring_for_User',
    },
  })
