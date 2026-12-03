import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountBacsDebitPaymentsSettingsSchema,
  AccountBrandingSettingsSchema,
  AccountBusinessProfileSchema,
  AccountCapabilitiesSchema,
  AccountCapabilityFutureRequirementsSchema,
  AccountCapabilityRequirementsSchema,
  AccountCardIssuingSettingsSchema,
  AccountCardPaymentsSettingsSchema,
  AccountDashboardSettingsSchema,
  AccountDeclineChargeOnSchema,
  AccountFutureRequirementsSchema,
  AccountLinkSchema,
  AccountPaymentsSettingsSchema,
  AccountPayoutSettingsSchema,
  AccountRequirementsSchema,
  AccountRequirementsAlternativeSchema,
  AccountRequirementsErrorSchema,
  AccountSepaDebitPaymentsSettingsSchema,
  AccountSettingsSchema,
  AccountTermsOfServiceSchema,
  AccountTosAcceptanceSchema,
  AccountTreasurySettingsSchema,
  AccountUnificationAccountControllerSchema,
  AddressSchema,
  ApiErrorsSchema,
  ApplePayDomainSchema,
  ApplicationSchema,
  ApplicationFeeSchema,
  AppsSecretSchema,
  AutomaticTaxSchema,
  BalanceSchema,
  BalanceAmountSchema,
  BalanceAmountBySourceTypeSchema,
  BalanceDetailSchema,
  BalanceTransactionSchema,
  BankAccountSchema,
  BankConnectionsResourceAccountholderSchema,
  BankConnectionsResourceBalanceSchema,
  BankConnectionsResourceBalanceApiResourceCashBalanceSchema,
  BankConnectionsResourceBalanceApiResourceCreditBalanceSchema,
  BankConnectionsResourceBalanceRefreshSchema,
  BankConnectionsResourceLinkAccountSessionFiltersSchema,
  BankConnectionsResourceOwnershipRefreshSchema,
  BillingDetailsSchema,
  BillingPortalConfigurationSchema,
  BillingPortalSessionSchema,
  CancellationDetailsSchema,
  CapabilitySchema,
  CardSchema,
  CardGeneratedFromPaymentMethodDetailsSchema,
  CardIssuingAccountTermsOfServiceSchema,
  CardMandatePaymentMethodDetailsSchema,
  CashBalanceSchema,
  ChargeSchema,
  ChargeFraudDetailsSchema,
  ChargeOutcomeSchema,
  ChargeTransferDataSchema,
  CheckoutSessionSchema,
  CheckoutAcssDebitMandateOptionsSchema,
  CheckoutAcssDebitPaymentMethodOptionsSchema,
  CheckoutAffirmPaymentMethodOptionsSchema,
  CheckoutAfterpayClearpayPaymentMethodOptionsSchema,
  CheckoutAlipayPaymentMethodOptionsSchema,
  CheckoutAuBecsDebitPaymentMethodOptionsSchema,
  CheckoutBacsDebitPaymentMethodOptionsSchema,
  CheckoutBancontactPaymentMethodOptionsSchema,
  CheckoutBoletoPaymentMethodOptionsSchema,
  CheckoutCardInstallmentsOptionsSchema,
  CheckoutCardPaymentMethodOptionsSchema,
  CheckoutCustomerBalanceBankTransferPaymentMethodOptionsSchema,
  CheckoutCustomerBalancePaymentMethodOptionsSchema,
  CheckoutEpsPaymentMethodOptionsSchema,
  CheckoutFpxPaymentMethodOptionsSchema,
  CheckoutGiropayPaymentMethodOptionsSchema,
  CheckoutGrabPayPaymentMethodOptionsSchema,
  CheckoutIdealPaymentMethodOptionsSchema,
  CheckoutKlarnaPaymentMethodOptionsSchema,
  CheckoutKonbiniPaymentMethodOptionsSchema,
  CheckoutOxxoPaymentMethodOptionsSchema,
  CheckoutP24PaymentMethodOptionsSchema,
  CheckoutPaynowPaymentMethodOptionsSchema,
  CheckoutPixPaymentMethodOptionsSchema,
  CheckoutSepaDebitPaymentMethodOptionsSchema,
  CheckoutSessionPaymentMethodOptionsSchema,
  CheckoutSofortPaymentMethodOptionsSchema,
  CheckoutUsBankAccountPaymentMethodOptionsSchema,
  ConnectCollectionTransferSchema,
  CountrySpecSchema,
  CountrySpecVerificationFieldDetailsSchema,
  CountrySpecVerificationFieldsSchema,
  CouponSchema,
  CouponAppliesToSchema,
  CouponCurrencyOptionSchema,
  CreditNoteSchema,
  CreditNoteLineItemSchema,
  CreditNoteTaxAmountSchema,
  CurrencyOptionSchema,
  CustomUnitAmountSchema,
  CustomerSchema,
  CustomerAcceptanceSchema,
  CustomerBalanceCustomerBalanceSettingsSchema,
  CustomerBalanceResourceCashBalanceTransactionResourceAppliedToPaymentTransactionSchema,
  CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionSchema,
  CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransferSchema,
  CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransferResourceEuBankTransferSchema,
  CustomerBalanceResourceCashBalanceTransactionResourceRefundedFromPaymentTransactionSchema,
  CustomerBalanceResourceCashBalanceTransactionResourceUnappliedFromPaymentTransactionSchema,
  CustomerBalanceTransactionSchema,
  CustomerCashBalanceTransactionSchema,
  CustomerTaxSchema,
  CustomerTaxLocationSchema,
  DeletedAccountSchema,
  DeletedApplePayDomainSchema,
  DeletedApplicationSchema,
  DeletedBankAccountSchema,
  DeletedCardSchema,
  DeletedCouponSchema,
  DeletedCustomerSchema,
  DeletedDiscountSchema,
  DeletedExternalAccountSchema,
  DeletedInvoiceSchema,
  DeletedInvoiceitemSchema,
  DeletedPaymentSourceSchema,
  DeletedPersonSchema,
  DeletedPlanSchema,
  DeletedPriceSchema,
  DeletedProductSchema,
  DeletedRadarValueListSchema,
  DeletedRadarValueListItemSchema,
  DeletedSubscriptionItemSchema,
  DeletedTaxIdSchema,
  DeletedTerminalConfigurationSchema,
  DeletedTerminalLocationSchema,
  DeletedTerminalReaderSchema,
  DeletedTestHelpersTestClockSchema,
  DeletedWebhookEndpointSchema,
  DiscountSchema,
  DiscountsResourceDiscountAmountSchema,
  DisputeSchema,
  DisputeEvidenceSchema,
  DisputeEvidenceDetailsSchema,
  EmailSentSchema,
  EphemeralKeySchema,
  ErrorSchema,
  EventSchema,
  ExchangeRateSchema,
  ExternalAccountSchema,
  FeeSchema,
  FeeRefundSchema,
  FileSchema,
  FileLinkSchema,
  FinancialConnectionsAccountSchema,
  FinancialConnectionsAccountOwnerSchema,
  FinancialConnectionsAccountOwnershipSchema,
  FinancialConnectionsSessionSchema,
  FinancialReportingFinanceReportRunRunParametersSchema,
  FundingInstructionsSchema,
  FundingInstructionsBankTransferSchema,
  FundingInstructionsBankTransferFinancialAddressSchema,
  FundingInstructionsBankTransferIbanRecordSchema,
  FundingInstructionsBankTransferSortCodeRecordSchema,
  FundingInstructionsBankTransferSpeiRecordSchema,
  FundingInstructionsBankTransferZenginRecordSchema,
  GelatoDataDocumentReportDateOfBirthSchema,
  GelatoDataDocumentReportExpirationDateSchema,
  GelatoDataDocumentReportIssuedDateSchema,
  GelatoDataIdNumberReportDateSchema,
  GelatoDataVerifiedOutputsDateSchema,
  GelatoDocumentReportSchema,
  GelatoDocumentReportErrorSchema,
  GelatoIdNumberReportSchema,
  GelatoIdNumberReportErrorSchema,
  GelatoReportDocumentOptionsSchema,
  GelatoReportIdNumberOptionsSchema,
  GelatoSelfieReportSchema,
  GelatoSelfieReportErrorSchema,
  GelatoSessionDocumentOptionsSchema,
  GelatoSessionIdNumberOptionsSchema,
  GelatoSessionLastErrorSchema,
  GelatoVerificationReportOptionsSchema,
  GelatoVerificationSessionOptionsSchema,
  GelatoVerifiedOutputsSchema,
  IdentityVerificationReportSchema,
  IdentityVerificationSessionSchema,
  InboundTransfersSchema,
  InboundTransfersPaymentMethodDetailsUsBankAccountSchema,
  InvoiceSchema,
  InvoiceInstallmentsCardSchema,
  InvoiceItemThresholdReasonSchema,
  InvoiceLineItemPeriodSchema,
  InvoiceMandateOptionsCardSchema,
  InvoicePaymentMethodOptionsAcssDebitSchema,
  InvoicePaymentMethodOptionsAcssDebitMandateOptionsSchema,
  InvoicePaymentMethodOptionsBancontactSchema,
  InvoicePaymentMethodOptionsCardSchema,
  InvoicePaymentMethodOptionsCustomerBalanceSchema,
  InvoicePaymentMethodOptionsCustomerBalanceBankTransferSchema,
  InvoicePaymentMethodOptionsCustomerBalanceBankTransferEuBankTransferSchema,
  InvoicePaymentMethodOptionsKonbiniSchema,
  InvoicePaymentMethodOptionsUsBankAccountSchema,
  InvoicePaymentMethodOptionsUsBankAccountLinkedAccountOptionsSchema,
  InvoiceSettingCustomFieldSchema,
  InvoiceSettingCustomerSettingSchema,
  InvoiceSettingQuoteSettingSchema,
  InvoiceSettingRenderingOptionsSchema,
  InvoiceSettingSubscriptionScheduleSettingSchema,
  InvoiceTaxAmountSchema,
  InvoiceThresholdReasonSchema,
  InvoiceTransferDataSchema,
  InvoiceitemSchema,
  InvoicesFromInvoiceSchema,
  InvoicesLineItemsCreditedItemsSchema,
  InvoicesLineItemsProrationDetailsSchema,
  InvoicesPaymentMethodOptionsSchema,
  InvoicesPaymentSettingsSchema,
  InvoicesResourceInvoiceTaxIdSchema,
  InvoicesShippingCostSchema,
  InvoicesStatusTransitionsSchema,
  IssuingAuthorizationSchema,
  IssuingCardSchema,
  IssuingCardholderSchema,
  IssuingDisputeSchema,
  IssuingSettlementSchema,
  IssuingTransactionSchema,
  IssuingAuthorizationAmountDetailsSchema,
  IssuingAuthorizationMerchantDataSchema,
  IssuingAuthorizationNetworkDataSchema,
  IssuingAuthorizationPendingRequestSchema,
  IssuingAuthorizationRequestSchema,
  IssuingAuthorizationTreasurySchema,
  IssuingAuthorizationVerificationDataSchema,
  IssuingCardApplePaySchema,
  IssuingCardAuthorizationControlsSchema,
  IssuingCardGooglePaySchema,
  IssuingCardShippingSchema,
  IssuingCardShippingCustomsSchema,
  IssuingCardSpendingLimitSchema,
  IssuingCardWalletsSchema,
  IssuingCardholderAddressSchema,
  IssuingCardholderAuthorizationControlsSchema,
  IssuingCardholderCardIssuingSchema,
  IssuingCardholderCompanySchema,
  IssuingCardholderIdDocumentSchema,
  IssuingCardholderIndividualSchema,
  IssuingCardholderIndividualDobSchema,
  IssuingCardholderRequirementsSchema,
  IssuingCardholderSpendingLimitSchema,
  IssuingCardholderUserTermsAcceptanceSchema,
  IssuingCardholderVerificationSchema,
  IssuingDisputeCanceledEvidenceSchema,
  IssuingDisputeDuplicateEvidenceSchema,
  IssuingDisputeEvidenceSchema,
  IssuingDisputeFraudulentEvidenceSchema,
  IssuingDisputeMerchandiseNotAsDescribedEvidenceSchema,
  IssuingDisputeNotReceivedEvidenceSchema,
  IssuingDisputeOtherEvidenceSchema,
  IssuingDisputeServiceNotAsDescribedEvidenceSchema,
  IssuingDisputeTreasurySchema,
  IssuingTransactionAmountDetailsSchema,
  IssuingTransactionFlightDataSchema,
  IssuingTransactionFlightDataLegSchema,
  IssuingTransactionFuelDataSchema,
  IssuingTransactionLodgingDataSchema,
  IssuingTransactionPurchaseDetailsSchema,
  IssuingTransactionReceiptDataSchema,
  IssuingTransactionTreasurySchema,
  ItemSchema,
  LegalEntityCompanySchema,
  LegalEntityCompanyVerificationSchema,
  LegalEntityCompanyVerificationDocumentSchema,
  LegalEntityDobSchema,
  LegalEntityJapanAddressSchema,
  LegalEntityPersonVerificationSchema,
  LegalEntityPersonVerificationDocumentSchema,
  LegalEntityUboDeclarationSchema,
  LineItemSchema,
  LineItemsDiscountAmountSchema,
  LineItemsTaxAmountSchema,
  LinkedAccountOptionsUsBankAccountSchema,
  LoginLinkSchema,
  MandateSchema,
  MandateAcssDebitSchema,
  MandateAuBecsDebitSchema,
  MandateBacsDebitSchema,
  MandateBlikSchema,
  MandateLinkSchema,
  MandateMultiUseSchema,
  MandateOptionsOffSessionDetailsBlikSchema,
  MandatePaymentMethodDetailsSchema,
  MandateSepaDebitSchema,
  MandateSingleUseSchema,
  MandateUsBankAccountSchema,
  NetworksSchema,
  NotificationEventDataSchema,
  NotificationEventRequestSchema,
  OfflineAcceptanceSchema,
  OnlineAcceptanceSchema,
  OutboundPaymentsPaymentMethodDetailsSchema,
  OutboundPaymentsPaymentMethodDetailsFinancialAccountSchema,
  OutboundPaymentsPaymentMethodDetailsUsBankAccountSchema,
  OutboundTransfersPaymentMethodDetailsSchema,
  OutboundTransfersPaymentMethodDetailsUsBankAccountSchema,
  PackageDimensionsSchema,
  PaymentFlowsAmountDetailsSchema,
  PaymentFlowsAmountDetailsResourceTipSchema,
  PaymentFlowsAutomaticPaymentMethodsPaymentIntentSchema,
  PaymentFlowsInstallmentOptionsSchema,
  PaymentFlowsPrivatePaymentMethodsAlipaySchema,
  PaymentFlowsPrivatePaymentMethodsAlipayDetailsSchema,
  PaymentFlowsPrivatePaymentMethodsKlarnaDobSchema,
  PaymentIntentSchema,
  PaymentIntentCardProcessingSchema,
  PaymentIntentNextActionSchema,
  PaymentIntentNextActionAlipayHandleRedirectSchema,
  PaymentIntentNextActionBoletoSchema,
  PaymentIntentNextActionCardAwaitNotificationSchema,
  PaymentIntentNextActionDisplayBankTransferInstructionsSchema,
  PaymentIntentNextActionDisplayOxxoDetailsSchema,
  PaymentIntentNextActionKonbiniSchema,
  PaymentIntentNextActionKonbiniFamilymartSchema,
  PaymentIntentNextActionKonbiniLawsonSchema,
  PaymentIntentNextActionKonbiniMinistopSchema,
  PaymentIntentNextActionKonbiniSeicomartSchema,
  PaymentIntentNextActionKonbiniStoresSchema,
  PaymentIntentNextActionPaynowDisplayQrCodeSchema,
  PaymentIntentNextActionPixDisplayQrCodeSchema,
  PaymentIntentNextActionPromptpayDisplayQrCodeSchema,
  PaymentIntentNextActionRedirectToUrlSchema,
  PaymentIntentNextActionVerifyWithMicrodepositsSchema,
  PaymentIntentNextActionWechatPayDisplayQrCodeSchema,
  PaymentIntentNextActionWechatPayRedirectToAndroidAppSchema,
  PaymentIntentNextActionWechatPayRedirectToIosAppSchema,
  PaymentIntentPaymentMethodOptionsSchema,
  PaymentIntentPaymentMethodOptionsAcssDebitSchema,
  PaymentIntentPaymentMethodOptionsAuBecsDebitSchema,
  PaymentIntentPaymentMethodOptionsBlikSchema,
  PaymentIntentPaymentMethodOptionsCardSchema,
  PaymentIntentPaymentMethodOptionsEpsSchema,
  PaymentIntentPaymentMethodOptionsLinkSchema,
  PaymentIntentPaymentMethodOptionsMandateOptionsAcssDebitSchema,
  PaymentIntentPaymentMethodOptionsMandateOptionsSepaDebitSchema,
  PaymentIntentPaymentMethodOptionsSepaDebitSchema,
  PaymentIntentPaymentMethodOptionsUsBankAccountSchema,
  PaymentIntentProcessingSchema,
  PaymentIntentProcessingCustomerNotificationSchema,
  PaymentIntentTypeSpecificPaymentMethodOptionsClientSchema,
  PaymentLinkSchema,
  PaymentLinksResourceAfterCompletionSchema,
  PaymentLinksResourceAutomaticTaxSchema,
  PaymentLinksResourceCompletionBehaviorConfirmationPageSchema,
  PaymentLinksResourceCompletionBehaviorRedirectSchema,
  PaymentLinksResourceConsentCollectionSchema,
  PaymentLinksResourceCustomFieldsSchema,
  PaymentLinksResourceCustomFieldsDropdownSchema,
  PaymentLinksResourceCustomFieldsDropdownOptionSchema,
  PaymentLinksResourceCustomFieldsLabelSchema,
  PaymentLinksResourceCustomTextSchema,
  PaymentLinksResourceCustomTextPositionSchema,
  PaymentLinksResourceInvoiceCreationSchema,
  PaymentLinksResourceInvoiceSettingsSchema,
  PaymentLinksResourcePaymentIntentDataSchema,
  PaymentLinksResourcePhoneNumberCollectionSchema,
  PaymentLinksResourceShippingAddressCollectionSchema,
  PaymentLinksResourceShippingOptionSchema,
  PaymentLinksResourceSubscriptionDataSchema,
  PaymentLinksResourceTaxIdCollectionSchema,
  PaymentLinksResourceTransferDataSchema,
  PaymentMethodSchema,
  PaymentMethodAcssDebitSchema,
  PaymentMethodAffirmSchema,
  PaymentMethodAfterpayClearpaySchema,
  PaymentMethodAuBecsDebitSchema,
  PaymentMethodBacsDebitSchema,
  PaymentMethodBancontactSchema,
  PaymentMethodBlikSchema,
  PaymentMethodBoletoSchema,
  PaymentMethodCardSchema,
  PaymentMethodCardChecksSchema,
  PaymentMethodCardGeneratedCardSchema,
  PaymentMethodCardPresentSchema,
  PaymentMethodCardWalletSchema,
  PaymentMethodCardWalletAmexExpressCheckoutSchema,
  PaymentMethodCardWalletApplePaySchema,
  PaymentMethodCardWalletGooglePaySchema,
  PaymentMethodCardWalletMasterpassSchema,
  PaymentMethodCardWalletSamsungPaySchema,
  PaymentMethodCardWalletVisaCheckoutSchema,
  PaymentMethodCustomerBalanceSchema,
  PaymentMethodDetailsSchema,
  PaymentMethodDetailsAchCreditTransferSchema,
  PaymentMethodDetailsAchDebitSchema,
  PaymentMethodDetailsAcssDebitSchema,
  PaymentMethodDetailsAffirmSchema,
  PaymentMethodDetailsAfterpayClearpaySchema,
  PaymentMethodDetailsAuBecsDebitSchema,
  PaymentMethodDetailsBacsDebitSchema,
  PaymentMethodDetailsBancontactSchema,
  PaymentMethodDetailsBlikSchema,
  PaymentMethodDetailsBoletoSchema,
  PaymentMethodDetailsCardSchema,
  PaymentMethodDetailsCardChecksSchema,
  PaymentMethodDetailsCardInstallmentsSchema,
  PaymentMethodDetailsCardInstallmentsPlanSchema,
  PaymentMethodDetailsCardPresentSchema,
  PaymentMethodDetailsCardPresentReceiptSchema,
  PaymentMethodDetailsCardWalletSchema,
  PaymentMethodDetailsCardWalletAmexExpressCheckoutSchema,
  PaymentMethodDetailsCardWalletApplePaySchema,
  PaymentMethodDetailsCardWalletGooglePaySchema,
  PaymentMethodDetailsCardWalletMasterpassSchema,
  PaymentMethodDetailsCardWalletSamsungPaySchema,
  PaymentMethodDetailsCardWalletVisaCheckoutSchema,
  PaymentMethodDetailsCustomerBalanceSchema,
  PaymentMethodDetailsEpsSchema,
  PaymentMethodDetailsFpxSchema,
  PaymentMethodDetailsGiropaySchema,
  PaymentMethodDetailsGrabpaySchema,
  PaymentMethodDetailsIdealSchema,
  PaymentMethodDetailsInteracPresentSchema,
  PaymentMethodDetailsInteracPresentReceiptSchema,
  PaymentMethodDetailsKlarnaSchema,
  PaymentMethodDetailsKonbiniSchema,
  PaymentMethodDetailsKonbiniStoreSchema,
  PaymentMethodDetailsLinkSchema,
  PaymentMethodDetailsMultibancoSchema,
  PaymentMethodDetailsOxxoSchema,
  PaymentMethodDetailsP24Schema,
  PaymentMethodDetailsPaynowSchema,
  PaymentMethodDetailsPixSchema,
  PaymentMethodDetailsPromptpaySchema,
  PaymentMethodDetailsSepaDebitSchema,
  PaymentMethodDetailsSofortSchema,
  PaymentMethodDetailsStripeAccountSchema,
  PaymentMethodDetailsUsBankAccountSchema,
  PaymentMethodDetailsWechatSchema,
  PaymentMethodDetailsWechatPaySchema,
  PaymentMethodEpsSchema,
  PaymentMethodFpxSchema,
  PaymentMethodGiropaySchema,
  PaymentMethodGrabpaySchema,
  PaymentMethodIdealSchema,
  PaymentMethodInteracPresentSchema,
  PaymentMethodKlarnaSchema,
  PaymentMethodKonbiniSchema,
  PaymentMethodLinkSchema,
  PaymentMethodOptionsAffirmSchema,
  PaymentMethodOptionsAfterpayClearpaySchema,
  PaymentMethodOptionsAlipaySchema,
  PaymentMethodOptionsBacsDebitSchema,
  PaymentMethodOptionsBancontactSchema,
  PaymentMethodOptionsBoletoSchema,
  PaymentMethodOptionsCardInstallmentsSchema,
  PaymentMethodOptionsCardMandateOptionsSchema,
  PaymentMethodOptionsCardPresentSchema,
  PaymentMethodOptionsCustomerBalanceSchema,
  PaymentMethodOptionsCustomerBalanceBankTransferSchema,
  PaymentMethodOptionsCustomerBalanceEuBankAccountSchema,
  PaymentMethodOptionsFpxSchema,
  PaymentMethodOptionsGiropaySchema,
  PaymentMethodOptionsGrabpaySchema,
  PaymentMethodOptionsIdealSchema,
  PaymentMethodOptionsInteracPresentSchema,
  PaymentMethodOptionsKlarnaSchema,
  PaymentMethodOptionsKonbiniSchema,
  PaymentMethodOptionsOxxoSchema,
  PaymentMethodOptionsP24Schema,
  PaymentMethodOptionsPaynowSchema,
  PaymentMethodOptionsPixSchema,
  PaymentMethodOptionsPromptpaySchema,
  PaymentMethodOptionsSofortSchema,
  PaymentMethodOptionsWechatPaySchema,
  PaymentMethodOxxoSchema,
  PaymentMethodP24Schema,
  PaymentMethodPaynowSchema,
  PaymentMethodPixSchema,
  PaymentMethodPromptpaySchema,
  PaymentMethodSepaDebitSchema,
  PaymentMethodSofortSchema,
  PaymentMethodUsBankAccountSchema,
  PaymentMethodWechatPaySchema,
  PaymentPagesCheckoutSessionAfterExpirationSchema,
  PaymentPagesCheckoutSessionAfterExpirationRecoverySchema,
  PaymentPagesCheckoutSessionAutomaticTaxSchema,
  PaymentPagesCheckoutSessionConsentSchema,
  PaymentPagesCheckoutSessionConsentCollectionSchema,
  PaymentPagesCheckoutSessionCustomFieldsSchema,
  PaymentPagesCheckoutSessionCustomFieldsDropdownSchema,
  PaymentPagesCheckoutSessionCustomFieldsLabelSchema,
  PaymentPagesCheckoutSessionCustomFieldsNumericSchema,
  PaymentPagesCheckoutSessionCustomFieldsOptionSchema,
  PaymentPagesCheckoutSessionCustomFieldsTextSchema,
  PaymentPagesCheckoutSessionCustomTextSchema,
  PaymentPagesCheckoutSessionCustomTextPositionSchema,
  PaymentPagesCheckoutSessionCustomerDetailsSchema,
  PaymentPagesCheckoutSessionInvoiceCreationSchema,
  PaymentPagesCheckoutSessionInvoiceSettingsSchema,
  PaymentPagesCheckoutSessionPhoneNumberCollectionSchema,
  PaymentPagesCheckoutSessionShippingAddressCollectionSchema,
  PaymentPagesCheckoutSessionShippingCostSchema,
  PaymentPagesCheckoutSessionShippingOptionSchema,
  PaymentPagesCheckoutSessionTaxIdSchema,
  PaymentPagesCheckoutSessionTaxIdCollectionSchema,
  PaymentPagesCheckoutSessionTotalDetailsSchema,
  PaymentPagesCheckoutSessionTotalDetailsResourceBreakdownSchema,
  PaymentSourceSchema,
  PayoutSchema,
  PeriodSchema,
  PersonSchema,
  PersonFutureRequirementsSchema,
  PersonRelationshipSchema,
  PersonRequirementsSchema,
  PlanSchema,
  PlanTierSchema,
  PlatformTaxFeeSchema,
  PortalBusinessProfileSchema,
  PortalCustomerUpdateSchema,
  PortalFeaturesSchema,
  PortalFlowsAfterCompletionHostedConfirmationSchema,
  PortalFlowsAfterCompletionRedirectSchema,
  PortalFlowsFlowSchema,
  PortalFlowsFlowAfterCompletionSchema,
  PortalFlowsFlowSubscriptionCancelSchema,
  PortalInvoiceListSchema,
  PortalLoginPageSchema,
  PortalPaymentMethodUpdateSchema,
  PortalSubscriptionCancelSchema,
  PortalSubscriptionCancellationReasonSchema,
  PortalSubscriptionPauseSchema,
  PortalSubscriptionUpdateSchema,
  PortalSubscriptionUpdateProductSchema,
  PriceSchema,
  PriceTierSchema,
  ProductSchema,
  PromotionCodeSchema,
  PromotionCodeCurrencyOptionSchema,
  PromotionCodesResourceRestrictionsSchema,
  QuoteSchema,
  QuotesResourceAutomaticTaxSchema,
  QuotesResourceComputedSchema,
  QuotesResourceFromQuoteSchema,
  QuotesResourceRecurringSchema,
  QuotesResourceStatusTransitionsSchema,
  QuotesResourceSubscriptionDataSubscriptionDataSchema,
  QuotesResourceTotalDetailsSchema,
  QuotesResourceTotalDetailsResourceBreakdownSchema,
  QuotesResourceTransferDataSchema,
  QuotesResourceUpfrontSchema,
  RadarEarlyFraudWarningSchema,
  RadarValueListSchema,
  RadarValueListItemSchema,
  RadarRadarOptionsSchema,
  RadarReviewResourceLocationSchema,
  RadarReviewResourceSessionSchema,
  ReceivedPaymentMethodDetailsFinancialAccountSchema,
  RecurringSchema,
  RefundSchema,
  RefundNextActionSchema,
  RefundNextActionDisplayDetailsSchema,
  ReportingReportRunSchema,
  ReportingReportTypeSchema,
  ReserveTransactionSchema,
  ReviewSchema,
  RuleSchema,
  ScheduledQueryRunSchema,
  SchedulesPhaseAutomaticTaxSchema,
  SecretServiceResourceScopeSchema,
  SepaDebitGeneratedFromSchema,
  SetupAttemptSchema,
  SetupAttemptPaymentMethodDetailsSchema,
  SetupAttemptPaymentMethodDetailsAcssDebitSchema,
  SetupAttemptPaymentMethodDetailsAuBecsDebitSchema,
  SetupAttemptPaymentMethodDetailsBacsDebitSchema,
  SetupAttemptPaymentMethodDetailsBancontactSchema,
  SetupAttemptPaymentMethodDetailsBlikSchema,
  SetupAttemptPaymentMethodDetailsBoletoSchema,
  SetupAttemptPaymentMethodDetailsCardSchema,
  SetupAttemptPaymentMethodDetailsCardPresentSchema,
  SetupAttemptPaymentMethodDetailsIdealSchema,
  SetupAttemptPaymentMethodDetailsKlarnaSchema,
  SetupAttemptPaymentMethodDetailsLinkSchema,
  SetupAttemptPaymentMethodDetailsSepaDebitSchema,
  SetupAttemptPaymentMethodDetailsSofortSchema,
  SetupAttemptPaymentMethodDetailsUsBankAccountSchema,
  SetupIntentSchema,
  SetupIntentNextActionSchema,
  SetupIntentNextActionRedirectToUrlSchema,
  SetupIntentNextActionVerifyWithMicrodepositsSchema,
  SetupIntentPaymentMethodOptionsSchema,
  SetupIntentPaymentMethodOptionsAcssDebitSchema,
  SetupIntentPaymentMethodOptionsBlikSchema,
  SetupIntentPaymentMethodOptionsCardSchema,
  SetupIntentPaymentMethodOptionsCardMandateOptionsSchema,
  SetupIntentPaymentMethodOptionsLinkSchema,
  SetupIntentPaymentMethodOptionsMandateOptionsAcssDebitSchema,
  SetupIntentPaymentMethodOptionsMandateOptionsBlikSchema,
  SetupIntentPaymentMethodOptionsMandateOptionsSepaDebitSchema,
  SetupIntentPaymentMethodOptionsSepaDebitSchema,
  SetupIntentPaymentMethodOptionsUsBankAccountSchema,
  SetupIntentTypeSpecificPaymentMethodOptionsClientSchema,
  ShippingSchema,
  ShippingRateSchema,
  ShippingRateCurrencyOptionSchema,
  ShippingRateDeliveryEstimateSchema,
  ShippingRateDeliveryEstimateBoundSchema,
  ShippingRateFixedAmountSchema,
  SigmaScheduledQueryRunErrorSchema,
  SourceSchema,
  SourceCodeVerificationFlowSchema,
  SourceMandateNotificationSchema,
  SourceMandateNotificationAcssDebitDataSchema,
  SourceMandateNotificationBacsDebitDataSchema,
  SourceMandateNotificationSepaDebitDataSchema,
  SourceOrderSchema,
  SourceOrderItemSchema,
  SourceOwnerSchema,
  SourceReceiverFlowSchema,
  SourceRedirectFlowSchema,
  SourceTransactionSchema,
  SourceTransactionAchCreditTransferDataSchema,
  SourceTransactionChfCreditTransferDataSchema,
  SourceTransactionGbpCreditTransferDataSchema,
  SourceTransactionPaperCheckDataSchema,
  SourceTransactionSepaCreditTransferDataSchema,
  SourceTypeAchCreditTransferSchema,
  SourceTypeAchDebitSchema,
  SourceTypeAcssDebitSchema,
  SourceTypeAlipaySchema,
  SourceTypeAuBecsDebitSchema,
  SourceTypeBancontactSchema,
  SourceTypeCardSchema,
  SourceTypeCardPresentSchema,
  SourceTypeEpsSchema,
  SourceTypeGiropaySchema,
  SourceTypeIdealSchema,
  SourceTypeKlarnaSchema,
  SourceTypeMultibancoSchema,
  SourceTypeP24Schema,
  SourceTypeSepaDebitSchema,
  SourceTypeSofortSchema,
  SourceTypeThreeDSecureSchema,
  SourceTypeWechatSchema,
  SubscriptionSchema,
  SubscriptionAutomaticTaxSchema,
  SubscriptionBillingThresholdsSchema,
  SubscriptionItemSchema,
  SubscriptionItemBillingThresholdsSchema,
  SubscriptionPaymentMethodOptionsCardSchema,
  SubscriptionPendingInvoiceItemIntervalSchema,
  SubscriptionScheduleSchema,
  SubscriptionScheduleAddInvoiceItemSchema,
  SubscriptionScheduleConfigurationItemSchema,
  SubscriptionScheduleCurrentPhaseSchema,
  SubscriptionSchedulePhaseConfigurationSchema,
  SubscriptionSchedulesResourceDefaultSettingsSchema,
  SubscriptionSchedulesResourceDefaultSettingsAutomaticTaxSchema,
  SubscriptionTransferDataSchema,
  SubscriptionsResourcePauseCollectionSchema,
  SubscriptionsResourcePaymentMethodOptionsSchema,
  SubscriptionsResourcePaymentSettingsSchema,
  SubscriptionsResourcePendingUpdateSchema,
  SubscriptionsTrialsResourceEndBehaviorSchema,
  SubscriptionsTrialsResourceTrialSettingsSchema,
  TaxCodeSchema,
  TaxDeductedAtSourceSchema,
  TaxIdSchema,
  TaxIdVerificationSchema,
  TaxRateSchema,
  TerminalConfigurationSchema,
  TerminalConnectionTokenSchema,
  TerminalLocationSchema,
  TerminalReaderSchema,
  TerminalConfigurationConfigurationResourceCurrencySpecificConfigSchema,
  TerminalConfigurationConfigurationResourceDeviceTypeSpecificConfigSchema,
  TerminalConfigurationConfigurationResourceTippingSchema,
  TerminalReaderReaderResourceCartSchema,
  TerminalReaderReaderResourceLineItemSchema,
  TerminalReaderReaderResourceProcessConfigSchema,
  TerminalReaderReaderResourceProcessPaymentIntentActionSchema,
  TerminalReaderReaderResourceProcessSetupIntentActionSchema,
  TerminalReaderReaderResourceReaderActionSchema,
  TerminalReaderReaderResourceRefundPaymentActionSchema,
  TerminalReaderReaderResourceSetReaderDisplayActionSchema,
  TerminalReaderReaderResourceTippingConfigSchema,
  TestHelpersTestClockSchema,
  ThreeDSecureDetailsSchema,
  ThreeDSecureUsageSchema,
  TokenSchema,
  TopupSchema,
  TransferSchema,
  TransferDataSchema,
  TransferReversalSchema,
  TransferScheduleSchema,
  TransformQuantitySchema,
  TransformUsageSchema,
  TreasuryCreditReversalSchema,
  TreasuryDebitReversalSchema,
  TreasuryFinancialAccountSchema,
  TreasuryFinancialAccountFeaturesSchema,
  TreasuryInboundTransferSchema,
  TreasuryOutboundPaymentSchema,
  TreasuryOutboundTransferSchema,
  TreasuryReceivedCreditSchema,
  TreasuryReceivedDebitSchema,
  TreasuryTransactionSchema,
  TreasuryTransactionEntrySchema,
  TreasuryFinancialAccountsResourceAbaRecordSchema,
  TreasuryFinancialAccountsResourceAchToggleSettingsSchema,
  TreasuryFinancialAccountsResourceBalanceSchema,
  TreasuryFinancialAccountsResourceClosedStatusDetailsSchema,
  TreasuryFinancialAccountsResourceFinancialAddressSchema,
  TreasuryFinancialAccountsResourceFinancialAddressesFeaturesSchema,
  TreasuryFinancialAccountsResourceInboundTransfersSchema,
  TreasuryFinancialAccountsResourceOutboundPaymentsSchema,
  TreasuryFinancialAccountsResourceOutboundTransfersSchema,
  TreasuryFinancialAccountsResourcePlatformRestrictionsSchema,
  TreasuryFinancialAccountsResourceStatusDetailsSchema,
  TreasuryFinancialAccountsResourceToggleSettingsSchema,
  TreasuryFinancialAccountsResourceTogglesSettingStatusDetailsSchema,
  TreasuryInboundTransfersResourceFailureDetailsSchema,
  TreasuryInboundTransfersResourceInboundTransferResourceLinkedFlowsSchema,
  TreasuryInboundTransfersResourceInboundTransferResourceStatusTransitionsSchema,
  TreasuryOutboundPaymentsResourceOutboundPaymentResourceEndUserDetailsSchema,
  TreasuryOutboundPaymentsResourceOutboundPaymentResourceStatusTransitionsSchema,
  TreasuryOutboundPaymentsResourceReturnedStatusSchema,
  TreasuryOutboundTransfersResourceReturnedDetailsSchema,
  TreasuryOutboundTransfersResourceStatusTransitionsSchema,
  TreasuryReceivedCreditsResourceLinkedFlowsSchema,
  TreasuryReceivedCreditsResourceReversalDetailsSchema,
  TreasuryReceivedCreditsResourceSourceFlowsDetailsSchema,
  TreasuryReceivedCreditsResourceStatusTransitionsSchema,
  TreasuryReceivedDebitsResourceDebitReversalLinkedFlowsSchema,
  TreasuryReceivedDebitsResourceLinkedFlowsSchema,
  TreasuryReceivedDebitsResourceReversalDetailsSchema,
  TreasuryReceivedDebitsResourceStatusTransitionsSchema,
  TreasurySharedResourceBillingDetailsSchema,
  TreasurySharedResourceInitiatingPaymentMethodDetailsInitiatingPaymentMethodDetailsSchema,
  TreasurySharedResourceInitiatingPaymentMethodDetailsUsBankAccountSchema,
  TreasuryTransactionsResourceAbstractTransactionResourceStatusTransitionsSchema,
  TreasuryTransactionsResourceBalanceImpactSchema,
  TreasuryTransactionsResourceFlowDetailsSchema,
  UsBankAccountNetworksSchema,
  UsageRecordSchema,
  UsageRecordSummarySchema,
  VerificationSessionRedactionSchema,
  WebhookEndpointSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Account: AccountSchema,
    AccountBacsDebitPaymentsSettings: AccountBacsDebitPaymentsSettingsSchema,
    AccountBrandingSettings: AccountBrandingSettingsSchema,
    AccountBusinessProfile: AccountBusinessProfileSchema,
    AccountCapabilities: AccountCapabilitiesSchema,
    AccountCapabilityFutureRequirements: AccountCapabilityFutureRequirementsSchema,
    AccountCapabilityRequirements: AccountCapabilityRequirementsSchema,
    AccountCardIssuingSettings: AccountCardIssuingSettingsSchema,
    AccountCardPaymentsSettings: AccountCardPaymentsSettingsSchema,
    AccountDashboardSettings: AccountDashboardSettingsSchema,
    AccountDeclineChargeOn: AccountDeclineChargeOnSchema,
    AccountFutureRequirements: AccountFutureRequirementsSchema,
    AccountLink: AccountLinkSchema,
    AccountPaymentsSettings: AccountPaymentsSettingsSchema,
    AccountPayoutSettings: AccountPayoutSettingsSchema,
    AccountRequirements: AccountRequirementsSchema,
    AccountRequirementsAlternative: AccountRequirementsAlternativeSchema,
    AccountRequirementsError: AccountRequirementsErrorSchema,
    AccountSepaDebitPaymentsSettings: AccountSepaDebitPaymentsSettingsSchema,
    AccountSettings: AccountSettingsSchema,
    AccountTermsOfService: AccountTermsOfServiceSchema,
    AccountTosAcceptance: AccountTosAcceptanceSchema,
    AccountTreasurySettings: AccountTreasurySettingsSchema,
    AccountUnificationAccountController: AccountUnificationAccountControllerSchema,
    Address: AddressSchema,
    ApiErrors: ApiErrorsSchema,
    ApplePayDomain: ApplePayDomainSchema,
    Application: ApplicationSchema,
    ApplicationFee: ApplicationFeeSchema,
    AppsSecret: AppsSecretSchema,
    AutomaticTax: AutomaticTaxSchema,
    Balance: BalanceSchema,
    BalanceAmount: BalanceAmountSchema,
    BalanceAmountBySourceType: BalanceAmountBySourceTypeSchema,
    BalanceDetail: BalanceDetailSchema,
    BalanceTransaction: BalanceTransactionSchema,
    BankAccount: BankAccountSchema,
    BankConnectionsResourceAccountholder: BankConnectionsResourceAccountholderSchema,
    BankConnectionsResourceBalance: BankConnectionsResourceBalanceSchema,
    BankConnectionsResourceBalanceApiResourceCashBalance:
      BankConnectionsResourceBalanceApiResourceCashBalanceSchema,
    BankConnectionsResourceBalanceApiResourceCreditBalance:
      BankConnectionsResourceBalanceApiResourceCreditBalanceSchema,
    BankConnectionsResourceBalanceRefresh: BankConnectionsResourceBalanceRefreshSchema,
    BankConnectionsResourceLinkAccountSessionFilters:
      BankConnectionsResourceLinkAccountSessionFiltersSchema,
    BankConnectionsResourceOwnershipRefresh: BankConnectionsResourceOwnershipRefreshSchema,
    BillingDetails: BillingDetailsSchema,
    BillingPortalConfiguration: BillingPortalConfigurationSchema,
    BillingPortalSession: BillingPortalSessionSchema,
    CancellationDetails: CancellationDetailsSchema,
    Capability: CapabilitySchema,
    Card: CardSchema,
    CardGeneratedFromPaymentMethodDetails: CardGeneratedFromPaymentMethodDetailsSchema,
    CardIssuingAccountTermsOfService: CardIssuingAccountTermsOfServiceSchema,
    CardMandatePaymentMethodDetails: CardMandatePaymentMethodDetailsSchema,
    CashBalance: CashBalanceSchema,
    Charge: ChargeSchema,
    ChargeFraudDetails: ChargeFraudDetailsSchema,
    ChargeOutcome: ChargeOutcomeSchema,
    ChargeTransferData: ChargeTransferDataSchema,
    CheckoutSession: CheckoutSessionSchema,
    CheckoutAcssDebitMandateOptions: CheckoutAcssDebitMandateOptionsSchema,
    CheckoutAcssDebitPaymentMethodOptions: CheckoutAcssDebitPaymentMethodOptionsSchema,
    CheckoutAffirmPaymentMethodOptions: CheckoutAffirmPaymentMethodOptionsSchema,
    CheckoutAfterpayClearpayPaymentMethodOptions:
      CheckoutAfterpayClearpayPaymentMethodOptionsSchema,
    CheckoutAlipayPaymentMethodOptions: CheckoutAlipayPaymentMethodOptionsSchema,
    CheckoutAuBecsDebitPaymentMethodOptions: CheckoutAuBecsDebitPaymentMethodOptionsSchema,
    CheckoutBacsDebitPaymentMethodOptions: CheckoutBacsDebitPaymentMethodOptionsSchema,
    CheckoutBancontactPaymentMethodOptions: CheckoutBancontactPaymentMethodOptionsSchema,
    CheckoutBoletoPaymentMethodOptions: CheckoutBoletoPaymentMethodOptionsSchema,
    CheckoutCardInstallmentsOptions: CheckoutCardInstallmentsOptionsSchema,
    CheckoutCardPaymentMethodOptions: CheckoutCardPaymentMethodOptionsSchema,
    CheckoutCustomerBalanceBankTransferPaymentMethodOptions:
      CheckoutCustomerBalanceBankTransferPaymentMethodOptionsSchema,
    CheckoutCustomerBalancePaymentMethodOptions: CheckoutCustomerBalancePaymentMethodOptionsSchema,
    CheckoutEpsPaymentMethodOptions: CheckoutEpsPaymentMethodOptionsSchema,
    CheckoutFpxPaymentMethodOptions: CheckoutFpxPaymentMethodOptionsSchema,
    CheckoutGiropayPaymentMethodOptions: CheckoutGiropayPaymentMethodOptionsSchema,
    CheckoutGrabPayPaymentMethodOptions: CheckoutGrabPayPaymentMethodOptionsSchema,
    CheckoutIdealPaymentMethodOptions: CheckoutIdealPaymentMethodOptionsSchema,
    CheckoutKlarnaPaymentMethodOptions: CheckoutKlarnaPaymentMethodOptionsSchema,
    CheckoutKonbiniPaymentMethodOptions: CheckoutKonbiniPaymentMethodOptionsSchema,
    CheckoutOxxoPaymentMethodOptions: CheckoutOxxoPaymentMethodOptionsSchema,
    CheckoutP24PaymentMethodOptions: CheckoutP24PaymentMethodOptionsSchema,
    CheckoutPaynowPaymentMethodOptions: CheckoutPaynowPaymentMethodOptionsSchema,
    CheckoutPixPaymentMethodOptions: CheckoutPixPaymentMethodOptionsSchema,
    CheckoutSepaDebitPaymentMethodOptions: CheckoutSepaDebitPaymentMethodOptionsSchema,
    CheckoutSessionPaymentMethodOptions: CheckoutSessionPaymentMethodOptionsSchema,
    CheckoutSofortPaymentMethodOptions: CheckoutSofortPaymentMethodOptionsSchema,
    CheckoutUsBankAccountPaymentMethodOptions: CheckoutUsBankAccountPaymentMethodOptionsSchema,
    ConnectCollectionTransfer: ConnectCollectionTransferSchema,
    CountrySpec: CountrySpecSchema,
    CountrySpecVerificationFieldDetails: CountrySpecVerificationFieldDetailsSchema,
    CountrySpecVerificationFields: CountrySpecVerificationFieldsSchema,
    Coupon: CouponSchema,
    CouponAppliesTo: CouponAppliesToSchema,
    CouponCurrencyOption: CouponCurrencyOptionSchema,
    CreditNote: CreditNoteSchema,
    CreditNoteLineItem: CreditNoteLineItemSchema,
    CreditNoteTaxAmount: CreditNoteTaxAmountSchema,
    CurrencyOption: CurrencyOptionSchema,
    CustomUnitAmount: CustomUnitAmountSchema,
    Customer: CustomerSchema,
    CustomerAcceptance: CustomerAcceptanceSchema,
    CustomerBalanceCustomerBalanceSettings: CustomerBalanceCustomerBalanceSettingsSchema,
    CustomerBalanceResourceCashBalanceTransactionResourceAppliedToPaymentTransaction:
      CustomerBalanceResourceCashBalanceTransactionResourceAppliedToPaymentTransactionSchema,
    CustomerBalanceResourceCashBalanceTransactionResourceFundedTransaction:
      CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionSchema,
    CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransfer:
      CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransferSchema,
    CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransferResourceEuBankTransfer:
      CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransferResourceEuBankTransferSchema,
    CustomerBalanceResourceCashBalanceTransactionResourceRefundedFromPaymentTransaction:
      CustomerBalanceResourceCashBalanceTransactionResourceRefundedFromPaymentTransactionSchema,
    CustomerBalanceResourceCashBalanceTransactionResourceUnappliedFromPaymentTransaction:
      CustomerBalanceResourceCashBalanceTransactionResourceUnappliedFromPaymentTransactionSchema,
    CustomerBalanceTransaction: CustomerBalanceTransactionSchema,
    CustomerCashBalanceTransaction: CustomerCashBalanceTransactionSchema,
    CustomerTax: CustomerTaxSchema,
    CustomerTaxLocation: CustomerTaxLocationSchema,
    DeletedAccount: DeletedAccountSchema,
    DeletedApplePayDomain: DeletedApplePayDomainSchema,
    DeletedApplication: DeletedApplicationSchema,
    DeletedBankAccount: DeletedBankAccountSchema,
    DeletedCard: DeletedCardSchema,
    DeletedCoupon: DeletedCouponSchema,
    DeletedCustomer: DeletedCustomerSchema,
    DeletedDiscount: DeletedDiscountSchema,
    DeletedExternalAccount: DeletedExternalAccountSchema,
    DeletedInvoice: DeletedInvoiceSchema,
    DeletedInvoiceitem: DeletedInvoiceitemSchema,
    DeletedPaymentSource: DeletedPaymentSourceSchema,
    DeletedPerson: DeletedPersonSchema,
    DeletedPlan: DeletedPlanSchema,
    DeletedPrice: DeletedPriceSchema,
    DeletedProduct: DeletedProductSchema,
    DeletedRadarValueList: DeletedRadarValueListSchema,
    DeletedRadarValueListItem: DeletedRadarValueListItemSchema,
    DeletedSubscriptionItem: DeletedSubscriptionItemSchema,
    DeletedTaxId: DeletedTaxIdSchema,
    DeletedTerminalConfiguration: DeletedTerminalConfigurationSchema,
    DeletedTerminalLocation: DeletedTerminalLocationSchema,
    DeletedTerminalReader: DeletedTerminalReaderSchema,
    DeletedTestHelpersTestClock: DeletedTestHelpersTestClockSchema,
    DeletedWebhookEndpoint: DeletedWebhookEndpointSchema,
    Discount: DiscountSchema,
    DiscountsResourceDiscountAmount: DiscountsResourceDiscountAmountSchema,
    Dispute: DisputeSchema,
    DisputeEvidence: DisputeEvidenceSchema,
    DisputeEvidenceDetails: DisputeEvidenceDetailsSchema,
    EmailSent: EmailSentSchema,
    EphemeralKey: EphemeralKeySchema,
    Error: ErrorSchema,
    Event: EventSchema,
    ExchangeRate: ExchangeRateSchema,
    ExternalAccount: ExternalAccountSchema,
    Fee: FeeSchema,
    FeeRefund: FeeRefundSchema,
    File: FileSchema,
    FileLink: FileLinkSchema,
    FinancialConnectionsAccount: FinancialConnectionsAccountSchema,
    FinancialConnectionsAccountOwner: FinancialConnectionsAccountOwnerSchema,
    FinancialConnectionsAccountOwnership: FinancialConnectionsAccountOwnershipSchema,
    FinancialConnectionsSession: FinancialConnectionsSessionSchema,
    FinancialReportingFinanceReportRunRunParameters:
      FinancialReportingFinanceReportRunRunParametersSchema,
    FundingInstructions: FundingInstructionsSchema,
    FundingInstructionsBankTransfer: FundingInstructionsBankTransferSchema,
    FundingInstructionsBankTransferFinancialAddress:
      FundingInstructionsBankTransferFinancialAddressSchema,
    FundingInstructionsBankTransferIbanRecord: FundingInstructionsBankTransferIbanRecordSchema,
    FundingInstructionsBankTransferSortCodeRecord:
      FundingInstructionsBankTransferSortCodeRecordSchema,
    FundingInstructionsBankTransferSpeiRecord: FundingInstructionsBankTransferSpeiRecordSchema,
    FundingInstructionsBankTransferZenginRecord: FundingInstructionsBankTransferZenginRecordSchema,
    GelatoDataDocumentReportDateOfBirth: GelatoDataDocumentReportDateOfBirthSchema,
    GelatoDataDocumentReportExpirationDate: GelatoDataDocumentReportExpirationDateSchema,
    GelatoDataDocumentReportIssuedDate: GelatoDataDocumentReportIssuedDateSchema,
    GelatoDataIdNumberReportDate: GelatoDataIdNumberReportDateSchema,
    GelatoDataVerifiedOutputsDate: GelatoDataVerifiedOutputsDateSchema,
    GelatoDocumentReport: GelatoDocumentReportSchema,
    GelatoDocumentReportError: GelatoDocumentReportErrorSchema,
    GelatoIdNumberReport: GelatoIdNumberReportSchema,
    GelatoIdNumberReportError: GelatoIdNumberReportErrorSchema,
    GelatoReportDocumentOptions: GelatoReportDocumentOptionsSchema,
    GelatoReportIdNumberOptions: GelatoReportIdNumberOptionsSchema,
    GelatoSelfieReport: GelatoSelfieReportSchema,
    GelatoSelfieReportError: GelatoSelfieReportErrorSchema,
    GelatoSessionDocumentOptions: GelatoSessionDocumentOptionsSchema,
    GelatoSessionIdNumberOptions: GelatoSessionIdNumberOptionsSchema,
    GelatoSessionLastError: GelatoSessionLastErrorSchema,
    GelatoVerificationReportOptions: GelatoVerificationReportOptionsSchema,
    GelatoVerificationSessionOptions: GelatoVerificationSessionOptionsSchema,
    GelatoVerifiedOutputs: GelatoVerifiedOutputsSchema,
    IdentityVerificationReport: IdentityVerificationReportSchema,
    IdentityVerificationSession: IdentityVerificationSessionSchema,
    InboundTransfers: InboundTransfersSchema,
    InboundTransfersPaymentMethodDetailsUsBankAccount:
      InboundTransfersPaymentMethodDetailsUsBankAccountSchema,
    Invoice: InvoiceSchema,
    InvoiceInstallmentsCard: InvoiceInstallmentsCardSchema,
    InvoiceItemThresholdReason: InvoiceItemThresholdReasonSchema,
    InvoiceLineItemPeriod: InvoiceLineItemPeriodSchema,
    InvoiceMandateOptionsCard: InvoiceMandateOptionsCardSchema,
    InvoicePaymentMethodOptionsAcssDebit: InvoicePaymentMethodOptionsAcssDebitSchema,
    InvoicePaymentMethodOptionsAcssDebitMandateOptions:
      InvoicePaymentMethodOptionsAcssDebitMandateOptionsSchema,
    InvoicePaymentMethodOptionsBancontact: InvoicePaymentMethodOptionsBancontactSchema,
    InvoicePaymentMethodOptionsCard: InvoicePaymentMethodOptionsCardSchema,
    InvoicePaymentMethodOptionsCustomerBalance: InvoicePaymentMethodOptionsCustomerBalanceSchema,
    InvoicePaymentMethodOptionsCustomerBalanceBankTransfer:
      InvoicePaymentMethodOptionsCustomerBalanceBankTransferSchema,
    InvoicePaymentMethodOptionsCustomerBalanceBankTransferEuBankTransfer:
      InvoicePaymentMethodOptionsCustomerBalanceBankTransferEuBankTransferSchema,
    InvoicePaymentMethodOptionsKonbini: InvoicePaymentMethodOptionsKonbiniSchema,
    InvoicePaymentMethodOptionsUsBankAccount: InvoicePaymentMethodOptionsUsBankAccountSchema,
    InvoicePaymentMethodOptionsUsBankAccountLinkedAccountOptions:
      InvoicePaymentMethodOptionsUsBankAccountLinkedAccountOptionsSchema,
    InvoiceSettingCustomField: InvoiceSettingCustomFieldSchema,
    InvoiceSettingCustomerSetting: InvoiceSettingCustomerSettingSchema,
    InvoiceSettingQuoteSetting: InvoiceSettingQuoteSettingSchema,
    InvoiceSettingRenderingOptions: InvoiceSettingRenderingOptionsSchema,
    InvoiceSettingSubscriptionScheduleSetting: InvoiceSettingSubscriptionScheduleSettingSchema,
    InvoiceTaxAmount: InvoiceTaxAmountSchema,
    InvoiceThresholdReason: InvoiceThresholdReasonSchema,
    InvoiceTransferData: InvoiceTransferDataSchema,
    Invoiceitem: InvoiceitemSchema,
    InvoicesFromInvoice: InvoicesFromInvoiceSchema,
    InvoicesLineItemsCreditedItems: InvoicesLineItemsCreditedItemsSchema,
    InvoicesLineItemsProrationDetails: InvoicesLineItemsProrationDetailsSchema,
    InvoicesPaymentMethodOptions: InvoicesPaymentMethodOptionsSchema,
    InvoicesPaymentSettings: InvoicesPaymentSettingsSchema,
    InvoicesResourceInvoiceTaxId: InvoicesResourceInvoiceTaxIdSchema,
    InvoicesShippingCost: InvoicesShippingCostSchema,
    InvoicesStatusTransitions: InvoicesStatusTransitionsSchema,
    IssuingAuthorization: IssuingAuthorizationSchema,
    IssuingCard: IssuingCardSchema,
    IssuingCardholder: IssuingCardholderSchema,
    IssuingDispute: IssuingDisputeSchema,
    IssuingSettlement: IssuingSettlementSchema,
    IssuingTransaction: IssuingTransactionSchema,
    IssuingAuthorizationAmountDetails: IssuingAuthorizationAmountDetailsSchema,
    IssuingAuthorizationMerchantData: IssuingAuthorizationMerchantDataSchema,
    IssuingAuthorizationNetworkData: IssuingAuthorizationNetworkDataSchema,
    IssuingAuthorizationPendingRequest: IssuingAuthorizationPendingRequestSchema,
    IssuingAuthorizationRequest: IssuingAuthorizationRequestSchema,
    IssuingAuthorizationTreasury: IssuingAuthorizationTreasurySchema,
    IssuingAuthorizationVerificationData: IssuingAuthorizationVerificationDataSchema,
    IssuingCardApplePay: IssuingCardApplePaySchema,
    IssuingCardAuthorizationControls: IssuingCardAuthorizationControlsSchema,
    IssuingCardGooglePay: IssuingCardGooglePaySchema,
    IssuingCardShipping: IssuingCardShippingSchema,
    IssuingCardShippingCustoms: IssuingCardShippingCustomsSchema,
    IssuingCardSpendingLimit: IssuingCardSpendingLimitSchema,
    IssuingCardWallets: IssuingCardWalletsSchema,
    IssuingCardholderAddress: IssuingCardholderAddressSchema,
    IssuingCardholderAuthorizationControls: IssuingCardholderAuthorizationControlsSchema,
    IssuingCardholderCardIssuing: IssuingCardholderCardIssuingSchema,
    IssuingCardholderCompany: IssuingCardholderCompanySchema,
    IssuingCardholderIdDocument: IssuingCardholderIdDocumentSchema,
    IssuingCardholderIndividual: IssuingCardholderIndividualSchema,
    IssuingCardholderIndividualDob: IssuingCardholderIndividualDobSchema,
    IssuingCardholderRequirements: IssuingCardholderRequirementsSchema,
    IssuingCardholderSpendingLimit: IssuingCardholderSpendingLimitSchema,
    IssuingCardholderUserTermsAcceptance: IssuingCardholderUserTermsAcceptanceSchema,
    IssuingCardholderVerification: IssuingCardholderVerificationSchema,
    IssuingDisputeCanceledEvidence: IssuingDisputeCanceledEvidenceSchema,
    IssuingDisputeDuplicateEvidence: IssuingDisputeDuplicateEvidenceSchema,
    IssuingDisputeEvidence: IssuingDisputeEvidenceSchema,
    IssuingDisputeFraudulentEvidence: IssuingDisputeFraudulentEvidenceSchema,
    IssuingDisputeMerchandiseNotAsDescribedEvidence:
      IssuingDisputeMerchandiseNotAsDescribedEvidenceSchema,
    IssuingDisputeNotReceivedEvidence: IssuingDisputeNotReceivedEvidenceSchema,
    IssuingDisputeOtherEvidence: IssuingDisputeOtherEvidenceSchema,
    IssuingDisputeServiceNotAsDescribedEvidence: IssuingDisputeServiceNotAsDescribedEvidenceSchema,
    IssuingDisputeTreasury: IssuingDisputeTreasurySchema,
    IssuingTransactionAmountDetails: IssuingTransactionAmountDetailsSchema,
    IssuingTransactionFlightData: IssuingTransactionFlightDataSchema,
    IssuingTransactionFlightDataLeg: IssuingTransactionFlightDataLegSchema,
    IssuingTransactionFuelData: IssuingTransactionFuelDataSchema,
    IssuingTransactionLodgingData: IssuingTransactionLodgingDataSchema,
    IssuingTransactionPurchaseDetails: IssuingTransactionPurchaseDetailsSchema,
    IssuingTransactionReceiptData: IssuingTransactionReceiptDataSchema,
    IssuingTransactionTreasury: IssuingTransactionTreasurySchema,
    Item: ItemSchema,
    LegalEntityCompany: LegalEntityCompanySchema,
    LegalEntityCompanyVerification: LegalEntityCompanyVerificationSchema,
    LegalEntityCompanyVerificationDocument: LegalEntityCompanyVerificationDocumentSchema,
    LegalEntityDob: LegalEntityDobSchema,
    LegalEntityJapanAddress: LegalEntityJapanAddressSchema,
    LegalEntityPersonVerification: LegalEntityPersonVerificationSchema,
    LegalEntityPersonVerificationDocument: LegalEntityPersonVerificationDocumentSchema,
    LegalEntityUboDeclaration: LegalEntityUboDeclarationSchema,
    LineItem: LineItemSchema,
    LineItemsDiscountAmount: LineItemsDiscountAmountSchema,
    LineItemsTaxAmount: LineItemsTaxAmountSchema,
    LinkedAccountOptionsUsBankAccount: LinkedAccountOptionsUsBankAccountSchema,
    LoginLink: LoginLinkSchema,
    Mandate: MandateSchema,
    MandateAcssDebit: MandateAcssDebitSchema,
    MandateAuBecsDebit: MandateAuBecsDebitSchema,
    MandateBacsDebit: MandateBacsDebitSchema,
    MandateBlik: MandateBlikSchema,
    MandateLink: MandateLinkSchema,
    MandateMultiUse: MandateMultiUseSchema,
    MandateOptionsOffSessionDetailsBlik: MandateOptionsOffSessionDetailsBlikSchema,
    MandatePaymentMethodDetails: MandatePaymentMethodDetailsSchema,
    MandateSepaDebit: MandateSepaDebitSchema,
    MandateSingleUse: MandateSingleUseSchema,
    MandateUsBankAccount: MandateUsBankAccountSchema,
    Networks: NetworksSchema,
    NotificationEventData: NotificationEventDataSchema,
    NotificationEventRequest: NotificationEventRequestSchema,
    OfflineAcceptance: OfflineAcceptanceSchema,
    OnlineAcceptance: OnlineAcceptanceSchema,
    OutboundPaymentsPaymentMethodDetails: OutboundPaymentsPaymentMethodDetailsSchema,
    OutboundPaymentsPaymentMethodDetailsFinancialAccount:
      OutboundPaymentsPaymentMethodDetailsFinancialAccountSchema,
    OutboundPaymentsPaymentMethodDetailsUsBankAccount:
      OutboundPaymentsPaymentMethodDetailsUsBankAccountSchema,
    OutboundTransfersPaymentMethodDetails: OutboundTransfersPaymentMethodDetailsSchema,
    OutboundTransfersPaymentMethodDetailsUsBankAccount:
      OutboundTransfersPaymentMethodDetailsUsBankAccountSchema,
    PackageDimensions: PackageDimensionsSchema,
    PaymentFlowsAmountDetails: PaymentFlowsAmountDetailsSchema,
    PaymentFlowsAmountDetailsResourceTip: PaymentFlowsAmountDetailsResourceTipSchema,
    PaymentFlowsAutomaticPaymentMethodsPaymentIntent:
      PaymentFlowsAutomaticPaymentMethodsPaymentIntentSchema,
    PaymentFlowsInstallmentOptions: PaymentFlowsInstallmentOptionsSchema,
    PaymentFlowsPrivatePaymentMethodsAlipay: PaymentFlowsPrivatePaymentMethodsAlipaySchema,
    PaymentFlowsPrivatePaymentMethodsAlipayDetails:
      PaymentFlowsPrivatePaymentMethodsAlipayDetailsSchema,
    PaymentFlowsPrivatePaymentMethodsKlarnaDob: PaymentFlowsPrivatePaymentMethodsKlarnaDobSchema,
    PaymentIntent: PaymentIntentSchema,
    PaymentIntentCardProcessing: PaymentIntentCardProcessingSchema,
    PaymentIntentNextAction: PaymentIntentNextActionSchema,
    PaymentIntentNextActionAlipayHandleRedirect: PaymentIntentNextActionAlipayHandleRedirectSchema,
    PaymentIntentNextActionBoleto: PaymentIntentNextActionBoletoSchema,
    PaymentIntentNextActionCardAwaitNotification:
      PaymentIntentNextActionCardAwaitNotificationSchema,
    PaymentIntentNextActionDisplayBankTransferInstructions:
      PaymentIntentNextActionDisplayBankTransferInstructionsSchema,
    PaymentIntentNextActionDisplayOxxoDetails: PaymentIntentNextActionDisplayOxxoDetailsSchema,
    PaymentIntentNextActionKonbini: PaymentIntentNextActionKonbiniSchema,
    PaymentIntentNextActionKonbiniFamilymart: PaymentIntentNextActionKonbiniFamilymartSchema,
    PaymentIntentNextActionKonbiniLawson: PaymentIntentNextActionKonbiniLawsonSchema,
    PaymentIntentNextActionKonbiniMinistop: PaymentIntentNextActionKonbiniMinistopSchema,
    PaymentIntentNextActionKonbiniSeicomart: PaymentIntentNextActionKonbiniSeicomartSchema,
    PaymentIntentNextActionKonbiniStores: PaymentIntentNextActionKonbiniStoresSchema,
    PaymentIntentNextActionPaynowDisplayQrCode: PaymentIntentNextActionPaynowDisplayQrCodeSchema,
    PaymentIntentNextActionPixDisplayQrCode: PaymentIntentNextActionPixDisplayQrCodeSchema,
    PaymentIntentNextActionPromptpayDisplayQrCode:
      PaymentIntentNextActionPromptpayDisplayQrCodeSchema,
    PaymentIntentNextActionRedirectToUrl: PaymentIntentNextActionRedirectToUrlSchema,
    PaymentIntentNextActionVerifyWithMicrodeposits:
      PaymentIntentNextActionVerifyWithMicrodepositsSchema,
    PaymentIntentNextActionWechatPayDisplayQrCode:
      PaymentIntentNextActionWechatPayDisplayQrCodeSchema,
    PaymentIntentNextActionWechatPayRedirectToAndroidApp:
      PaymentIntentNextActionWechatPayRedirectToAndroidAppSchema,
    PaymentIntentNextActionWechatPayRedirectToIosApp:
      PaymentIntentNextActionWechatPayRedirectToIosAppSchema,
    PaymentIntentPaymentMethodOptions: PaymentIntentPaymentMethodOptionsSchema,
    PaymentIntentPaymentMethodOptionsAcssDebit: PaymentIntentPaymentMethodOptionsAcssDebitSchema,
    PaymentIntentPaymentMethodOptionsAuBecsDebit:
      PaymentIntentPaymentMethodOptionsAuBecsDebitSchema,
    PaymentIntentPaymentMethodOptionsBlik: PaymentIntentPaymentMethodOptionsBlikSchema,
    PaymentIntentPaymentMethodOptionsCard: PaymentIntentPaymentMethodOptionsCardSchema,
    PaymentIntentPaymentMethodOptionsEps: PaymentIntentPaymentMethodOptionsEpsSchema,
    PaymentIntentPaymentMethodOptionsLink: PaymentIntentPaymentMethodOptionsLinkSchema,
    PaymentIntentPaymentMethodOptionsMandateOptionsAcssDebit:
      PaymentIntentPaymentMethodOptionsMandateOptionsAcssDebitSchema,
    PaymentIntentPaymentMethodOptionsMandateOptionsSepaDebit:
      PaymentIntentPaymentMethodOptionsMandateOptionsSepaDebitSchema,
    PaymentIntentPaymentMethodOptionsSepaDebit: PaymentIntentPaymentMethodOptionsSepaDebitSchema,
    PaymentIntentPaymentMethodOptionsUsBankAccount:
      PaymentIntentPaymentMethodOptionsUsBankAccountSchema,
    PaymentIntentProcessing: PaymentIntentProcessingSchema,
    PaymentIntentProcessingCustomerNotification: PaymentIntentProcessingCustomerNotificationSchema,
    PaymentIntentTypeSpecificPaymentMethodOptionsClient:
      PaymentIntentTypeSpecificPaymentMethodOptionsClientSchema,
    PaymentLink: PaymentLinkSchema,
    PaymentLinksResourceAfterCompletion: PaymentLinksResourceAfterCompletionSchema,
    PaymentLinksResourceAutomaticTax: PaymentLinksResourceAutomaticTaxSchema,
    PaymentLinksResourceCompletionBehaviorConfirmationPage:
      PaymentLinksResourceCompletionBehaviorConfirmationPageSchema,
    PaymentLinksResourceCompletionBehaviorRedirect:
      PaymentLinksResourceCompletionBehaviorRedirectSchema,
    PaymentLinksResourceConsentCollection: PaymentLinksResourceConsentCollectionSchema,
    PaymentLinksResourceCustomFields: PaymentLinksResourceCustomFieldsSchema,
    PaymentLinksResourceCustomFieldsDropdown: PaymentLinksResourceCustomFieldsDropdownSchema,
    PaymentLinksResourceCustomFieldsDropdownOption:
      PaymentLinksResourceCustomFieldsDropdownOptionSchema,
    PaymentLinksResourceCustomFieldsLabel: PaymentLinksResourceCustomFieldsLabelSchema,
    PaymentLinksResourceCustomText: PaymentLinksResourceCustomTextSchema,
    PaymentLinksResourceCustomTextPosition: PaymentLinksResourceCustomTextPositionSchema,
    PaymentLinksResourceInvoiceCreation: PaymentLinksResourceInvoiceCreationSchema,
    PaymentLinksResourceInvoiceSettings: PaymentLinksResourceInvoiceSettingsSchema,
    PaymentLinksResourcePaymentIntentData: PaymentLinksResourcePaymentIntentDataSchema,
    PaymentLinksResourcePhoneNumberCollection: PaymentLinksResourcePhoneNumberCollectionSchema,
    PaymentLinksResourceShippingAddressCollection:
      PaymentLinksResourceShippingAddressCollectionSchema,
    PaymentLinksResourceShippingOption: PaymentLinksResourceShippingOptionSchema,
    PaymentLinksResourceSubscriptionData: PaymentLinksResourceSubscriptionDataSchema,
    PaymentLinksResourceTaxIdCollection: PaymentLinksResourceTaxIdCollectionSchema,
    PaymentLinksResourceTransferData: PaymentLinksResourceTransferDataSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentMethodAcssDebit: PaymentMethodAcssDebitSchema,
    PaymentMethodAffirm: PaymentMethodAffirmSchema,
    PaymentMethodAfterpayClearpay: PaymentMethodAfterpayClearpaySchema,
    PaymentMethodAuBecsDebit: PaymentMethodAuBecsDebitSchema,
    PaymentMethodBacsDebit: PaymentMethodBacsDebitSchema,
    PaymentMethodBancontact: PaymentMethodBancontactSchema,
    PaymentMethodBlik: PaymentMethodBlikSchema,
    PaymentMethodBoleto: PaymentMethodBoletoSchema,
    PaymentMethodCard: PaymentMethodCardSchema,
    PaymentMethodCardChecks: PaymentMethodCardChecksSchema,
    PaymentMethodCardGeneratedCard: PaymentMethodCardGeneratedCardSchema,
    PaymentMethodCardPresent: PaymentMethodCardPresentSchema,
    PaymentMethodCardWallet: PaymentMethodCardWalletSchema,
    PaymentMethodCardWalletAmexExpressCheckout: PaymentMethodCardWalletAmexExpressCheckoutSchema,
    PaymentMethodCardWalletApplePay: PaymentMethodCardWalletApplePaySchema,
    PaymentMethodCardWalletGooglePay: PaymentMethodCardWalletGooglePaySchema,
    PaymentMethodCardWalletMasterpass: PaymentMethodCardWalletMasterpassSchema,
    PaymentMethodCardWalletSamsungPay: PaymentMethodCardWalletSamsungPaySchema,
    PaymentMethodCardWalletVisaCheckout: PaymentMethodCardWalletVisaCheckoutSchema,
    PaymentMethodCustomerBalance: PaymentMethodCustomerBalanceSchema,
    PaymentMethodDetails: PaymentMethodDetailsSchema,
    PaymentMethodDetailsAchCreditTransfer: PaymentMethodDetailsAchCreditTransferSchema,
    PaymentMethodDetailsAchDebit: PaymentMethodDetailsAchDebitSchema,
    PaymentMethodDetailsAcssDebit: PaymentMethodDetailsAcssDebitSchema,
    PaymentMethodDetailsAffirm: PaymentMethodDetailsAffirmSchema,
    PaymentMethodDetailsAfterpayClearpay: PaymentMethodDetailsAfterpayClearpaySchema,
    PaymentMethodDetailsAuBecsDebit: PaymentMethodDetailsAuBecsDebitSchema,
    PaymentMethodDetailsBacsDebit: PaymentMethodDetailsBacsDebitSchema,
    PaymentMethodDetailsBancontact: PaymentMethodDetailsBancontactSchema,
    PaymentMethodDetailsBlik: PaymentMethodDetailsBlikSchema,
    PaymentMethodDetailsBoleto: PaymentMethodDetailsBoletoSchema,
    PaymentMethodDetailsCard: PaymentMethodDetailsCardSchema,
    PaymentMethodDetailsCardChecks: PaymentMethodDetailsCardChecksSchema,
    PaymentMethodDetailsCardInstallments: PaymentMethodDetailsCardInstallmentsSchema,
    PaymentMethodDetailsCardInstallmentsPlan: PaymentMethodDetailsCardInstallmentsPlanSchema,
    PaymentMethodDetailsCardPresent: PaymentMethodDetailsCardPresentSchema,
    PaymentMethodDetailsCardPresentReceipt: PaymentMethodDetailsCardPresentReceiptSchema,
    PaymentMethodDetailsCardWallet: PaymentMethodDetailsCardWalletSchema,
    PaymentMethodDetailsCardWalletAmexExpressCheckout:
      PaymentMethodDetailsCardWalletAmexExpressCheckoutSchema,
    PaymentMethodDetailsCardWalletApplePay: PaymentMethodDetailsCardWalletApplePaySchema,
    PaymentMethodDetailsCardWalletGooglePay: PaymentMethodDetailsCardWalletGooglePaySchema,
    PaymentMethodDetailsCardWalletMasterpass: PaymentMethodDetailsCardWalletMasterpassSchema,
    PaymentMethodDetailsCardWalletSamsungPay: PaymentMethodDetailsCardWalletSamsungPaySchema,
    PaymentMethodDetailsCardWalletVisaCheckout: PaymentMethodDetailsCardWalletVisaCheckoutSchema,
    PaymentMethodDetailsCustomerBalance: PaymentMethodDetailsCustomerBalanceSchema,
    PaymentMethodDetailsEps: PaymentMethodDetailsEpsSchema,
    PaymentMethodDetailsFpx: PaymentMethodDetailsFpxSchema,
    PaymentMethodDetailsGiropay: PaymentMethodDetailsGiropaySchema,
    PaymentMethodDetailsGrabpay: PaymentMethodDetailsGrabpaySchema,
    PaymentMethodDetailsIdeal: PaymentMethodDetailsIdealSchema,
    PaymentMethodDetailsInteracPresent: PaymentMethodDetailsInteracPresentSchema,
    PaymentMethodDetailsInteracPresentReceipt: PaymentMethodDetailsInteracPresentReceiptSchema,
    PaymentMethodDetailsKlarna: PaymentMethodDetailsKlarnaSchema,
    PaymentMethodDetailsKonbini: PaymentMethodDetailsKonbiniSchema,
    PaymentMethodDetailsKonbiniStore: PaymentMethodDetailsKonbiniStoreSchema,
    PaymentMethodDetailsLink: PaymentMethodDetailsLinkSchema,
    PaymentMethodDetailsMultibanco: PaymentMethodDetailsMultibancoSchema,
    PaymentMethodDetailsOxxo: PaymentMethodDetailsOxxoSchema,
    PaymentMethodDetailsP24: PaymentMethodDetailsP24Schema,
    PaymentMethodDetailsPaynow: PaymentMethodDetailsPaynowSchema,
    PaymentMethodDetailsPix: PaymentMethodDetailsPixSchema,
    PaymentMethodDetailsPromptpay: PaymentMethodDetailsPromptpaySchema,
    PaymentMethodDetailsSepaDebit: PaymentMethodDetailsSepaDebitSchema,
    PaymentMethodDetailsSofort: PaymentMethodDetailsSofortSchema,
    PaymentMethodDetailsStripeAccount: PaymentMethodDetailsStripeAccountSchema,
    PaymentMethodDetailsUsBankAccount: PaymentMethodDetailsUsBankAccountSchema,
    PaymentMethodDetailsWechat: PaymentMethodDetailsWechatSchema,
    PaymentMethodDetailsWechatPay: PaymentMethodDetailsWechatPaySchema,
    PaymentMethodEps: PaymentMethodEpsSchema,
    PaymentMethodFpx: PaymentMethodFpxSchema,
    PaymentMethodGiropay: PaymentMethodGiropaySchema,
    PaymentMethodGrabpay: PaymentMethodGrabpaySchema,
    PaymentMethodIdeal: PaymentMethodIdealSchema,
    PaymentMethodInteracPresent: PaymentMethodInteracPresentSchema,
    PaymentMethodKlarna: PaymentMethodKlarnaSchema,
    PaymentMethodKonbini: PaymentMethodKonbiniSchema,
    PaymentMethodLink: PaymentMethodLinkSchema,
    PaymentMethodOptionsAffirm: PaymentMethodOptionsAffirmSchema,
    PaymentMethodOptionsAfterpayClearpay: PaymentMethodOptionsAfterpayClearpaySchema,
    PaymentMethodOptionsAlipay: PaymentMethodOptionsAlipaySchema,
    PaymentMethodOptionsBacsDebit: PaymentMethodOptionsBacsDebitSchema,
    PaymentMethodOptionsBancontact: PaymentMethodOptionsBancontactSchema,
    PaymentMethodOptionsBoleto: PaymentMethodOptionsBoletoSchema,
    PaymentMethodOptionsCardInstallments: PaymentMethodOptionsCardInstallmentsSchema,
    PaymentMethodOptionsCardMandateOptions: PaymentMethodOptionsCardMandateOptionsSchema,
    PaymentMethodOptionsCardPresent: PaymentMethodOptionsCardPresentSchema,
    PaymentMethodOptionsCustomerBalance: PaymentMethodOptionsCustomerBalanceSchema,
    PaymentMethodOptionsCustomerBalanceBankTransfer:
      PaymentMethodOptionsCustomerBalanceBankTransferSchema,
    PaymentMethodOptionsCustomerBalanceEuBankAccount:
      PaymentMethodOptionsCustomerBalanceEuBankAccountSchema,
    PaymentMethodOptionsFpx: PaymentMethodOptionsFpxSchema,
    PaymentMethodOptionsGiropay: PaymentMethodOptionsGiropaySchema,
    PaymentMethodOptionsGrabpay: PaymentMethodOptionsGrabpaySchema,
    PaymentMethodOptionsIdeal: PaymentMethodOptionsIdealSchema,
    PaymentMethodOptionsInteracPresent: PaymentMethodOptionsInteracPresentSchema,
    PaymentMethodOptionsKlarna: PaymentMethodOptionsKlarnaSchema,
    PaymentMethodOptionsKonbini: PaymentMethodOptionsKonbiniSchema,
    PaymentMethodOptionsOxxo: PaymentMethodOptionsOxxoSchema,
    PaymentMethodOptionsP24: PaymentMethodOptionsP24Schema,
    PaymentMethodOptionsPaynow: PaymentMethodOptionsPaynowSchema,
    PaymentMethodOptionsPix: PaymentMethodOptionsPixSchema,
    PaymentMethodOptionsPromptpay: PaymentMethodOptionsPromptpaySchema,
    PaymentMethodOptionsSofort: PaymentMethodOptionsSofortSchema,
    PaymentMethodOptionsWechatPay: PaymentMethodOptionsWechatPaySchema,
    PaymentMethodOxxo: PaymentMethodOxxoSchema,
    PaymentMethodP24: PaymentMethodP24Schema,
    PaymentMethodPaynow: PaymentMethodPaynowSchema,
    PaymentMethodPix: PaymentMethodPixSchema,
    PaymentMethodPromptpay: PaymentMethodPromptpaySchema,
    PaymentMethodSepaDebit: PaymentMethodSepaDebitSchema,
    PaymentMethodSofort: PaymentMethodSofortSchema,
    PaymentMethodUsBankAccount: PaymentMethodUsBankAccountSchema,
    PaymentMethodWechatPay: PaymentMethodWechatPaySchema,
    PaymentPagesCheckoutSessionAfterExpiration: PaymentPagesCheckoutSessionAfterExpirationSchema,
    PaymentPagesCheckoutSessionAfterExpirationRecovery:
      PaymentPagesCheckoutSessionAfterExpirationRecoverySchema,
    PaymentPagesCheckoutSessionAutomaticTax: PaymentPagesCheckoutSessionAutomaticTaxSchema,
    PaymentPagesCheckoutSessionConsent: PaymentPagesCheckoutSessionConsentSchema,
    PaymentPagesCheckoutSessionConsentCollection:
      PaymentPagesCheckoutSessionConsentCollectionSchema,
    PaymentPagesCheckoutSessionCustomFields: PaymentPagesCheckoutSessionCustomFieldsSchema,
    PaymentPagesCheckoutSessionCustomFieldsDropdown:
      PaymentPagesCheckoutSessionCustomFieldsDropdownSchema,
    PaymentPagesCheckoutSessionCustomFieldsLabel:
      PaymentPagesCheckoutSessionCustomFieldsLabelSchema,
    PaymentPagesCheckoutSessionCustomFieldsNumeric:
      PaymentPagesCheckoutSessionCustomFieldsNumericSchema,
    PaymentPagesCheckoutSessionCustomFieldsOption:
      PaymentPagesCheckoutSessionCustomFieldsOptionSchema,
    PaymentPagesCheckoutSessionCustomFieldsText: PaymentPagesCheckoutSessionCustomFieldsTextSchema,
    PaymentPagesCheckoutSessionCustomText: PaymentPagesCheckoutSessionCustomTextSchema,
    PaymentPagesCheckoutSessionCustomTextPosition:
      PaymentPagesCheckoutSessionCustomTextPositionSchema,
    PaymentPagesCheckoutSessionCustomerDetails: PaymentPagesCheckoutSessionCustomerDetailsSchema,
    PaymentPagesCheckoutSessionInvoiceCreation: PaymentPagesCheckoutSessionInvoiceCreationSchema,
    PaymentPagesCheckoutSessionInvoiceSettings: PaymentPagesCheckoutSessionInvoiceSettingsSchema,
    PaymentPagesCheckoutSessionPhoneNumberCollection:
      PaymentPagesCheckoutSessionPhoneNumberCollectionSchema,
    PaymentPagesCheckoutSessionShippingAddressCollection:
      PaymentPagesCheckoutSessionShippingAddressCollectionSchema,
    PaymentPagesCheckoutSessionShippingCost: PaymentPagesCheckoutSessionShippingCostSchema,
    PaymentPagesCheckoutSessionShippingOption: PaymentPagesCheckoutSessionShippingOptionSchema,
    PaymentPagesCheckoutSessionTaxId: PaymentPagesCheckoutSessionTaxIdSchema,
    PaymentPagesCheckoutSessionTaxIdCollection: PaymentPagesCheckoutSessionTaxIdCollectionSchema,
    PaymentPagesCheckoutSessionTotalDetails: PaymentPagesCheckoutSessionTotalDetailsSchema,
    PaymentPagesCheckoutSessionTotalDetailsResourceBreakdown:
      PaymentPagesCheckoutSessionTotalDetailsResourceBreakdownSchema,
    PaymentSource: PaymentSourceSchema,
    Payout: PayoutSchema,
    Period: PeriodSchema,
    Person: PersonSchema,
    PersonFutureRequirements: PersonFutureRequirementsSchema,
    PersonRelationship: PersonRelationshipSchema,
    PersonRequirements: PersonRequirementsSchema,
    Plan: PlanSchema,
    PlanTier: PlanTierSchema,
    PlatformTaxFee: PlatformTaxFeeSchema,
    PortalBusinessProfile: PortalBusinessProfileSchema,
    PortalCustomerUpdate: PortalCustomerUpdateSchema,
    PortalFeatures: PortalFeaturesSchema,
    PortalFlowsAfterCompletionHostedConfirmation:
      PortalFlowsAfterCompletionHostedConfirmationSchema,
    PortalFlowsAfterCompletionRedirect: PortalFlowsAfterCompletionRedirectSchema,
    PortalFlowsFlow: PortalFlowsFlowSchema,
    PortalFlowsFlowAfterCompletion: PortalFlowsFlowAfterCompletionSchema,
    PortalFlowsFlowSubscriptionCancel: PortalFlowsFlowSubscriptionCancelSchema,
    PortalInvoiceList: PortalInvoiceListSchema,
    PortalLoginPage: PortalLoginPageSchema,
    PortalPaymentMethodUpdate: PortalPaymentMethodUpdateSchema,
    PortalSubscriptionCancel: PortalSubscriptionCancelSchema,
    PortalSubscriptionCancellationReason: PortalSubscriptionCancellationReasonSchema,
    PortalSubscriptionPause: PortalSubscriptionPauseSchema,
    PortalSubscriptionUpdate: PortalSubscriptionUpdateSchema,
    PortalSubscriptionUpdateProduct: PortalSubscriptionUpdateProductSchema,
    Price: PriceSchema,
    PriceTier: PriceTierSchema,
    Product: ProductSchema,
    PromotionCode: PromotionCodeSchema,
    PromotionCodeCurrencyOption: PromotionCodeCurrencyOptionSchema,
    PromotionCodesResourceRestrictions: PromotionCodesResourceRestrictionsSchema,
    Quote: QuoteSchema,
    QuotesResourceAutomaticTax: QuotesResourceAutomaticTaxSchema,
    QuotesResourceComputed: QuotesResourceComputedSchema,
    QuotesResourceFromQuote: QuotesResourceFromQuoteSchema,
    QuotesResourceRecurring: QuotesResourceRecurringSchema,
    QuotesResourceStatusTransitions: QuotesResourceStatusTransitionsSchema,
    QuotesResourceSubscriptionDataSubscriptionData:
      QuotesResourceSubscriptionDataSubscriptionDataSchema,
    QuotesResourceTotalDetails: QuotesResourceTotalDetailsSchema,
    QuotesResourceTotalDetailsResourceBreakdown: QuotesResourceTotalDetailsResourceBreakdownSchema,
    QuotesResourceTransferData: QuotesResourceTransferDataSchema,
    QuotesResourceUpfront: QuotesResourceUpfrontSchema,
    RadarEarlyFraudWarning: RadarEarlyFraudWarningSchema,
    RadarValueList: RadarValueListSchema,
    RadarValueListItem: RadarValueListItemSchema,
    RadarRadarOptions: RadarRadarOptionsSchema,
    RadarReviewResourceLocation: RadarReviewResourceLocationSchema,
    RadarReviewResourceSession: RadarReviewResourceSessionSchema,
    ReceivedPaymentMethodDetailsFinancialAccount:
      ReceivedPaymentMethodDetailsFinancialAccountSchema,
    Recurring: RecurringSchema,
    Refund: RefundSchema,
    RefundNextAction: RefundNextActionSchema,
    RefundNextActionDisplayDetails: RefundNextActionDisplayDetailsSchema,
    ReportingReportRun: ReportingReportRunSchema,
    ReportingReportType: ReportingReportTypeSchema,
    ReserveTransaction: ReserveTransactionSchema,
    Review: ReviewSchema,
    Rule: RuleSchema,
    ScheduledQueryRun: ScheduledQueryRunSchema,
    SchedulesPhaseAutomaticTax: SchedulesPhaseAutomaticTaxSchema,
    SecretServiceResourceScope: SecretServiceResourceScopeSchema,
    SepaDebitGeneratedFrom: SepaDebitGeneratedFromSchema,
    SetupAttempt: SetupAttemptSchema,
    SetupAttemptPaymentMethodDetails: SetupAttemptPaymentMethodDetailsSchema,
    SetupAttemptPaymentMethodDetailsAcssDebit: SetupAttemptPaymentMethodDetailsAcssDebitSchema,
    SetupAttemptPaymentMethodDetailsAuBecsDebit: SetupAttemptPaymentMethodDetailsAuBecsDebitSchema,
    SetupAttemptPaymentMethodDetailsBacsDebit: SetupAttemptPaymentMethodDetailsBacsDebitSchema,
    SetupAttemptPaymentMethodDetailsBancontact: SetupAttemptPaymentMethodDetailsBancontactSchema,
    SetupAttemptPaymentMethodDetailsBlik: SetupAttemptPaymentMethodDetailsBlikSchema,
    SetupAttemptPaymentMethodDetailsBoleto: SetupAttemptPaymentMethodDetailsBoletoSchema,
    SetupAttemptPaymentMethodDetailsCard: SetupAttemptPaymentMethodDetailsCardSchema,
    SetupAttemptPaymentMethodDetailsCardPresent: SetupAttemptPaymentMethodDetailsCardPresentSchema,
    SetupAttemptPaymentMethodDetailsIdeal: SetupAttemptPaymentMethodDetailsIdealSchema,
    SetupAttemptPaymentMethodDetailsKlarna: SetupAttemptPaymentMethodDetailsKlarnaSchema,
    SetupAttemptPaymentMethodDetailsLink: SetupAttemptPaymentMethodDetailsLinkSchema,
    SetupAttemptPaymentMethodDetailsSepaDebit: SetupAttemptPaymentMethodDetailsSepaDebitSchema,
    SetupAttemptPaymentMethodDetailsSofort: SetupAttemptPaymentMethodDetailsSofortSchema,
    SetupAttemptPaymentMethodDetailsUsBankAccount:
      SetupAttemptPaymentMethodDetailsUsBankAccountSchema,
    SetupIntent: SetupIntentSchema,
    SetupIntentNextAction: SetupIntentNextActionSchema,
    SetupIntentNextActionRedirectToUrl: SetupIntentNextActionRedirectToUrlSchema,
    SetupIntentNextActionVerifyWithMicrodeposits:
      SetupIntentNextActionVerifyWithMicrodepositsSchema,
    SetupIntentPaymentMethodOptions: SetupIntentPaymentMethodOptionsSchema,
    SetupIntentPaymentMethodOptionsAcssDebit: SetupIntentPaymentMethodOptionsAcssDebitSchema,
    SetupIntentPaymentMethodOptionsBlik: SetupIntentPaymentMethodOptionsBlikSchema,
    SetupIntentPaymentMethodOptionsCard: SetupIntentPaymentMethodOptionsCardSchema,
    SetupIntentPaymentMethodOptionsCardMandateOptions:
      SetupIntentPaymentMethodOptionsCardMandateOptionsSchema,
    SetupIntentPaymentMethodOptionsLink: SetupIntentPaymentMethodOptionsLinkSchema,
    SetupIntentPaymentMethodOptionsMandateOptionsAcssDebit:
      SetupIntentPaymentMethodOptionsMandateOptionsAcssDebitSchema,
    SetupIntentPaymentMethodOptionsMandateOptionsBlik:
      SetupIntentPaymentMethodOptionsMandateOptionsBlikSchema,
    SetupIntentPaymentMethodOptionsMandateOptionsSepaDebit:
      SetupIntentPaymentMethodOptionsMandateOptionsSepaDebitSchema,
    SetupIntentPaymentMethodOptionsSepaDebit: SetupIntentPaymentMethodOptionsSepaDebitSchema,
    SetupIntentPaymentMethodOptionsUsBankAccount:
      SetupIntentPaymentMethodOptionsUsBankAccountSchema,
    SetupIntentTypeSpecificPaymentMethodOptionsClient:
      SetupIntentTypeSpecificPaymentMethodOptionsClientSchema,
    Shipping: ShippingSchema,
    ShippingRate: ShippingRateSchema,
    ShippingRateCurrencyOption: ShippingRateCurrencyOptionSchema,
    ShippingRateDeliveryEstimate: ShippingRateDeliveryEstimateSchema,
    ShippingRateDeliveryEstimateBound: ShippingRateDeliveryEstimateBoundSchema,
    ShippingRateFixedAmount: ShippingRateFixedAmountSchema,
    SigmaScheduledQueryRunError: SigmaScheduledQueryRunErrorSchema,
    Source: SourceSchema,
    SourceCodeVerificationFlow: SourceCodeVerificationFlowSchema,
    SourceMandateNotification: SourceMandateNotificationSchema,
    SourceMandateNotificationAcssDebitData: SourceMandateNotificationAcssDebitDataSchema,
    SourceMandateNotificationBacsDebitData: SourceMandateNotificationBacsDebitDataSchema,
    SourceMandateNotificationSepaDebitData: SourceMandateNotificationSepaDebitDataSchema,
    SourceOrder: SourceOrderSchema,
    SourceOrderItem: SourceOrderItemSchema,
    SourceOwner: SourceOwnerSchema,
    SourceReceiverFlow: SourceReceiverFlowSchema,
    SourceRedirectFlow: SourceRedirectFlowSchema,
    SourceTransaction: SourceTransactionSchema,
    SourceTransactionAchCreditTransferData: SourceTransactionAchCreditTransferDataSchema,
    SourceTransactionChfCreditTransferData: SourceTransactionChfCreditTransferDataSchema,
    SourceTransactionGbpCreditTransferData: SourceTransactionGbpCreditTransferDataSchema,
    SourceTransactionPaperCheckData: SourceTransactionPaperCheckDataSchema,
    SourceTransactionSepaCreditTransferData: SourceTransactionSepaCreditTransferDataSchema,
    SourceTypeAchCreditTransfer: SourceTypeAchCreditTransferSchema,
    SourceTypeAchDebit: SourceTypeAchDebitSchema,
    SourceTypeAcssDebit: SourceTypeAcssDebitSchema,
    SourceTypeAlipay: SourceTypeAlipaySchema,
    SourceTypeAuBecsDebit: SourceTypeAuBecsDebitSchema,
    SourceTypeBancontact: SourceTypeBancontactSchema,
    SourceTypeCard: SourceTypeCardSchema,
    SourceTypeCardPresent: SourceTypeCardPresentSchema,
    SourceTypeEps: SourceTypeEpsSchema,
    SourceTypeGiropay: SourceTypeGiropaySchema,
    SourceTypeIdeal: SourceTypeIdealSchema,
    SourceTypeKlarna: SourceTypeKlarnaSchema,
    SourceTypeMultibanco: SourceTypeMultibancoSchema,
    SourceTypeP24: SourceTypeP24Schema,
    SourceTypeSepaDebit: SourceTypeSepaDebitSchema,
    SourceTypeSofort: SourceTypeSofortSchema,
    SourceTypeThreeDSecure: SourceTypeThreeDSecureSchema,
    SourceTypeWechat: SourceTypeWechatSchema,
    Subscription: SubscriptionSchema,
    SubscriptionAutomaticTax: SubscriptionAutomaticTaxSchema,
    SubscriptionBillingThresholds: SubscriptionBillingThresholdsSchema,
    SubscriptionItem: SubscriptionItemSchema,
    SubscriptionItemBillingThresholds: SubscriptionItemBillingThresholdsSchema,
    SubscriptionPaymentMethodOptionsCard: SubscriptionPaymentMethodOptionsCardSchema,
    SubscriptionPendingInvoiceItemInterval: SubscriptionPendingInvoiceItemIntervalSchema,
    SubscriptionSchedule: SubscriptionScheduleSchema,
    SubscriptionScheduleAddInvoiceItem: SubscriptionScheduleAddInvoiceItemSchema,
    SubscriptionScheduleConfigurationItem: SubscriptionScheduleConfigurationItemSchema,
    SubscriptionScheduleCurrentPhase: SubscriptionScheduleCurrentPhaseSchema,
    SubscriptionSchedulePhaseConfiguration: SubscriptionSchedulePhaseConfigurationSchema,
    SubscriptionSchedulesResourceDefaultSettings:
      SubscriptionSchedulesResourceDefaultSettingsSchema,
    SubscriptionSchedulesResourceDefaultSettingsAutomaticTax:
      SubscriptionSchedulesResourceDefaultSettingsAutomaticTaxSchema,
    SubscriptionTransferData: SubscriptionTransferDataSchema,
    SubscriptionsResourcePauseCollection: SubscriptionsResourcePauseCollectionSchema,
    SubscriptionsResourcePaymentMethodOptions: SubscriptionsResourcePaymentMethodOptionsSchema,
    SubscriptionsResourcePaymentSettings: SubscriptionsResourcePaymentSettingsSchema,
    SubscriptionsResourcePendingUpdate: SubscriptionsResourcePendingUpdateSchema,
    SubscriptionsTrialsResourceEndBehavior: SubscriptionsTrialsResourceEndBehaviorSchema,
    SubscriptionsTrialsResourceTrialSettings: SubscriptionsTrialsResourceTrialSettingsSchema,
    TaxCode: TaxCodeSchema,
    TaxDeductedAtSource: TaxDeductedAtSourceSchema,
    TaxId: TaxIdSchema,
    TaxIdVerification: TaxIdVerificationSchema,
    TaxRate: TaxRateSchema,
    TerminalConfiguration: TerminalConfigurationSchema,
    TerminalConnectionToken: TerminalConnectionTokenSchema,
    TerminalLocation: TerminalLocationSchema,
    TerminalReader: TerminalReaderSchema,
    TerminalConfigurationConfigurationResourceCurrencySpecificConfig:
      TerminalConfigurationConfigurationResourceCurrencySpecificConfigSchema,
    TerminalConfigurationConfigurationResourceDeviceTypeSpecificConfig:
      TerminalConfigurationConfigurationResourceDeviceTypeSpecificConfigSchema,
    TerminalConfigurationConfigurationResourceTipping:
      TerminalConfigurationConfigurationResourceTippingSchema,
    TerminalReaderReaderResourceCart: TerminalReaderReaderResourceCartSchema,
    TerminalReaderReaderResourceLineItem: TerminalReaderReaderResourceLineItemSchema,
    TerminalReaderReaderResourceProcessConfig: TerminalReaderReaderResourceProcessConfigSchema,
    TerminalReaderReaderResourceProcessPaymentIntentAction:
      TerminalReaderReaderResourceProcessPaymentIntentActionSchema,
    TerminalReaderReaderResourceProcessSetupIntentAction:
      TerminalReaderReaderResourceProcessSetupIntentActionSchema,
    TerminalReaderReaderResourceReaderAction: TerminalReaderReaderResourceReaderActionSchema,
    TerminalReaderReaderResourceRefundPaymentAction:
      TerminalReaderReaderResourceRefundPaymentActionSchema,
    TerminalReaderReaderResourceSetReaderDisplayAction:
      TerminalReaderReaderResourceSetReaderDisplayActionSchema,
    TerminalReaderReaderResourceTippingConfig: TerminalReaderReaderResourceTippingConfigSchema,
    TestHelpersTestClock: TestHelpersTestClockSchema,
    ThreeDSecureDetails: ThreeDSecureDetailsSchema,
    ThreeDSecureUsage: ThreeDSecureUsageSchema,
    Token: TokenSchema,
    Topup: TopupSchema,
    Transfer: TransferSchema,
    TransferData: TransferDataSchema,
    TransferReversal: TransferReversalSchema,
    TransferSchedule: TransferScheduleSchema,
    TransformQuantity: TransformQuantitySchema,
    TransformUsage: TransformUsageSchema,
    TreasuryCreditReversal: TreasuryCreditReversalSchema,
    TreasuryDebitReversal: TreasuryDebitReversalSchema,
    TreasuryFinancialAccount: TreasuryFinancialAccountSchema,
    TreasuryFinancialAccountFeatures: TreasuryFinancialAccountFeaturesSchema,
    TreasuryInboundTransfer: TreasuryInboundTransferSchema,
    TreasuryOutboundPayment: TreasuryOutboundPaymentSchema,
    TreasuryOutboundTransfer: TreasuryOutboundTransferSchema,
    TreasuryReceivedCredit: TreasuryReceivedCreditSchema,
    TreasuryReceivedDebit: TreasuryReceivedDebitSchema,
    TreasuryTransaction: TreasuryTransactionSchema,
    TreasuryTransactionEntry: TreasuryTransactionEntrySchema,
    TreasuryFinancialAccountsResourceAbaRecord: TreasuryFinancialAccountsResourceAbaRecordSchema,
    TreasuryFinancialAccountsResourceAchToggleSettings:
      TreasuryFinancialAccountsResourceAchToggleSettingsSchema,
    TreasuryFinancialAccountsResourceBalance: TreasuryFinancialAccountsResourceBalanceSchema,
    TreasuryFinancialAccountsResourceClosedStatusDetails:
      TreasuryFinancialAccountsResourceClosedStatusDetailsSchema,
    TreasuryFinancialAccountsResourceFinancialAddress:
      TreasuryFinancialAccountsResourceFinancialAddressSchema,
    TreasuryFinancialAccountsResourceFinancialAddressesFeatures:
      TreasuryFinancialAccountsResourceFinancialAddressesFeaturesSchema,
    TreasuryFinancialAccountsResourceInboundTransfers:
      TreasuryFinancialAccountsResourceInboundTransfersSchema,
    TreasuryFinancialAccountsResourceOutboundPayments:
      TreasuryFinancialAccountsResourceOutboundPaymentsSchema,
    TreasuryFinancialAccountsResourceOutboundTransfers:
      TreasuryFinancialAccountsResourceOutboundTransfersSchema,
    TreasuryFinancialAccountsResourcePlatformRestrictions:
      TreasuryFinancialAccountsResourcePlatformRestrictionsSchema,
    TreasuryFinancialAccountsResourceStatusDetails:
      TreasuryFinancialAccountsResourceStatusDetailsSchema,
    TreasuryFinancialAccountsResourceToggleSettings:
      TreasuryFinancialAccountsResourceToggleSettingsSchema,
    TreasuryFinancialAccountsResourceTogglesSettingStatusDetails:
      TreasuryFinancialAccountsResourceTogglesSettingStatusDetailsSchema,
    TreasuryInboundTransfersResourceFailureDetails:
      TreasuryInboundTransfersResourceFailureDetailsSchema,
    TreasuryInboundTransfersResourceInboundTransferResourceLinkedFlows:
      TreasuryInboundTransfersResourceInboundTransferResourceLinkedFlowsSchema,
    TreasuryInboundTransfersResourceInboundTransferResourceStatusTransitions:
      TreasuryInboundTransfersResourceInboundTransferResourceStatusTransitionsSchema,
    TreasuryOutboundPaymentsResourceOutboundPaymentResourceEndUserDetails:
      TreasuryOutboundPaymentsResourceOutboundPaymentResourceEndUserDetailsSchema,
    TreasuryOutboundPaymentsResourceOutboundPaymentResourceStatusTransitions:
      TreasuryOutboundPaymentsResourceOutboundPaymentResourceStatusTransitionsSchema,
    TreasuryOutboundPaymentsResourceReturnedStatus:
      TreasuryOutboundPaymentsResourceReturnedStatusSchema,
    TreasuryOutboundTransfersResourceReturnedDetails:
      TreasuryOutboundTransfersResourceReturnedDetailsSchema,
    TreasuryOutboundTransfersResourceStatusTransitions:
      TreasuryOutboundTransfersResourceStatusTransitionsSchema,
    TreasuryReceivedCreditsResourceLinkedFlows: TreasuryReceivedCreditsResourceLinkedFlowsSchema,
    TreasuryReceivedCreditsResourceReversalDetails:
      TreasuryReceivedCreditsResourceReversalDetailsSchema,
    TreasuryReceivedCreditsResourceSourceFlowsDetails:
      TreasuryReceivedCreditsResourceSourceFlowsDetailsSchema,
    TreasuryReceivedCreditsResourceStatusTransitions:
      TreasuryReceivedCreditsResourceStatusTransitionsSchema,
    TreasuryReceivedDebitsResourceDebitReversalLinkedFlows:
      TreasuryReceivedDebitsResourceDebitReversalLinkedFlowsSchema,
    TreasuryReceivedDebitsResourceLinkedFlows: TreasuryReceivedDebitsResourceLinkedFlowsSchema,
    TreasuryReceivedDebitsResourceReversalDetails:
      TreasuryReceivedDebitsResourceReversalDetailsSchema,
    TreasuryReceivedDebitsResourceStatusTransitions:
      TreasuryReceivedDebitsResourceStatusTransitionsSchema,
    TreasurySharedResourceBillingDetails: TreasurySharedResourceBillingDetailsSchema,
    TreasurySharedResourceInitiatingPaymentMethodDetailsInitiatingPaymentMethodDetails:
      TreasurySharedResourceInitiatingPaymentMethodDetailsInitiatingPaymentMethodDetailsSchema,
    TreasurySharedResourceInitiatingPaymentMethodDetailsUsBankAccount:
      TreasurySharedResourceInitiatingPaymentMethodDetailsUsBankAccountSchema,
    TreasuryTransactionsResourceAbstractTransactionResourceStatusTransitions:
      TreasuryTransactionsResourceAbstractTransactionResourceStatusTransitionsSchema,
    TreasuryTransactionsResourceBalanceImpact: TreasuryTransactionsResourceBalanceImpactSchema,
    TreasuryTransactionsResourceFlowDetails: TreasuryTransactionsResourceFlowDetailsSchema,
    UsBankAccountNetworks: UsBankAccountNetworksSchema,
    UsageRecord: UsageRecordSchema,
    UsageRecordSummary: UsageRecordSummarySchema,
    VerificationSessionRedaction: VerificationSessionRedactionSchema,
    WebhookEndpoint: WebhookEndpointSchema,
  })
  .get('/v1/account', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetAccountQuery,
    body: V1Model.GetAccountBody,
    response: { 200: 'Account', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of an account.</p>',
      operationId: 'GetAccount',
    },
  })
  .post('/v1/account_links', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostAccountLinksBody,
    response: { 200: 'AccountLink', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates an AccountLink object that includes a single-use Stripe URL that the platform can redirect their user to in order to take them through the Connect Onboarding flow.</p>',
      operationId: 'PostAccountLinks',
    },
  })
  .get('/v1/accounts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetAccountsQuery,
    body: V1Model.GetAccountsBody,
    response: { 200: V1Model.GetAccountsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of accounts connected to your platform via <a href="/docs/connect">Connect</a>. If you’re not a platform, the list is empty.</p>',
      operationId: 'GetAccounts',
    },
  })
  .post('/v1/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostAccountsBody,
    response: { 200: 'Account', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>With <a href="/docs/connect">Connect</a>, you can create Stripe accounts for your users.\nTo do this, you’ll first need to <a href="https://dashboard.stripe.com/account/applications/settings">register your platform</a>.</p>\n\n<p>If you’ve already collected information for your connected accounts, you <a href="/docs/connect/best-practices#onboarding">can pre-fill that information</a> when\ncreating the account. Connect Onboarding won’t ask for the pre-filled information during account onboarding.\nYou can pre-fill any information on the account.</p>',
      operationId: 'PostAccounts',
    },
  })
  .get('/v1/accounts/:account', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAccountsAccountParams,
    query: V1Model.GetAccountsAccountQuery,
    body: V1Model.GetAccountsAccountBody,
    response: { 200: 'Account', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of an account.</p>',
      operationId: 'GetAccountsAccount',
    },
  })
  .post('/v1/accounts/:account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountParams,
    body: V1Model.PostAccountsAccountBody,
    response: { 200: 'Account', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates a <a href="/docs/connect/accounts">connected account</a> by setting the values of the parameters passed. Any parameters not provided are\nleft unchanged.</p>\n\n<p>For Custom accounts, you can update any information on the account. For other accounts, you can update all information until that\naccount has started to go through Connect Onboarding. Once you create an <a href="/docs/api/account_links">Account Link</a>\nfor a Standard or Express account, some parameters can no longer be changed. These are marked as <strong>Custom Only</strong> or <strong>Custom and Express</strong>\nbelow.</p>\n\n<p>To update your own account, use the <a href="https://dashboard.stripe.com/account">Dashboard</a>. Refer to our\n<a href="/docs/connect/updating-accounts">Connect</a> documentation to learn more about updating accounts.</p>',
      operationId: 'PostAccountsAccount',
    },
  })
  .delete('/v1/accounts/:account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteAccountsAccountParams,
    body: V1Model.DeleteAccountsAccountBody,
    response: { 200: 'DeletedAccount', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>With <a href="/docs/connect">Connect</a>, you can delete accounts you manage.</p>\n\n<p>Accounts created using test-mode keys can be deleted at any time. Standard accounts created using live-mode keys cannot be deleted. Custom or Express accounts created using live-mode keys can only be deleted once all balances are zero.</p>\n\n<p>If you want to delete your own account, use the <a href="https://dashboard.stripe.com/account">account information tab in your account settings</a> instead.</p>',
      operationId: 'DeleteAccountsAccount',
    },
  })
  .post('/v1/accounts/:account/bank_accounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountBankAccountsParams,
    body: V1Model.PostAccountsAccountBankAccountsBody,
    response: { 200: 'ExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Create an external account for a given account.</p>',
      operationId: 'PostAccountsAccountBankAccounts',
    },
  })
  .get('/v1/accounts/:account/bank_accounts/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAccountsAccountBankAccountsIdParams,
    query: V1Model.GetAccountsAccountBankAccountsIdQuery,
    body: V1Model.GetAccountsAccountBankAccountsIdBody,
    response: { 200: 'ExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieve a specified external account for a given account.</p>',
      operationId: 'GetAccountsAccountBankAccountsId',
    },
  })
  .post('/v1/accounts/:account/bank_accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountBankAccountsIdParams,
    body: V1Model.PostAccountsAccountBankAccountsIdBody,
    response: { 200: 'ExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the metadata, account holder name, account holder type of a bank account belonging to a <a href="/docs/connect/custom-accounts">Custom account</a>, and optionally sets it as the default for its currency. Other bank account details are not editable by design.</p>\n\n<p>You can re-enable a disabled bank account by performing an update call without providing any arguments or changes.</p>',
      operationId: 'PostAccountsAccountBankAccountsId',
    },
  })
  .delete('/v1/accounts/:account/bank_accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteAccountsAccountBankAccountsIdParams,
    body: V1Model.DeleteAccountsAccountBankAccountsIdBody,
    response: { 200: 'DeletedExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Delete a specified external account for a given account.</p>',
      operationId: 'DeleteAccountsAccountBankAccountsId',
    },
  })
  .get('/v1/accounts/:account/capabilities', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAccountsAccountCapabilitiesParams,
    query: V1Model.GetAccountsAccountCapabilitiesQuery,
    body: V1Model.GetAccountsAccountCapabilitiesBody,
    response: { 200: V1Model.GetAccountsAccountCapabilitiesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of capabilities associated with the account. The capabilities are returned sorted by creation date, with the most recent capability appearing first.</p>',
      operationId: 'GetAccountsAccountCapabilities',
    },
  })
  .get('/v1/accounts/:account/capabilities/:capability', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAccountsAccountCapabilitiesCapabilityParams,
    query: V1Model.GetAccountsAccountCapabilitiesCapabilityQuery,
    body: V1Model.GetAccountsAccountCapabilitiesCapabilityBody,
    response: { 200: 'Capability', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves information about the specified Account Capability.</p>',
      operationId: 'GetAccountsAccountCapabilitiesCapability',
    },
  })
  .post('/v1/accounts/:account/capabilities/:capability', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountCapabilitiesCapabilityParams,
    body: V1Model.PostAccountsAccountCapabilitiesCapabilityBody,
    response: { 200: 'Capability', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates an existing Account Capability.</p>',
      operationId: 'PostAccountsAccountCapabilitiesCapability',
    },
  })
  .get('/v1/accounts/:account/external_accounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAccountsAccountExternalAccountsParams,
    query: V1Model.GetAccountsAccountExternalAccountsQuery,
    body: V1Model.GetAccountsAccountExternalAccountsBody,
    response: { 200: V1Model.GetAccountsAccountExternalAccountsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>List external accounts for an account.</p>',
      operationId: 'GetAccountsAccountExternalAccounts',
    },
  })
  .post('/v1/accounts/:account/external_accounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountExternalAccountsParams,
    body: V1Model.PostAccountsAccountExternalAccountsBody,
    response: { 200: 'ExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Create an external account for a given account.</p>',
      operationId: 'PostAccountsAccountExternalAccounts',
    },
  })
  .get('/v1/accounts/:account/external_accounts/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAccountsAccountExternalAccountsIdParams,
    query: V1Model.GetAccountsAccountExternalAccountsIdQuery,
    body: V1Model.GetAccountsAccountExternalAccountsIdBody,
    response: { 200: 'ExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieve a specified external account for a given account.</p>',
      operationId: 'GetAccountsAccountExternalAccountsId',
    },
  })
  .post('/v1/accounts/:account/external_accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountExternalAccountsIdParams,
    body: V1Model.PostAccountsAccountExternalAccountsIdBody,
    response: { 200: 'ExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the metadata, account holder name, account holder type of a bank account belonging to a <a href="/docs/connect/custom-accounts">Custom account</a>, and optionally sets it as the default for its currency. Other bank account details are not editable by design.</p>\n\n<p>You can re-enable a disabled bank account by performing an update call without providing any arguments or changes.</p>',
      operationId: 'PostAccountsAccountExternalAccountsId',
    },
  })
  .delete('/v1/accounts/:account/external_accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteAccountsAccountExternalAccountsIdParams,
    body: V1Model.DeleteAccountsAccountExternalAccountsIdBody,
    response: { 200: 'DeletedExternalAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Delete a specified external account for a given account.</p>',
      operationId: 'DeleteAccountsAccountExternalAccountsId',
    },
  })
  .post('/v1/accounts/:account/login_links', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountLoginLinksParams,
    body: V1Model.PostAccountsAccountLoginLinksBody,
    response: { 200: 'LoginLink', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a single-use login link for an Express account to access their Stripe dashboard.</p>\n\n<p><strong>You may only create login links for <a href="/docs/connect/express-accounts">Express accounts</a> connected to your platform</strong>.</p>',
      operationId: 'PostAccountsAccountLoginLinks',
    },
  })
  .get('/v1/accounts/:account/people', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAccountsAccountPeopleParams,
    query: V1Model.GetAccountsAccountPeopleQuery,
    body: V1Model.GetAccountsAccountPeopleBody,
    response: { 200: V1Model.GetAccountsAccountPeopleResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of people associated with the account’s legal entity. The people are returned sorted by creation date, with the most recent people appearing first.</p>',
      operationId: 'GetAccountsAccountPeople',
    },
  })
  .post('/v1/accounts/:account/people', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountPeopleParams,
    body: V1Model.PostAccountsAccountPeopleBody,
    response: { 200: 'Person', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new person.</p>',
      operationId: 'PostAccountsAccountPeople',
    },
  })
  .get('/v1/accounts/:account/people/:person', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAccountsAccountPeoplePersonParams,
    query: V1Model.GetAccountsAccountPeoplePersonQuery,
    body: V1Model.GetAccountsAccountPeoplePersonBody,
    response: { 200: 'Person', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves an existing person.</p>',
      operationId: 'GetAccountsAccountPeoplePerson',
    },
  })
  .post('/v1/accounts/:account/people/:person', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountPeoplePersonParams,
    body: V1Model.PostAccountsAccountPeoplePersonBody,
    response: { 200: 'Person', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates an existing person.</p>',
      operationId: 'PostAccountsAccountPeoplePerson',
    },
  })
  .delete('/v1/accounts/:account/people/:person', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteAccountsAccountPeoplePersonParams,
    body: V1Model.DeleteAccountsAccountPeoplePersonBody,
    response: { 200: 'DeletedPerson', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Deletes an existing person’s relationship to the account’s legal entity. Any person with a relationship for an account can be deleted through the API, except if the person is the <code>account_opener</code>. If your integration is using the <code>executive</code> parameter, you cannot delete the only verified <code>executive</code> on file.</p>',
      operationId: 'DeleteAccountsAccountPeoplePerson',
    },
  })
  .get('/v1/accounts/:account/persons', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAccountsAccountPersonsParams,
    query: V1Model.GetAccountsAccountPersonsQuery,
    body: V1Model.GetAccountsAccountPersonsBody,
    response: { 200: V1Model.GetAccountsAccountPersonsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of people associated with the account’s legal entity. The people are returned sorted by creation date, with the most recent people appearing first.</p>',
      operationId: 'GetAccountsAccountPersons',
    },
  })
  .post('/v1/accounts/:account/persons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountPersonsParams,
    body: V1Model.PostAccountsAccountPersonsBody,
    response: { 200: 'Person', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new person.</p>',
      operationId: 'PostAccountsAccountPersons',
    },
  })
  .get('/v1/accounts/:account/persons/:person', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetAccountsAccountPersonsPersonParams,
    query: V1Model.GetAccountsAccountPersonsPersonQuery,
    body: V1Model.GetAccountsAccountPersonsPersonBody,
    response: { 200: 'Person', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves an existing person.</p>',
      operationId: 'GetAccountsAccountPersonsPerson',
    },
  })
  .post('/v1/accounts/:account/persons/:person', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountPersonsPersonParams,
    body: V1Model.PostAccountsAccountPersonsPersonBody,
    response: { 200: 'Person', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates an existing person.</p>',
      operationId: 'PostAccountsAccountPersonsPerson',
    },
  })
  .delete('/v1/accounts/:account/persons/:person', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteAccountsAccountPersonsPersonParams,
    body: V1Model.DeleteAccountsAccountPersonsPersonBody,
    response: { 200: 'DeletedPerson', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Deletes an existing person’s relationship to the account’s legal entity. Any person with a relationship for an account can be deleted through the API, except if the person is the <code>account_opener</code>. If your integration is using the <code>executive</code> parameter, you cannot delete the only verified <code>executive</code> on file.</p>',
      operationId: 'DeleteAccountsAccountPersonsPerson',
    },
  })
  .post('/v1/accounts/:account/reject', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostAccountsAccountRejectParams,
    body: V1Model.PostAccountsAccountRejectBody,
    response: { 200: 'Account', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>With <a href="/docs/connect">Connect</a>, you may flag accounts as suspicious.</p>\n\n<p>Test-mode Custom and Express accounts can be rejected at any time. Accounts created using live-mode keys may only be rejected once all balances are zero.</p>',
      operationId: 'PostAccountsAccountReject',
    },
  })
  .get('/v1/apple_pay/domains', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetApplePayDomainsQuery,
    body: V1Model.GetApplePayDomainsBody,
    response: { 200: V1Model.GetApplePayDomainsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>List apple pay domains.</p>',
      operationId: 'GetApplePayDomains',
    },
  })
  .post('/v1/apple_pay/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostApplePayDomainsBody,
    response: { 200: 'ApplePayDomain', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Create an apple pay domain.</p>',
      operationId: 'PostApplePayDomains',
    },
  })
  .get('/v1/apple_pay/domains/:domain', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetApplePayDomainsDomainParams,
    query: V1Model.GetApplePayDomainsDomainQuery,
    body: V1Model.GetApplePayDomainsDomainBody,
    response: { 200: 'ApplePayDomain', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieve an apple pay domain.</p>',
      operationId: 'GetApplePayDomainsDomain',
    },
  })
  .delete('/v1/apple_pay/domains/:domain', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteApplePayDomainsDomainParams,
    body: V1Model.DeleteApplePayDomainsDomainBody,
    response: { 200: 'DeletedApplePayDomain', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Delete an apple pay domain.</p>',
      operationId: 'DeleteApplePayDomainsDomain',
    },
  })
  .get('/v1/application_fees', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetApplicationFeesQuery,
    body: V1Model.GetApplicationFeesBody,
    response: { 200: V1Model.GetApplicationFeesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of application fees you’ve previously collected. The application fees are returned in sorted order, with the most recent fees appearing first.</p>',
      operationId: 'GetApplicationFees',
    },
  })
  .get('/v1/application_fees/:fee/refunds/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetApplicationFeesFeeRefundsIdParams,
    query: V1Model.GetApplicationFeesFeeRefundsIdQuery,
    body: V1Model.GetApplicationFeesFeeRefundsIdBody,
    response: { 200: 'FeeRefund', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>By default, you can see the 10 most recent refunds stored directly on the application fee object, but you can also retrieve details about a specific refund stored on the application fee.</p>',
      operationId: 'GetApplicationFeesFeeRefundsId',
    },
  })
  .post('/v1/application_fees/:fee/refunds/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostApplicationFeesFeeRefundsIdParams,
    body: V1Model.PostApplicationFeesFeeRefundsIdBody,
    response: { 200: 'FeeRefund', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified application fee refund by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>\n\n<p>This request only accepts metadata as an argument.</p>',
      operationId: 'PostApplicationFeesFeeRefundsId',
    },
  })
  .get('/v1/application_fees/:fee', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetApplicationFeesIdParams,
    query: V1Model.GetApplicationFeesIdQuery,
    body: V1Model.GetApplicationFeesIdBody,
    response: { 200: 'ApplicationFee', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an application fee that your account has collected. The same information is returned when refunding the application fee.</p>',
      operationId: 'GetApplicationFeesId',
    },
  })
  .post('/v1/application_fees/:fee/refund', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostApplicationFeesIdRefundParams,
    body: V1Model.PostApplicationFeesIdRefundBody,
    response: { 200: 'ApplicationFee', default: 'Error' },
    detail: { tags: [], operationId: 'PostApplicationFeesIdRefund' },
  })
  .get('/v1/application_fees/:fee/refunds', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetApplicationFeesIdRefundsParams,
    query: V1Model.GetApplicationFeesIdRefundsQuery,
    body: V1Model.GetApplicationFeesIdRefundsBody,
    response: { 200: V1Model.GetApplicationFeesIdRefundsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can see a list of the refunds belonging to a specific application fee. Note that the 10 most recent refunds are always available by default on the application fee object. If you need more than those 10, you can use this API method and the <code>limit</code> and <code>starting_after</code> parameters to page through additional refunds.</p>',
      operationId: 'GetApplicationFeesIdRefunds',
    },
  })
  .post('/v1/application_fees/:fee/refunds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostApplicationFeesIdRefundsParams,
    body: V1Model.PostApplicationFeesIdRefundsBody,
    response: { 200: 'FeeRefund', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Refunds an application fee that has previously been collected but not yet refunded.\nFunds will be refunded to the Stripe account from which the fee was originally collected.</p>\n\n<p>You can optionally refund only part of an application fee.\nYou can do so multiple times, until the entire fee has been refunded.</p>\n\n<p>Once entirely refunded, an application fee can’t be refunded again.\nThis method will raise an error when called on an already-refunded application fee,\nor when trying to refund more money than is left on an application fee.</p>',
      operationId: 'PostApplicationFeesIdRefunds',
    },
  })
  .get('/v1/apps/secrets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetAppsSecretsQuery,
    body: V1Model.GetAppsSecretsBody,
    response: { 200: V1Model.GetAppsSecretsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>List all secrets stored on the given scope.</p>',
      operationId: 'GetAppsSecrets',
    },
  })
  .post('/v1/apps/secrets', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostAppsSecretsBody,
    response: { 200: 'AppsSecret', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Create or replace a secret in the secret store.</p>',
      operationId: 'PostAppsSecrets',
    },
  })
  .post('/v1/apps/secrets/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostAppsSecretsDeleteBody,
    response: { 200: 'AppsSecret', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Deletes a secret from the secret store by name and scope.</p>',
      operationId: 'PostAppsSecretsDelete',
    },
  })
  .get('/v1/apps/secrets/find', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetAppsSecretsFindQuery,
    body: V1Model.GetAppsSecretsFindBody,
    response: { 200: 'AppsSecret', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Finds a secret in the secret store by name and scope.</p>',
      operationId: 'GetAppsSecretsFind',
    },
  })
  .get('/v1/balance', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetBalanceQuery,
    body: V1Model.GetBalanceBody,
    response: { 200: 'Balance', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the current account balance, based on the authentication that was used to make the request.\n For a sample request, see <a href="/docs/connect/account-balances#accounting-for-negative-balances">Accounting for negative balances</a>.</p>',
      operationId: 'GetBalance',
    },
  })
  .get('/v1/balance/history', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetBalanceHistoryQuery,
    body: V1Model.GetBalanceHistoryBody,
    response: { 200: V1Model.GetBalanceHistoryResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of transactions that have contributed to the Stripe account balance (e.g., charges, transfers, and so forth). The transactions are returned in sorted order, with the most recent transactions appearing first.</p>\n\n<p>Note that this endpoint was previously called “Balance history” and used the path <code>/v1/balance/history</code>.</p>',
      operationId: 'GetBalanceHistory',
    },
  })
  .get('/v1/balance/history/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetBalanceHistoryIdParams,
    query: V1Model.GetBalanceHistoryIdQuery,
    body: V1Model.GetBalanceHistoryIdBody,
    response: { 200: 'BalanceTransaction', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the balance transaction with the given ID.</p>\n\n<p>Note that this endpoint previously used the path <code>/v1/balance/history/:id</code>.</p>',
      operationId: 'GetBalanceHistoryId',
    },
  })
  .get('/v1/balance_transactions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetBalanceTransactionsQuery,
    body: V1Model.GetBalanceTransactionsBody,
    response: { 200: V1Model.GetBalanceTransactionsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of transactions that have contributed to the Stripe account balance (e.g., charges, transfers, and so forth). The transactions are returned in sorted order, with the most recent transactions appearing first.</p>\n\n<p>Note that this endpoint was previously called “Balance history” and used the path <code>/v1/balance/history</code>.</p>',
      operationId: 'GetBalanceTransactions',
    },
  })
  .get('/v1/balance_transactions/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetBalanceTransactionsIdParams,
    query: V1Model.GetBalanceTransactionsIdQuery,
    body: V1Model.GetBalanceTransactionsIdBody,
    response: { 200: 'BalanceTransaction', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the balance transaction with the given ID.</p>\n\n<p>Note that this endpoint previously used the path <code>/v1/balance/history/:id</code>.</p>',
      operationId: 'GetBalanceTransactionsId',
    },
  })
  .get('/v1/billing_portal/configurations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetBillingPortalConfigurationsQuery,
    body: V1Model.GetBillingPortalConfigurationsBody,
    response: { 200: V1Model.GetBillingPortalConfigurationsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of configurations that describe the functionality of the customer portal.</p>',
      operationId: 'GetBillingPortalConfigurations',
    },
  })
  .post('/v1/billing_portal/configurations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostBillingPortalConfigurationsBody,
    response: { 200: 'BillingPortalConfiguration', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a configuration that describes the functionality and behavior of a PortalSession</p>',
      operationId: 'PostBillingPortalConfigurations',
    },
  })
  .get('/v1/billing_portal/configurations/:configuration', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetBillingPortalConfigurationsConfigurationParams,
    query: V1Model.GetBillingPortalConfigurationsConfigurationQuery,
    body: V1Model.GetBillingPortalConfigurationsConfigurationBody,
    response: { 200: 'BillingPortalConfiguration', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves a configuration that describes the functionality of the customer portal.</p>',
      operationId: 'GetBillingPortalConfigurationsConfiguration',
    },
  })
  .post('/v1/billing_portal/configurations/:configuration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostBillingPortalConfigurationsConfigurationParams,
    body: V1Model.PostBillingPortalConfigurationsConfigurationBody,
    response: { 200: 'BillingPortalConfiguration', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates a configuration that describes the functionality of the customer portal.</p>',
      operationId: 'PostBillingPortalConfigurationsConfiguration',
    },
  })
  .post('/v1/billing_portal/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostBillingPortalSessionsBody,
    response: { 200: 'BillingPortalSession', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a session of the customer portal.</p>',
      operationId: 'PostBillingPortalSessions',
    },
  })
  .get('/v1/charges', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetChargesQuery,
    body: V1Model.GetChargesBody,
    response: { 200: V1Model.GetChargesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of charges you’ve previously created. The charges are returned in sorted order, with the most recent charges appearing first.</p>',
      operationId: 'GetCharges',
    },
  })
  .post('/v1/charges', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostChargesBody,
    response: { 200: 'Charge', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>To charge a credit card or other payment source, you create a <code>Charge</code> object. If your API key is in test mode, the supplied payment source (e.g., card) won’t actually be charged, although everything else will occur as if in live mode. (Stripe assumes that the charge would have completed successfully).</p>',
      operationId: 'PostCharges',
    },
  })
  .get('/v1/charges/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetChargesSearchQuery,
    body: V1Model.GetChargesSearchBody,
    response: { 200: V1Model.GetChargesSearchResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Search for charges you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
      operationId: 'GetChargesSearch',
    },
  })
  .get('/v1/charges/:charge', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetChargesChargeParams,
    query: V1Model.GetChargesChargeQuery,
    body: V1Model.GetChargesChargeBody,
    response: { 200: 'Charge', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of a charge that has previously been created. Supply the unique charge ID that was returned from your previous request, and Stripe will return the corresponding charge information. The same information is returned when creating or refunding the charge.</p>',
      operationId: 'GetChargesCharge',
    },
  })
  .post('/v1/charges/:charge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostChargesChargeParams,
    body: V1Model.PostChargesChargeBody,
    response: { 200: 'Charge', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified charge by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
      operationId: 'PostChargesCharge',
    },
  })
  .post('/v1/charges/:charge/capture', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostChargesChargeCaptureParams,
    body: V1Model.PostChargesChargeCaptureBody,
    response: { 200: 'Charge', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Capture the payment of an existing, uncaptured, charge. This is the second half of the two-step payment flow, where first you <a href="#create_charge">created a charge</a> with the capture option set to false.</p>\n\n<p>Uncaptured payments expire a set number of days after they are created (<a href="/docs/charges/placing-a-hold">7 by default</a>). If they are not captured by that point in time, they will be marked as refunded and will no longer be capturable.</p>',
      operationId: 'PostChargesChargeCapture',
    },
  })
  .get('/v1/charges/:charge/dispute', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetChargesChargeDisputeParams,
    query: V1Model.GetChargesChargeDisputeQuery,
    body: V1Model.GetChargesChargeDisputeBody,
    response: { 200: 'Dispute', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieve a dispute for a specified charge.</p>',
      operationId: 'GetChargesChargeDispute',
    },
  })
  .post('/v1/charges/:charge/dispute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostChargesChargeDisputeParams,
    body: V1Model.PostChargesChargeDisputeBody,
    response: { 200: 'Dispute', default: 'Error' },
    detail: { tags: [], operationId: 'PostChargesChargeDispute' },
  })
  .post('/v1/charges/:charge/dispute/close', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostChargesChargeDisputeCloseParams,
    body: V1Model.PostChargesChargeDisputeCloseBody,
    response: { 200: 'Dispute', default: 'Error' },
    detail: { tags: [], operationId: 'PostChargesChargeDisputeClose' },
  })
  .post('/v1/charges/:charge/refund', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostChargesChargeRefundParams,
    body: V1Model.PostChargesChargeRefundBody,
    response: { 200: 'Charge', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When you create a new refund, you must specify a Charge or a PaymentIntent object on which to create it.</p>\n\n<p>Creating a new refund will refund a charge that has previously been created but not yet refunded.\nFunds will be refunded to the credit or debit card that was originally charged.</p>\n\n<p>You can optionally refund only part of a charge.\nYou can do so multiple times, until the entire charge has been refunded.</p>\n\n<p>Once entirely refunded, a charge can’t be refunded again.\nThis method will raise an error when called on an already-refunded charge,\nor when trying to refund more money than is left on a charge.</p>',
      operationId: 'PostChargesChargeRefund',
    },
  })
  .get('/v1/charges/:charge/refunds', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetChargesChargeRefundsParams,
    query: V1Model.GetChargesChargeRefundsQuery,
    body: V1Model.GetChargesChargeRefundsBody,
    response: { 200: V1Model.GetChargesChargeRefundsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can see a list of the refunds belonging to a specific charge. Note that the 10 most recent refunds are always available by default on the charge object. If you need more than those 10, you can use this API method and the <code>limit</code> and <code>starting_after</code> parameters to page through additional refunds.</p>',
      operationId: 'GetChargesChargeRefunds',
    },
  })
  .post('/v1/charges/:charge/refunds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostChargesChargeRefundsParams,
    body: V1Model.PostChargesChargeRefundsBody,
    response: { 200: 'Refund', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Create a refund.</p>',
      operationId: 'PostChargesChargeRefunds',
    },
  })
  .get('/v1/charges/:charge/refunds/:refund', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetChargesChargeRefundsRefundParams,
    query: V1Model.GetChargesChargeRefundsRefundQuery,
    body: V1Model.GetChargesChargeRefundsRefundBody,
    response: { 200: 'Refund', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of an existing refund.</p>',
      operationId: 'GetChargesChargeRefundsRefund',
    },
  })
  .post('/v1/charges/:charge/refunds/:refund', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostChargesChargeRefundsRefundParams,
    body: V1Model.PostChargesChargeRefundsRefundBody,
    response: { 200: 'Refund', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Update a specified refund.</p>',
      operationId: 'PostChargesChargeRefundsRefund',
    },
  })
  .get('/v1/checkout/sessions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetCheckoutSessionsQuery,
    body: V1Model.GetCheckoutSessionsBody,
    response: { 200: V1Model.GetCheckoutSessionsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of Checkout Sessions.</p>',
      operationId: 'GetCheckoutSessions',
    },
  })
  .post('/v1/checkout/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostCheckoutSessionsBody,
    response: { 200: 'CheckoutSession', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a Session object.</p>',
      operationId: 'PostCheckoutSessions',
    },
  })
  .get('/v1/checkout/sessions/:session', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCheckoutSessionsSessionParams,
    query: V1Model.GetCheckoutSessionsSessionQuery,
    body: V1Model.GetCheckoutSessionsSessionBody,
    response: { 200: 'CheckoutSession', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a Session object.</p>',
      operationId: 'GetCheckoutSessionsSession',
    },
  })
  .post('/v1/checkout/sessions/:session/expire', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCheckoutSessionsSessionExpireParams,
    body: V1Model.PostCheckoutSessionsSessionExpireBody,
    response: { 200: 'CheckoutSession', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>A Session can be expired when it is in one of these statuses: <code>open</code> </p>\n\n<p>After it expires, a customer can’t complete a Session and customers loading the Session see a message saying the Session is expired.</p>',
      operationId: 'PostCheckoutSessionsSessionExpire',
    },
  })
  .get('/v1/checkout/sessions/:session/line_items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCheckoutSessionsSessionLineItemsParams,
    query: V1Model.GetCheckoutSessionsSessionLineItemsQuery,
    body: V1Model.GetCheckoutSessionsSessionLineItemsBody,
    response: { 200: V1Model.GetCheckoutSessionsSessionLineItemsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When retrieving a Checkout Session, there is an includable <strong>line_items</strong> property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
      operationId: 'GetCheckoutSessionsSessionLineItems',
    },
  })
  .get('/v1/country_specs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetCountrySpecsQuery,
    body: V1Model.GetCountrySpecsBody,
    response: { 200: V1Model.GetCountrySpecsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Lists all Country Spec objects available in the API.</p>',
      operationId: 'GetCountrySpecs',
    },
  })
  .get('/v1/country_specs/:country', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCountrySpecsCountryParams,
    query: V1Model.GetCountrySpecsCountryQuery,
    body: V1Model.GetCountrySpecsCountryBody,
    response: { 200: 'CountrySpec', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a Country Spec for a given Country code.</p>',
      operationId: 'GetCountrySpecsCountry',
    },
  })
  .get('/v1/coupons', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetCouponsQuery,
    body: V1Model.GetCouponsBody,
    response: { 200: V1Model.GetCouponsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your coupons.</p>',
      operationId: 'GetCoupons',
    },
  })
  .post('/v1/coupons', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostCouponsBody,
    response: { 200: 'Coupon', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can create coupons easily via the <a href="https://dashboard.stripe.com/coupons">coupon management</a> page of the Stripe dashboard. Coupon creation is also accessible via the API if you need to create coupons on the fly.</p>\n\n<p>A coupon has either a <code>percent_off</code> or an <code>amount_off</code> and <code>currency</code>. If you set an <code>amount_off</code>, that amount will be subtracted from any invoice’s subtotal. For example, an invoice with a subtotal of <currency>100</currency> will have a final total of <currency>0</currency> if a coupon with an <code>amount_off</code> of <amount>200</amount> is applied to it and an invoice with a subtotal of <currency>300</currency> will have a final total of <currency>100</currency> if a coupon with an <code>amount_off</code> of <amount>200</amount> is applied to it.</p>',
      operationId: 'PostCoupons',
    },
  })
  .get('/v1/coupons/:coupon', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCouponsCouponParams,
    query: V1Model.GetCouponsCouponQuery,
    body: V1Model.GetCouponsCouponBody,
    response: { 200: 'Coupon', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the coupon with the given ID.</p>',
      operationId: 'GetCouponsCoupon',
    },
  })
  .post('/v1/coupons/:coupon', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCouponsCouponParams,
    body: V1Model.PostCouponsCouponBody,
    response: { 200: 'Coupon', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the metadata of a coupon. Other coupon details (currency, duration, amount_off) are, by design, not editable.</p>',
      operationId: 'PostCouponsCoupon',
    },
  })
  .delete('/v1/coupons/:coupon', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteCouponsCouponParams,
    body: V1Model.DeleteCouponsCouponBody,
    response: { 200: 'DeletedCoupon', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can delete coupons via the <a href="https://dashboard.stripe.com/coupons">coupon management</a> page of the Stripe dashboard. However, deleting a coupon does not affect any customers who have already applied the coupon; it means that new customers can’t redeem the coupon. You can also delete coupons via the API.</p>',
      operationId: 'DeleteCouponsCoupon',
    },
  })
  .get('/v1/credit_notes', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetCreditNotesQuery,
    body: V1Model.GetCreditNotesBody,
    response: { 200: V1Model.GetCreditNotesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of credit notes.</p>',
      operationId: 'GetCreditNotes',
    },
  })
  .post('/v1/credit_notes', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostCreditNotesBody,
    response: { 200: 'CreditNote', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Issue a credit note to adjust the amount of a finalized invoice. For a <code>status=open</code> invoice, a credit note reduces\nits <code>amount_due</code>. For a <code>status=paid</code> invoice, a credit note does not affect its <code>amount_due</code>. Instead, it can result\nin any combination of the following:</p>\n\n<ul>\n<li>Refund: create a new refund (using <code>refund_amount</code>) or link an existing refund (using <code>refund</code>).</li>\n<li>Customer balance credit: credit the customer’s balance (using <code>credit_amount</code>) which will be automatically applied to their next invoice when it’s finalized.</li>\n<li>Outside of Stripe credit: record the amount that is or will be credited outside of Stripe (using <code>out_of_band_amount</code>).</li>\n</ul>\n\n<p>For post-payment credit notes the sum of the refund, credit and outside of Stripe amounts must equal the credit note total.</p>\n\n<p>You may issue multiple credit notes for an invoice. Each credit note will increment the invoice’s <code>pre_payment_credit_notes_amount</code>\nor <code>post_payment_credit_notes_amount</code> depending on its <code>status</code> at the time of credit note creation.</p>',
      operationId: 'PostCreditNotes',
    },
  })
  .get('/v1/credit_notes/preview', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetCreditNotesPreviewQuery,
    body: V1Model.GetCreditNotesPreviewBody,
    response: { 200: 'CreditNote', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Get a preview of a credit note without creating it.</p>',
      operationId: 'GetCreditNotesPreview',
    },
  })
  .get('/v1/credit_notes/preview/lines', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetCreditNotesPreviewLinesQuery,
    body: V1Model.GetCreditNotesPreviewLinesBody,
    response: { 200: V1Model.GetCreditNotesPreviewLinesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When retrieving a credit note preview, you’ll get a <strong>lines</strong> property containing the first handful of those items. This URL you can retrieve the full (paginated) list of line items.</p>',
      operationId: 'GetCreditNotesPreviewLines',
    },
  })
  .get('/v1/credit_notes/:credit_note/lines', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCreditNotesCreditNoteLinesParams,
    query: V1Model.GetCreditNotesCreditNoteLinesQuery,
    body: V1Model.GetCreditNotesCreditNoteLinesBody,
    response: { 200: V1Model.GetCreditNotesCreditNoteLinesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When retrieving a credit note, you’ll get a <strong>lines</strong> property containing the the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
      operationId: 'GetCreditNotesCreditNoteLines',
    },
  })
  .get('/v1/credit_notes/:credit_note', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCreditNotesIdParams,
    query: V1Model.GetCreditNotesIdQuery,
    body: V1Model.GetCreditNotesIdBody,
    response: { 200: 'CreditNote', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the credit note object with the given identifier.</p>',
      operationId: 'GetCreditNotesId',
    },
  })
  .post('/v1/credit_notes/:credit_note', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCreditNotesIdParams,
    body: V1Model.PostCreditNotesIdBody,
    response: { 200: 'CreditNote', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates an existing credit note.</p>',
      operationId: 'PostCreditNotesId',
    },
  })
  .post('/v1/credit_notes/:credit_note/void', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCreditNotesIdVoidParams,
    body: V1Model.PostCreditNotesIdVoidBody,
    response: { 200: 'CreditNote', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Marks a credit note as void. Learn more about <a href="/docs/billing/invoices/credit-notes#voiding">voiding credit notes</a>.</p>',
      operationId: 'PostCreditNotesIdVoid',
    },
  })
  .get('/v1/customers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetCustomersQuery,
    body: V1Model.GetCustomersBody,
    response: { 200: V1Model.GetCustomersResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of your customers. The customers are returned sorted by creation date, with the most recent customers appearing first.</p>',
      operationId: 'GetCustomers',
    },
  })
  .post('/v1/customers', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostCustomersBody,
    response: { 200: 'Customer', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new customer object.</p>',
      operationId: 'PostCustomers',
    },
  })
  .get('/v1/customers/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetCustomersSearchQuery,
    body: V1Model.GetCustomersSearchBody,
    response: { 200: V1Model.GetCustomersSearchResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Search for customers you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
      operationId: 'GetCustomersSearch',
    },
  })
  .get('/v1/customers/:customer', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerParams,
    query: V1Model.GetCustomersCustomerQuery,
    body: V1Model.GetCustomersCustomerBody,
    response: { 200: V1Model.GetCustomersCustomerResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a Customer object.</p>',
      operationId: 'GetCustomersCustomer',
    },
  })
  .post('/v1/customers/:customer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerParams,
    body: V1Model.PostCustomersCustomerBody,
    response: { 200: 'Customer', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified customer by setting the values of the parameters passed. Any parameters not provided will be left unchanged. For example, if you pass the <strong>source</strong> parameter, that becomes the customer’s active source (e.g., a card) to be used for all charges in the future. When you update a customer to a new valid card source by passing the <strong>source</strong> parameter: for each of the customer’s current subscriptions, if the subscription bills automatically and is in the <code>past_due</code> state, then the latest open invoice for the subscription with automatic collection enabled will be retried. This retry will not count as an automatic retry, and will not affect the next regularly scheduled payment for the invoice. Changing the <strong>default_source</strong> for a customer will not trigger this behavior.</p>\n\n<p>This request accepts mostly the same arguments as the customer creation call.</p>',
      operationId: 'PostCustomersCustomer',
    },
  })
  .delete('/v1/customers/:customer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteCustomersCustomerParams,
    body: V1Model.DeleteCustomersCustomerBody,
    response: { 200: 'DeletedCustomer', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Permanently deletes a customer. It cannot be undone. Also immediately cancels any active subscriptions on the customer.</p>',
      operationId: 'DeleteCustomersCustomer',
    },
  })
  .get('/v1/customers/:customer/balance_transactions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerBalanceTransactionsParams,
    query: V1Model.GetCustomersCustomerBalanceTransactionsQuery,
    body: V1Model.GetCustomersCustomerBalanceTransactionsBody,
    response: { 200: V1Model.GetCustomersCustomerBalanceTransactionsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of transactions that updated the customer’s <a href="/docs/billing/customer/balance">balances</a>.</p>',
      operationId: 'GetCustomersCustomerBalanceTransactions',
    },
  })
  .post('/v1/customers/:customer/balance_transactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerBalanceTransactionsParams,
    body: V1Model.PostCustomersCustomerBalanceTransactionsBody,
    response: { 200: 'CustomerBalanceTransaction', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates an immutable transaction that updates the customer’s credit <a href="/docs/billing/customer/balance">balance</a>.</p>',
      operationId: 'PostCustomersCustomerBalanceTransactions',
    },
  })
  .get(
    '/v1/customers/:customer/balance_transactions/:transaction',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GetCustomersCustomerBalanceTransactionsTransactionParams,
      query: V1Model.GetCustomersCustomerBalanceTransactionsTransactionQuery,
      body: V1Model.GetCustomersCustomerBalanceTransactionsTransactionBody,
      response: { 200: 'CustomerBalanceTransaction', default: 'Error' },
      detail: {
        tags: [],
        description:
          '<p>Retrieves a specific customer balance transaction that updated the customer’s <a href="/docs/billing/customer/balance">balances</a>.</p>',
        operationId: 'GetCustomersCustomerBalanceTransactionsTransaction',
      },
    },
  )
  .post('/v1/customers/:customer/balance_transactions/:transaction', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerBalanceTransactionsTransactionParams,
    body: V1Model.PostCustomersCustomerBalanceTransactionsTransactionBody,
    response: { 200: 'CustomerBalanceTransaction', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Most credit balance transaction fields are immutable, but you may update its <code>description</code> and <code>metadata</code>.</p>',
      operationId: 'PostCustomersCustomerBalanceTransactionsTransaction',
    },
  })
  .get('/v1/customers/:customer/bank_accounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerBankAccountsParams,
    query: V1Model.GetCustomersCustomerBankAccountsQuery,
    body: V1Model.GetCustomersCustomerBankAccountsBody,
    response: { 200: V1Model.GetCustomersCustomerBankAccountsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can see a list of the bank accounts belonging to a Customer. Note that the 10 most recent sources are always available by default on the Customer. If you need more than those 10, you can use this API method and the <code>limit</code> and <code>starting_after</code> parameters to page through additional bank accounts.</p>',
      operationId: 'GetCustomersCustomerBankAccounts',
    },
  })
  .post('/v1/customers/:customer/bank_accounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerBankAccountsParams,
    body: V1Model.PostCustomersCustomerBankAccountsBody,
    response: { 200: 'PaymentSource', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When you create a new credit card, you must specify a customer or recipient on which to create it.</p>\n\n<p>If the card’s owner has no default card, then the new card will become the default.\nHowever, if the owner already has a default, then it will not change.\nTo change the default, you should <a href="/docs/api#update_customer">update the customer</a> to have a new <code>default_source</code>.</p>',
      operationId: 'PostCustomersCustomerBankAccounts',
    },
  })
  .get('/v1/customers/:customer/bank_accounts/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerBankAccountsIdParams,
    query: V1Model.GetCustomersCustomerBankAccountsIdQuery,
    body: V1Model.GetCustomersCustomerBankAccountsIdBody,
    response: { 200: 'BankAccount', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>By default, you can see the 10 most recent sources stored on a Customer directly on the object, but you can also retrieve details about a specific bank account stored on the Stripe account.</p>',
      operationId: 'GetCustomersCustomerBankAccountsId',
    },
  })
  .post('/v1/customers/:customer/bank_accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerBankAccountsIdParams,
    body: V1Model.PostCustomersCustomerBankAccountsIdBody,
    response: { 200: V1Model.PostCustomersCustomerBankAccountsIdResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Update a specified source for a given customer.</p>',
      operationId: 'PostCustomersCustomerBankAccountsId',
    },
  })
  .delete('/v1/customers/:customer/bank_accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteCustomersCustomerBankAccountsIdParams,
    body: V1Model.DeleteCustomersCustomerBankAccountsIdBody,
    response: { 200: V1Model.DeleteCustomersCustomerBankAccountsIdResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Delete a specified source for a given customer.</p>',
      operationId: 'DeleteCustomersCustomerBankAccountsId',
    },
  })
  .post('/v1/customers/:customer/bank_accounts/:id/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerBankAccountsIdVerifyParams,
    body: V1Model.PostCustomersCustomerBankAccountsIdVerifyBody,
    response: { 200: 'BankAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Verify a specified bank account for a given customer.</p>',
      operationId: 'PostCustomersCustomerBankAccountsIdVerify',
    },
  })
  .get('/v1/customers/:customer/cards', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerCardsParams,
    query: V1Model.GetCustomersCustomerCardsQuery,
    body: V1Model.GetCustomersCustomerCardsBody,
    response: { 200: V1Model.GetCustomersCustomerCardsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can see a list of the cards belonging to a customer.\nNote that the 10 most recent sources are always available on the <code>Customer</code> object.\nIf you need more than those 10, you can use this API method and the <code>limit</code> and <code>starting_after</code> parameters to page through additional cards.</p>',
      operationId: 'GetCustomersCustomerCards',
    },
  })
  .post('/v1/customers/:customer/cards', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerCardsParams,
    body: V1Model.PostCustomersCustomerCardsBody,
    response: { 200: 'PaymentSource', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When you create a new credit card, you must specify a customer or recipient on which to create it.</p>\n\n<p>If the card’s owner has no default card, then the new card will become the default.\nHowever, if the owner already has a default, then it will not change.\nTo change the default, you should <a href="/docs/api#update_customer">update the customer</a> to have a new <code>default_source</code>.</p>',
      operationId: 'PostCustomersCustomerCards',
    },
  })
  .get('/v1/customers/:customer/cards/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerCardsIdParams,
    query: V1Model.GetCustomersCustomerCardsIdQuery,
    body: V1Model.GetCustomersCustomerCardsIdBody,
    response: { 200: 'Card', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can always see the 10 most recent cards directly on a customer; this method lets you retrieve details about a specific card stored on the customer.</p>',
      operationId: 'GetCustomersCustomerCardsId',
    },
  })
  .post('/v1/customers/:customer/cards/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerCardsIdParams,
    body: V1Model.PostCustomersCustomerCardsIdBody,
    response: { 200: V1Model.PostCustomersCustomerCardsIdResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Update a specified source for a given customer.</p>',
      operationId: 'PostCustomersCustomerCardsId',
    },
  })
  .delete('/v1/customers/:customer/cards/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteCustomersCustomerCardsIdParams,
    body: V1Model.DeleteCustomersCustomerCardsIdBody,
    response: { 200: V1Model.DeleteCustomersCustomerCardsIdResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Delete a specified source for a given customer.</p>',
      operationId: 'DeleteCustomersCustomerCardsId',
    },
  })
  .get('/v1/customers/:customer/cash_balance', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerCashBalanceParams,
    query: V1Model.GetCustomersCustomerCashBalanceQuery,
    body: V1Model.GetCustomersCustomerCashBalanceBody,
    response: { 200: 'CashBalance', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a customer’s cash balance.</p>',
      operationId: 'GetCustomersCustomerCashBalance',
    },
  })
  .post('/v1/customers/:customer/cash_balance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerCashBalanceParams,
    body: V1Model.PostCustomersCustomerCashBalanceBody,
    response: { 200: 'CashBalance', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Changes the settings on a customer’s cash balance.</p>',
      operationId: 'PostCustomersCustomerCashBalance',
    },
  })
  .get('/v1/customers/:customer/cash_balance_transactions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerCashBalanceTransactionsParams,
    query: V1Model.GetCustomersCustomerCashBalanceTransactionsQuery,
    body: V1Model.GetCustomersCustomerCashBalanceTransactionsBody,
    response: {
      200: V1Model.GetCustomersCustomerCashBalanceTransactionsResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of transactions that modified the customer’s <a href="/docs/payments/customer-balance">cash balance</a>.</p>',
      operationId: 'GetCustomersCustomerCashBalanceTransactions',
    },
  })
  .get(
    '/v1/customers/:customer/cash_balance_transactions/:transaction',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GetCustomersCustomerCashBalanceTransactionsTransactionParams,
      query: V1Model.GetCustomersCustomerCashBalanceTransactionsTransactionQuery,
      body: V1Model.GetCustomersCustomerCashBalanceTransactionsTransactionBody,
      response: { 200: 'CustomerCashBalanceTransaction', default: 'Error' },
      detail: {
        tags: [],
        description:
          '<p>Retrieves a specific cash balance transaction, which updated the customer’s <a href="/docs/payments/customer-balance">cash balance</a>.</p>',
        operationId: 'GetCustomersCustomerCashBalanceTransactionsTransaction',
      },
    },
  )
  .get('/v1/customers/:customer/discount', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerDiscountParams,
    query: V1Model.GetCustomersCustomerDiscountQuery,
    body: V1Model.GetCustomersCustomerDiscountBody,
    response: { 200: 'Discount', default: 'Error' },
    detail: { tags: [], operationId: 'GetCustomersCustomerDiscount' },
  })
  .delete('/v1/customers/:customer/discount', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteCustomersCustomerDiscountParams,
    body: V1Model.DeleteCustomersCustomerDiscountBody,
    response: { 200: 'DeletedDiscount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Removes the currently applied discount on a customer.</p>',
      operationId: 'DeleteCustomersCustomerDiscount',
    },
  })
  .post('/v1/customers/:customer/funding_instructions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerFundingInstructionsParams,
    body: V1Model.PostCustomersCustomerFundingInstructionsBody,
    response: { 200: 'FundingInstructions', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieve funding instructions for a customer cash balance. If funding instructions do not yet exist for the customer, new\nfunding instructions will be created. If funding instructions have already been created for a given customer, the same\nfunding instructions will be retrieved. In other words, we will return the same funding instructions each time.</p>',
      operationId: 'PostCustomersCustomerFundingInstructions',
    },
  })
  .get('/v1/customers/:customer/payment_methods', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerPaymentMethodsParams,
    query: V1Model.GetCustomersCustomerPaymentMethodsQuery,
    body: V1Model.GetCustomersCustomerPaymentMethodsBody,
    response: { 200: V1Model.GetCustomersCustomerPaymentMethodsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of PaymentMethods for a given Customer</p>',
      operationId: 'GetCustomersCustomerPaymentMethods',
    },
  })
  .get('/v1/customers/:customer/payment_methods/:payment_method', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerPaymentMethodsPaymentMethodParams,
    query: V1Model.GetCustomersCustomerPaymentMethodsPaymentMethodQuery,
    body: V1Model.GetCustomersCustomerPaymentMethodsPaymentMethodBody,
    response: { 200: 'PaymentMethod', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a PaymentMethod object for a given Customer.</p>',
      operationId: 'GetCustomersCustomerPaymentMethodsPaymentMethod',
    },
  })
  .get('/v1/customers/:customer/sources', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerSourcesParams,
    query: V1Model.GetCustomersCustomerSourcesQuery,
    body: V1Model.GetCustomersCustomerSourcesBody,
    response: { 200: V1Model.GetCustomersCustomerSourcesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>List sources for a specified customer.</p>',
      operationId: 'GetCustomersCustomerSources',
    },
  })
  .post('/v1/customers/:customer/sources', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerSourcesParams,
    body: V1Model.PostCustomersCustomerSourcesBody,
    response: { 200: 'PaymentSource', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When you create a new credit card, you must specify a customer or recipient on which to create it.</p>\n\n<p>If the card’s owner has no default card, then the new card will become the default.\nHowever, if the owner already has a default, then it will not change.\nTo change the default, you should <a href="/docs/api#update_customer">update the customer</a> to have a new <code>default_source</code>.</p>',
      operationId: 'PostCustomersCustomerSources',
    },
  })
  .get('/v1/customers/:customer/sources/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerSourcesIdParams,
    query: V1Model.GetCustomersCustomerSourcesIdQuery,
    body: V1Model.GetCustomersCustomerSourcesIdBody,
    response: { 200: 'PaymentSource', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieve a specified source for a given customer.</p>',
      operationId: 'GetCustomersCustomerSourcesId',
    },
  })
  .post('/v1/customers/:customer/sources/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerSourcesIdParams,
    body: V1Model.PostCustomersCustomerSourcesIdBody,
    response: { 200: V1Model.PostCustomersCustomerSourcesIdResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Update a specified source for a given customer.</p>',
      operationId: 'PostCustomersCustomerSourcesId',
    },
  })
  .delete('/v1/customers/:customer/sources/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteCustomersCustomerSourcesIdParams,
    body: V1Model.DeleteCustomersCustomerSourcesIdBody,
    response: { 200: V1Model.DeleteCustomersCustomerSourcesIdResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Delete a specified source for a given customer.</p>',
      operationId: 'DeleteCustomersCustomerSourcesId',
    },
  })
  .post('/v1/customers/:customer/sources/:id/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerSourcesIdVerifyParams,
    body: V1Model.PostCustomersCustomerSourcesIdVerifyBody,
    response: { 200: 'BankAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Verify a specified bank account for a given customer.</p>',
      operationId: 'PostCustomersCustomerSourcesIdVerify',
    },
  })
  .get('/v1/customers/:customer/subscriptions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerSubscriptionsParams,
    query: V1Model.GetCustomersCustomerSubscriptionsQuery,
    body: V1Model.GetCustomersCustomerSubscriptionsBody,
    response: { 200: V1Model.GetCustomersCustomerSubscriptionsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can see a list of the customer’s active subscriptions. Note that the 10 most recent active subscriptions are always available by default on the customer object. If you need more than those 10, you can use the limit and starting_after parameters to page through additional subscriptions.</p>',
      operationId: 'GetCustomersCustomerSubscriptions',
    },
  })
  .post('/v1/customers/:customer/subscriptions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerSubscriptionsParams,
    body: V1Model.PostCustomersCustomerSubscriptionsBody,
    response: { 200: 'Subscription', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new subscription on an existing customer.</p>',
      operationId: 'PostCustomersCustomerSubscriptions',
    },
  })
  .get(
    '/v1/customers/:customer/subscriptions/:subscription_exposed_id',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GetCustomersCustomerSubscriptionsSubscriptionExposedIdParams,
      query: V1Model.GetCustomersCustomerSubscriptionsSubscriptionExposedIdQuery,
      body: V1Model.GetCustomersCustomerSubscriptionsSubscriptionExposedIdBody,
      response: { 200: 'Subscription', default: 'Error' },
      detail: {
        tags: [],
        description: '<p>Retrieves the subscription with the given ID.</p>',
        operationId: 'GetCustomersCustomerSubscriptionsSubscriptionExposedId',
      },
    },
  )
  .post(
    '/v1/customers/:customer/subscriptions/:subscription_exposed_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PostCustomersCustomerSubscriptionsSubscriptionExposedIdParams,
      body: V1Model.PostCustomersCustomerSubscriptionsSubscriptionExposedIdBody,
      response: { 200: 'Subscription', default: 'Error' },
      detail: {
        tags: [],
        description:
          '<p>Updates an existing subscription on a customer to match the specified parameters. When changing plans or quantities, we will optionally prorate the price we charge next month to make up for any price changes. To preview how the proration will be calculated, use the <a href="#upcoming_invoice">upcoming invoice</a> endpoint.</p>',
        operationId: 'PostCustomersCustomerSubscriptionsSubscriptionExposedId',
      },
    },
  )
  .delete(
    '/v1/customers/:customer/subscriptions/:subscription_exposed_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdParams,
      body: V1Model.DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdBody,
      response: { 200: 'Subscription', default: 'Error' },
      detail: {
        tags: [],
        description:
          '<p>Cancels a customer’s subscription. If you set the <code>at_period_end</code> parameter to <code>true</code>, the subscription will remain active until the end of the period, at which point it will be canceled and not renewed. Otherwise, with the default <code>false</code> value, the subscription is terminated immediately. In either case, the customer will not be charged again for the subscription.</p>\n\n<p>Note, however, that any pending invoice items that you’ve created will still be charged for at the end of the period, unless manually <a href="#delete_invoiceitem">deleted</a>. If you’ve set the subscription to cancel at the end of the period, any pending prorations will also be left in place and collected at the end of the period. But if the subscription is set to cancel immediately, pending prorations will be removed.</p>\n\n<p>By default, upon subscription cancellation, Stripe will stop automatic collection of all finalized invoices for the customer. This is intended to prevent unexpected payment attempts after the customer has canceled a subscription. However, you can resume automatic collection of the invoices manually after subscription cancellation to have us proceed. Or, you could check for unpaid invoices before allowing the customer to cancel the subscription at all.</p>',
        operationId: 'DeleteCustomersCustomerSubscriptionsSubscriptionExposedId',
      },
    },
  )
  .get(
    '/v1/customers/:customer/subscriptions/:subscription_exposed_id/discount',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountParams,
      query: V1Model.GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountQuery,
      body: V1Model.GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountBody,
      response: { 200: 'Discount', default: 'Error' },
      detail: {
        tags: [],
        operationId: 'GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount',
      },
    },
  )
  .delete(
    '/v1/customers/:customer/subscriptions/:subscription_exposed_id/discount',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountParams,
      body: V1Model.DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountBody,
      response: { 200: 'DeletedDiscount', default: 'Error' },
      detail: {
        tags: [],
        description: '<p>Removes the currently applied discount on a customer.</p>',
        operationId: 'DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount',
      },
    },
  )
  .get('/v1/customers/:customer/tax_ids', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerTaxIdsParams,
    query: V1Model.GetCustomersCustomerTaxIdsQuery,
    body: V1Model.GetCustomersCustomerTaxIdsBody,
    response: { 200: V1Model.GetCustomersCustomerTaxIdsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of tax IDs for a customer.</p>',
      operationId: 'GetCustomersCustomerTaxIds',
    },
  })
  .post('/v1/customers/:customer/tax_ids', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostCustomersCustomerTaxIdsParams,
    body: V1Model.PostCustomersCustomerTaxIdsBody,
    response: { 200: 'TaxId', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new <code>TaxID</code> object for a customer.</p>',
      operationId: 'PostCustomersCustomerTaxIds',
    },
  })
  .get('/v1/customers/:customer/tax_ids/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetCustomersCustomerTaxIdsIdParams,
    query: V1Model.GetCustomersCustomerTaxIdsIdQuery,
    body: V1Model.GetCustomersCustomerTaxIdsIdBody,
    response: { 200: 'TaxId', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the <code>TaxID</code> object with the given identifier.</p>',
      operationId: 'GetCustomersCustomerTaxIdsId',
    },
  })
  .delete('/v1/customers/:customer/tax_ids/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteCustomersCustomerTaxIdsIdParams,
    body: V1Model.DeleteCustomersCustomerTaxIdsIdBody,
    response: { 200: 'DeletedTaxId', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Deletes an existing <code>TaxID</code> object.</p>',
      operationId: 'DeleteCustomersCustomerTaxIdsId',
    },
  })
  .get('/v1/disputes', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetDisputesQuery,
    body: V1Model.GetDisputesBody,
    response: { 200: V1Model.GetDisputesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your disputes.</p>',
      operationId: 'GetDisputes',
    },
  })
  .get('/v1/disputes/:dispute', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetDisputesDisputeParams,
    query: V1Model.GetDisputesDisputeQuery,
    body: V1Model.GetDisputesDisputeBody,
    response: { 200: 'Dispute', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the dispute with the given ID.</p>',
      operationId: 'GetDisputesDispute',
    },
  })
  .post('/v1/disputes/:dispute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostDisputesDisputeParams,
    body: V1Model.PostDisputesDisputeBody,
    response: { 200: 'Dispute', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When you get a dispute, contacting your customer is always the best first step. If that doesn’t work, you can submit evidence to help us resolve the dispute in your favor. You can do this in your <a href="https://dashboard.stripe.com/disputes">dashboard</a>, but if you prefer, you can use the API to submit evidence programmatically.</p>\n\n<p>Depending on your dispute type, different evidence fields will give you a better chance of winning your dispute. To figure out which evidence fields to provide, see our <a href="/docs/disputes/categories">guide to dispute types</a>.</p>',
      operationId: 'PostDisputesDispute',
    },
  })
  .post('/v1/disputes/:dispute/close', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostDisputesDisputeCloseParams,
    body: V1Model.PostDisputesDisputeCloseBody,
    response: { 200: 'Dispute', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Closing the dispute for a charge indicates that you do not have any evidence to submit and are essentially dismissing the dispute, acknowledging it as lost.</p>\n\n<p>The status of the dispute will change from <code>needs_response</code> to <code>lost</code>. <em>Closing a dispute is irreversible</em>.</p>',
      operationId: 'PostDisputesDisputeClose',
    },
  })
  .post('/v1/ephemeral_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostEphemeralKeysBody,
    response: { 200: 'EphemeralKey', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a short-lived API key for a given resource.</p>',
      operationId: 'PostEphemeralKeys',
    },
  })
  .delete('/v1/ephemeral_keys/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteEphemeralKeysKeyParams,
    body: V1Model.DeleteEphemeralKeysKeyBody,
    response: { 200: 'EphemeralKey', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Invalidates a short-lived API key for a given resource.</p>',
      operationId: 'DeleteEphemeralKeysKey',
    },
  })
  .get('/v1/events', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetEventsQuery,
    body: V1Model.GetEventsBody,
    response: { 200: V1Model.GetEventsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>List events, going back up to 30 days. Each event data is rendered according to Stripe API version at its creation time, specified in <a href="/docs/api/events/object">event object</a> <code>api_version</code> attribute (not according to your current Stripe API version or <code>Stripe-Version</code> header).</p>',
      operationId: 'GetEvents',
    },
  })
  .get('/v1/events/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetEventsIdParams,
    query: V1Model.GetEventsIdQuery,
    body: V1Model.GetEventsIdBody,
    response: { 200: 'Event', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an event. Supply the unique identifier of the event, which you might have received in a webhook.</p>',
      operationId: 'GetEventsId',
    },
  })
  .get('/v1/exchange_rates', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetExchangeRatesQuery,
    body: V1Model.GetExchangeRatesBody,
    response: { 200: V1Model.GetExchangeRatesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of objects that contain the rates at which foreign currencies are converted to one another. Only shows the currencies for which Stripe supports.</p>',
      operationId: 'GetExchangeRates',
    },
  })
  .get('/v1/exchange_rates/:rate_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetExchangeRatesRateIdParams,
    query: V1Model.GetExchangeRatesRateIdQuery,
    body: V1Model.GetExchangeRatesRateIdBody,
    response: { 200: 'ExchangeRate', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the exchange rates from the given currency to every supported currency.</p>',
      operationId: 'GetExchangeRatesRateId',
    },
  })
  .get('/v1/file_links', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetFileLinksQuery,
    body: V1Model.GetFileLinksBody,
    response: { 200: V1Model.GetFileLinksResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of file links.</p>',
      operationId: 'GetFileLinks',
    },
  })
  .post('/v1/file_links', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostFileLinksBody,
    response: { 200: 'FileLink', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new file link object.</p>',
      operationId: 'PostFileLinks',
    },
  })
  .get('/v1/file_links/:link', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetFileLinksLinkParams,
    query: V1Model.GetFileLinksLinkQuery,
    body: V1Model.GetFileLinksLinkBody,
    response: { 200: 'FileLink', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the file link with the given ID.</p>',
      operationId: 'GetFileLinksLink',
    },
  })
  .post('/v1/file_links/:link', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostFileLinksLinkParams,
    body: V1Model.PostFileLinksLinkBody,
    response: { 200: 'FileLink', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates an existing file link object. Expired links can no longer be updated.</p>',
      operationId: 'PostFileLinksLink',
    },
  })
  .get('/v1/files', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetFilesQuery,
    body: V1Model.GetFilesBody,
    response: { 200: V1Model.GetFilesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of the files that your account has access to. The files are returned sorted by creation date, with the most recently created files appearing first.</p>',
      operationId: 'GetFiles',
    },
  })
  .post('/v1/files', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostFilesBody,
    response: { 200: 'File', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>To upload a file to Stripe, you’ll need to send a request of type <code>multipart/form-data</code>. The request should contain the file you would like to upload, as well as the parameters for creating a file.</p>\n\n<p>All of Stripe’s officially supported Client libraries should have support for sending <code>multipart/form-data</code>.</p>',
      operationId: 'PostFiles',
    },
  })
  .get('/v1/files/:file', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetFilesFileParams,
    query: V1Model.GetFilesFileQuery,
    body: V1Model.GetFilesFileBody,
    response: { 200: 'File', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing file object. Supply the unique file ID from a file, and Stripe will return the corresponding file object. To access file contents, see the <a href="/docs/file-upload#download-file-contents">File Upload Guide</a>.</p>',
      operationId: 'GetFilesFile',
    },
  })
  .get('/v1/financial_connections/accounts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetFinancialConnectionsAccountsQuery,
    body: V1Model.GetFinancialConnectionsAccountsBody,
    response: { 200: V1Model.GetFinancialConnectionsAccountsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of Financial Connections <code>Account</code> objects.</p>',
      operationId: 'GetFinancialConnectionsAccounts',
    },
  })
  .get('/v1/financial_connections/accounts/:account', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetFinancialConnectionsAccountsAccountParams,
    query: V1Model.GetFinancialConnectionsAccountsAccountQuery,
    body: V1Model.GetFinancialConnectionsAccountsAccountBody,
    response: { 200: 'FinancialConnectionsAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of an Financial Connections <code>Account</code>.</p>',
      operationId: 'GetFinancialConnectionsAccountsAccount',
    },
  })
  .post('/v1/financial_connections/accounts/:account/disconnect', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostFinancialConnectionsAccountsAccountDisconnectParams,
    body: V1Model.PostFinancialConnectionsAccountsAccountDisconnectBody,
    response: { 200: 'FinancialConnectionsAccount', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Disables your access to a Financial Connections <code>Account</code>. You will no longer be able to access data associated with the account (e.g. balances, transactions).</p>',
      operationId: 'PostFinancialConnectionsAccountsAccountDisconnect',
    },
  })
  .get('/v1/financial_connections/accounts/:account/owners', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetFinancialConnectionsAccountsAccountOwnersParams,
    query: V1Model.GetFinancialConnectionsAccountsAccountOwnersQuery,
    body: V1Model.GetFinancialConnectionsAccountsAccountOwnersBody,
    response: {
      200: V1Model.GetFinancialConnectionsAccountsAccountOwnersResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description: '<p>Lists all owners for a given <code>Account</code></p>',
      operationId: 'GetFinancialConnectionsAccountsAccountOwners',
    },
  })
  .post('/v1/financial_connections/accounts/:account/refresh', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostFinancialConnectionsAccountsAccountRefreshParams,
    body: V1Model.PostFinancialConnectionsAccountsAccountRefreshBody,
    response: { 200: 'FinancialConnectionsAccount', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Refreshes the data associated with a Financial Connections <code>Account</code>.</p>',
      operationId: 'PostFinancialConnectionsAccountsAccountRefresh',
    },
  })
  .post('/v1/financial_connections/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostFinancialConnectionsSessionsBody,
    response: { 200: 'FinancialConnectionsSession', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>To launch the Financial Connections authorization flow, create a <code>Session</code>. The session’s <code>client_secret</code> can be used to launch the flow using Stripe.js.</p>',
      operationId: 'PostFinancialConnectionsSessions',
    },
  })
  .get('/v1/financial_connections/sessions/:session', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetFinancialConnectionsSessionsSessionParams,
    query: V1Model.GetFinancialConnectionsSessionsSessionQuery,
    body: V1Model.GetFinancialConnectionsSessionsSessionBody,
    response: { 200: 'FinancialConnectionsSession', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of a Financial Connections <code>Session</code></p>',
      operationId: 'GetFinancialConnectionsSessionsSession',
    },
  })
  .get('/v1/identity/verification_reports', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetIdentityVerificationReportsQuery,
    body: V1Model.GetIdentityVerificationReportsBody,
    response: { 200: V1Model.GetIdentityVerificationReportsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>List all verification reports.</p>',
      operationId: 'GetIdentityVerificationReports',
    },
  })
  .get('/v1/identity/verification_reports/:report', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetIdentityVerificationReportsReportParams,
    query: V1Model.GetIdentityVerificationReportsReportQuery,
    body: V1Model.GetIdentityVerificationReportsReportBody,
    response: { 200: 'IdentityVerificationReport', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves an existing VerificationReport</p>',
      operationId: 'GetIdentityVerificationReportsReport',
    },
  })
  .get('/v1/identity/verification_sessions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetIdentityVerificationSessionsQuery,
    body: V1Model.GetIdentityVerificationSessionsBody,
    response: { 200: V1Model.GetIdentityVerificationSessionsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of VerificationSessions</p>',
      operationId: 'GetIdentityVerificationSessions',
    },
  })
  .post('/v1/identity/verification_sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostIdentityVerificationSessionsBody,
    response: { 200: 'IdentityVerificationSession', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a VerificationSession object.</p>\n\n<p>After the VerificationSession is created, display a verification modal using the session <code>client_secret</code> or send your users to the session’s <code>url</code>.</p>\n\n<p>If your API key is in test mode, verification checks won’t actually process, though everything else will occur as if in live mode.</p>\n\n<p>Related guide: <a href="/docs/identity/verify-identity-documents">Verify your users’ identity documents</a>.</p>',
      operationId: 'PostIdentityVerificationSessions',
    },
  })
  .get('/v1/identity/verification_sessions/:session', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetIdentityVerificationSessionsSessionParams,
    query: V1Model.GetIdentityVerificationSessionsSessionQuery,
    body: V1Model.GetIdentityVerificationSessionsSessionBody,
    response: { 200: 'IdentityVerificationSession', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of a VerificationSession that was previously created.</p>\n\n<p>When the session status is <code>requires_input</code>, you can use this method to retrieve a valid\n<code>client_secret</code> or <code>url</code> to allow re-submission.</p>',
      operationId: 'GetIdentityVerificationSessionsSession',
    },
  })
  .post('/v1/identity/verification_sessions/:session', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIdentityVerificationSessionsSessionParams,
    body: V1Model.PostIdentityVerificationSessionsSessionBody,
    response: { 200: 'IdentityVerificationSession', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates a VerificationSession object.</p>\n\n<p>When the session status is <code>requires_input</code>, you can use this method to update the\nverification check and options.</p>',
      operationId: 'PostIdentityVerificationSessionsSession',
    },
  })
  .post('/v1/identity/verification_sessions/:session/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIdentityVerificationSessionsSessionCancelParams,
    body: V1Model.PostIdentityVerificationSessionsSessionCancelBody,
    response: { 200: 'IdentityVerificationSession', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>A VerificationSession object can be canceled when it is in <code>requires_input</code> <a href="/docs/identity/how-sessions-work">status</a>.</p>\n\n<p>Once canceled, future submission attempts are disabled. This cannot be undone. <a href="/docs/identity/verification-sessions#cancel">Learn more</a>.</p>',
      operationId: 'PostIdentityVerificationSessionsSessionCancel',
    },
  })
  .post('/v1/identity/verification_sessions/:session/redact', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIdentityVerificationSessionsSessionRedactParams,
    body: V1Model.PostIdentityVerificationSessionsSessionRedactBody,
    response: { 200: 'IdentityVerificationSession', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Redact a VerificationSession to remove all collected information from Stripe. This will redact\nthe VerificationSession and all objects related to it, including VerificationReports, Events,\nrequest logs, etc.</p>\n\n<p>A VerificationSession object can be redacted when it is in <code>requires_input</code> or <code>verified</code>\n<a href="/docs/identity/how-sessions-work">status</a>. Redacting a VerificationSession in <code>requires_action</code>\nstate will automatically cancel it.</p>\n\n<p>The redaction process may take up to four days. When the redaction process is in progress, the\nVerificationSession’s <code>redaction.status</code> field will be set to <code>processing</code>; when the process is\nfinished, it will change to <code>redacted</code> and an <code>identity.verification_session.redacted</code> event\nwill be emitted.</p>\n\n<p>Redaction is irreversible. Redacted objects are still accessible in the Stripe API, but all the\nfields that contain personal data will be replaced by the string <code>[redacted]</code> or a similar\nplaceholder. The <code>metadata</code> field will also be erased. Redacted objects cannot be updated or\nused for any purpose.</p>\n\n<p><a href="/docs/identity/verification-sessions#redact">Learn more</a>.</p>',
      operationId: 'PostIdentityVerificationSessionsSessionRedact',
    },
  })
  .get('/v1/invoiceitems', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetInvoiceitemsQuery,
    body: V1Model.GetInvoiceitemsBody,
    response: { 200: V1Model.GetInvoiceitemsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first.</p>',
      operationId: 'GetInvoiceitems',
    },
  })
  .post('/v1/invoiceitems', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostInvoiceitemsBody,
    response: { 200: 'Invoiceitem', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified.</p>',
      operationId: 'PostInvoiceitems',
    },
  })
  .get('/v1/invoiceitems/:invoiceitem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetInvoiceitemsInvoiceitemParams,
    query: V1Model.GetInvoiceitemsInvoiceitemQuery,
    body: V1Model.GetInvoiceitemsInvoiceitemBody,
    response: { 200: 'Invoiceitem', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the invoice item with the given ID.</p>',
      operationId: 'GetInvoiceitemsInvoiceitem',
    },
  })
  .post('/v1/invoiceitems/:invoiceitem', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostInvoiceitemsInvoiceitemParams,
    body: V1Model.PostInvoiceitemsInvoiceitemBody,
    response: { 200: 'Invoiceitem', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it’s attached to is closed.</p>',
      operationId: 'PostInvoiceitemsInvoiceitem',
    },
  })
  .delete('/v1/invoiceitems/:invoiceitem', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteInvoiceitemsInvoiceitemParams,
    body: V1Model.DeleteInvoiceitemsInvoiceitemBody,
    response: { 200: 'DeletedInvoiceitem', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they’re not attached to invoices, or if it’s attached to a draft invoice.</p>',
      operationId: 'DeleteInvoiceitemsInvoiceitem',
    },
  })
  .get('/v1/invoices', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetInvoicesQuery,
    body: V1Model.GetInvoicesBody,
    response: { 200: V1Model.GetInvoicesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can list all invoices, or list the invoices for a specific customer. The invoices are returned sorted by creation date, with the most recently created invoices appearing first.</p>',
      operationId: 'GetInvoices',
    },
  })
  .post('/v1/invoices', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostInvoicesBody,
    response: { 200: 'Invoice', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>This endpoint creates a draft invoice for a given customer. The invoice remains a draft until you <a href="#finalize_invoice">finalize</a> the invoice, which allows you to <a href="#pay_invoice">pay</a> or <a href="#send_invoice">send</a> the invoice to your customers.</p>',
      operationId: 'PostInvoices',
    },
  })
  .get('/v1/invoices/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetInvoicesSearchQuery,
    body: V1Model.GetInvoicesSearchBody,
    response: { 200: V1Model.GetInvoicesSearchResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Search for invoices you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
      operationId: 'GetInvoicesSearch',
    },
  })
  .get('/v1/invoices/upcoming', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetInvoicesUpcomingQuery,
    body: V1Model.GetInvoicesUpcomingBody,
    response: { 200: 'Invoice', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>At any time, you can preview the upcoming invoice for a customer. This will show you all the charges that are pending, including subscription renewal charges, invoice item charges, etc. It will also show you any discounts that are applicable to the invoice.</p>\n\n<p>Note that when you are viewing an upcoming invoice, you are simply viewing a preview – the invoice has not yet been created. As such, the upcoming invoice will not show up in invoice listing calls, and you cannot use the API to pay or edit the invoice. If you want to change the amount that your customer will be billed, you can add, remove, or update pending invoice items, or update the customer’s discount.</p>\n\n<p>You can preview the effects of updating a subscription, including a preview of what proration will take place. To ensure that the actual proration is calculated exactly the same as the previewed proration, you should pass a <code>proration_date</code> parameter when doing the actual subscription update. The value passed in should be the same as the <code>subscription_proration_date</code> returned on the upcoming invoice resource. The recommended way to get only the prorations being previewed is to consider only proration line items where <code>period[start]</code> is equal to the <code>subscription_proration_date</code> on the upcoming invoice resource.</p>',
      operationId: 'GetInvoicesUpcoming',
    },
  })
  .get('/v1/invoices/upcoming/lines', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetInvoicesUpcomingLinesQuery,
    body: V1Model.GetInvoicesUpcomingLinesBody,
    response: { 200: V1Model.GetInvoicesUpcomingLinesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When retrieving an upcoming invoice, you’ll get a <strong>lines</strong> property containing the total count of line items and the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
      operationId: 'GetInvoicesUpcomingLines',
    },
  })
  .get('/v1/invoices/:invoice', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetInvoicesInvoiceParams,
    query: V1Model.GetInvoicesInvoiceQuery,
    body: V1Model.GetInvoicesInvoiceBody,
    response: { 200: 'Invoice', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the invoice with the given ID.</p>',
      operationId: 'GetInvoicesInvoice',
    },
  })
  .post('/v1/invoices/:invoice', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostInvoicesInvoiceParams,
    body: V1Model.PostInvoicesInvoiceBody,
    response: { 200: 'Invoice', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Draft invoices are fully editable. Once an invoice is <a href="/docs/billing/invoices/workflow#finalized">finalized</a>,\nmonetary values, as well as <code>collection_method</code>, become uneditable.</p>\n\n<p>If you would like to stop the Stripe Billing engine from automatically finalizing, reattempting payments on,\nsending reminders for, or <a href="/docs/billing/invoices/reconciliation">automatically reconciling</a> invoices, pass\n<code>auto_advance=false</code>.</p>',
      operationId: 'PostInvoicesInvoice',
    },
  })
  .delete('/v1/invoices/:invoice', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteInvoicesInvoiceParams,
    body: V1Model.DeleteInvoicesInvoiceBody,
    response: { 200: 'DeletedInvoice', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Permanently deletes a one-off invoice draft. This cannot be undone. Attempts to delete invoices that are no longer in a draft state will fail; once an invoice has been finalized or if an invoice is for a subscription, it must be <a href="#void_invoice">voided</a>.</p>',
      operationId: 'DeleteInvoicesInvoice',
    },
  })
  .post('/v1/invoices/:invoice/finalize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostInvoicesInvoiceFinalizeParams,
    body: V1Model.PostInvoicesInvoiceFinalizeBody,
    response: { 200: 'Invoice', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Stripe automatically finalizes drafts before sending and attempting payment on invoices. However, if you’d like to finalize a draft invoice manually, you can do so using this method.</p>',
      operationId: 'PostInvoicesInvoiceFinalize',
    },
  })
  .get('/v1/invoices/:invoice/lines', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetInvoicesInvoiceLinesParams,
    query: V1Model.GetInvoicesInvoiceLinesQuery,
    body: V1Model.GetInvoicesInvoiceLinesBody,
    response: { 200: V1Model.GetInvoicesInvoiceLinesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When retrieving an invoice, you’ll get a <strong>lines</strong> property containing the total count of line items and the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
      operationId: 'GetInvoicesInvoiceLines',
    },
  })
  .post('/v1/invoices/:invoice/mark_uncollectible', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostInvoicesInvoiceMarkUncollectibleParams,
    body: V1Model.PostInvoicesInvoiceMarkUncollectibleBody,
    response: { 200: 'Invoice', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Marking an invoice as uncollectible is useful for keeping track of bad debts that can be written off for accounting purposes.</p>',
      operationId: 'PostInvoicesInvoiceMarkUncollectible',
    },
  })
  .post('/v1/invoices/:invoice/pay', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostInvoicesInvoicePayParams,
    body: V1Model.PostInvoicesInvoicePayBody,
    response: { 200: 'Invoice', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Stripe automatically creates and then attempts to collect payment on invoices for customers on subscriptions according to your <a href="https://dashboard.stripe.com/account/billing/automatic">subscriptions settings</a>. However, if you’d like to attempt payment on an invoice out of the normal collection schedule or for some other reason, you can do so.</p>',
      operationId: 'PostInvoicesInvoicePay',
    },
  })
  .post('/v1/invoices/:invoice/send', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostInvoicesInvoiceSendParams,
    body: V1Model.PostInvoicesInvoiceSendBody,
    response: { 200: 'Invoice', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Stripe will automatically send invoices to customers according to your <a href="https://dashboard.stripe.com/account/billing/automatic">subscriptions settings</a>. However, if you’d like to manually send an invoice to your customer out of the normal schedule, you can do so. When sending invoices that have already been paid, there will be no reference to the payment in the email.</p>\n\n<p>Requests made in test-mode result in no emails being sent, despite sending an <code>invoice.sent</code> event.</p>',
      operationId: 'PostInvoicesInvoiceSend',
    },
  })
  .post('/v1/invoices/:invoice/void', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostInvoicesInvoiceVoidParams,
    body: V1Model.PostInvoicesInvoiceVoidBody,
    response: { 200: 'Invoice', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Mark a finalized invoice as void. This cannot be undone. Voiding an invoice is similar to <a href="#delete_invoice">deletion</a>, however it only applies to finalized invoices and maintains a papertrail where the invoice can still be found.</p>',
      operationId: 'PostInvoicesInvoiceVoid',
    },
  })
  .get('/v1/issuing/authorizations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetIssuingAuthorizationsQuery,
    body: V1Model.GetIssuingAuthorizationsBody,
    response: { 200: V1Model.GetIssuingAuthorizationsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of Issuing <code>Authorization</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
      operationId: 'GetIssuingAuthorizations',
    },
  })
  .get('/v1/issuing/authorizations/:authorization', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetIssuingAuthorizationsAuthorizationParams,
    query: V1Model.GetIssuingAuthorizationsAuthorizationQuery,
    body: V1Model.GetIssuingAuthorizationsAuthorizationBody,
    response: { 200: 'IssuingAuthorization', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves an Issuing <code>Authorization</code> object.</p>',
      operationId: 'GetIssuingAuthorizationsAuthorization',
    },
  })
  .post('/v1/issuing/authorizations/:authorization', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIssuingAuthorizationsAuthorizationParams,
    body: V1Model.PostIssuingAuthorizationsAuthorizationBody,
    response: { 200: 'IssuingAuthorization', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified Issuing <code>Authorization</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
      operationId: 'PostIssuingAuthorizationsAuthorization',
    },
  })
  .post('/v1/issuing/authorizations/:authorization/approve', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIssuingAuthorizationsAuthorizationApproveParams,
    body: V1Model.PostIssuingAuthorizationsAuthorizationApproveBody,
    response: { 200: 'IssuingAuthorization', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Approves a pending Issuing <code>Authorization</code> object. This request should be made within the timeout window of the <a href="/docs/issuing/controls/real-time-authorizations">real-time authorization</a> flow. \nYou can also respond directly to the webhook request to approve an authorization (preferred). More details can be found <a href="https://site-admin.stripe.com/docs/issuing/controls/real-time-authorizations#authorization-handling">here</a>.</p>',
      operationId: 'PostIssuingAuthorizationsAuthorizationApprove',
    },
  })
  .post('/v1/issuing/authorizations/:authorization/decline', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIssuingAuthorizationsAuthorizationDeclineParams,
    body: V1Model.PostIssuingAuthorizationsAuthorizationDeclineBody,
    response: { 200: 'IssuingAuthorization', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Declines a pending Issuing <code>Authorization</code> object. This request should be made within the timeout window of the <a href="/docs/issuing/controls/real-time-authorizations">real time authorization</a> flow.\nYou can also respond directly to the webhook request to decline an authorization (preferred). More details can be found <a href="https://site-admin.stripe.com/docs/issuing/controls/real-time-authorizations#authorization-handling">here</a>.</p>',
      operationId: 'PostIssuingAuthorizationsAuthorizationDecline',
    },
  })
  .get('/v1/issuing/cardholders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetIssuingCardholdersQuery,
    body: V1Model.GetIssuingCardholdersBody,
    response: { 200: V1Model.GetIssuingCardholdersResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of Issuing <code>Cardholder</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
      operationId: 'GetIssuingCardholders',
    },
  })
  .post('/v1/issuing/cardholders', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostIssuingCardholdersBody,
    response: { 200: 'IssuingCardholder', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new Issuing <code>Cardholder</code> object that can be issued cards.</p>',
      operationId: 'PostIssuingCardholders',
    },
  })
  .get('/v1/issuing/cardholders/:cardholder', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetIssuingCardholdersCardholderParams,
    query: V1Model.GetIssuingCardholdersCardholderQuery,
    body: V1Model.GetIssuingCardholdersCardholderBody,
    response: { 200: 'IssuingCardholder', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves an Issuing <code>Cardholder</code> object.</p>',
      operationId: 'GetIssuingCardholdersCardholder',
    },
  })
  .post('/v1/issuing/cardholders/:cardholder', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIssuingCardholdersCardholderParams,
    body: V1Model.PostIssuingCardholdersCardholderBody,
    response: { 200: 'IssuingCardholder', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified Issuing <code>Cardholder</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
      operationId: 'PostIssuingCardholdersCardholder',
    },
  })
  .get('/v1/issuing/cards', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetIssuingCardsQuery,
    body: V1Model.GetIssuingCardsBody,
    response: { 200: V1Model.GetIssuingCardsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of Issuing <code>Card</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
      operationId: 'GetIssuingCards',
    },
  })
  .post('/v1/issuing/cards', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostIssuingCardsBody,
    response: { 200: 'IssuingCard', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates an Issuing <code>Card</code> object.</p>',
      operationId: 'PostIssuingCards',
    },
  })
  .get('/v1/issuing/cards/:card', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetIssuingCardsCardParams,
    query: V1Model.GetIssuingCardsCardQuery,
    body: V1Model.GetIssuingCardsCardBody,
    response: { 200: 'IssuingCard', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves an Issuing <code>Card</code> object.</p>',
      operationId: 'GetIssuingCardsCard',
    },
  })
  .post('/v1/issuing/cards/:card', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIssuingCardsCardParams,
    body: V1Model.PostIssuingCardsCardBody,
    response: { 200: 'IssuingCard', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified Issuing <code>Card</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
      operationId: 'PostIssuingCardsCard',
    },
  })
  .get('/v1/issuing/disputes', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetIssuingDisputesQuery,
    body: V1Model.GetIssuingDisputesBody,
    response: { 200: V1Model.GetIssuingDisputesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of Issuing <code>Dispute</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
      operationId: 'GetIssuingDisputes',
    },
  })
  .post('/v1/issuing/disputes', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostIssuingDisputesBody,
    response: { 200: 'IssuingDispute', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates an Issuing <code>Dispute</code> object. Individual pieces of evidence within the <code>evidence</code> object are optional at this point. Stripe only validates that required evidence is present during submission. Refer to <a href="/docs/issuing/purchases/disputes#dispute-reasons-and-evidence">Dispute reasons and evidence</a> for more details about evidence requirements.</p>',
      operationId: 'PostIssuingDisputes',
    },
  })
  .get('/v1/issuing/disputes/:dispute', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetIssuingDisputesDisputeParams,
    query: V1Model.GetIssuingDisputesDisputeQuery,
    body: V1Model.GetIssuingDisputesDisputeBody,
    response: { 200: 'IssuingDispute', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves an Issuing <code>Dispute</code> object.</p>',
      operationId: 'GetIssuingDisputesDispute',
    },
  })
  .post('/v1/issuing/disputes/:dispute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIssuingDisputesDisputeParams,
    body: V1Model.PostIssuingDisputesDisputeBody,
    response: { 200: 'IssuingDispute', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified Issuing <code>Dispute</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. Properties on the <code>evidence</code> object can be unset by passing in an empty string.</p>',
      operationId: 'PostIssuingDisputesDispute',
    },
  })
  .post('/v1/issuing/disputes/:dispute/submit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIssuingDisputesDisputeSubmitParams,
    body: V1Model.PostIssuingDisputesDisputeSubmitBody,
    response: { 200: 'IssuingDispute', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Submits an Issuing <code>Dispute</code> to the card network. Stripe validates that all evidence fields required for the dispute’s reason are present. For more details, see <a href="/docs/issuing/purchases/disputes#dispute-reasons-and-evidence">Dispute reasons and evidence</a>.</p>',
      operationId: 'PostIssuingDisputesDisputeSubmit',
    },
  })
  .get('/v1/issuing/settlements', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetIssuingSettlementsQuery,
    body: V1Model.GetIssuingSettlementsBody,
    response: { 200: V1Model.GetIssuingSettlementsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of Issuing <code>Settlement</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
      operationId: 'GetIssuingSettlements',
    },
  })
  .get('/v1/issuing/settlements/:settlement', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetIssuingSettlementsSettlementParams,
    query: V1Model.GetIssuingSettlementsSettlementQuery,
    body: V1Model.GetIssuingSettlementsSettlementBody,
    response: { 200: 'IssuingSettlement', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves an Issuing <code>Settlement</code> object.</p>',
      operationId: 'GetIssuingSettlementsSettlement',
    },
  })
  .post('/v1/issuing/settlements/:settlement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIssuingSettlementsSettlementParams,
    body: V1Model.PostIssuingSettlementsSettlementBody,
    response: { 200: 'IssuingSettlement', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified Issuing <code>Settlement</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
      operationId: 'PostIssuingSettlementsSettlement',
    },
  })
  .get('/v1/issuing/transactions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetIssuingTransactionsQuery,
    body: V1Model.GetIssuingTransactionsBody,
    response: { 200: V1Model.GetIssuingTransactionsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of Issuing <code>Transaction</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
      operationId: 'GetIssuingTransactions',
    },
  })
  .get('/v1/issuing/transactions/:transaction', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetIssuingTransactionsTransactionParams,
    query: V1Model.GetIssuingTransactionsTransactionQuery,
    body: V1Model.GetIssuingTransactionsTransactionBody,
    response: { 200: 'IssuingTransaction', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves an Issuing <code>Transaction</code> object.</p>',
      operationId: 'GetIssuingTransactionsTransaction',
    },
  })
  .post('/v1/issuing/transactions/:transaction', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostIssuingTransactionsTransactionParams,
    body: V1Model.PostIssuingTransactionsTransactionBody,
    response: { 200: 'IssuingTransaction', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified Issuing <code>Transaction</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
      operationId: 'PostIssuingTransactionsTransaction',
    },
  })
  .post('/v1/link_account_sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostLinkAccountSessionsBody,
    response: { 200: 'FinancialConnectionsSession', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>To launch the Financial Connections authorization flow, create a <code>Session</code>. The session’s <code>client_secret</code> can be used to launch the flow using Stripe.js.</p>',
      operationId: 'PostLinkAccountSessions',
    },
  })
  .get('/v1/link_account_sessions/:session', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetLinkAccountSessionsSessionParams,
    query: V1Model.GetLinkAccountSessionsSessionQuery,
    body: V1Model.GetLinkAccountSessionsSessionBody,
    response: { 200: 'FinancialConnectionsSession', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of a Financial Connections <code>Session</code></p>',
      operationId: 'GetLinkAccountSessionsSession',
    },
  })
  .get('/v1/linked_accounts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetLinkedAccountsQuery,
    body: V1Model.GetLinkedAccountsBody,
    response: { 200: V1Model.GetLinkedAccountsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of Financial Connections <code>Account</code> objects.</p>',
      operationId: 'GetLinkedAccounts',
    },
  })
  .get('/v1/linked_accounts/:account', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetLinkedAccountsAccountParams,
    query: V1Model.GetLinkedAccountsAccountQuery,
    body: V1Model.GetLinkedAccountsAccountBody,
    response: { 200: 'FinancialConnectionsAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of an Financial Connections <code>Account</code>.</p>',
      operationId: 'GetLinkedAccountsAccount',
    },
  })
  .post('/v1/linked_accounts/:account/disconnect', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostLinkedAccountsAccountDisconnectParams,
    body: V1Model.PostLinkedAccountsAccountDisconnectBody,
    response: { 200: 'FinancialConnectionsAccount', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Disables your access to a Financial Connections <code>Account</code>. You will no longer be able to access data associated with the account (e.g. balances, transactions).</p>',
      operationId: 'PostLinkedAccountsAccountDisconnect',
    },
  })
  .get('/v1/linked_accounts/:account/owners', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetLinkedAccountsAccountOwnersParams,
    query: V1Model.GetLinkedAccountsAccountOwnersQuery,
    body: V1Model.GetLinkedAccountsAccountOwnersBody,
    response: { 200: V1Model.GetLinkedAccountsAccountOwnersResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Lists all owners for a given <code>Account</code></p>',
      operationId: 'GetLinkedAccountsAccountOwners',
    },
  })
  .post('/v1/linked_accounts/:account/refresh', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostLinkedAccountsAccountRefreshParams,
    body: V1Model.PostLinkedAccountsAccountRefreshBody,
    response: { 200: 'FinancialConnectionsAccount', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Refreshes the data associated with a Financial Connections <code>Account</code>.</p>',
      operationId: 'PostLinkedAccountsAccountRefresh',
    },
  })
  .get('/v1/mandates/:mandate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetMandatesMandateParams,
    query: V1Model.GetMandatesMandateQuery,
    body: V1Model.GetMandatesMandateBody,
    response: { 200: 'Mandate', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a Mandate object.</p>',
      operationId: 'GetMandatesMandate',
    },
  })
  .get('/v1/payment_intents', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetPaymentIntentsQuery,
    body: V1Model.GetPaymentIntentsBody,
    response: { 200: V1Model.GetPaymentIntentsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of PaymentIntents.</p>',
      operationId: 'GetPaymentIntents',
    },
  })
  .post('/v1/payment_intents', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostPaymentIntentsBody,
    response: { 200: 'PaymentIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a PaymentIntent object.</p>\n\n<p>After the PaymentIntent is created, attach a payment method and <a href="/docs/api/payment_intents/confirm">confirm</a>\nto continue the payment. You can read more about the different payment flows\navailable via the Payment Intents API <a href="/docs/payments/payment-intents">here</a>.</p>\n\n<p>When <code>confirm=true</code> is used during creation, it is equivalent to creating\nand confirming the PaymentIntent in the same call. You may use any parameters\navailable in the <a href="/docs/api/payment_intents/confirm">confirm API</a> when <code>confirm=true</code>\nis supplied.</p>',
      operationId: 'PostPaymentIntents',
    },
  })
  .get('/v1/payment_intents/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetPaymentIntentsSearchQuery,
    body: V1Model.GetPaymentIntentsSearchBody,
    response: { 200: V1Model.GetPaymentIntentsSearchResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Search for PaymentIntents you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
      operationId: 'GetPaymentIntentsSearch',
    },
  })
  .get('/v1/payment_intents/:intent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetPaymentIntentsIntentParams,
    query: V1Model.GetPaymentIntentsIntentQuery,
    body: V1Model.GetPaymentIntentsIntentBody,
    response: { 200: 'PaymentIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of a PaymentIntent that has previously been created. </p>\n\n<p>Client-side retrieval using a publishable key is allowed when the <code>client_secret</code> is provided in the query string. </p>\n\n<p>When retrieved with a publishable key, only a subset of properties will be returned. Please refer to the <a href="#payment_intent_object">payment intent</a> object reference for more details.</p>',
      operationId: 'GetPaymentIntentsIntent',
    },
  })
  .post('/v1/payment_intents/:intent', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentIntentsIntentParams,
    body: V1Model.PostPaymentIntentsIntentBody,
    response: { 200: 'PaymentIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates properties on a PaymentIntent object without confirming.</p>\n\n<p>Depending on which properties you update, you may need to confirm the\nPaymentIntent again. For example, updating the <code>payment_method</code> will\nalways require you to confirm the PaymentIntent again. If you prefer to\nupdate and confirm at the same time, we recommend updating properties via\nthe <a href="/docs/api/payment_intents/confirm">confirm API</a> instead.</p>',
      operationId: 'PostPaymentIntentsIntent',
    },
  })
  .post('/v1/payment_intents/:intent/apply_customer_balance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentIntentsIntentApplyCustomerBalanceParams,
    body: V1Model.PostPaymentIntentsIntentApplyCustomerBalanceBody,
    response: { 200: 'PaymentIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Manually reconcile the remaining amount for a customer_balance PaymentIntent.</p>',
      operationId: 'PostPaymentIntentsIntentApplyCustomerBalance',
    },
  })
  .post('/v1/payment_intents/:intent/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentIntentsIntentCancelParams,
    body: V1Model.PostPaymentIntentsIntentCancelBody,
    response: { 200: 'PaymentIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>A PaymentIntent object can be canceled when it is in one of these statuses: <code>requires_payment_method</code>, <code>requires_capture</code>, <code>requires_confirmation</code>, <code>requires_action</code> or, <a href="/docs/payments/intents">in rare cases</a>, <code>processing</code>. </p>\n\n<p>Once canceled, no additional charges will be made by the PaymentIntent and any operations on the PaymentIntent will fail with an error. For PaymentIntents with <code>status=’requires_capture’</code>, the remaining <code>amount_capturable</code> will automatically be refunded. </p>\n\n<p>You cannot cancel the PaymentIntent for a Checkout Session. <a href="/docs/api/checkout/sessions/expire">Expire the Checkout Session</a> instead.</p>',
      operationId: 'PostPaymentIntentsIntentCancel',
    },
  })
  .post('/v1/payment_intents/:intent/capture', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentIntentsIntentCaptureParams,
    body: V1Model.PostPaymentIntentsIntentCaptureBody,
    response: { 200: 'PaymentIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Capture the funds of an existing uncaptured PaymentIntent when its status is <code>requires_capture</code>.</p>\n\n<p>Uncaptured PaymentIntents will be canceled a set number of days after they are created (7 by default).</p>\n\n<p>Learn more about <a href="/docs/payments/capture-later">separate authorization and capture</a>.</p>',
      operationId: 'PostPaymentIntentsIntentCapture',
    },
  })
  .post('/v1/payment_intents/:intent/confirm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentIntentsIntentConfirmParams,
    body: V1Model.PostPaymentIntentsIntentConfirmBody,
    response: { 200: 'PaymentIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Confirm that your customer intends to pay with current or provided\npayment method. Upon confirmation, the PaymentIntent will attempt to initiate\na payment.\nIf the selected payment method requires additional authentication steps, the\nPaymentIntent will transition to the <code>requires_action</code> status and\nsuggest additional actions via <code>next_action</code>. If payment fails,\nthe PaymentIntent will transition to the <code>requires_payment_method</code> status. If\npayment succeeds, the PaymentIntent will transition to the <code>succeeded</code>\nstatus (or <code>requires_capture</code>, if <code>capture_method</code> is set to <code>manual</code>).\nIf the <code>confirmation_method</code> is <code>automatic</code>, payment may be attempted\nusing our <a href="/docs/stripe-js/reference#stripe-handle-card-payment">client SDKs</a>\nand the PaymentIntent’s <a href="#payment_intent_object-client_secret">client_secret</a>.\nAfter <code>next_action</code>s are handled by the client, no additional\nconfirmation is required to complete the payment.\nIf the <code>confirmation_method</code> is <code>manual</code>, all payment attempts must be\ninitiated using a secret key.\nIf any actions are required for the payment, the PaymentIntent will\nreturn to the <code>requires_confirmation</code> state\nafter those actions are completed. Your server needs to then\nexplicitly re-confirm the PaymentIntent to initiate the next payment\nattempt. Read the <a href="/docs/payments/payment-intents/web-manual">expanded documentation</a>\nto learn more about manual confirmation.</p>',
      operationId: 'PostPaymentIntentsIntentConfirm',
    },
  })
  .post('/v1/payment_intents/:intent/increment_authorization', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentIntentsIntentIncrementAuthorizationParams,
    body: V1Model.PostPaymentIntentsIntentIncrementAuthorizationBody,
    response: { 200: 'PaymentIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Perform an incremental authorization on an eligible\n<a href="/docs/api/payment_intents/object">PaymentIntent</a>. To be eligible, the\nPaymentIntent’s status must be <code>requires_capture</code> and\n<a href="/docs/api/charges/object#charge_object-payment_method_details-card_present-incremental_authorization_supported">incremental_authorization_supported</a>\nmust be <code>true</code>.</p>\n\n<p>Incremental authorizations attempt to increase the authorized amount on\nyour customer’s card to the new, higher <code>amount</code> provided. As with the\ninitial authorization, incremental authorizations may be declined. A\nsingle PaymentIntent can call this endpoint multiple times to further\nincrease the authorized amount.</p>\n\n<p>If the incremental authorization succeeds, the PaymentIntent object is\nreturned with the updated\n<a href="/docs/api/payment_intents/object#payment_intent_object-amount">amount</a>.\nIf the incremental authorization fails, a\n<a href="/docs/error-codes#card-declined">card_declined</a> error is returned, and no\nfields on the PaymentIntent or Charge are updated. The PaymentIntent\nobject remains capturable for the previously authorized amount.</p>\n\n<p>Each PaymentIntent can have a maximum of 10 incremental authorization attempts, including declines.\nOnce captured, a PaymentIntent can no longer be incremented.</p>\n\n<p>Learn more about <a href="/docs/terminal/features/incremental-authorizations">incremental authorizations</a>.</p>',
      operationId: 'PostPaymentIntentsIntentIncrementAuthorization',
    },
  })
  .post('/v1/payment_intents/:intent/verify_microdeposits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentIntentsIntentVerifyMicrodepositsParams,
    body: V1Model.PostPaymentIntentsIntentVerifyMicrodepositsBody,
    response: { 200: 'PaymentIntent', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Verifies microdeposits on a PaymentIntent object.</p>',
      operationId: 'PostPaymentIntentsIntentVerifyMicrodeposits',
    },
  })
  .get('/v1/payment_links', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetPaymentLinksQuery,
    body: V1Model.GetPaymentLinksBody,
    response: { 200: V1Model.GetPaymentLinksResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your payment links.</p>',
      operationId: 'GetPaymentLinks',
    },
  })
  .post('/v1/payment_links', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostPaymentLinksBody,
    response: { 200: 'PaymentLink', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a payment link.</p>',
      operationId: 'PostPaymentLinks',
    },
  })
  .get('/v1/payment_links/:payment_link', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetPaymentLinksPaymentLinkParams,
    query: V1Model.GetPaymentLinksPaymentLinkQuery,
    body: V1Model.GetPaymentLinksPaymentLinkBody,
    response: { 200: 'PaymentLink', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieve a payment link.</p>',
      operationId: 'GetPaymentLinksPaymentLink',
    },
  })
  .post('/v1/payment_links/:payment_link', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentLinksPaymentLinkParams,
    body: V1Model.PostPaymentLinksPaymentLinkBody,
    response: { 200: 'PaymentLink', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates a payment link.</p>',
      operationId: 'PostPaymentLinksPaymentLink',
    },
  })
  .get('/v1/payment_links/:payment_link/line_items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetPaymentLinksPaymentLinkLineItemsParams,
    query: V1Model.GetPaymentLinksPaymentLinkLineItemsQuery,
    body: V1Model.GetPaymentLinksPaymentLinkLineItemsBody,
    response: { 200: V1Model.GetPaymentLinksPaymentLinkLineItemsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When retrieving a payment link, there is an includable <strong>line_items</strong> property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
      operationId: 'GetPaymentLinksPaymentLinkLineItems',
    },
  })
  .get('/v1/payment_methods', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetPaymentMethodsQuery,
    body: V1Model.GetPaymentMethodsBody,
    response: { 200: V1Model.GetPaymentMethodsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of PaymentMethods for Treasury flows. If you want to list the PaymentMethods attached to a Customer for payments, you should use the <a href="/docs/api/payment_methods/customer_list">List a Customer’s PaymentMethods</a> API instead.</p>',
      operationId: 'GetPaymentMethods',
    },
  })
  .post('/v1/payment_methods', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostPaymentMethodsBody,
    response: { 200: 'PaymentMethod', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a PaymentMethod object. Read the <a href="/docs/stripe-js/reference#stripe-create-payment-method">Stripe.js reference</a> to learn how to create PaymentMethods via Stripe.js.</p>\n\n<p>Instead of creating a PaymentMethod directly, we recommend using the <a href="/docs/payments/accept-a-payment">PaymentIntents</a> API to accept a payment immediately or the <a href="/docs/payments/save-and-reuse">SetupIntent</a> API to collect payment method details ahead of a future payment.</p>',
      operationId: 'PostPaymentMethods',
    },
  })
  .get('/v1/payment_methods/:payment_method', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetPaymentMethodsPaymentMethodParams,
    query: V1Model.GetPaymentMethodsPaymentMethodQuery,
    body: V1Model.GetPaymentMethodsPaymentMethodBody,
    response: { 200: 'PaymentMethod', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves a PaymentMethod object attached to the StripeAccount. To retrieve a payment method attached to a Customer, you should use <a href="/docs/api/payment_methods/customer">Retrieve a Customer’s PaymentMethods</a></p>',
      operationId: 'GetPaymentMethodsPaymentMethod',
    },
  })
  .post('/v1/payment_methods/:payment_method', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentMethodsPaymentMethodParams,
    body: V1Model.PostPaymentMethodsPaymentMethodBody,
    response: { 200: 'PaymentMethod', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates a PaymentMethod object. A PaymentMethod must be attached a customer to be updated.</p>',
      operationId: 'PostPaymentMethodsPaymentMethod',
    },
  })
  .post('/v1/payment_methods/:payment_method/attach', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentMethodsPaymentMethodAttachParams,
    body: V1Model.PostPaymentMethodsPaymentMethodAttachBody,
    response: { 200: 'PaymentMethod', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Attaches a PaymentMethod object to a Customer.</p>\n\n<p>To attach a new PaymentMethod to a customer for future payments, we recommend you use a <a href="/docs/api/setup_intents">SetupIntent</a>\nor a PaymentIntent with <a href="/docs/api/payment_intents/create#create_payment_intent-setup_future_usage">setup_future_usage</a>.\nThese approaches will perform any necessary steps to set up the PaymentMethod for future payments. Using the <code>/v1/payment_methods/:id/attach</code>\nendpoint without first using a SetupIntent or PaymentIntent with <code>setup_future_usage</code> does not optimize the PaymentMethod for\nfuture use, which makes later declines and payment friction more likely.\nSee <a href="/docs/payments/payment-intents#future-usage">Optimizing cards for future payments</a> for more information about setting up\nfuture payments.</p>\n\n<p>To use this PaymentMethod as the default for invoice or subscription payments,\nset <a href="/docs/api/customers/update#update_customer-invoice_settings-default_payment_method"><code>invoice_settings.default_payment_method</code></a>,\non the Customer to the PaymentMethod’s ID.</p>',
      operationId: 'PostPaymentMethodsPaymentMethodAttach',
    },
  })
  .post('/v1/payment_methods/:payment_method/detach', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPaymentMethodsPaymentMethodDetachParams,
    body: V1Model.PostPaymentMethodsPaymentMethodDetachBody,
    response: { 200: 'PaymentMethod', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Detaches a PaymentMethod object from a Customer. After a PaymentMethod is detached, it can no longer be used for a payment or re-attached to a Customer.</p>',
      operationId: 'PostPaymentMethodsPaymentMethodDetach',
    },
  })
  .get('/v1/payouts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetPayoutsQuery,
    body: V1Model.GetPayoutsBody,
    response: { 200: V1Model.GetPayoutsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of existing payouts sent to third-party bank accounts or that Stripe has sent you. The payouts are returned in sorted order, with the most recently created payouts appearing first.</p>',
      operationId: 'GetPayouts',
    },
  })
  .post('/v1/payouts', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostPayoutsBody,
    response: { 200: 'Payout', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>To send funds to your own bank account, you create a new payout object. Your <a href="#balance">Stripe balance</a> must be able to cover the payout amount, or you’ll receive an “Insufficient Funds” error.</p>\n\n<p>If your API key is in test mode, money won’t actually be sent, though everything else will occur as if in live mode.</p>\n\n<p>If you are creating a manual payout on a Stripe account that uses multiple payment source types, you’ll need to specify the source type balance that the payout should draw from. The <a href="#balance_object">balance object</a> details available and pending amounts by source type.</p>',
      operationId: 'PostPayouts',
    },
  })
  .get('/v1/payouts/:payout', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetPayoutsPayoutParams,
    query: V1Model.GetPayoutsPayoutQuery,
    body: V1Model.GetPayoutsPayoutBody,
    response: { 200: 'Payout', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing payout. Supply the unique payout ID from either a payout creation request or the payout list, and Stripe will return the corresponding payout information.</p>',
      operationId: 'GetPayoutsPayout',
    },
  })
  .post('/v1/payouts/:payout', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPayoutsPayoutParams,
    body: V1Model.PostPayoutsPayoutBody,
    response: { 200: 'Payout', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified payout by setting the values of the parameters passed. Any parameters not provided will be left unchanged. This request accepts only the metadata as arguments.</p>',
      operationId: 'PostPayoutsPayout',
    },
  })
  .post('/v1/payouts/:payout/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPayoutsPayoutCancelParams,
    body: V1Model.PostPayoutsPayoutCancelBody,
    response: { 200: 'Payout', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>A previously created payout can be canceled if it has not yet been paid out. Funds will be refunded to your available balance. You may not cancel automatic Stripe payouts.</p>',
      operationId: 'PostPayoutsPayoutCancel',
    },
  })
  .post('/v1/payouts/:payout/reverse', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPayoutsPayoutReverseParams,
    body: V1Model.PostPayoutsPayoutReverseBody,
    response: { 200: 'Payout', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Reverses a payout by debiting the destination bank account. Only payouts for connected accounts to US bank accounts may be reversed at this time. If the payout is in the <code>pending</code> status, <code>/v1/payouts/:id/cancel</code> should be used instead.</p>\n\n<p>By requesting a reversal via <code>/v1/payouts/:id/reverse</code>, you confirm that the authorized signatory of the selected bank account has authorized the debit on the bank account and that no other authorization is required.</p>',
      operationId: 'PostPayoutsPayoutReverse',
    },
  })
  .get('/v1/plans', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetPlansQuery,
    body: V1Model.GetPlansBody,
    response: { 200: V1Model.GetPlansResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your plans.</p>',
      operationId: 'GetPlans',
    },
  })
  .post('/v1/plans', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostPlansBody,
    response: { 200: 'Plan', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can now model subscriptions more flexibly using the <a href="#prices">Prices API</a>. It replaces the Plans API and is backwards compatible to simplify your migration.</p>',
      operationId: 'PostPlans',
    },
  })
  .get('/v1/plans/:plan', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetPlansPlanParams,
    query: V1Model.GetPlansPlanQuery,
    body: V1Model.GetPlansPlanBody,
    response: { 200: 'Plan', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the plan with the given ID.</p>',
      operationId: 'GetPlansPlan',
    },
  })
  .post('/v1/plans/:plan', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPlansPlanParams,
    body: V1Model.PostPlansPlanBody,
    response: { 200: 'Plan', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified plan by setting the values of the parameters passed. Any parameters not provided are left unchanged. By design, you cannot change a plan’s ID, amount, currency, or billing cycle.</p>',
      operationId: 'PostPlansPlan',
    },
  })
  .delete('/v1/plans/:plan', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeletePlansPlanParams,
    body: V1Model.DeletePlansPlanBody,
    response: { 200: 'DeletedPlan', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Deleting plans means new subscribers can’t be added. Existing subscribers aren’t affected.</p>',
      operationId: 'DeletePlansPlan',
    },
  })
  .get('/v1/prices', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetPricesQuery,
    body: V1Model.GetPricesBody,
    response: { 200: V1Model.GetPricesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your prices.</p>',
      operationId: 'GetPrices',
    },
  })
  .post('/v1/prices', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostPricesBody,
    response: { 200: 'Price', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new price for an existing product. The price can be recurring or one-time.</p>',
      operationId: 'PostPrices',
    },
  })
  .get('/v1/prices/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetPricesSearchQuery,
    body: V1Model.GetPricesSearchBody,
    response: { 200: V1Model.GetPricesSearchResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Search for prices you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
      operationId: 'GetPricesSearch',
    },
  })
  .get('/v1/prices/:price', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetPricesPriceParams,
    query: V1Model.GetPricesPriceQuery,
    body: V1Model.GetPricesPriceBody,
    response: { 200: 'Price', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the price with the given ID.</p>',
      operationId: 'GetPricesPrice',
    },
  })
  .post('/v1/prices/:price', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPricesPriceParams,
    body: V1Model.PostPricesPriceBody,
    response: { 200: 'Price', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified price by setting the values of the parameters passed. Any parameters not provided are left unchanged.</p>',
      operationId: 'PostPricesPrice',
    },
  })
  .get('/v1/products', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetProductsQuery,
    body: V1Model.GetProductsBody,
    response: { 200: V1Model.GetProductsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first.</p>',
      operationId: 'GetProducts',
    },
  })
  .post('/v1/products', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostProductsBody,
    response: { 200: 'Product', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new product object.</p>',
      operationId: 'PostProducts',
    },
  })
  .get('/v1/products/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetProductsSearchQuery,
    body: V1Model.GetProductsSearchBody,
    response: { 200: V1Model.GetProductsSearchResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Search for products you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
      operationId: 'GetProductsSearch',
    },
  })
  .get('/v1/products/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetProductsIdParams,
    query: V1Model.GetProductsIdQuery,
    body: V1Model.GetProductsIdBody,
    response: { 200: 'Product', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list, and Stripe will return the corresponding product information.</p>',
      operationId: 'GetProductsId',
    },
  })
  .post('/v1/products/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostProductsIdParams,
    body: V1Model.PostProductsIdBody,
    response: { 200: 'Product', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specific product by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
      operationId: 'PostProductsId',
    },
  })
  .delete('/v1/products/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteProductsIdParams,
    body: V1Model.DeleteProductsIdBody,
    response: { 200: 'DeletedProduct', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Delete a product. Deleting a product is only possible if it has no prices associated with it. Additionally, deleting a product with <code>type=good</code> is only possible if it has no SKUs associated with it.</p>',
      operationId: 'DeleteProductsId',
    },
  })
  .get('/v1/promotion_codes', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetPromotionCodesQuery,
    body: V1Model.GetPromotionCodesBody,
    response: { 200: V1Model.GetPromotionCodesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your promotion codes.</p>',
      operationId: 'GetPromotionCodes',
    },
  })
  .post('/v1/promotion_codes', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostPromotionCodesBody,
    response: { 200: 'PromotionCode', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>A promotion code points to a coupon. You can optionally restrict the code to a specific customer, redemption limit, and expiration date.</p>',
      operationId: 'PostPromotionCodes',
    },
  })
  .get('/v1/promotion_codes/:promotion_code', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetPromotionCodesPromotionCodeParams,
    query: V1Model.GetPromotionCodesPromotionCodeQuery,
    body: V1Model.GetPromotionCodesPromotionCodeBody,
    response: { 200: 'PromotionCode', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the promotion code with the given ID. In order to retrieve a promotion code by the customer-facing <code>code</code> use <a href="/docs/api/promotion_codes/list">list</a> with the desired <code>code</code>.</p>',
      operationId: 'GetPromotionCodesPromotionCode',
    },
  })
  .post('/v1/promotion_codes/:promotion_code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostPromotionCodesPromotionCodeParams,
    body: V1Model.PostPromotionCodesPromotionCodeBody,
    response: { 200: 'PromotionCode', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified promotion code by setting the values of the parameters passed. Most fields are, by design, not editable.</p>',
      operationId: 'PostPromotionCodesPromotionCode',
    },
  })
  .get('/v1/quotes', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetQuotesQuery,
    body: V1Model.GetQuotesBody,
    response: { 200: V1Model.GetQuotesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your quotes.</p>',
      operationId: 'GetQuotes',
    },
  })
  .post('/v1/quotes', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostQuotesBody,
    response: { 200: 'Quote', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>A quote models prices and services for a customer. Default options for <code>header</code>, <code>description</code>, <code>footer</code>, and <code>expires_at</code> can be set in the dashboard via the <a href="https://dashboard.stripe.com/settings/billing/quote">quote template</a>.</p>',
      operationId: 'PostQuotes',
    },
  })
  .get('/v1/quotes/:quote', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetQuotesQuoteParams,
    query: V1Model.GetQuotesQuoteQuery,
    body: V1Model.GetQuotesQuoteBody,
    response: { 200: 'Quote', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the quote with the given ID.</p>',
      operationId: 'GetQuotesQuote',
    },
  })
  .post('/v1/quotes/:quote', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostQuotesQuoteParams,
    body: V1Model.PostQuotesQuoteBody,
    response: { 200: 'Quote', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>A quote models prices and services for a customer.</p>',
      operationId: 'PostQuotesQuote',
    },
  })
  .post('/v1/quotes/:quote/accept', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostQuotesQuoteAcceptParams,
    body: V1Model.PostQuotesQuoteAcceptBody,
    response: { 200: 'Quote', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Accepts the specified quote.</p>',
      operationId: 'PostQuotesQuoteAccept',
    },
  })
  .post('/v1/quotes/:quote/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostQuotesQuoteCancelParams,
    body: V1Model.PostQuotesQuoteCancelBody,
    response: { 200: 'Quote', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Cancels the quote.</p>',
      operationId: 'PostQuotesQuoteCancel',
    },
  })
  .get('/v1/quotes/:quote/computed_upfront_line_items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetQuotesQuoteComputedUpfrontLineItemsParams,
    query: V1Model.GetQuotesQuoteComputedUpfrontLineItemsQuery,
    body: V1Model.GetQuotesQuoteComputedUpfrontLineItemsBody,
    response: { 200: V1Model.GetQuotesQuoteComputedUpfrontLineItemsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When retrieving a quote, there is an includable <a href="https://stripe.com/docs/api/quotes/object#quote_object-computed-upfront-line_items"><strong>computed.upfront.line_items</strong></a> property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of upfront line items.</p>',
      operationId: 'GetQuotesQuoteComputedUpfrontLineItems',
    },
  })
  .post('/v1/quotes/:quote/finalize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostQuotesQuoteFinalizeParams,
    body: V1Model.PostQuotesQuoteFinalizeBody,
    response: { 200: 'Quote', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Finalizes the quote.</p>',
      operationId: 'PostQuotesQuoteFinalize',
    },
  })
  .get('/v1/quotes/:quote/line_items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetQuotesQuoteLineItemsParams,
    query: V1Model.GetQuotesQuoteLineItemsQuery,
    body: V1Model.GetQuotesQuoteLineItemsBody,
    response: { 200: V1Model.GetQuotesQuoteLineItemsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When retrieving a quote, there is an includable <strong>line_items</strong> property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
      operationId: 'GetQuotesQuoteLineItems',
    },
  })
  .get('/v1/quotes/:quote/pdf', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetQuotesQuotePdfParams,
    query: V1Model.GetQuotesQuotePdfQuery,
    body: V1Model.GetQuotesQuotePdfBody,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Download the PDF for a finalized quote</p>',
      operationId: 'GetQuotesQuotePdf',
    },
  })
  .get('/v1/radar/early_fraud_warnings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetRadarEarlyFraudWarningsQuery,
    body: V1Model.GetRadarEarlyFraudWarningsBody,
    response: { 200: V1Model.GetRadarEarlyFraudWarningsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of early fraud warnings.</p>',
      operationId: 'GetRadarEarlyFraudWarnings',
    },
  })
  .get('/v1/radar/early_fraud_warnings/:early_fraud_warning', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetRadarEarlyFraudWarningsEarlyFraudWarningParams,
    query: V1Model.GetRadarEarlyFraudWarningsEarlyFraudWarningQuery,
    body: V1Model.GetRadarEarlyFraudWarningsEarlyFraudWarningBody,
    response: { 200: 'RadarEarlyFraudWarning', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an early fraud warning that has previously been created. </p>\n\n<p>Please refer to the <a href="#early_fraud_warning_object">early fraud warning</a> object reference for more details.</p>',
      operationId: 'GetRadarEarlyFraudWarningsEarlyFraudWarning',
    },
  })
  .get('/v1/radar/value_list_items', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetRadarValueListItemsQuery,
    body: V1Model.GetRadarValueListItemsBody,
    response: { 200: V1Model.GetRadarValueListItemsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of <code>ValueListItem</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
      operationId: 'GetRadarValueListItems',
    },
  })
  .post('/v1/radar/value_list_items', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostRadarValueListItemsBody,
    response: { 200: 'RadarValueListItem', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new <code>ValueListItem</code> object, which is added to the specified parent value list.</p>',
      operationId: 'PostRadarValueListItems',
    },
  })
  .get('/v1/radar/value_list_items/:item', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetRadarValueListItemsItemParams,
    query: V1Model.GetRadarValueListItemsItemQuery,
    body: V1Model.GetRadarValueListItemsItemBody,
    response: { 200: 'RadarValueListItem', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a <code>ValueListItem</code> object.</p>',
      operationId: 'GetRadarValueListItemsItem',
    },
  })
  .delete('/v1/radar/value_list_items/:item', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteRadarValueListItemsItemParams,
    body: V1Model.DeleteRadarValueListItemsItemBody,
    response: { 200: 'DeletedRadarValueListItem', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Deletes a <code>ValueListItem</code> object, removing it from its parent value list.</p>',
      operationId: 'DeleteRadarValueListItemsItem',
    },
  })
  .get('/v1/radar/value_lists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetRadarValueListsQuery,
    body: V1Model.GetRadarValueListsBody,
    response: { 200: V1Model.GetRadarValueListsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of <code>ValueList</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
      operationId: 'GetRadarValueLists',
    },
  })
  .post('/v1/radar/value_lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostRadarValueListsBody,
    response: { 200: 'RadarValueList', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new <code>ValueList</code> object, which can then be referenced in rules.</p>',
      operationId: 'PostRadarValueLists',
    },
  })
  .get('/v1/radar/value_lists/:value_list', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetRadarValueListsValueListParams,
    query: V1Model.GetRadarValueListsValueListQuery,
    body: V1Model.GetRadarValueListsValueListBody,
    response: { 200: 'RadarValueList', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a <code>ValueList</code> object.</p>',
      operationId: 'GetRadarValueListsValueList',
    },
  })
  .post('/v1/radar/value_lists/:value_list', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostRadarValueListsValueListParams,
    body: V1Model.PostRadarValueListsValueListBody,
    response: { 200: 'RadarValueList', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates a <code>ValueList</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. Note that <code>item_type</code> is immutable.</p>',
      operationId: 'PostRadarValueListsValueList',
    },
  })
  .delete('/v1/radar/value_lists/:value_list', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteRadarValueListsValueListParams,
    body: V1Model.DeleteRadarValueListsValueListBody,
    response: { 200: 'DeletedRadarValueList', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Deletes a <code>ValueList</code> object, also deleting any items contained within the value list. To be deleted, a value list must not be referenced in any rules.</p>',
      operationId: 'DeleteRadarValueListsValueList',
    },
  })
  .get('/v1/refunds', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetRefundsQuery,
    body: V1Model.GetRefundsBody,
    response: { 200: V1Model.GetRefundsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of all refunds you’ve previously created. The refunds are returned in sorted order, with the most recent refunds appearing first. For convenience, the 10 most recent refunds are always available by default on the charge object.</p>',
      operationId: 'GetRefunds',
    },
  })
  .post('/v1/refunds', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostRefundsBody,
    response: { 200: 'Refund', default: 'Error' },
    detail: { tags: [], description: '<p>Create a refund.</p>', operationId: 'PostRefunds' },
  })
  .get('/v1/refunds/:refund', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetRefundsRefundParams,
    query: V1Model.GetRefundsRefundQuery,
    body: V1Model.GetRefundsRefundBody,
    response: { 200: 'Refund', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of an existing refund.</p>',
      operationId: 'GetRefundsRefund',
    },
  })
  .post('/v1/refunds/:refund', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostRefundsRefundParams,
    body: V1Model.PostRefundsRefundBody,
    response: { 200: 'Refund', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified refund by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>\n\n<p>This request only accepts <code>metadata</code> as an argument.</p>',
      operationId: 'PostRefundsRefund',
    },
  })
  .post('/v1/refunds/:refund/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostRefundsRefundCancelParams,
    body: V1Model.PostRefundsRefundCancelBody,
    response: { 200: 'Refund', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Cancels a refund with a status of <code>requires_action</code>.</p>\n\n<p>Refunds in other states cannot be canceled, and only refunds for payment methods that require customer action will enter the <code>requires_action</code> state.</p>',
      operationId: 'PostRefundsRefundCancel',
    },
  })
  .get('/v1/reporting/report_runs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetReportingReportRunsQuery,
    body: V1Model.GetReportingReportRunsBody,
    response: { 200: V1Model.GetReportingReportRunsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of Report Runs, with the most recent appearing first.</p>',
      operationId: 'GetReportingReportRuns',
    },
  })
  .post('/v1/reporting/report_runs', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostReportingReportRunsBody,
    response: { 200: 'ReportingReportRun', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new object and begin running the report. (Certain report types require a <a href="https://stripe.com/docs/keys#test-live-modes">live-mode API key</a>.)</p>',
      operationId: 'PostReportingReportRuns',
    },
  })
  .get('/v1/reporting/report_runs/:report_run', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetReportingReportRunsReportRunParams,
    query: V1Model.GetReportingReportRunsReportRunQuery,
    body: V1Model.GetReportingReportRunsReportRunBody,
    response: { 200: 'ReportingReportRun', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of an existing Report Run.</p>',
      operationId: 'GetReportingReportRunsReportRun',
    },
  })
  .get('/v1/reporting/report_types', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetReportingReportTypesQuery,
    body: V1Model.GetReportingReportTypesBody,
    response: { 200: V1Model.GetReportingReportTypesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a full list of Report Types.</p>',
      operationId: 'GetReportingReportTypes',
    },
  })
  .get('/v1/reporting/report_types/:report_type', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetReportingReportTypesReportTypeParams,
    query: V1Model.GetReportingReportTypesReportTypeQuery,
    body: V1Model.GetReportingReportTypesReportTypeBody,
    response: { 200: 'ReportingReportType', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of a Report Type. (Certain report types require a <a href="https://stripe.com/docs/keys#test-live-modes">live-mode API key</a>.)</p>',
      operationId: 'GetReportingReportTypesReportType',
    },
  })
  .get('/v1/reviews', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetReviewsQuery,
    body: V1Model.GetReviewsBody,
    response: { 200: V1Model.GetReviewsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of <code>Review</code> objects that have <code>open</code> set to <code>true</code>. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
      operationId: 'GetReviews',
    },
  })
  .get('/v1/reviews/:review', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetReviewsReviewParams,
    query: V1Model.GetReviewsReviewQuery,
    body: V1Model.GetReviewsReviewBody,
    response: { 200: 'Review', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a <code>Review</code> object.</p>',
      operationId: 'GetReviewsReview',
    },
  })
  .post('/v1/reviews/:review/approve', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostReviewsReviewApproveParams,
    body: V1Model.PostReviewsReviewApproveBody,
    response: { 200: 'Review', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Approves a <code>Review</code> object, closing it and removing it from the list of reviews.</p>',
      operationId: 'PostReviewsReviewApprove',
    },
  })
  .get('/v1/setup_attempts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetSetupAttemptsQuery,
    body: V1Model.GetSetupAttemptsBody,
    response: { 200: V1Model.GetSetupAttemptsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of SetupAttempts associated with a provided SetupIntent.</p>',
      operationId: 'GetSetupAttempts',
    },
  })
  .get('/v1/setup_intents', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetSetupIntentsQuery,
    body: V1Model.GetSetupIntentsBody,
    response: { 200: V1Model.GetSetupIntentsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of SetupIntents.</p>',
      operationId: 'GetSetupIntents',
    },
  })
  .post('/v1/setup_intents', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostSetupIntentsBody,
    response: { 200: 'SetupIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a SetupIntent object.</p>\n\n<p>After the SetupIntent is created, attach a payment method and <a href="/docs/api/setup_intents/confirm">confirm</a>\nto collect any required permissions to charge the payment method later.</p>',
      operationId: 'PostSetupIntents',
    },
  })
  .get('/v1/setup_intents/:intent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetSetupIntentsIntentParams,
    query: V1Model.GetSetupIntentsIntentQuery,
    body: V1Model.GetSetupIntentsIntentBody,
    response: { 200: 'SetupIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of a SetupIntent that has previously been created. </p>\n\n<p>Client-side retrieval using a publishable key is allowed when the <code>client_secret</code> is provided in the query string. </p>\n\n<p>When retrieved with a publishable key, only a subset of properties will be returned. Please refer to the <a href="#setup_intent_object">SetupIntent</a> object reference for more details.</p>',
      operationId: 'GetSetupIntentsIntent',
    },
  })
  .post('/v1/setup_intents/:intent', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSetupIntentsIntentParams,
    body: V1Model.PostSetupIntentsIntentBody,
    response: { 200: 'SetupIntent', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates a SetupIntent object.</p>',
      operationId: 'PostSetupIntentsIntent',
    },
  })
  .post('/v1/setup_intents/:intent/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSetupIntentsIntentCancelParams,
    body: V1Model.PostSetupIntentsIntentCancelBody,
    response: { 200: 'SetupIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>A SetupIntent object can be canceled when it is in one of these statuses: <code>requires_payment_method</code>, <code>requires_confirmation</code>, or <code>requires_action</code>. </p>\n\n<p>Once canceled, setup is abandoned and any operations on the SetupIntent will fail with an error.</p>',
      operationId: 'PostSetupIntentsIntentCancel',
    },
  })
  .post('/v1/setup_intents/:intent/confirm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSetupIntentsIntentConfirmParams,
    body: V1Model.PostSetupIntentsIntentConfirmBody,
    response: { 200: 'SetupIntent', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Confirm that your customer intends to set up the current or\nprovided payment method. For example, you would confirm a SetupIntent\nwhen a customer hits the “Save” button on a payment method management\npage on your website.</p>\n\n<p>If the selected payment method does not require any additional\nsteps from the customer, the SetupIntent will transition to the\n<code>succeeded</code> status.</p>\n\n<p>Otherwise, it will transition to the <code>requires_action</code> status and\nsuggest additional actions via <code>next_action</code>. If setup fails,\nthe SetupIntent will transition to the\n<code>requires_payment_method</code> status.</p>',
      operationId: 'PostSetupIntentsIntentConfirm',
    },
  })
  .post('/v1/setup_intents/:intent/verify_microdeposits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSetupIntentsIntentVerifyMicrodepositsParams,
    body: V1Model.PostSetupIntentsIntentVerifyMicrodepositsBody,
    response: { 200: 'SetupIntent', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Verifies microdeposits on a SetupIntent object.</p>',
      operationId: 'PostSetupIntentsIntentVerifyMicrodeposits',
    },
  })
  .get('/v1/shipping_rates', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetShippingRatesQuery,
    body: V1Model.GetShippingRatesBody,
    response: { 200: V1Model.GetShippingRatesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your shipping rates.</p>',
      operationId: 'GetShippingRates',
    },
  })
  .post('/v1/shipping_rates', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostShippingRatesBody,
    response: { 200: 'ShippingRate', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new shipping rate object.</p>',
      operationId: 'PostShippingRates',
    },
  })
  .get('/v1/shipping_rates/:shipping_rate_token', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetShippingRatesShippingRateTokenParams,
    query: V1Model.GetShippingRatesShippingRateTokenQuery,
    body: V1Model.GetShippingRatesShippingRateTokenBody,
    response: { 200: 'ShippingRate', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns the shipping rate object with the given ID.</p>',
      operationId: 'GetShippingRatesShippingRateToken',
    },
  })
  .post('/v1/shipping_rates/:shipping_rate_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostShippingRatesShippingRateTokenParams,
    body: V1Model.PostShippingRatesShippingRateTokenBody,
    response: { 200: 'ShippingRate', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates an existing shipping rate object.</p>',
      operationId: 'PostShippingRatesShippingRateToken',
    },
  })
  .get('/v1/sigma/scheduled_query_runs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetSigmaScheduledQueryRunsQuery,
    body: V1Model.GetSigmaScheduledQueryRunsBody,
    response: { 200: V1Model.GetSigmaScheduledQueryRunsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of scheduled query runs.</p>',
      operationId: 'GetSigmaScheduledQueryRuns',
    },
  })
  .get('/v1/sigma/scheduled_query_runs/:scheduled_query_run', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetSigmaScheduledQueryRunsScheduledQueryRunParams,
    query: V1Model.GetSigmaScheduledQueryRunsScheduledQueryRunQuery,
    body: V1Model.GetSigmaScheduledQueryRunsScheduledQueryRunBody,
    response: { 200: 'ScheduledQueryRun', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of an scheduled query run.</p>',
      operationId: 'GetSigmaScheduledQueryRunsScheduledQueryRun',
    },
  })
  .post('/v1/sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostSourcesBody,
    response: { 200: 'Source', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new source object.</p>',
      operationId: 'PostSources',
    },
  })
  .get('/v1/sources/:source', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetSourcesSourceParams,
    query: V1Model.GetSourcesSourceQuery,
    body: V1Model.GetSourcesSourceBody,
    response: { 200: 'Source', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves an existing source object. Supply the unique source ID from a source creation request and Stripe will return the corresponding up-to-date source object information.</p>',
      operationId: 'GetSourcesSource',
    },
  })
  .post('/v1/sources/:source', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSourcesSourceParams,
    body: V1Model.PostSourcesSourceBody,
    response: { 200: 'Source', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified source by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>\n\n<p>This request accepts the <code>metadata</code> and <code>owner</code> as arguments. It is also possible to update type specific information for selected payment methods. Please refer to our <a href="/docs/sources">payment method guides</a> for more detail.</p>',
      operationId: 'PostSourcesSource',
    },
  })
  .get(
    '/v1/sources/:source/mandate_notifications/:mandate_notification',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GetSourcesSourceMandateNotificationsMandateNotificationParams,
      query: V1Model.GetSourcesSourceMandateNotificationsMandateNotificationQuery,
      body: V1Model.GetSourcesSourceMandateNotificationsMandateNotificationBody,
      response: { 200: 'SourceMandateNotification', default: 'Error' },
      detail: {
        tags: [],
        description: '<p>Retrieves a new Source MandateNotification.</p>',
        operationId: 'GetSourcesSourceMandateNotificationsMandateNotification',
      },
    },
  )
  .get('/v1/sources/:source/source_transactions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetSourcesSourceSourceTransactionsParams,
    query: V1Model.GetSourcesSourceSourceTransactionsQuery,
    body: V1Model.GetSourcesSourceSourceTransactionsBody,
    response: { 200: V1Model.GetSourcesSourceSourceTransactionsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>List source transactions for a given source.</p>',
      operationId: 'GetSourcesSourceSourceTransactions',
    },
  })
  .get(
    '/v1/sources/:source/source_transactions/:source_transaction',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GetSourcesSourceSourceTransactionsSourceTransactionParams,
      query: V1Model.GetSourcesSourceSourceTransactionsSourceTransactionQuery,
      body: V1Model.GetSourcesSourceSourceTransactionsSourceTransactionBody,
      response: { 200: 'SourceTransaction', default: 'Error' },
      detail: {
        tags: [],
        description:
          '<p>Retrieve an existing source transaction object. Supply the unique source ID from a source creation request and the source transaction ID and Stripe will return the corresponding up-to-date source object information.</p>',
        operationId: 'GetSourcesSourceSourceTransactionsSourceTransaction',
      },
    },
  )
  .post('/v1/sources/:source/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSourcesSourceVerifyParams,
    body: V1Model.PostSourcesSourceVerifyBody,
    response: { 200: 'Source', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Verify a given source.</p>',
      operationId: 'PostSourcesSourceVerify',
    },
  })
  .get('/v1/subscription_items', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetSubscriptionItemsQuery,
    body: V1Model.GetSubscriptionItemsBody,
    response: { 200: V1Model.GetSubscriptionItemsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your subscription items for a given subscription.</p>',
      operationId: 'GetSubscriptionItems',
    },
  })
  .post('/v1/subscription_items', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostSubscriptionItemsBody,
    response: { 200: 'SubscriptionItem', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Adds a new item to an existing subscription. No existing items will be changed or replaced.</p>',
      operationId: 'PostSubscriptionItems',
    },
  })
  .get('/v1/subscription_items/:subscription_item', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetSubscriptionItemsItemParams,
    query: V1Model.GetSubscriptionItemsItemQuery,
    body: V1Model.GetSubscriptionItemsItemBody,
    response: { 200: 'SubscriptionItem', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the subscription item with the given ID.</p>',
      operationId: 'GetSubscriptionItemsItem',
    },
  })
  .post('/v1/subscription_items/:subscription_item', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSubscriptionItemsItemParams,
    body: V1Model.PostSubscriptionItemsItemBody,
    response: { 200: 'SubscriptionItem', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates the plan or quantity of an item on a current subscription.</p>',
      operationId: 'PostSubscriptionItemsItem',
    },
  })
  .delete('/v1/subscription_items/:subscription_item', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteSubscriptionItemsItemParams,
    body: V1Model.DeleteSubscriptionItemsItemBody,
    response: { 200: 'DeletedSubscriptionItem', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Deletes an item from the subscription. Removing a subscription item from a subscription will not cancel the subscription.</p>',
      operationId: 'DeleteSubscriptionItemsItem',
    },
  })
  .get(
    '/v1/subscription_items/:subscription_item/usage_record_summaries',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GetSubscriptionItemsSubscriptionItemUsageRecordSummariesParams,
      query: V1Model.GetSubscriptionItemsSubscriptionItemUsageRecordSummariesQuery,
      body: V1Model.GetSubscriptionItemsSubscriptionItemUsageRecordSummariesBody,
      response: {
        200: V1Model.GetSubscriptionItemsSubscriptionItemUsageRecordSummariesResponse200,
        default: 'Error',
      },
      detail: {
        tags: [],
        description:
          '<p>For the specified subscription item, returns a list of summary objects. Each object in the list provides usage information that’s been summarized from multiple usage records and over a subscription billing period (e.g., 15 usage records in the month of September).</p>\n\n<p>The list is sorted in reverse-chronological order (newest first). The first list item represents the most current usage period that hasn’t ended yet. Since new usage records can still be added, the returned summary information for the subscription item’s ID should be seen as unstable until the subscription billing period ends.</p>',
        operationId: 'GetSubscriptionItemsSubscriptionItemUsageRecordSummaries',
      },
    },
  )
  .post('/v1/subscription_items/:subscription_item/usage_records', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSubscriptionItemsSubscriptionItemUsageRecordsParams,
    body: V1Model.PostSubscriptionItemsSubscriptionItemUsageRecordsBody,
    response: { 200: 'UsageRecord', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a usage record for a specified subscription item and date, and fills it with a quantity.</p>\n\n<p>Usage records provide <code>quantity</code> information that Stripe uses to track how much a customer is using your service. With usage information and the pricing model set up by the <a href="https://stripe.com/docs/billing/subscriptions/metered-billing">metered billing</a> plan, Stripe helps you send accurate invoices to your customers.</p>\n\n<p>The default calculation for usage is to add up all the <code>quantity</code> values of the usage records within a billing period. You can change this default behavior with the billing plan’s <code>aggregate_usage</code> <a href="/docs/api/plans/create#create_plan-aggregate_usage">parameter</a>. When there is more than one usage record with the same timestamp, Stripe adds the <code>quantity</code> values together. In most cases, this is the desired resolution, however, you can change this behavior with the <code>action</code> parameter.</p>\n\n<p>The default pricing model for metered billing is <a href="/docs/api/plans/object#plan_object-billing_scheme">per-unit pricing</a>. For finer granularity, you can configure metered billing to have a <a href="https://stripe.com/docs/billing/subscriptions/tiers">tiered pricing</a> model.</p>',
      operationId: 'PostSubscriptionItemsSubscriptionItemUsageRecords',
    },
  })
  .get('/v1/subscription_schedules', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetSubscriptionSchedulesQuery,
    body: V1Model.GetSubscriptionSchedulesBody,
    response: { 200: V1Model.GetSubscriptionSchedulesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the list of your subscription schedules.</p>',
      operationId: 'GetSubscriptionSchedules',
    },
  })
  .post('/v1/subscription_schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostSubscriptionSchedulesBody,
    response: { 200: 'SubscriptionSchedule', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new subscription schedule object. Each customer can have up to 500 active or scheduled subscriptions.</p>',
      operationId: 'PostSubscriptionSchedules',
    },
  })
  .get('/v1/subscription_schedules/:schedule', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetSubscriptionSchedulesScheduleParams,
    query: V1Model.GetSubscriptionSchedulesScheduleQuery,
    body: V1Model.GetSubscriptionSchedulesScheduleBody,
    response: { 200: 'SubscriptionSchedule', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing subscription schedule. You only need to supply the unique subscription schedule identifier that was returned upon subscription schedule creation.</p>',
      operationId: 'GetSubscriptionSchedulesSchedule',
    },
  })
  .post('/v1/subscription_schedules/:schedule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSubscriptionSchedulesScheduleParams,
    body: V1Model.PostSubscriptionSchedulesScheduleBody,
    response: { 200: 'SubscriptionSchedule', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates an existing subscription schedule.</p>',
      operationId: 'PostSubscriptionSchedulesSchedule',
    },
  })
  .post('/v1/subscription_schedules/:schedule/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSubscriptionSchedulesScheduleCancelParams,
    body: V1Model.PostSubscriptionSchedulesScheduleCancelBody,
    response: { 200: 'SubscriptionSchedule', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Cancels a subscription schedule and its associated subscription immediately (if the subscription schedule has an active subscription). A subscription schedule can only be canceled if its status is <code>not_started</code> or <code>active</code>.</p>',
      operationId: 'PostSubscriptionSchedulesScheduleCancel',
    },
  })
  .post('/v1/subscription_schedules/:schedule/release', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSubscriptionSchedulesScheduleReleaseParams,
    body: V1Model.PostSubscriptionSchedulesScheduleReleaseBody,
    response: { 200: 'SubscriptionSchedule', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Releases the subscription schedule immediately, which will stop scheduling of its phases, but leave any existing subscription in place. A schedule can only be released if its status is <code>not_started</code> or <code>active</code>. If the subscription schedule is currently associated with a subscription, releasing it will remove its <code>subscription</code> property and set the subscription’s ID to the <code>released_subscription</code> property.</p>',
      operationId: 'PostSubscriptionSchedulesScheduleRelease',
    },
  })
  .get('/v1/subscriptions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetSubscriptionsQuery,
    body: V1Model.GetSubscriptionsBody,
    response: { 200: V1Model.GetSubscriptionsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>By default, returns a list of subscriptions that have not been canceled. In order to list canceled subscriptions, specify <code>status=canceled</code>.</p>',
      operationId: 'GetSubscriptions',
    },
  })
  .post('/v1/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostSubscriptionsBody,
    response: { 200: 'Subscription', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new subscription on an existing customer. Each customer can have up to 500 active or scheduled subscriptions.</p>\n\n<p>When you create a subscription with <code>collection_method=charge_automatically</code>, the first invoice is finalized as part of the request.\nThe <code>payment_behavior</code> parameter determines the exact behavior of the initial payment.</p>\n\n<p>To start subscriptions where the first invoice always begins in a <code>draft</code> status, use <a href="/docs/billing/subscriptions/subscription-schedules#managing">subscription schedules</a> instead.\nSchedules provide the flexibility to model more complex billing configurations that change over time.</p>',
      operationId: 'PostSubscriptions',
    },
  })
  .get('/v1/subscriptions/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetSubscriptionsSearchQuery,
    body: V1Model.GetSubscriptionsSearchBody,
    response: { 200: V1Model.GetSubscriptionsSearchResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Search for subscriptions you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
      operationId: 'GetSubscriptionsSearch',
    },
  })
  .get('/v1/subscriptions/:subscription_exposed_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetSubscriptionsSubscriptionExposedIdParams,
    query: V1Model.GetSubscriptionsSubscriptionExposedIdQuery,
    body: V1Model.GetSubscriptionsSubscriptionExposedIdBody,
    response: { 200: 'Subscription', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the subscription with the given ID.</p>',
      operationId: 'GetSubscriptionsSubscriptionExposedId',
    },
  })
  .post('/v1/subscriptions/:subscription_exposed_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSubscriptionsSubscriptionExposedIdParams,
    body: V1Model.PostSubscriptionsSubscriptionExposedIdBody,
    response: { 200: 'Subscription', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates an existing subscription on a customer to match the specified parameters. When changing plans or quantities, we will optionally prorate the price we charge next month to make up for any price changes. To preview how the proration will be calculated, use the <a href="#upcoming_invoice">upcoming invoice</a> endpoint.</p>',
      operationId: 'PostSubscriptionsSubscriptionExposedId',
    },
  })
  .delete('/v1/subscriptions/:subscription_exposed_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteSubscriptionsSubscriptionExposedIdParams,
    body: V1Model.DeleteSubscriptionsSubscriptionExposedIdBody,
    response: { 200: 'Subscription', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Cancels a customer’s subscription immediately. The customer will not be charged again for the subscription.</p>\n\n<p>Note, however, that any pending invoice items that you’ve created will still be charged for at the end of the period, unless manually <a href="#delete_invoiceitem">deleted</a>. If you’ve set the subscription to cancel at the end of the period, any pending prorations will also be left in place and collected at the end of the period. But if the subscription is set to cancel immediately, pending prorations will be removed.</p>\n\n<p>By default, upon subscription cancellation, Stripe will stop automatic collection of all finalized invoices for the customer. This is intended to prevent unexpected payment attempts after the customer has canceled a subscription. However, you can resume automatic collection of the invoices manually after subscription cancellation to have us proceed. Or, you could check for unpaid invoices before allowing the customer to cancel the subscription at all.</p>',
      operationId: 'DeleteSubscriptionsSubscriptionExposedId',
    },
  })
  .delete('/v1/subscriptions/:subscription_exposed_id/discount', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteSubscriptionsSubscriptionExposedIdDiscountParams,
    body: V1Model.DeleteSubscriptionsSubscriptionExposedIdDiscountBody,
    response: { 200: 'DeletedDiscount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Removes the currently applied discount on a subscription.</p>',
      operationId: 'DeleteSubscriptionsSubscriptionExposedIdDiscount',
    },
  })
  .post('/v1/subscriptions/:subscription_exposed_id/resume', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostSubscriptionsSubscriptionResumeParams,
    body: V1Model.PostSubscriptionsSubscriptionResumeBody,
    response: { 200: 'Subscription', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Initiates resumption of a paused subscription, optionally resetting the billing cycle anchor and creating prorations. If a resumption invoice is generated, it must be paid or marked uncollectible before the subscription will be unpaused. If payment succeeds the subscription will become <code>active</code>, and if payment fails the subscription will be <code>past_due</code>. The resumption invoice will void automatically if not paid by the expiration date.</p>',
      operationId: 'PostSubscriptionsSubscriptionResume',
    },
  })
  .get('/v1/tax_codes', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTaxCodesQuery,
    body: V1Model.GetTaxCodesBody,
    response: { 200: V1Model.GetTaxCodesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>A list of <a href="https://stripe.com/docs/tax/tax-categories">all tax codes available</a> to add to Products in order to allow specific tax calculations.</p>',
      operationId: 'GetTaxCodes',
    },
  })
  .get('/v1/tax_codes/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTaxCodesIdParams,
    query: V1Model.GetTaxCodesIdQuery,
    body: V1Model.GetTaxCodesIdBody,
    response: { 200: 'TaxCode', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing tax code. Supply the unique tax code ID and Stripe will return the corresponding tax code information.</p>',
      operationId: 'GetTaxCodesId',
    },
  })
  .get('/v1/tax_rates', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTaxRatesQuery,
    body: V1Model.GetTaxRatesBody,
    response: { 200: V1Model.GetTaxRatesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of your tax rates. Tax rates are returned sorted by creation date, with the most recently created tax rates appearing first.</p>',
      operationId: 'GetTaxRates',
    },
  })
  .post('/v1/tax_rates', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTaxRatesBody,
    response: { 200: 'TaxRate', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new tax rate.</p>',
      operationId: 'PostTaxRates',
    },
  })
  .get('/v1/tax_rates/:tax_rate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTaxRatesTaxRateParams,
    query: V1Model.GetTaxRatesTaxRateQuery,
    body: V1Model.GetTaxRatesTaxRateBody,
    response: { 200: 'TaxRate', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a tax rate with the given ID</p>',
      operationId: 'GetTaxRatesTaxRate',
    },
  })
  .post('/v1/tax_rates/:tax_rate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTaxRatesTaxRateParams,
    body: V1Model.PostTaxRatesTaxRateBody,
    response: { 200: 'TaxRate', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates an existing tax rate.</p>',
      operationId: 'PostTaxRatesTaxRate',
    },
  })
  .get('/v1/terminal/configurations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTerminalConfigurationsQuery,
    body: V1Model.GetTerminalConfigurationsBody,
    response: { 200: V1Model.GetTerminalConfigurationsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of <code>Configuration</code> objects.</p>',
      operationId: 'GetTerminalConfigurations',
    },
  })
  .post('/v1/terminal/configurations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTerminalConfigurationsBody,
    response: { 200: 'TerminalConfiguration', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new <code>Configuration</code> object.</p>',
      operationId: 'PostTerminalConfigurations',
    },
  })
  .get('/v1/terminal/configurations/:configuration', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTerminalConfigurationsConfigurationParams,
    query: V1Model.GetTerminalConfigurationsConfigurationQuery,
    body: V1Model.GetTerminalConfigurationsConfigurationBody,
    response: { 200: V1Model.GetTerminalConfigurationsConfigurationResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a <code>Configuration</code> object.</p>',
      operationId: 'GetTerminalConfigurationsConfiguration',
    },
  })
  .post('/v1/terminal/configurations/:configuration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTerminalConfigurationsConfigurationParams,
    body: V1Model.PostTerminalConfigurationsConfigurationBody,
    response: { 200: V1Model.PostTerminalConfigurationsConfigurationResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates a new <code>Configuration</code> object.</p>',
      operationId: 'PostTerminalConfigurationsConfiguration',
    },
  })
  .delete('/v1/terminal/configurations/:configuration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteTerminalConfigurationsConfigurationParams,
    body: V1Model.DeleteTerminalConfigurationsConfigurationBody,
    response: { 200: 'DeletedTerminalConfiguration', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Deletes a <code>Configuration</code> object.</p>',
      operationId: 'DeleteTerminalConfigurationsConfiguration',
    },
  })
  .post('/v1/terminal/connection_tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTerminalConnectionTokensBody,
    response: { 200: 'TerminalConnectionToken', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>To connect to a reader the Stripe Terminal SDK needs to retrieve a short-lived connection token from Stripe, proxied through your server. On your backend, add an endpoint that creates and returns a connection token.</p>',
      operationId: 'PostTerminalConnectionTokens',
    },
  })
  .get('/v1/terminal/locations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTerminalLocationsQuery,
    body: V1Model.GetTerminalLocationsBody,
    response: { 200: V1Model.GetTerminalLocationsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of <code>Location</code> objects.</p>',
      operationId: 'GetTerminalLocations',
    },
  })
  .post('/v1/terminal/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTerminalLocationsBody,
    response: { 200: 'TerminalLocation', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new <code>Location</code> object.\nFor further details, including which address fields are required in each country, see the <a href="/docs/terminal/fleet/locations">Manage locations</a> guide.</p>',
      operationId: 'PostTerminalLocations',
    },
  })
  .get('/v1/terminal/locations/:location', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTerminalLocationsLocationParams,
    query: V1Model.GetTerminalLocationsLocationQuery,
    body: V1Model.GetTerminalLocationsLocationBody,
    response: { 200: V1Model.GetTerminalLocationsLocationResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a <code>Location</code> object.</p>',
      operationId: 'GetTerminalLocationsLocation',
    },
  })
  .post('/v1/terminal/locations/:location', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTerminalLocationsLocationParams,
    body: V1Model.PostTerminalLocationsLocationBody,
    response: { 200: V1Model.PostTerminalLocationsLocationResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates a <code>Location</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
      operationId: 'PostTerminalLocationsLocation',
    },
  })
  .delete('/v1/terminal/locations/:location', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteTerminalLocationsLocationParams,
    body: V1Model.DeleteTerminalLocationsLocationBody,
    response: { 200: 'DeletedTerminalLocation', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Deletes a <code>Location</code> object.</p>',
      operationId: 'DeleteTerminalLocationsLocation',
    },
  })
  .get('/v1/terminal/readers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTerminalReadersQuery,
    body: V1Model.GetTerminalReadersBody,
    response: { 200: V1Model.GetTerminalReadersResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of <code>Reader</code> objects.</p>',
      operationId: 'GetTerminalReaders',
    },
  })
  .post('/v1/terminal/readers', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTerminalReadersBody,
    response: { 200: 'TerminalReader', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates a new <code>Reader</code> object.</p>',
      operationId: 'PostTerminalReaders',
    },
  })
  .get('/v1/terminal/readers/:reader', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTerminalReadersReaderParams,
    query: V1Model.GetTerminalReadersReaderQuery,
    body: V1Model.GetTerminalReadersReaderBody,
    response: { 200: V1Model.GetTerminalReadersReaderResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a <code>Reader</code> object.</p>',
      operationId: 'GetTerminalReadersReader',
    },
  })
  .post('/v1/terminal/readers/:reader', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTerminalReadersReaderParams,
    body: V1Model.PostTerminalReadersReaderBody,
    response: { 200: V1Model.PostTerminalReadersReaderResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates a <code>Reader</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
      operationId: 'PostTerminalReadersReader',
    },
  })
  .delete('/v1/terminal/readers/:reader', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteTerminalReadersReaderParams,
    body: V1Model.DeleteTerminalReadersReaderBody,
    response: { 200: 'DeletedTerminalReader', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Deletes a <code>Reader</code> object.</p>',
      operationId: 'DeleteTerminalReadersReader',
    },
  })
  .post('/v1/terminal/readers/:reader/cancel_action', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTerminalReadersReaderCancelActionParams,
    body: V1Model.PostTerminalReadersReaderCancelActionBody,
    response: { 200: 'TerminalReader', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Cancels the current reader action.</p>',
      operationId: 'PostTerminalReadersReaderCancelAction',
    },
  })
  .post('/v1/terminal/readers/:reader/process_payment_intent', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTerminalReadersReaderProcessPaymentIntentParams,
    body: V1Model.PostTerminalReadersReaderProcessPaymentIntentBody,
    response: { 200: 'TerminalReader', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Initiates a payment flow on a Reader.</p>',
      operationId: 'PostTerminalReadersReaderProcessPaymentIntent',
    },
  })
  .post('/v1/terminal/readers/:reader/process_setup_intent', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTerminalReadersReaderProcessSetupIntentParams,
    body: V1Model.PostTerminalReadersReaderProcessSetupIntentBody,
    response: { 200: 'TerminalReader', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Initiates a setup intent flow on a Reader.</p>',
      operationId: 'PostTerminalReadersReaderProcessSetupIntent',
    },
  })
  .post('/v1/terminal/readers/:reader/refund_payment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTerminalReadersReaderRefundPaymentParams,
    body: V1Model.PostTerminalReadersReaderRefundPaymentBody,
    response: { 200: 'TerminalReader', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Initiates a refund on a Reader</p>',
      operationId: 'PostTerminalReadersReaderRefundPayment',
    },
  })
  .post('/v1/terminal/readers/:reader/set_reader_display', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTerminalReadersReaderSetReaderDisplayParams,
    body: V1Model.PostTerminalReadersReaderSetReaderDisplayBody,
    response: { 200: 'TerminalReader', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Sets reader display to show cart details.</p>',
      operationId: 'PostTerminalReadersReaderSetReaderDisplay',
    },
  })
  .post('/v1/test_helpers/customers/:customer/fund_cash_balance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersCustomersCustomerFundCashBalanceParams,
    body: V1Model.PostTestHelpersCustomersCustomerFundCashBalanceBody,
    response: { 200: 'CustomerCashBalanceTransaction', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Create an incoming testmode bank transfer</p>',
      operationId: 'PostTestHelpersCustomersCustomerFundCashBalance',
    },
  })
  .post('/v1/test_helpers/issuing/cards/:card/shipping/deliver', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersIssuingCardsCardShippingDeliverParams,
    body: V1Model.PostTestHelpersIssuingCardsCardShippingDeliverBody,
    response: { 200: 'IssuingCard', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the shipping status of the specified Issuing <code>Card</code> object to <code>delivered</code>.</p>',
      operationId: 'PostTestHelpersIssuingCardsCardShippingDeliver',
    },
  })
  .post('/v1/test_helpers/issuing/cards/:card/shipping/fail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersIssuingCardsCardShippingFailParams,
    body: V1Model.PostTestHelpersIssuingCardsCardShippingFailBody,
    response: { 200: 'IssuingCard', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the shipping status of the specified Issuing <code>Card</code> object to <code>failure</code>.</p>',
      operationId: 'PostTestHelpersIssuingCardsCardShippingFail',
    },
  })
  .post('/v1/test_helpers/issuing/cards/:card/shipping/return', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersIssuingCardsCardShippingReturnParams,
    body: V1Model.PostTestHelpersIssuingCardsCardShippingReturnBody,
    response: { 200: 'IssuingCard', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the shipping status of the specified Issuing <code>Card</code> object to <code>returned</code>.</p>',
      operationId: 'PostTestHelpersIssuingCardsCardShippingReturn',
    },
  })
  .post('/v1/test_helpers/issuing/cards/:card/shipping/ship', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersIssuingCardsCardShippingShipParams,
    body: V1Model.PostTestHelpersIssuingCardsCardShippingShipBody,
    response: { 200: 'IssuingCard', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the shipping status of the specified Issuing <code>Card</code> object to <code>shipped</code>.</p>',
      operationId: 'PostTestHelpersIssuingCardsCardShippingShip',
    },
  })
  .post('/v1/test_helpers/refunds/:refund/expire', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersRefundsRefundExpireParams,
    body: V1Model.PostTestHelpersRefundsRefundExpireBody,
    response: { 200: 'Refund', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Expire a refund with a status of <code>requires_action</code>.</p>',
      operationId: 'PostTestHelpersRefundsRefundExpire',
    },
  })
  .post(
    '/v1/test_helpers/terminal/readers/:reader/present_payment_method',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PostTestHelpersTerminalReadersReaderPresentPaymentMethodParams,
      body: V1Model.PostTestHelpersTerminalReadersReaderPresentPaymentMethodBody,
      response: { 200: 'TerminalReader', default: 'Error' },
      detail: {
        tags: [],
        description:
          '<p>Presents a payment method on a simulated reader. Can be used to simulate accepting a payment, saving a card or refunding a transaction.</p>',
        operationId: 'PostTestHelpersTerminalReadersReaderPresentPaymentMethod',
      },
    },
  )
  .get('/v1/test_helpers/test_clocks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTestHelpersTestClocksQuery,
    body: V1Model.GetTestHelpersTestClocksBody,
    response: { 200: V1Model.GetTestHelpersTestClocksResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your test clocks.</p>',
      operationId: 'GetTestHelpersTestClocks',
    },
  })
  .post('/v1/test_helpers/test_clocks', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTestHelpersTestClocksBody,
    response: { 200: 'TestHelpersTestClock', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new test clock that can be attached to new customers and quotes.</p>',
      operationId: 'PostTestHelpersTestClocks',
    },
  })
  .get('/v1/test_helpers/test_clocks/:test_clock', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTestHelpersTestClocksTestClockParams,
    query: V1Model.GetTestHelpersTestClocksTestClockQuery,
    body: V1Model.GetTestHelpersTestClocksTestClockBody,
    response: { 200: 'TestHelpersTestClock', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a test clock.</p>',
      operationId: 'GetTestHelpersTestClocksTestClock',
    },
  })
  .delete('/v1/test_helpers/test_clocks/:test_clock', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteTestHelpersTestClocksTestClockParams,
    body: V1Model.DeleteTestHelpersTestClocksTestClockBody,
    response: { 200: 'DeletedTestHelpersTestClock', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Deletes a test clock.</p>',
      operationId: 'DeleteTestHelpersTestClocksTestClock',
    },
  })
  .post('/v1/test_helpers/test_clocks/:test_clock/advance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersTestClocksTestClockAdvanceParams,
    body: V1Model.PostTestHelpersTestClocksTestClockAdvanceBody,
    response: { 200: 'TestHelpersTestClock', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Starts advancing a test clock to a specified time in the future. Advancement is done when status changes to <code>Ready</code>.</p>',
      operationId: 'PostTestHelpersTestClocksTestClockAdvance',
    },
  })
  .post('/v1/test_helpers/treasury/inbound_transfers/:id/fail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersTreasuryInboundTransfersIdFailParams,
    body: V1Model.PostTestHelpersTreasuryInboundTransfersIdFailBody,
    response: { 200: 'TreasuryInboundTransfer', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Transitions a test mode created InboundTransfer to the <code>failed</code> status. The InboundTransfer must already be in the <code>processing</code> state.</p>',
      operationId: 'PostTestHelpersTreasuryInboundTransfersIdFail',
    },
  })
  .post('/v1/test_helpers/treasury/inbound_transfers/:id/return', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersTreasuryInboundTransfersIdReturnParams,
    body: V1Model.PostTestHelpersTreasuryInboundTransfersIdReturnBody,
    response: { 200: 'TreasuryInboundTransfer', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Marks the test mode InboundTransfer object as returned and links the InboundTransfer to a ReceivedDebit. The InboundTransfer must already be in the <code>succeeded</code> state.</p>',
      operationId: 'PostTestHelpersTreasuryInboundTransfersIdReturn',
    },
  })
  .post('/v1/test_helpers/treasury/inbound_transfers/:id/succeed', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersTreasuryInboundTransfersIdSucceedParams,
    body: V1Model.PostTestHelpersTreasuryInboundTransfersIdSucceedBody,
    response: { 200: 'TreasuryInboundTransfer', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Transitions a test mode created InboundTransfer to the <code>succeeded</code> status. The InboundTransfer must already be in the <code>processing</code> state.</p>',
      operationId: 'PostTestHelpersTreasuryInboundTransfersIdSucceed',
    },
  })
  .post('/v1/test_helpers/treasury/outbound_payments/:id/fail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersTreasuryOutboundPaymentsIdFailParams,
    body: V1Model.PostTestHelpersTreasuryOutboundPaymentsIdFailBody,
    response: { 200: 'TreasuryOutboundPayment', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Transitions a test mode created OutboundPayment to the <code>failed</code> status. The OutboundPayment must already be in the <code>processing</code> state.</p>',
      operationId: 'PostTestHelpersTreasuryOutboundPaymentsIdFail',
    },
  })
  .post('/v1/test_helpers/treasury/outbound_payments/:id/post', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersTreasuryOutboundPaymentsIdPostParams,
    body: V1Model.PostTestHelpersTreasuryOutboundPaymentsIdPostBody,
    response: { 200: 'TreasuryOutboundPayment', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Transitions a test mode created OutboundPayment to the <code>posted</code> status. The OutboundPayment must already be in the <code>processing</code> state.</p>',
      operationId: 'PostTestHelpersTreasuryOutboundPaymentsIdPost',
    },
  })
  .post('/v1/test_helpers/treasury/outbound_payments/:id/return', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTestHelpersTreasuryOutboundPaymentsIdReturnParams,
    body: V1Model.PostTestHelpersTreasuryOutboundPaymentsIdReturnBody,
    response: { 200: 'TreasuryOutboundPayment', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Transitions a test mode created OutboundPayment to the <code>returned</code> status. The OutboundPayment must already be in the <code>processing</code> state.</p>',
      operationId: 'PostTestHelpersTreasuryOutboundPaymentsIdReturn',
    },
  })
  .post(
    '/v1/test_helpers/treasury/outbound_transfers/:outbound_transfer/fail',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PostTestHelpersTreasuryOutboundTransfersOutboundTransferFailParams,
      body: V1Model.PostTestHelpersTreasuryOutboundTransfersOutboundTransferFailBody,
      response: { 200: 'TreasuryOutboundTransfer', default: 'Error' },
      detail: {
        tags: [],
        description:
          '<p>Transitions a test mode created OutboundTransfer to the <code>failed</code> status. The OutboundTransfer must already be in the <code>processing</code> state.</p>',
        operationId: 'PostTestHelpersTreasuryOutboundTransfersOutboundTransferFail',
      },
    },
  )
  .post(
    '/v1/test_helpers/treasury/outbound_transfers/:outbound_transfer/post',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PostTestHelpersTreasuryOutboundTransfersOutboundTransferPostParams,
      body: V1Model.PostTestHelpersTreasuryOutboundTransfersOutboundTransferPostBody,
      response: { 200: 'TreasuryOutboundTransfer', default: 'Error' },
      detail: {
        tags: [],
        description:
          '<p>Transitions a test mode created OutboundTransfer to the <code>posted</code> status. The OutboundTransfer must already be in the <code>processing</code> state.</p>',
        operationId: 'PostTestHelpersTreasuryOutboundTransfersOutboundTransferPost',
      },
    },
  )
  .post(
    '/v1/test_helpers/treasury/outbound_transfers/:outbound_transfer/return',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.PostTestHelpersTreasuryOutboundTransfersOutboundTransferReturnParams,
      body: V1Model.PostTestHelpersTreasuryOutboundTransfersOutboundTransferReturnBody,
      response: { 200: 'TreasuryOutboundTransfer', default: 'Error' },
      detail: {
        tags: [],
        description:
          '<p>Transitions a test mode created OutboundTransfer to the <code>returned</code> status. The OutboundTransfer must already be in the <code>processing</code> state.</p>',
        operationId: 'PostTestHelpersTreasuryOutboundTransfersOutboundTransferReturn',
      },
    },
  )
  .post('/v1/test_helpers/treasury/received_credits', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTestHelpersTreasuryReceivedCreditsBody,
    response: { 200: 'TreasuryReceivedCredit', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Use this endpoint to simulate a test mode ReceivedCredit initiated by a third party. In live mode, you can’t directly create ReceivedCredits initiated by third parties.</p>',
      operationId: 'PostTestHelpersTreasuryReceivedCredits',
    },
  })
  .post('/v1/test_helpers/treasury/received_debits', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTestHelpersTreasuryReceivedDebitsBody,
    response: { 200: 'TreasuryReceivedDebit', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Use this endpoint to simulate a test mode ReceivedDebit initiated by a third party. In live mode, you can’t directly create ReceivedDebits initiated by third parties.</p>',
      operationId: 'PostTestHelpersTreasuryReceivedDebits',
    },
  })
  .post('/v1/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTokensBody,
    response: { 200: 'Token', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a single-use token that represents a bank account’s details.\nThis token can be used with any API method in place of a bank account dictionary. This token can be used only once, by attaching it to a <a href="#accounts">Custom account</a>.</p>',
      operationId: 'PostTokens',
    },
  })
  .get('/v1/tokens/:token', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTokensTokenParams,
    query: V1Model.GetTokensTokenQuery,
    body: V1Model.GetTokensTokenBody,
    response: { 200: 'Token', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the token with the given ID.</p>',
      operationId: 'GetTokensToken',
    },
  })
  .get('/v1/topups', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTopupsQuery,
    body: V1Model.GetTopupsBody,
    response: { 200: V1Model.GetTopupsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of top-ups.</p>',
      operationId: 'GetTopups',
    },
  })
  .post('/v1/topups', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTopupsBody,
    response: { 200: 'Topup', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Top up the balance of an account</p>',
      operationId: 'PostTopups',
    },
  })
  .get('/v1/topups/:topup', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTopupsTopupParams,
    query: V1Model.GetTopupsTopupQuery,
    body: V1Model.GetTopupsTopupBody,
    response: { 200: 'Topup', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of a top-up that has previously been created. Supply the unique top-up ID that was returned from your previous request, and Stripe will return the corresponding top-up information.</p>',
      operationId: 'GetTopupsTopup',
    },
  })
  .post('/v1/topups/:topup', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTopupsTopupParams,
    body: V1Model.PostTopupsTopupBody,
    response: { 200: 'Topup', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the metadata of a top-up. Other top-up details are not editable by design.</p>',
      operationId: 'PostTopupsTopup',
    },
  })
  .post('/v1/topups/:topup/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTopupsTopupCancelParams,
    body: V1Model.PostTopupsTopupCancelBody,
    response: { 200: 'Topup', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Cancels a top-up. Only pending top-ups can be canceled.</p>',
      operationId: 'PostTopupsTopupCancel',
    },
  })
  .get('/v1/transfers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTransfersQuery,
    body: V1Model.GetTransfersBody,
    response: { 200: V1Model.GetTransfersResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first.</p>',
      operationId: 'GetTransfers',
    },
  })
  .post('/v1/transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTransfersBody,
    response: { 200: 'Transfer', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>To send funds from your Stripe account to a connected account, you create a new transfer object. Your <a href="#balance">Stripe balance</a> must be able to cover the transfer amount, or you’ll receive an “Insufficient Funds” error.</p>',
      operationId: 'PostTransfers',
    },
  })
  .get('/v1/transfers/:transfer/reversals', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTransfersIdReversalsParams,
    query: V1Model.GetTransfersIdReversalsQuery,
    body: V1Model.GetTransfersIdReversalsBody,
    response: { 200: V1Model.GetTransfersIdReversalsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can see a list of the reversals belonging to a specific transfer. Note that the 10 most recent reversals are always available by default on the transfer object. If you need more than those 10, you can use this API method and the <code>limit</code> and <code>starting_after</code> parameters to page through additional reversals.</p>',
      operationId: 'GetTransfersIdReversals',
    },
  })
  .post('/v1/transfers/:transfer/reversals', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTransfersIdReversalsParams,
    body: V1Model.PostTransfersIdReversalsBody,
    response: { 200: 'TransferReversal', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>When you create a new reversal, you must specify a transfer to create it on.</p>\n\n<p>When reversing transfers, you can optionally reverse part of the transfer. You can do so as many times as you wish until the entire transfer has been reversed.</p>\n\n<p>Once entirely reversed, a transfer can’t be reversed again. This method will return an error when called on an already-reversed transfer, or when trying to reverse more money than is left on a transfer.</p>',
      operationId: 'PostTransfersIdReversals',
    },
  })
  .get('/v1/transfers/:transfer', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTransfersTransferParams,
    query: V1Model.GetTransfersTransferQuery,
    body: V1Model.GetTransfersTransferBody,
    response: { 200: 'Transfer', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list, and Stripe will return the corresponding transfer information.</p>',
      operationId: 'GetTransfersTransfer',
    },
  })
  .post('/v1/transfers/:transfer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTransfersTransferParams,
    body: V1Model.PostTransfersTransferBody,
    response: { 200: 'Transfer', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified transfer by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>\n\n<p>This request accepts only metadata as an argument.</p>',
      operationId: 'PostTransfersTransfer',
    },
  })
  .get('/v1/transfers/:transfer/reversals/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTransfersTransferReversalsIdParams,
    query: V1Model.GetTransfersTransferReversalsIdQuery,
    body: V1Model.GetTransfersTransferReversalsIdBody,
    response: { 200: 'TransferReversal', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>By default, you can see the 10 most recent reversals stored directly on the transfer object, but you can also retrieve details about a specific reversal stored on the transfer.</p>',
      operationId: 'GetTransfersTransferReversalsId',
    },
  })
  .post('/v1/transfers/:transfer/reversals/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTransfersTransferReversalsIdParams,
    body: V1Model.PostTransfersTransferReversalsIdBody,
    response: { 200: 'TransferReversal', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified reversal by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>\n\n<p>This request only accepts metadata and description as arguments.</p>',
      operationId: 'PostTransfersTransferReversalsId',
    },
  })
  .get('/v1/treasury/credit_reversals', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTreasuryCreditReversalsQuery,
    body: V1Model.GetTreasuryCreditReversalsBody,
    response: { 200: V1Model.GetTreasuryCreditReversalsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of CreditReversals.</p>',
      operationId: 'GetTreasuryCreditReversals',
    },
  })
  .post('/v1/treasury/credit_reversals', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTreasuryCreditReversalsBody,
    response: { 200: 'TreasuryCreditReversal', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Reverses a ReceivedCredit and creates a CreditReversal object.</p>',
      operationId: 'PostTreasuryCreditReversals',
    },
  })
  .get('/v1/treasury/credit_reversals/:credit_reversal', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTreasuryCreditReversalsCreditReversalParams,
    query: V1Model.GetTreasuryCreditReversalsCreditReversalQuery,
    body: V1Model.GetTreasuryCreditReversalsCreditReversalBody,
    response: { 200: 'TreasuryCreditReversal', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing CreditReversal by passing the unique CreditReversal ID from either the CreditReversal creation request or CreditReversal list</p>',
      operationId: 'GetTreasuryCreditReversalsCreditReversal',
    },
  })
  .get('/v1/treasury/debit_reversals', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTreasuryDebitReversalsQuery,
    body: V1Model.GetTreasuryDebitReversalsBody,
    response: { 200: V1Model.GetTreasuryDebitReversalsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of DebitReversals.</p>',
      operationId: 'GetTreasuryDebitReversals',
    },
  })
  .post('/v1/treasury/debit_reversals', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTreasuryDebitReversalsBody,
    response: { 200: 'TreasuryDebitReversal', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Reverses a ReceivedDebit and creates a DebitReversal object.</p>',
      operationId: 'PostTreasuryDebitReversals',
    },
  })
  .get('/v1/treasury/debit_reversals/:debit_reversal', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTreasuryDebitReversalsDebitReversalParams,
    query: V1Model.GetTreasuryDebitReversalsDebitReversalQuery,
    body: V1Model.GetTreasuryDebitReversalsDebitReversalBody,
    response: { 200: 'TreasuryDebitReversal', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a DebitReversal object.</p>',
      operationId: 'GetTreasuryDebitReversalsDebitReversal',
    },
  })
  .get('/v1/treasury/financial_accounts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTreasuryFinancialAccountsQuery,
    body: V1Model.GetTreasuryFinancialAccountsBody,
    response: { 200: V1Model.GetTreasuryFinancialAccountsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of FinancialAccounts.</p>',
      operationId: 'GetTreasuryFinancialAccounts',
    },
  })
  .post('/v1/treasury/financial_accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTreasuryFinancialAccountsBody,
    response: { 200: 'TreasuryFinancialAccount', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Creates a new FinancialAccount. For now, each connected account can only have one FinancialAccount.</p>',
      operationId: 'PostTreasuryFinancialAccounts',
    },
  })
  .get('/v1/treasury/financial_accounts/:financial_account', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTreasuryFinancialAccountsFinancialAccountParams,
    query: V1Model.GetTreasuryFinancialAccountsFinancialAccountQuery,
    body: V1Model.GetTreasuryFinancialAccountsFinancialAccountBody,
    response: { 200: 'TreasuryFinancialAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of a FinancialAccount.</p>',
      operationId: 'GetTreasuryFinancialAccountsFinancialAccount',
    },
  })
  .post('/v1/treasury/financial_accounts/:financial_account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTreasuryFinancialAccountsFinancialAccountParams,
    body: V1Model.PostTreasuryFinancialAccountsFinancialAccountBody,
    response: { 200: 'TreasuryFinancialAccount', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates the details of a FinancialAccount.</p>',
      operationId: 'PostTreasuryFinancialAccountsFinancialAccount',
    },
  })
  .get(
    '/v1/treasury/financial_accounts/:financial_account/features',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.GetTreasuryFinancialAccountsFinancialAccountFeaturesParams,
      query: V1Model.GetTreasuryFinancialAccountsFinancialAccountFeaturesQuery,
      body: V1Model.GetTreasuryFinancialAccountsFinancialAccountFeaturesBody,
      response: { 200: 'TreasuryFinancialAccountFeatures', default: 'Error' },
      detail: {
        tags: [],
        description: '<p>Retrieves Features information associated with the FinancialAccount.</p>',
        operationId: 'GetTreasuryFinancialAccountsFinancialAccountFeatures',
      },
    },
  )
  .post('/v1/treasury/financial_accounts/:financial_account/features', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTreasuryFinancialAccountsFinancialAccountFeaturesParams,
    body: V1Model.PostTreasuryFinancialAccountsFinancialAccountFeaturesBody,
    response: { 200: 'TreasuryFinancialAccountFeatures', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Updates the Features associated with a FinancialAccount.</p>',
      operationId: 'PostTreasuryFinancialAccountsFinancialAccountFeatures',
    },
  })
  .get('/v1/treasury/inbound_transfers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTreasuryInboundTransfersQuery,
    body: V1Model.GetTreasuryInboundTransfersBody,
    response: { 200: V1Model.GetTreasuryInboundTransfersResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of InboundTransfers sent from the specified FinancialAccount.</p>',
      operationId: 'GetTreasuryInboundTransfers',
    },
  })
  .post('/v1/treasury/inbound_transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTreasuryInboundTransfersBody,
    response: { 200: 'TreasuryInboundTransfer', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates an InboundTransfer.</p>',
      operationId: 'PostTreasuryInboundTransfers',
    },
  })
  .get('/v1/treasury/inbound_transfers/:inbound_transfer', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTreasuryInboundTransfersIdParams,
    query: V1Model.GetTreasuryInboundTransfersIdQuery,
    body: V1Model.GetTreasuryInboundTransfersIdBody,
    response: { 200: 'TreasuryInboundTransfer', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of an existing InboundTransfer.</p>',
      operationId: 'GetTreasuryInboundTransfersId',
    },
  })
  .post('/v1/treasury/inbound_transfers/:inbound_transfer/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTreasuryInboundTransfersInboundTransferCancelParams,
    body: V1Model.PostTreasuryInboundTransfersInboundTransferCancelBody,
    response: { 200: 'TreasuryInboundTransfer', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Cancels an InboundTransfer.</p>',
      operationId: 'PostTreasuryInboundTransfersInboundTransferCancel',
    },
  })
  .get('/v1/treasury/outbound_payments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTreasuryOutboundPaymentsQuery,
    body: V1Model.GetTreasuryOutboundPaymentsBody,
    response: { 200: V1Model.GetTreasuryOutboundPaymentsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of OutboundPayments sent from the specified FinancialAccount.</p>',
      operationId: 'GetTreasuryOutboundPayments',
    },
  })
  .post('/v1/treasury/outbound_payments', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTreasuryOutboundPaymentsBody,
    response: { 200: 'TreasuryOutboundPayment', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates an OutboundPayment.</p>',
      operationId: 'PostTreasuryOutboundPayments',
    },
  })
  .get('/v1/treasury/outbound_payments/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTreasuryOutboundPaymentsIdParams,
    query: V1Model.GetTreasuryOutboundPaymentsIdQuery,
    body: V1Model.GetTreasuryOutboundPaymentsIdBody,
    response: { 200: 'TreasuryOutboundPayment', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing OutboundPayment by passing the unique OutboundPayment ID from either the OutboundPayment creation request or OutboundPayment list.</p>',
      operationId: 'GetTreasuryOutboundPaymentsId',
    },
  })
  .post('/v1/treasury/outbound_payments/:id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTreasuryOutboundPaymentsIdCancelParams,
    body: V1Model.PostTreasuryOutboundPaymentsIdCancelBody,
    response: { 200: 'TreasuryOutboundPayment', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Cancel an OutboundPayment.</p>',
      operationId: 'PostTreasuryOutboundPaymentsIdCancel',
    },
  })
  .get('/v1/treasury/outbound_transfers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTreasuryOutboundTransfersQuery,
    body: V1Model.GetTreasuryOutboundTransfersBody,
    response: { 200: V1Model.GetTreasuryOutboundTransfersResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of OutboundTransfers sent from the specified FinancialAccount.</p>',
      operationId: 'GetTreasuryOutboundTransfers',
    },
  })
  .post('/v1/treasury/outbound_transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostTreasuryOutboundTransfersBody,
    response: { 200: 'TreasuryOutboundTransfer', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Creates an OutboundTransfer.</p>',
      operationId: 'PostTreasuryOutboundTransfers',
    },
  })
  .get('/v1/treasury/outbound_transfers/:outbound_transfer', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTreasuryOutboundTransfersOutboundTransferParams,
    query: V1Model.GetTreasuryOutboundTransfersOutboundTransferQuery,
    body: V1Model.GetTreasuryOutboundTransfersOutboundTransferBody,
    response: { 200: 'TreasuryOutboundTransfer', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing OutboundTransfer by passing the unique OutboundTransfer ID from either the OutboundTransfer creation request or OutboundTransfer list.</p>',
      operationId: 'GetTreasuryOutboundTransfersOutboundTransfer',
    },
  })
  .post('/v1/treasury/outbound_transfers/:outbound_transfer/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostTreasuryOutboundTransfersOutboundTransferCancelParams,
    body: V1Model.PostTreasuryOutboundTransfersOutboundTransferCancelBody,
    response: { 200: 'TreasuryOutboundTransfer', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>An OutboundTransfer can be canceled if the funds have not yet been paid out.</p>',
      operationId: 'PostTreasuryOutboundTransfersOutboundTransferCancel',
    },
  })
  .get('/v1/treasury/received_credits', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTreasuryReceivedCreditsQuery,
    body: V1Model.GetTreasuryReceivedCreditsBody,
    response: { 200: V1Model.GetTreasuryReceivedCreditsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of ReceivedCredits.</p>',
      operationId: 'GetTreasuryReceivedCredits',
    },
  })
  .get('/v1/treasury/received_credits/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTreasuryReceivedCreditsIdParams,
    query: V1Model.GetTreasuryReceivedCreditsIdQuery,
    body: V1Model.GetTreasuryReceivedCreditsIdBody,
    response: { 200: 'TreasuryReceivedCredit', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing ReceivedCredit by passing the unique ReceivedCredit ID from the ReceivedCredit list.</p>',
      operationId: 'GetTreasuryReceivedCreditsId',
    },
  })
  .get('/v1/treasury/received_debits', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTreasuryReceivedDebitsQuery,
    body: V1Model.GetTreasuryReceivedDebitsBody,
    response: { 200: V1Model.GetTreasuryReceivedDebitsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of ReceivedDebits.</p>',
      operationId: 'GetTreasuryReceivedDebits',
    },
  })
  .get('/v1/treasury/received_debits/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTreasuryReceivedDebitsIdParams,
    query: V1Model.GetTreasuryReceivedDebitsIdQuery,
    body: V1Model.GetTreasuryReceivedDebitsIdBody,
    response: { 200: 'TreasuryReceivedDebit', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details of an existing ReceivedDebit by passing the unique ReceivedDebit ID from the ReceivedDebit list</p>',
      operationId: 'GetTreasuryReceivedDebitsId',
    },
  })
  .get('/v1/treasury/transaction_entries', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTreasuryTransactionEntriesQuery,
    body: V1Model.GetTreasuryTransactionEntriesBody,
    response: { 200: V1Model.GetTreasuryTransactionEntriesResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a list of TransactionEntry objects.</p>',
      operationId: 'GetTreasuryTransactionEntries',
    },
  })
  .get('/v1/treasury/transaction_entries/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTreasuryTransactionEntriesIdParams,
    query: V1Model.GetTreasuryTransactionEntriesIdQuery,
    body: V1Model.GetTreasuryTransactionEntriesIdBody,
    response: { 200: 'TreasuryTransactionEntry', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a TransactionEntry object.</p>',
      operationId: 'GetTreasuryTransactionEntriesId',
    },
  })
  .get('/v1/treasury/transactions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetTreasuryTransactionsQuery,
    body: V1Model.GetTreasuryTransactionsBody,
    response: { 200: V1Model.GetTreasuryTransactionsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves a list of Transaction objects.</p>',
      operationId: 'GetTreasuryTransactions',
    },
  })
  .get('/v1/treasury/transactions/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetTreasuryTransactionsIdParams,
    query: V1Model.GetTreasuryTransactionsIdQuery,
    body: V1Model.GetTreasuryTransactionsIdBody,
    response: { 200: 'TreasuryTransaction', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the details of an existing Transaction.</p>',
      operationId: 'GetTreasuryTransactionsId',
    },
  })
  .get('/v1/webhook_endpoints', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetWebhookEndpointsQuery,
    body: V1Model.GetWebhookEndpointsBody,
    response: { 200: V1Model.GetWebhookEndpointsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Returns a list of your webhook endpoints.</p>',
      operationId: 'GetWebhookEndpoints',
    },
  })
  .post('/v1/webhook_endpoints', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.PostWebhookEndpointsBody,
    response: { 200: 'WebhookEndpoint', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>A webhook endpoint must have a <code>url</code> and a list of <code>enabled_events</code>. You may optionally specify the Boolean <code>connect</code> parameter. If set to true, then a Connect webhook endpoint that notifies the specified <code>url</code> about events from all connected accounts is created; otherwise an account webhook endpoint that notifies the specified <code>url</code> only about events from your account is created. You can also create webhook endpoints in the <a href="https://dashboard.stripe.com/account/webhooks">webhooks settings</a> section of the Dashboard.</p>',
      operationId: 'PostWebhookEndpoints',
    },
  })
  .get('/v1/webhook_endpoints/:webhook_endpoint', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetWebhookEndpointsWebhookEndpointParams,
    query: V1Model.GetWebhookEndpointsWebhookEndpointQuery,
    body: V1Model.GetWebhookEndpointsWebhookEndpointBody,
    response: { 200: 'WebhookEndpoint', default: 'Error' },
    detail: {
      tags: [],
      description: '<p>Retrieves the webhook endpoint with the given ID.</p>',
      operationId: 'GetWebhookEndpointsWebhookEndpoint',
    },
  })
  .post('/v1/webhook_endpoints/:webhook_endpoint', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.PostWebhookEndpointsWebhookEndpointParams,
    body: V1Model.PostWebhookEndpointsWebhookEndpointBody,
    response: { 200: 'WebhookEndpoint', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>Updates the webhook endpoint. You may edit the <code>url</code>, the list of <code>enabled_events</code>, and the status of your endpoint.</p>',
      operationId: 'PostWebhookEndpointsWebhookEndpoint',
    },
  })
  .delete('/v1/webhook_endpoints/:webhook_endpoint', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.DeleteWebhookEndpointsWebhookEndpointParams,
    body: V1Model.DeleteWebhookEndpointsWebhookEndpointBody,
    response: { 200: 'DeletedWebhookEndpoint', default: 'Error' },
    detail: {
      tags: [],
      description:
        '<p>You can also delete webhook endpoints via the <a href="https://dashboard.stripe.com/account/webhooks">webhook endpoint management</a> page of the Stripe dashboard.</p>',
      operationId: 'DeleteWebhookEndpointsWebhookEndpoint',
    },
  })
