import { Hono } from 'hono'
import {
  getUserHandler,
  getUserItemIdHandler,
  getUserUserIDAttachmentAttachmentIDContentHandler,
  getUserUserIDAttachmentItemIdHandler,
  getUserUserIDBillingContractSubscriptionHandler,
  getUserUserIDBunqmeFundraiserProfileHandler,
  getUserUserIDBunqmeFundraiserProfileItemIdHandler,
  getUserUserIDCardHandler,
  postUserUserIDCardBatchHandler,
  postUserUserIDCardBatchReplaceHandler,
  postUserUserIDCardCreditHandler,
  postUserUserIDCardDebitHandler,
  getUserUserIDCardNameHandler,
  getUserUserIDCardCardIDExportStatementCardHandler,
  getUserUserIDCardCardIDExportStatementCardCsvHandler,
  postUserUserIDCardCardIDExportStatementCardCsvHandler,
  getUserUserIDCardCardIDExportStatementCardCsvItemIdHandler,
  deleteUserUserIDCardCardIDExportStatementCardCsvItemIdHandler,
  getUserUserIDCardCardIDExportStatementCardPdfHandler,
  postUserUserIDCardCardIDExportStatementCardPdfHandler,
  getUserUserIDCardCardIDExportStatementCardPdfItemIdHandler,
  deleteUserUserIDCardCardIDExportStatementCardPdfItemIdHandler,
  getUserUserIDCardCardIDExportStatementCardExportStatementCardIDContentHandler,
  getUserUserIDCardCardIDExportStatementCardItemIdHandler,
  getUserUserIDCardCardIDGeneratedCvc2Handler,
  postUserUserIDCardCardIDGeneratedCvc2Handler,
  getUserUserIDCardCardIDGeneratedCvc2ItemIdHandler,
  putUserUserIDCardCardIDGeneratedCvc2ItemIdHandler,
  postUserUserIDCardCardIDReplaceHandler,
  getUserUserIDCardItemIdHandler,
  putUserUserIDCardItemIdHandler,
  getUserUserIDCertificatePinnedHandler,
  postUserUserIDCertificatePinnedHandler,
  getUserUserIDCertificatePinnedItemIdHandler,
  deleteUserUserIDCertificatePinnedItemIdHandler,
  getUserUserIDChallengeRequestItemIdHandler,
  putUserUserIDChallengeRequestItemIdHandler,
  getUserUserIDChatConversationChatConversationIDAttachmentAttachmentIDContentHandler,
  getUserUserIDCompanyHandler,
  postUserUserIDCompanyHandler,
  getUserUserIDCompanyItemIdHandler,
  putUserUserIDCompanyItemIdHandler,
  postUserUserIDConfirmationOfFundsHandler,
  getUserUserIDCredentialPasswordIpHandler,
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpHandler,
  postUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpHandler,
  getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemIdHandler,
  putUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemIdHandler,
  getUserUserIDCredentialPasswordIpItemIdHandler,
  getUserUserIDCurrencyCloudBeneficiaryHandler,
  postUserUserIDCurrencyCloudBeneficiaryHandler,
  getUserUserIDCurrencyCloudBeneficiaryRequirementHandler,
  getUserUserIDCurrencyCloudBeneficiaryItemIdHandler,
  getUserUserIDEventHandler,
  getUserUserIDEventItemIdHandler,
  getUserUserIDExportAnnualOverviewHandler,
  postUserUserIDExportAnnualOverviewHandler,
  getUserUserIDExportAnnualOverviewExportAnnualOverviewIDContentHandler,
  getUserUserIDExportAnnualOverviewItemIdHandler,
  deleteUserUserIDExportAnnualOverviewItemIdHandler,
  getUserUserIDFeatureAnnouncementItemIdHandler,
  getUserUserIDInsightPreferenceDateHandler,
  getUserUserIDInsightsHandler,
  getUserUserIDInsightsSearchHandler,
  getUserUserIDInvoiceHandler,
  getUserUserIDInvoiceInvoiceIDPdfContentHandler,
  getUserUserIDInvoiceItemIdHandler,
  getUserUserIDLegalNameHandler,
  getUserUserIDLimitHandler,
  getUserUserIDMonetaryAccountHandler,
  getUserUserIDMonetaryAccountBankHandler,
  postUserUserIDMonetaryAccountBankHandler,
  getUserUserIDMonetaryAccountBankItemIdHandler,
  putUserUserIDMonetaryAccountBankItemIdHandler,
  getUserUserIDMonetaryAccountExternalHandler,
  getUserUserIDMonetaryAccountExternalItemIdHandler,
  getUserUserIDMonetaryAccountJointHandler,
  postUserUserIDMonetaryAccountJointHandler,
  getUserUserIDMonetaryAccountJointItemIdHandler,
  putUserUserIDMonetaryAccountJointItemIdHandler,
  getUserUserIDMonetaryAccountSavingsHandler,
  postUserUserIDMonetaryAccountSavingsHandler,
  getUserUserIDMonetaryAccountSavingsItemIdHandler,
  putUserUserIDMonetaryAccountSavingsItemIdHandler,
  getUserUserIDMonetaryAccountItemIdHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDAttachmentAttachmentIDContentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabResultResponseItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemIdHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyCloudPaymentQuoteHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementCustomerStatementIDContentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemIdHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementStatementIDContentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDExportRibHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibExportRibIDContentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDPaymentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrlHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrlHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDDefinitionHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemIdHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextHandler,
  postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextHandler,
  getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemIdHandler,
  putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemIdHandler,
  deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemIdHandler,
  getUserUserIDNotificationFilterEmailHandler,
  postUserUserIDNotificationFilterEmailHandler,
  getUserUserIDNotificationFilterPushHandler,
  postUserUserIDNotificationFilterPushHandler,
  getUserUserIDNotificationFilterUrlHandler,
  postUserUserIDNotificationFilterUrlHandler,
  getUserUserIDOauthClientHandler,
  postUserUserIDOauthClientHandler,
  getUserUserIDOauthClientItemIdHandler,
  putUserUserIDOauthClientItemIdHandler,
  getUserUserIDOauthClientOauthClientIDCallbackUrlHandler,
  postUserUserIDOauthClientOauthClientIDCallbackUrlHandler,
  getUserUserIDOauthClientOauthClientIDCallbackUrlItemIdHandler,
  putUserUserIDOauthClientOauthClientIDCallbackUrlItemIdHandler,
  deleteUserUserIDOauthClientOauthClientIDCallbackUrlItemIdHandler,
  getUserUserIDPaymentAutoAllocateHandler,
  getUserUserIDPaymentServiceProviderDraftPaymentHandler,
  postUserUserIDPaymentServiceProviderDraftPaymentHandler,
  getUserUserIDPaymentServiceProviderDraftPaymentItemIdHandler,
  putUserUserIDPaymentServiceProviderDraftPaymentItemIdHandler,
  getUserUserIDRegistryRegistryIDRegistrySettlementHandler,
  postUserUserIDRegistryRegistryIDRegistrySettlementHandler,
  getUserUserIDRegistryRegistryIDRegistrySettlementItemIdHandler,
  getUserUserIDRewardHandler,
  getUserUserIDRewardRecipientHandler,
  getUserUserIDRewardRecipientItemIdHandler,
  getUserUserIDRewardSenderHandler,
  getUserUserIDRewardSenderItemIdHandler,
  getUserUserIDRewardItemIdHandler,
  getUserUserIDScheduleHandler,
  getUserUserIDShareInviteMonetaryAccountResponseHandler,
  getUserUserIDShareInviteMonetaryAccountResponseItemIdHandler,
  putUserUserIDShareInviteMonetaryAccountResponseItemIdHandler,
  postUserUserIDTokenQrRequestIdealHandler,
  postUserUserIDTokenQrRequestSofortHandler,
  getUserUserIDTransferwiseCurrencyHandler,
  postUserUserIDTransferwiseQuoteHandler,
  postUserUserIDTransferwiseQuoteTemporaryHandler,
  getUserUserIDTransferwiseQuoteTemporaryItemIdHandler,
  getUserUserIDTransferwiseQuoteItemIdHandler,
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientHandler,
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientHandler,
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirementHandler,
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirementHandler,
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemIdHandler,
  deleteUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemIdHandler,
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferHandler,
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferHandler,
  postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferRequirementHandler,
  getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferItemIdHandler,
  getUserUserIDTransferwiseUserHandler,
  postUserUserIDTransferwiseUserHandler,
  getUserUserIDTreeProgressHandler,
  getUserUserIDWhitelistSddHandler,
  getUserUserIDWhitelistSddOneOffHandler,
  postUserUserIDWhitelistSddOneOffHandler,
  getUserUserIDWhitelistSddOneOffItemIdHandler,
  putUserUserIDWhitelistSddOneOffItemIdHandler,
  deleteUserUserIDWhitelistSddOneOffItemIdHandler,
  getUserUserIDWhitelistSddRecurringHandler,
  postUserUserIDWhitelistSddRecurringHandler,
  getUserUserIDWhitelistSddRecurringItemIdHandler,
  putUserUserIDWhitelistSddRecurringItemIdHandler,
  deleteUserUserIDWhitelistSddRecurringItemIdHandler,
  getUserUserIDWhitelistSddItemIdHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user',
    getUserHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:itemId',
    getUserItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/attachment/:attachmentID/content',
    getUserUserIDAttachmentAttachmentIDContentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/attachment/:itemId',
    getUserUserIDAttachmentItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/billing-contract-subscription',
    getUserUserIDBillingContractSubscriptionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/bunqme-fundraiser-profile',
    getUserUserIDBunqmeFundraiserProfileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/bunqme-fundraiser-profile/:itemId',
    getUserUserIDBunqmeFundraiserProfileItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/card',
    getUserUserIDCardHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/card-batch',
    postUserUserIDCardBatchHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/card-batch-replace',
    postUserUserIDCardBatchReplaceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/card-credit',
    postUserUserIDCardCreditHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/card-debit',
    postUserUserIDCardDebitHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/card-name',
    getUserUserIDCardNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card',
    getUserUserIDCardCardIDExportStatementCardHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-csv',
    getUserUserIDCardCardIDExportStatementCardCsvHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/card/:cardID/export-statement-card-csv',
    postUserUserIDCardCardIDExportStatementCardCsvHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-csv/:itemId',
    getUserUserIDCardCardIDExportStatementCardCsvItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:userID/card/:cardID/export-statement-card-csv/:itemId',
    deleteUserUserIDCardCardIDExportStatementCardCsvItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-pdf',
    getUserUserIDCardCardIDExportStatementCardPdfHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/card/:cardID/export-statement-card-pdf',
    postUserUserIDCardCardIDExportStatementCardPdfHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card-pdf/:itemId',
    getUserUserIDCardCardIDExportStatementCardPdfItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:userID/card/:cardID/export-statement-card-pdf/:itemId',
    deleteUserUserIDCardCardIDExportStatementCardPdfItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card/:export-statement-cardID/content',
    getUserUserIDCardCardIDExportStatementCardExportStatementCardIDContentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/card/:cardID/export-statement-card/:itemId',
    getUserUserIDCardCardIDExportStatementCardItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/card/:cardID/generated-cvc2',
    getUserUserIDCardCardIDGeneratedCvc2Handler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/card/:cardID/generated-cvc2',
    postUserUserIDCardCardIDGeneratedCvc2Handler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/card/:cardID/generated-cvc2/:itemId',
    getUserUserIDCardCardIDGeneratedCvc2ItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userID/card/:cardID/generated-cvc2/:itemId',
    putUserUserIDCardCardIDGeneratedCvc2ItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/card/:cardID/replace',
    postUserUserIDCardCardIDReplaceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/card/:itemId',
    getUserUserIDCardItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userID/card/:itemId',
    putUserUserIDCardItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/certificate-pinned',
    getUserUserIDCertificatePinnedHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/certificate-pinned',
    postUserUserIDCertificatePinnedHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/certificate-pinned/:itemId',
    getUserUserIDCertificatePinnedItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:userID/certificate-pinned/:itemId',
    deleteUserUserIDCertificatePinnedItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/challenge-request/:itemId',
    getUserUserIDChallengeRequestItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userID/challenge-request/:itemId',
    putUserUserIDChallengeRequestItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/chat-conversation/:chat-conversationID/attachment/:attachmentID/content',
    getUserUserIDChatConversationChatConversationIDAttachmentAttachmentIDContentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/company',
    getUserUserIDCompanyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/company',
    postUserUserIDCompanyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/company/:itemId',
    getUserUserIDCompanyItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userID/company/:itemId',
    putUserUserIDCompanyItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/confirmation-of-funds',
    postUserUserIDConfirmationOfFundsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/credential-password-ip',
    getUserUserIDCredentialPasswordIpHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip',
    getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip',
    postUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip/:itemId',
    getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/credential-password-ip/:credential-password-ipID/ip/:itemId',
    putUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/credential-password-ip/:itemId',
    getUserUserIDCredentialPasswordIpItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary',
    getUserUserIDCurrencyCloudBeneficiaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/currency-cloud-beneficiary',
    postUserUserIDCurrencyCloudBeneficiaryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary-requirement',
    getUserUserIDCurrencyCloudBeneficiaryRequirementHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/currency-cloud-beneficiary/:itemId',
    getUserUserIDCurrencyCloudBeneficiaryItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/event',
    getUserUserIDEventHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/event/:itemId',
    getUserUserIDEventItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/export-annual-overview',
    getUserUserIDExportAnnualOverviewHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/export-annual-overview',
    postUserUserIDExportAnnualOverviewHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/export-annual-overview/:export-annual-overviewID/content',
    getUserUserIDExportAnnualOverviewExportAnnualOverviewIDContentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/export-annual-overview/:itemId',
    getUserUserIDExportAnnualOverviewItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:userID/export-annual-overview/:itemId',
    deleteUserUserIDExportAnnualOverviewItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/feature-announcement/:itemId',
    getUserUserIDFeatureAnnouncementItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/insight-preference-date',
    getUserUserIDInsightPreferenceDateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/insights',
    getUserUserIDInsightsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/insights-search',
    getUserUserIDInsightsSearchHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/invoice',
    getUserUserIDInvoiceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/invoice/:invoiceID/pdf-content',
    getUserUserIDInvoiceInvoiceIDPdfContentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/invoice/:itemId',
    getUserUserIDInvoiceItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/legal-name',
    getUserUserIDLegalNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/limit',
    getUserUserIDLimitHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account',
    getUserUserIDMonetaryAccountHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account-bank',
    getUserUserIDMonetaryAccountBankHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/monetary-account-bank',
    postUserUserIDMonetaryAccountBankHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account-bank/:itemId',
    getUserUserIDMonetaryAccountBankItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userID/monetary-account-bank/:itemId',
    putUserUserIDMonetaryAccountBankItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account-external',
    getUserUserIDMonetaryAccountExternalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account-external/:itemId',
    getUserUserIDMonetaryAccountExternalItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account-joint',
    getUserUserIDMonetaryAccountJointHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/monetary-account-joint',
    postUserUserIDMonetaryAccountJointHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account-joint/:itemId',
    getUserUserIDMonetaryAccountJointItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userID/monetary-account-joint/:itemId',
    putUserUserIDMonetaryAccountJointItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account-savings',
    getUserUserIDMonetaryAccountSavingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/monetary-account-savings',
    postUserUserIDMonetaryAccountSavingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account-savings/:itemId',
    getUserUserIDMonetaryAccountSavingsItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userID/monetary-account-savings/:itemId',
    putUserUserIDMonetaryAccountSavingsItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account/:itemId',
    getUserUserIDMonetaryAccountItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/attachment/:attachmentID/content',
    getUserUserIDMonetaryAccountMonetaryAccountIDAttachmentAttachmentIDContentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:bunqme-fundraiser-resultID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-fundraiser-result/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab',
    getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab',
    postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab-result-response/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabResultResponseItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/bunqme-tab/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/currency-cloud-payment-quote',
    postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyCloudPaymentQuoteHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion',
    getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote',
    postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion-quote/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/currency-conversion/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement',
    getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement',
    postUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:customer-statementID/content',
    getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementCustomerStatementIDContentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/customer-statement/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment',
    getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment',
    postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:draft-paymentID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/draft-payment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement',
    postUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/event/:eventID/statement/:statementID/content',
    getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementStatementIDContentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib',
    getUserUserIDMonetaryAccountMonetaryAccountIDExportRibHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib',
    postUserUserIDMonetaryAccountMonetaryAccountIDExportRibHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:export-ribID/content',
    getUserUserIDMonetaryAccountMonetaryAccountIDExportRibExportRibIDContentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/export-rib/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction',
    getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction',
    postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:ideal-merchant-transactionID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/ideal-merchant-transaction/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/invoice',
    getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/invoice/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action',
    getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/mastercard-action/:mastercard-actionID/payment',
    getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDPaymentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/notification-filter-url',
    getUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrlHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/notification-filter-url',
    postUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrlHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment',
    postUserUserIDMonetaryAccountMonetaryAccountIDPaymentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate',
    postUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/definition',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDDefinitionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/instance',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-auto-allocate/:payment-auto-allocateID/instance/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch',
    postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment-batch/:payment-batchID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/payment/:paymentID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry',
    postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch',
    postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry-batch/:request-inquiry-batchID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-inquiry/:request-inquiryID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/request-response/:request-responseID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule',
    getUserUserIDMonetaryAccountMonetaryAccountIDScheduleHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment',
    postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch',
    postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment-batch/:schedule-payment-batchID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule-payment/:schedule-paymentID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDScheduleItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance',
    getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/schedule/:scheduleID/schedule-instance/:schedule-instanceID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry',
    getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry',
    postUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/share-invite-monetary-account-inquiry/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction',
    getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/sofort-merchant-transaction/:sofort-merchant-transactionID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/switch-service-payment/:switch-service-paymentID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/translink-transaction',
    getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/translink-transaction',
    postUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/translink-transaction/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist-sdd',
    getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist-sdd/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment',
    getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment',
    postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-attachment/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text',
    getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text',
    postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/monetary-account/:monetary-accountID/whitelist/:whitelistID/whitelist-result/:whitelist-resultID/note-text/:itemId',
    deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/notification-filter-email',
    getUserUserIDNotificationFilterEmailHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/notification-filter-email',
    postUserUserIDNotificationFilterEmailHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/notification-filter-push',
    getUserUserIDNotificationFilterPushHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/notification-filter-push',
    postUserUserIDNotificationFilterPushHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/notification-filter-url',
    getUserUserIDNotificationFilterUrlHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/notification-filter-url',
    postUserUserIDNotificationFilterUrlHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/oauth-client',
    getUserUserIDOauthClientHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/oauth-client',
    postUserUserIDOauthClientHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/oauth-client/:itemId',
    getUserUserIDOauthClientItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userID/oauth-client/:itemId',
    putUserUserIDOauthClientItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url',
    getUserUserIDOauthClientOauthClientIDCallbackUrlHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url',
    postUserUserIDOauthClientOauthClientIDCallbackUrlHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    getUserUserIDOauthClientOauthClientIDCallbackUrlItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    putUserUserIDOauthClientOauthClientIDCallbackUrlItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/oauth-client/:oauth-clientID/callback-url/:itemId',
    deleteUserUserIDOauthClientOauthClientIDCallbackUrlItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/payment-auto-allocate',
    getUserUserIDPaymentAutoAllocateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/payment-service-provider-draft-payment',
    getUserUserIDPaymentServiceProviderDraftPaymentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/payment-service-provider-draft-payment',
    postUserUserIDPaymentServiceProviderDraftPaymentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/payment-service-provider-draft-payment/:itemId',
    getUserUserIDPaymentServiceProviderDraftPaymentItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/payment-service-provider-draft-payment/:itemId',
    putUserUserIDPaymentServiceProviderDraftPaymentItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/registry/:registryID/registry-settlement',
    getUserUserIDRegistryRegistryIDRegistrySettlementHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/registry/:registryID/registry-settlement',
    postUserUserIDRegistryRegistryIDRegistrySettlementHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/registry/:registryID/registry-settlement/:itemId',
    getUserUserIDRegistryRegistryIDRegistrySettlementItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/reward',
    getUserUserIDRewardHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/reward-recipient',
    getUserUserIDRewardRecipientHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/reward-recipient/:itemId',
    getUserUserIDRewardRecipientItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/reward-sender',
    getUserUserIDRewardSenderHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/reward-sender/:itemId',
    getUserUserIDRewardSenderItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/reward/:itemId',
    getUserUserIDRewardItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/schedule',
    getUserUserIDScheduleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/share-invite-monetary-account-response',
    getUserUserIDShareInviteMonetaryAccountResponseHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/share-invite-monetary-account-response/:itemId',
    getUserUserIDShareInviteMonetaryAccountResponseItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/user/:userID/share-invite-monetary-account-response/:itemId',
    putUserUserIDShareInviteMonetaryAccountResponseItemIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/token-qr-request-ideal',
    postUserUserIDTokenQrRequestIdealHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/token-qr-request-sofort',
    postUserUserIDTokenQrRequestSofortHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/transferwise-currency',
    getUserUserIDTransferwiseCurrencyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/transferwise-quote',
    postUserUserIDTransferwiseQuoteHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/transferwise-quote-temporary',
    postUserUserIDTransferwiseQuoteTemporaryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/transferwise-quote-temporary/:itemId',
    getUserUserIDTransferwiseQuoteTemporaryItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/transferwise-quote/:itemId',
    getUserUserIDTransferwiseQuoteItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient',
    getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient',
    postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient-requirement',
    getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirementHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient-requirement',
    postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirementHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient/:itemId',
    getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-recipient/:itemId',
    deleteUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer',
    getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer',
    postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer-requirement',
    postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferRequirementHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/transferwise-quote/:transferwise-quoteID/transferwise-transfer/:itemId',
    getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferItemIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/user/:userID/transferwise-user',
    getUserUserIDTransferwiseUserHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/transferwise-user',
    postUserUserIDTransferwiseUserHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/tree-progress',
    getUserUserIDTreeProgressHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/whitelist-sdd',
    getUserUserIDWhitelistSddHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/whitelist-sdd-one-off',
    getUserUserIDWhitelistSddOneOffHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/whitelist-sdd-one-off',
    postUserUserIDWhitelistSddOneOffHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    getUserUserIDWhitelistSddOneOffItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    putUserUserIDWhitelistSddOneOffItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:userID/whitelist-sdd-one-off/:itemId',
    deleteUserUserIDWhitelistSddOneOffItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/whitelist-sdd-recurring',
    getUserUserIDWhitelistSddRecurringHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/:userID/whitelist-sdd-recurring',
    postUserUserIDWhitelistSddRecurringHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    getUserUserIDWhitelistSddRecurringItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    putUserUserIDWhitelistSddRecurringItemIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:userID/whitelist-sdd-recurring/:itemId',
    deleteUserUserIDWhitelistSddRecurringItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:userID/whitelist-sdd/:itemId',
    getUserUserIDWhitelistSddItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
