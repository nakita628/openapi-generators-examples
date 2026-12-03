import { Hono } from 'hono'
import {
  getV21Handler,
  postV21AccountsHandler,
  getV21AccountsProvisioningHandler,
  getV21AccountsAccountIdHandler,
  deleteV21AccountsAccountIdHandler,
  getV21AccountsAccountIdBillingChargesHandler,
  getV21AccountsAccountIdBillingInvoicesHandler,
  getV21AccountsAccountIdBillingInvoicesInvoiceIdHandler,
  getV21AccountsAccountIdBillingInvoicesPastDueHandler,
  getV21AccountsAccountIdBillingPaymentsHandler,
  postV21AccountsAccountIdBillingPaymentsHandler,
  getV21AccountsAccountIdBillingPaymentsPaymentIdHandler,
  getV21AccountsAccountIdBillingPlanHandler,
  putV21AccountsAccountIdBillingPlanHandler,
  getV21AccountsAccountIdBillingPlanCreditCardHandler,
  getV21AccountsAccountIdBillingPlanDowngradeHandler,
  putV21AccountsAccountIdBillingPlanDowngradeHandler,
  putV21AccountsAccountIdBillingPlanPurchasedEnvelopesHandler,
  getV21AccountsAccountIdBrandsHandler,
  postV21AccountsAccountIdBrandsHandler,
  deleteV21AccountsAccountIdBrandsHandler,
  getV21AccountsAccountIdBrandsBrandIdHandler,
  putV21AccountsAccountIdBrandsBrandIdHandler,
  deleteV21AccountsAccountIdBrandsBrandIdHandler,
  getV21AccountsAccountIdBrandsBrandIdFileHandler,
  getV21AccountsAccountIdBrandsBrandIdLogosLogoTypeHandler,
  putV21AccountsAccountIdBrandsBrandIdLogosLogoTypeHandler,
  deleteV21AccountsAccountIdBrandsBrandIdLogosLogoTypeHandler,
  getV21AccountsAccountIdBrandsBrandIdResourcesHandler,
  getV21AccountsAccountIdBrandsBrandIdResourcesResourceContentTypeHandler,
  putV21AccountsAccountIdBrandsBrandIdResourcesResourceContentTypeHandler,
  getV21AccountsAccountIdBulkSendBatchHandler,
  getV21AccountsAccountIdBulkSendBatchBulkSendBatchIdHandler,
  putV21AccountsAccountIdBulkSendBatchBulkSendBatchIdHandler,
  getV21AccountsAccountIdBulkSendBatchBulkSendBatchIdEnvelopesHandler,
  putV21AccountsAccountIdBulkSendBatchBulkSendBatchIdBulkActionHandler,
  getV21AccountsAccountIdBulkSendListsHandler,
  postV21AccountsAccountIdBulkSendListsHandler,
  getV21AccountsAccountIdBulkSendListsBulkSendListIdHandler,
  putV21AccountsAccountIdBulkSendListsBulkSendListIdHandler,
  deleteV21AccountsAccountIdBulkSendListsBulkSendListIdHandler,
  postV21AccountsAccountIdBulkSendListsBulkSendListIdSendHandler,
  postV21AccountsAccountIdBulkSendListsBulkSendListIdTestHandler,
  deleteV21AccountsAccountIdCaptiveRecipientsRecipientPartHandler,
  postV21AccountsAccountIdChunkedUploadsHandler,
  getV21AccountsAccountIdChunkedUploadsChunkedUploadIdHandler,
  putV21AccountsAccountIdChunkedUploadsChunkedUploadIdHandler,
  deleteV21AccountsAccountIdChunkedUploadsChunkedUploadIdHandler,
  putV21AccountsAccountIdChunkedUploadsChunkedUploadIdChunkedUploadPartSeqHandler,
  getV21AccountsAccountIdConnectHandler,
  putV21AccountsAccountIdConnectHandler,
  postV21AccountsAccountIdConnectHandler,
  postV21AccountsAccountIdConnectEnvelopesPublishHistoricalHandler,
  putV21AccountsAccountIdConnectEnvelopesRetryQueueHandler,
  putV21AccountsAccountIdConnectEnvelopesEnvelopeIdRetryQueueHandler,
  getV21AccountsAccountIdConnectFailuresHandler,
  deleteV21AccountsAccountIdConnectFailuresFailureIdHandler,
  getV21AccountsAccountIdConnectLogsHandler,
  deleteV21AccountsAccountIdConnectLogsHandler,
  getV21AccountsAccountIdConnectLogsLogIdHandler,
  deleteV21AccountsAccountIdConnectLogsLogIdHandler,
  getV21AccountsAccountIdConnectOauthHandler,
  putV21AccountsAccountIdConnectOauthHandler,
  postV21AccountsAccountIdConnectOauthHandler,
  deleteV21AccountsAccountIdConnectOauthHandler,
  getV21AccountsAccountIdConnectConnectIdHandler,
  deleteV21AccountsAccountIdConnectConnectIdHandler,
  getV21AccountsAccountIdConnectConnectIdAllUsersHandler,
  getV21AccountsAccountIdConnectConnectIdUsersHandler,
  getV21AccountsAccountIdConsumerDisclosureHandler,
  getV21AccountsAccountIdConsumerDisclosureLangCodeHandler,
  putV21AccountsAccountIdConsumerDisclosureLangCodeHandler,
  putV21AccountsAccountIdContactsHandler,
  postV21AccountsAccountIdContactsHandler,
  deleteV21AccountsAccountIdContactsHandler,
  getV21AccountsAccountIdContactsContactIdHandler,
  deleteV21AccountsAccountIdContactsContactIdHandler,
  getV21AccountsAccountIdCustomFieldsHandler,
  postV21AccountsAccountIdCustomFieldsHandler,
  putV21AccountsAccountIdCustomFieldsCustomFieldIdHandler,
  deleteV21AccountsAccountIdCustomFieldsCustomFieldIdHandler,
  getV21AccountsAccountIdEnvelopesHandler,
  postV21AccountsAccountIdEnvelopesHandler,
  putV21AccountsAccountIdEnvelopesStatusHandler,
  getV21AccountsAccountIdEnvelopesTransferRulesHandler,
  putV21AccountsAccountIdEnvelopesTransferRulesHandler,
  postV21AccountsAccountIdEnvelopesTransferRulesHandler,
  putV21AccountsAccountIdEnvelopesTransferRulesEnvelopeTransferRuleIdHandler,
  deleteV21AccountsAccountIdEnvelopesTransferRulesEnvelopeTransferRuleIdHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsAttachmentIdHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsAttachmentIdHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdAuditEventsHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdCommentsTranscriptHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdCustomFieldsHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdCustomFieldsHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdCustomFieldsHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdCustomFieldsHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFieldsHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFieldsHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFieldsHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFieldsHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdHtmlDefinitionsHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberPageImageHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberPageImageHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberTabsHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdResponsiveHtmlPreviewHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabsHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabsHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabsHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabsHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplatesHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplatesHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplatesTemplateIdHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettingsHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettingsHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettingsHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettingsHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdFormDataHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdHtmlDefinitionsHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdLockHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdLockHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdLockHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdLockHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdNotificationHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdNotificationHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsDocumentVisibilityHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdConsumerDisclosureHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdConsumerDisclosureLangCodeHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdDocumentVisibilityHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdDocumentVisibilityHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdIdentityProofTokenHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdInitialsImageHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdInitialsImageHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignatureHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignatureImageHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignatureImageHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabsHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabsHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabsHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabsHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdViewsIdentityManualReviewHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdResponsiveHtmlPreviewHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdTabsBlobHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdTabsBlobHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdTemplatesHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdTemplatesHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsCorrectHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdViewsCorrectHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsEditHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsRecipientHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsRecipientPreviewHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsSenderHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdViewsSharedHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSendingHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSendingHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSendingHandler,
  postV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdHandler,
  getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler,
  putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler,
  deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler,
  getV21AccountsAccountIdFavoriteTemplatesHandler,
  putV21AccountsAccountIdFavoriteTemplatesHandler,
  deleteV21AccountsAccountIdFavoriteTemplatesHandler,
  getV21AccountsAccountIdFoldersHandler,
  getV21AccountsAccountIdFoldersFolderIdHandler,
  putV21AccountsAccountIdFoldersFolderIdHandler,
  getV21AccountsAccountIdGroupsHandler,
  putV21AccountsAccountIdGroupsHandler,
  postV21AccountsAccountIdGroupsHandler,
  deleteV21AccountsAccountIdGroupsHandler,
  getV21AccountsAccountIdGroupsGroupIdBrandsHandler,
  putV21AccountsAccountIdGroupsGroupIdBrandsHandler,
  deleteV21AccountsAccountIdGroupsGroupIdBrandsHandler,
  getV21AccountsAccountIdGroupsGroupIdUsersHandler,
  putV21AccountsAccountIdGroupsGroupIdUsersHandler,
  deleteV21AccountsAccountIdGroupsGroupIdUsersHandler,
  getV21AccountsAccountIdIdentityVerificationHandler,
  getV21AccountsAccountIdPaymentGatewayAccountsHandler,
  getV21AccountsAccountIdPermissionProfilesHandler,
  postV21AccountsAccountIdPermissionProfilesHandler,
  getV21AccountsAccountIdPermissionProfilesPermissionProfileIdHandler,
  putV21AccountsAccountIdPermissionProfilesPermissionProfileIdHandler,
  deleteV21AccountsAccountIdPermissionProfilesPermissionProfileIdHandler,
  getV21AccountsAccountIdPowerformsHandler,
  postV21AccountsAccountIdPowerformsHandler,
  deleteV21AccountsAccountIdPowerformsHandler,
  getV21AccountsAccountIdPowerformsSendersHandler,
  getV21AccountsAccountIdPowerformsPowerFormIdHandler,
  putV21AccountsAccountIdPowerformsPowerFormIdHandler,
  deleteV21AccountsAccountIdPowerformsPowerFormIdHandler,
  getV21AccountsAccountIdPowerformsPowerFormIdFormDataHandler,
  getV21AccountsAccountIdRecipientNamesHandler,
  getV21AccountsAccountIdSealsHandler,
  getV21AccountsAccountIdSearchFoldersSearchFolderIdHandler,
  getV21AccountsAccountIdSettingsHandler,
  putV21AccountsAccountIdSettingsHandler,
  getV21AccountsAccountIdSettingsBccEmailArchivesHandler,
  postV21AccountsAccountIdSettingsBccEmailArchivesHandler,
  getV21AccountsAccountIdSettingsBccEmailArchivesBccEmailArchiveIdHandler,
  deleteV21AccountsAccountIdSettingsBccEmailArchivesBccEmailArchiveIdHandler,
  getV21AccountsAccountIdSettingsEnoteConfigurationHandler,
  putV21AccountsAccountIdSettingsEnoteConfigurationHandler,
  deleteV21AccountsAccountIdSettingsEnoteConfigurationHandler,
  getV21AccountsAccountIdSettingsEnvelopePurgeConfigurationHandler,
  putV21AccountsAccountIdSettingsEnvelopePurgeConfigurationHandler,
  getV21AccountsAccountIdSettingsNotificationDefaultsHandler,
  putV21AccountsAccountIdSettingsNotificationDefaultsHandler,
  getV21AccountsAccountIdSettingsPasswordRulesHandler,
  putV21AccountsAccountIdSettingsPasswordRulesHandler,
  getV21AccountsAccountIdSettingsTabsHandler,
  putV21AccountsAccountIdSettingsTabsHandler,
  getV21AccountsAccountIdSharedAccessHandler,
  putV21AccountsAccountIdSharedAccessHandler,
  getV21AccountsAccountIdSignatureProvidersHandler,
  getV21AccountsAccountIdSignaturesHandler,
  putV21AccountsAccountIdSignaturesHandler,
  postV21AccountsAccountIdSignaturesHandler,
  getV21AccountsAccountIdSignaturesSignatureIdHandler,
  putV21AccountsAccountIdSignaturesSignatureIdHandler,
  deleteV21AccountsAccountIdSignaturesSignatureIdHandler,
  getV21AccountsAccountIdSignaturesSignatureIdImageTypeHandler,
  putV21AccountsAccountIdSignaturesSignatureIdImageTypeHandler,
  deleteV21AccountsAccountIdSignaturesSignatureIdImageTypeHandler,
  getV21AccountsAccountIdSigningGroupsHandler,
  putV21AccountsAccountIdSigningGroupsHandler,
  postV21AccountsAccountIdSigningGroupsHandler,
  deleteV21AccountsAccountIdSigningGroupsHandler,
  getV21AccountsAccountIdSigningGroupsSigningGroupIdHandler,
  putV21AccountsAccountIdSigningGroupsSigningGroupIdHandler,
  getV21AccountsAccountIdSigningGroupsSigningGroupIdUsersHandler,
  putV21AccountsAccountIdSigningGroupsSigningGroupIdUsersHandler,
  deleteV21AccountsAccountIdSigningGroupsSigningGroupIdUsersHandler,
  getV21AccountsAccountIdSupportedLanguagesHandler,
  getV21AccountsAccountIdTabDefinitionsHandler,
  postV21AccountsAccountIdTabDefinitionsHandler,
  getV21AccountsAccountIdTabDefinitionsCustomTabIdHandler,
  putV21AccountsAccountIdTabDefinitionsCustomTabIdHandler,
  deleteV21AccountsAccountIdTabDefinitionsCustomTabIdHandler,
  getV21AccountsAccountIdTemplatesHandler,
  postV21AccountsAccountIdTemplatesHandler,
  getV21AccountsAccountIdTemplatesTemplateIdHandler,
  putV21AccountsAccountIdTemplatesTemplateIdHandler,
  getV21AccountsAccountIdTemplatesTemplateIdCustomFieldsHandler,
  putV21AccountsAccountIdTemplatesTemplateIdCustomFieldsHandler,
  postV21AccountsAccountIdTemplatesTemplateIdCustomFieldsHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdCustomFieldsHandler,
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsHandler,
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsHandler,
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdHandler,
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdHandler,
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFieldsHandler,
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFieldsHandler,
  postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFieldsHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFieldsHandler,
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdHtmlDefinitionsHandler,
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberHandler,
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberPageImageHandler,
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberPageImageHandler,
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberTabsHandler,
  postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdResponsiveHtmlPreviewHandler,
  getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabsHandler,
  putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabsHandler,
  postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabsHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabsHandler,
  getV21AccountsAccountIdTemplatesTemplateIdHtmlDefinitionsHandler,
  getV21AccountsAccountIdTemplatesTemplateIdLockHandler,
  putV21AccountsAccountIdTemplatesTemplateIdLockHandler,
  postV21AccountsAccountIdTemplatesTemplateIdLockHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdLockHandler,
  getV21AccountsAccountIdTemplatesTemplateIdNotificationHandler,
  putV21AccountsAccountIdTemplatesTemplateIdNotificationHandler,
  getV21AccountsAccountIdTemplatesTemplateIdRecipientsHandler,
  putV21AccountsAccountIdTemplatesTemplateIdRecipientsHandler,
  postV21AccountsAccountIdTemplatesTemplateIdRecipientsHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsHandler,
  putV21AccountsAccountIdTemplatesTemplateIdRecipientsDocumentVisibilityHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdBulkRecipientsHandler,
  getV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdDocumentVisibilityHandler,
  putV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdDocumentVisibilityHandler,
  getV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabsHandler,
  putV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabsHandler,
  postV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabsHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabsHandler,
  postV21AccountsAccountIdTemplatesTemplateIdResponsiveHtmlPreviewHandler,
  postV21AccountsAccountIdTemplatesTemplateIdViewsEditHandler,
  postV21AccountsAccountIdTemplatesTemplateIdViewsRecipientPreviewHandler,
  getV21AccountsAccountIdTemplatesTemplateIdWorkflowHandler,
  putV21AccountsAccountIdTemplatesTemplateIdWorkflowHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowHandler,
  getV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSendingHandler,
  putV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSendingHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSendingHandler,
  postV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsHandler,
  getV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdHandler,
  putV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdHandler,
  getV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler,
  putV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler,
  putV21AccountsAccountIdTemplatesTemplateIdTemplatePartHandler,
  deleteV21AccountsAccountIdTemplatesTemplateIdTemplatePartHandler,
  getV21AccountsAccountIdUnsupportedFileTypesHandler,
  getV21AccountsAccountIdUsersHandler,
  putV21AccountsAccountIdUsersHandler,
  postV21AccountsAccountIdUsersHandler,
  deleteV21AccountsAccountIdUsersHandler,
  getV21AccountsAccountIdUsersUserIdHandler,
  putV21AccountsAccountIdUsersUserIdHandler,
  getV21AccountsAccountIdUsersUserIdCloudStorageHandler,
  postV21AccountsAccountIdUsersUserIdCloudStorageHandler,
  deleteV21AccountsAccountIdUsersUserIdCloudStorageHandler,
  getV21AccountsAccountIdUsersUserIdCloudStorageServiceIdHandler,
  deleteV21AccountsAccountIdUsersUserIdCloudStorageServiceIdHandler,
  getV21AccountsAccountIdUsersUserIdCloudStorageServiceIdFoldersHandler,
  getV21AccountsAccountIdUsersUserIdCloudStorageServiceIdFoldersFolderIdHandler,
  getV21AccountsAccountIdUsersUserIdCustomSettingsHandler,
  putV21AccountsAccountIdUsersUserIdCustomSettingsHandler,
  deleteV21AccountsAccountIdUsersUserIdCustomSettingsHandler,
  getV21AccountsAccountIdUsersUserIdProfileHandler,
  putV21AccountsAccountIdUsersUserIdProfileHandler,
  getV21AccountsAccountIdUsersUserIdProfileImageHandler,
  putV21AccountsAccountIdUsersUserIdProfileImageHandler,
  deleteV21AccountsAccountIdUsersUserIdProfileImageHandler,
  getV21AccountsAccountIdUsersUserIdSettingsHandler,
  putV21AccountsAccountIdUsersUserIdSettingsHandler,
  getV21AccountsAccountIdUsersUserIdSignaturesHandler,
  putV21AccountsAccountIdUsersUserIdSignaturesHandler,
  postV21AccountsAccountIdUsersUserIdSignaturesHandler,
  getV21AccountsAccountIdUsersUserIdSignaturesSignatureIdHandler,
  putV21AccountsAccountIdUsersUserIdSignaturesSignatureIdHandler,
  deleteV21AccountsAccountIdUsersUserIdSignaturesSignatureIdHandler,
  getV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageTypeHandler,
  putV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageTypeHandler,
  deleteV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageTypeHandler,
  postV21AccountsAccountIdViewsConsoleHandler,
  getV21AccountsAccountIdWatermarkHandler,
  putV21AccountsAccountIdWatermarkHandler,
  putV21AccountsAccountIdWatermarkPreviewHandler,
  getV21AccountsAccountIdWorkspacesHandler,
  postV21AccountsAccountIdWorkspacesHandler,
  getV21AccountsAccountIdWorkspacesWorkspaceIdHandler,
  putV21AccountsAccountIdWorkspacesWorkspaceIdHandler,
  deleteV21AccountsAccountIdWorkspacesWorkspaceIdHandler,
  getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdHandler,
  deleteV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdHandler,
  postV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesHandler,
  getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileIdHandler,
  putV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileIdHandler,
  getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileIdPagesHandler,
  getV21BillingPlansHandler,
  getV21BillingPlansBillingPlanIdHandler,
  getV21CurrentUserNotaryHandler,
  putV21CurrentUserNotaryHandler,
  postV21CurrentUserNotaryHandler,
  getV21CurrentUserNotaryJournalsHandler,
  getV21CurrentUserNotaryJurisdictionsHandler,
  postV21CurrentUserNotaryJurisdictionsHandler,
  getV21CurrentUserNotaryJurisdictionsJurisdictionIdHandler,
  putV21CurrentUserNotaryJurisdictionsJurisdictionIdHandler,
  deleteV21CurrentUserNotaryJurisdictionsJurisdictionIdHandler,
  getV21CurrentUserPasswordRulesHandler,
  getV21DiagnosticsRequestLogsHandler,
  deleteV21DiagnosticsRequestLogsHandler,
  getV21DiagnosticsRequestLogsRequestLogIdHandler,
  getV21DiagnosticsSettingsHandler,
  putV21DiagnosticsSettingsHandler,
} from '../routes'

export const v21Handler = new Hono()
  .get(
    '/v2.1',
    getV21Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts',
    postV21AccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/provisioning',
    getV21AccountsProvisioningHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId',
    getV21AccountsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId',
    deleteV21AccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/billing_charges',
    getV21AccountsAccountIdBillingChargesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices',
    getV21AccountsAccountIdBillingInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices/:invoiceId',
    getV21AccountsAccountIdBillingInvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices_past_due',
    getV21AccountsAccountIdBillingInvoicesPastDueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments',
    getV21AccountsAccountIdBillingPaymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/billing_payments',
    postV21AccountsAccountIdBillingPaymentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments/:paymentId',
    getV21AccountsAccountIdBillingPaymentsPaymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan',
    getV21AccountsAccountIdBillingPlanHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan',
    putV21AccountsAccountIdBillingPlanHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/credit_card',
    getV21AccountsAccountIdBillingPlanCreditCardHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    getV21AccountsAccountIdBillingPlanDowngradeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    putV21AccountsAccountIdBillingPlanDowngradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/purchased_envelopes',
    putV21AccountsAccountIdBillingPlanPurchasedEnvelopesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/brands',
    getV21AccountsAccountIdBrandsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/brands',
    postV21AccountsAccountIdBrandsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/brands',
    deleteV21AccountsAccountIdBrandsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId',
    getV21AccountsAccountIdBrandsBrandIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId',
    putV21AccountsAccountIdBrandsBrandIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId',
    deleteV21AccountsAccountIdBrandsBrandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/file',
    getV21AccountsAccountIdBrandsBrandIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    getV21AccountsAccountIdBrandsBrandIdLogosLogoTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    putV21AccountsAccountIdBrandsBrandIdLogosLogoTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    deleteV21AccountsAccountIdBrandsBrandIdLogosLogoTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources',
    getV21AccountsAccountIdBrandsBrandIdResourcesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    getV21AccountsAccountIdBrandsBrandIdResourcesResourceContentTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    putV21AccountsAccountIdBrandsBrandIdResourcesResourceContentTypeHandler(
      async (c, { param, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch',
    getV21AccountsAccountIdBulkSendBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    getV21AccountsAccountIdBulkSendBatchBulkSendBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    putV21AccountsAccountIdBulkSendBatchBulkSendBatchIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/envelopes',
    getV21AccountsAccountIdBulkSendBatchBulkSendBatchIdEnvelopesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/:bulkAction',
    putV21AccountsAccountIdBulkSendBatchBulkSendBatchIdBulkActionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    getV21AccountsAccountIdBulkSendListsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    postV21AccountsAccountIdBulkSendListsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    getV21AccountsAccountIdBulkSendListsBulkSendListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    putV21AccountsAccountIdBulkSendListsBulkSendListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    deleteV21AccountsAccountIdBulkSendListsBulkSendListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/send',
    postV21AccountsAccountIdBulkSendListsBulkSendListIdSendHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/test',
    postV21AccountsAccountIdBulkSendListsBulkSendListIdTestHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/captive_recipients/:recipientPart',
    deleteV21AccountsAccountIdCaptiveRecipientsRecipientPartHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/chunked_uploads',
    postV21AccountsAccountIdChunkedUploadsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    getV21AccountsAccountIdChunkedUploadsChunkedUploadIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    putV21AccountsAccountIdChunkedUploadsChunkedUploadIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    deleteV21AccountsAccountIdChunkedUploadsChunkedUploadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId/:chunkedUploadPartSeq',
    putV21AccountsAccountIdChunkedUploadsChunkedUploadIdChunkedUploadPartSeqHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/connect',
    getV21AccountsAccountIdConnectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/connect',
    putV21AccountsAccountIdConnectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/connect',
    postV21AccountsAccountIdConnectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/connect/envelopes/publish/historical',
    postV21AccountsAccountIdConnectEnvelopesPublishHistoricalHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/retry_queue',
    putV21AccountsAccountIdConnectEnvelopesRetryQueueHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/:envelopeId/retry_queue',
    putV21AccountsAccountIdConnectEnvelopesEnvelopeIdRetryQueueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/connect/failures',
    getV21AccountsAccountIdConnectFailuresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/failures/:failureId',
    deleteV21AccountsAccountIdConnectFailuresFailureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs',
    getV21AccountsAccountIdConnectLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs',
    deleteV21AccountsAccountIdConnectLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    getV21AccountsAccountIdConnectLogsLogIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    deleteV21AccountsAccountIdConnectLogsLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/connect/oauth',
    getV21AccountsAccountIdConnectOauthHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/connect/oauth',
    putV21AccountsAccountIdConnectOauthHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/connect/oauth',
    postV21AccountsAccountIdConnectOauthHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/oauth',
    deleteV21AccountsAccountIdConnectOauthHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId',
    getV21AccountsAccountIdConnectConnectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/:connectId',
    deleteV21AccountsAccountIdConnectConnectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/all/users',
    getV21AccountsAccountIdConnectConnectIdAllUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/users',
    getV21AccountsAccountIdConnectConnectIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure',
    getV21AccountsAccountIdConsumerDisclosureHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    getV21AccountsAccountIdConsumerDisclosureLangCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    putV21AccountsAccountIdConsumerDisclosureLangCodeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/contacts',
    putV21AccountsAccountIdContactsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/contacts',
    postV21AccountsAccountIdContactsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts',
    deleteV21AccountsAccountIdContactsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    getV21AccountsAccountIdContactsContactIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    deleteV21AccountsAccountIdContactsContactIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/custom_fields',
    getV21AccountsAccountIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/custom_fields',
    postV21AccountsAccountIdCustomFieldsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    putV21AccountsAccountIdCustomFieldsCustomFieldIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    deleteV21AccountsAccountIdCustomFieldsCustomFieldIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes',
    getV21AccountsAccountIdEnvelopesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes',
    postV21AccountsAccountIdEnvelopesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/status',
    putV21AccountsAccountIdEnvelopesStatusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    getV21AccountsAccountIdEnvelopesTransferRulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    putV21AccountsAccountIdEnvelopesTransferRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    postV21AccountsAccountIdEnvelopesTransferRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    putV21AccountsAccountIdEnvelopesTransferRulesEnvelopeTransferRuleIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    deleteV21AccountsAccountIdEnvelopesTransferRulesEnvelopeTransferRuleIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    getV21AccountsAccountIdEnvelopesEnvelopeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    putV21AccountsAccountIdEnvelopesEnvelopeIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    getV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    putV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    getV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsAttachmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    putV21AccountsAccountIdEnvelopesEnvelopeIdAttachmentsAttachmentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/audit_events',
    getV21AccountsAccountIdEnvelopesEnvelopeIdAuditEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/comments/transcript',
    getV21AccountsAccountIdEnvelopesEnvelopeIdCommentsTranscriptHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    getV21AccountsAccountIdEnvelopesEnvelopeIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    putV21AccountsAccountIdEnvelopesEnvelopeIdCustomFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    postV21AccountsAccountIdEnvelopesEnvelopeIdCustomFieldsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdCustomFieldsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFieldsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFieldsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFieldsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdFieldsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/html_definitions',
    getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdHtmlDefinitionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages',
    getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberPageImageHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberPageImageHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/tabs',
    getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdPagesPageNumberTabsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/responsive_html_preview',
    postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdResponsiveHtmlPreviewHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    putV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    getV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplatesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    postV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplatesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates/:templateId',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdDocumentsDocumentIdTemplatesTemplateIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    getV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    putV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    postV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdEmailSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/form_data',
    getV21AccountsAccountIdEnvelopesEnvelopeIdFormDataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/html_definitions',
    getV21AccountsAccountIdEnvelopesEnvelopeIdHtmlDefinitionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    getV21AccountsAccountIdEnvelopesEnvelopeIdLockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    putV21AccountsAccountIdEnvelopesEnvelopeIdLockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    postV21AccountsAccountIdEnvelopesEnvelopeIdLockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdLockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    getV21AccountsAccountIdEnvelopesEnvelopeIdNotificationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    putV21AccountsAccountIdEnvelopesEnvelopeIdNotificationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/document_visibility',
    putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsDocumentVisibilityHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure',
    getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdConsumerDisclosureHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure/:langCode',
    getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdConsumerDisclosureLangCodeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdDocumentVisibilityHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdDocumentVisibilityHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/identity_proof_token',
    postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdIdentityProofTokenHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdInitialsImageHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdInitialsImageHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature',
    getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignatureHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignatureImageHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdSignatureImageHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    getV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    putV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/views/identity_manual_review',
    postV21AccountsAccountIdEnvelopesEnvelopeIdRecipientsRecipientIdViewsIdentityManualReviewHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/responsive_html_preview',
    postV21AccountsAccountIdEnvelopesEnvelopeIdResponsiveHtmlPreviewHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    getV21AccountsAccountIdEnvelopesEnvelopeIdTabsBlobHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    putV21AccountsAccountIdEnvelopesEnvelopeIdTabsBlobHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    getV21AccountsAccountIdEnvelopesEnvelopeIdTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    postV21AccountsAccountIdEnvelopesEnvelopeIdTemplatesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    postV21AccountsAccountIdEnvelopesEnvelopeIdViewsCorrectHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdViewsCorrectHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/edit',
    postV21AccountsAccountIdEnvelopesEnvelopeIdViewsEditHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient',
    postV21AccountsAccountIdEnvelopesEnvelopeIdViewsRecipientHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient_preview',
    postV21AccountsAccountIdEnvelopesEnvelopeIdViewsRecipientPreviewHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/sender',
    postV21AccountsAccountIdEnvelopesEnvelopeIdViewsSenderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/shared',
    postV21AccountsAccountIdEnvelopesEnvelopeIdViewsSharedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSendingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSendingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowScheduledSendingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps',
    postV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    getV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    putV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    deleteV21AccountsAccountIdEnvelopesEnvelopeIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/favorite_templates',
    getV21AccountsAccountIdFavoriteTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/favorite_templates',
    putV21AccountsAccountIdFavoriteTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/favorite_templates',
    deleteV21AccountsAccountIdFavoriteTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/folders',
    getV21AccountsAccountIdFoldersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/folders/:folderId',
    getV21AccountsAccountIdFoldersFolderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/folders/:folderId',
    putV21AccountsAccountIdFoldersFolderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/groups',
    getV21AccountsAccountIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/groups',
    putV21AccountsAccountIdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/groups',
    postV21AccountsAccountIdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/groups',
    deleteV21AccountsAccountIdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    getV21AccountsAccountIdGroupsGroupIdBrandsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    putV21AccountsAccountIdGroupsGroupIdBrandsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    deleteV21AccountsAccountIdGroupsGroupIdBrandsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    getV21AccountsAccountIdGroupsGroupIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    putV21AccountsAccountIdGroupsGroupIdUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    deleteV21AccountsAccountIdGroupsGroupIdUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/identity_verification',
    getV21AccountsAccountIdIdentityVerificationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/payment_gateway_accounts',
    getV21AccountsAccountIdPaymentGatewayAccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles',
    getV21AccountsAccountIdPermissionProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/permission_profiles',
    postV21AccountsAccountIdPermissionProfilesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    getV21AccountsAccountIdPermissionProfilesPermissionProfileIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    putV21AccountsAccountIdPermissionProfilesPermissionProfileIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    deleteV21AccountsAccountIdPermissionProfilesPermissionProfileIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms',
    getV21AccountsAccountIdPowerformsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/powerforms',
    postV21AccountsAccountIdPowerformsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms',
    deleteV21AccountsAccountIdPowerformsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/senders',
    getV21AccountsAccountIdPowerformsSendersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    getV21AccountsAccountIdPowerformsPowerFormIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    putV21AccountsAccountIdPowerformsPowerFormIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    deleteV21AccountsAccountIdPowerformsPowerFormIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId/form_data',
    getV21AccountsAccountIdPowerformsPowerFormIdFormDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/recipient_names',
    getV21AccountsAccountIdRecipientNamesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/seals',
    getV21AccountsAccountIdSealsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/search_folders/:searchFolderId',
    getV21AccountsAccountIdSearchFoldersSearchFolderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/settings',
    getV21AccountsAccountIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/settings',
    putV21AccountsAccountIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    getV21AccountsAccountIdSettingsBccEmailArchivesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    postV21AccountsAccountIdSettingsBccEmailArchivesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    getV21AccountsAccountIdSettingsBccEmailArchivesBccEmailArchiveIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    deleteV21AccountsAccountIdSettingsBccEmailArchivesBccEmailArchiveIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    getV21AccountsAccountIdSettingsEnoteConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    putV21AccountsAccountIdSettingsEnoteConfigurationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    deleteV21AccountsAccountIdSettingsEnoteConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    getV21AccountsAccountIdSettingsEnvelopePurgeConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    putV21AccountsAccountIdSettingsEnvelopePurgeConfigurationHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    getV21AccountsAccountIdSettingsNotificationDefaultsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    putV21AccountsAccountIdSettingsNotificationDefaultsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/settings/password_rules',
    getV21AccountsAccountIdSettingsPasswordRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/settings/password_rules',
    putV21AccountsAccountIdSettingsPasswordRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/settings/tabs',
    getV21AccountsAccountIdSettingsTabsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/settings/tabs',
    putV21AccountsAccountIdSettingsTabsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/shared_access',
    getV21AccountsAccountIdSharedAccessHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/shared_access',
    putV21AccountsAccountIdSharedAccessHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/signatureProviders',
    getV21AccountsAccountIdSignatureProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/signatures',
    getV21AccountsAccountIdSignaturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/signatures',
    putV21AccountsAccountIdSignaturesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/signatures',
    postV21AccountsAccountIdSignaturesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    getV21AccountsAccountIdSignaturesSignatureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    putV21AccountsAccountIdSignaturesSignatureIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    deleteV21AccountsAccountIdSignaturesSignatureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    getV21AccountsAccountIdSignaturesSignatureIdImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    putV21AccountsAccountIdSignaturesSignatureIdImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    deleteV21AccountsAccountIdSignaturesSignatureIdImageTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups',
    getV21AccountsAccountIdSigningGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups',
    putV21AccountsAccountIdSigningGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/signing_groups',
    postV21AccountsAccountIdSigningGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups',
    deleteV21AccountsAccountIdSigningGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    getV21AccountsAccountIdSigningGroupsSigningGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    putV21AccountsAccountIdSigningGroupsSigningGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    getV21AccountsAccountIdSigningGroupsSigningGroupIdUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    putV21AccountsAccountIdSigningGroupsSigningGroupIdUsersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    deleteV21AccountsAccountIdSigningGroupsSigningGroupIdUsersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/supported_languages',
    getV21AccountsAccountIdSupportedLanguagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions',
    getV21AccountsAccountIdTabDefinitionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/tab_definitions',
    postV21AccountsAccountIdTabDefinitionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    getV21AccountsAccountIdTabDefinitionsCustomTabIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    putV21AccountsAccountIdTabDefinitionsCustomTabIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    deleteV21AccountsAccountIdTabDefinitionsCustomTabIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/templates',
    getV21AccountsAccountIdTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/templates',
    postV21AccountsAccountIdTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId',
    getV21AccountsAccountIdTemplatesTemplateIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId',
    putV21AccountsAccountIdTemplatesTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    getV21AccountsAccountIdTemplatesTemplateIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    putV21AccountsAccountIdTemplatesTemplateIdCustomFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    postV21AccountsAccountIdTemplatesTemplateIdCustomFieldsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    deleteV21AccountsAccountIdTemplatesTemplateIdCustomFieldsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    getV21AccountsAccountIdTemplatesTemplateIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    putV21AccountsAccountIdTemplatesTemplateIdDocumentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFieldsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFieldsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFieldsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdFieldsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/html_definitions',
    getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdHtmlDefinitionsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages',
    getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber',
    deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberPageImageHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberPageImageHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/tabs',
    getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdPagesPageNumberTabsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/responsive_html_preview',
    postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdResponsiveHtmlPreviewHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    getV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    putV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    postV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    deleteV21AccountsAccountIdTemplatesTemplateIdDocumentsDocumentIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/html_definitions',
    getV21AccountsAccountIdTemplatesTemplateIdHtmlDefinitionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    getV21AccountsAccountIdTemplatesTemplateIdLockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    putV21AccountsAccountIdTemplatesTemplateIdLockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    postV21AccountsAccountIdTemplatesTemplateIdLockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    deleteV21AccountsAccountIdTemplatesTemplateIdLockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    getV21AccountsAccountIdTemplatesTemplateIdNotificationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    putV21AccountsAccountIdTemplatesTemplateIdNotificationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    getV21AccountsAccountIdTemplatesTemplateIdRecipientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    putV21AccountsAccountIdTemplatesTemplateIdRecipientsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    postV21AccountsAccountIdTemplatesTemplateIdRecipientsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/document_visibility',
    putV21AccountsAccountIdTemplatesTemplateIdRecipientsDocumentVisibilityHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId',
    deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/bulk_recipients',
    deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdBulkRecipientsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    getV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdDocumentVisibilityHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    putV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdDocumentVisibilityHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    getV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    putV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    postV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    deleteV21AccountsAccountIdTemplatesTemplateIdRecipientsRecipientIdTabsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/responsive_html_preview',
    postV21AccountsAccountIdTemplatesTemplateIdResponsiveHtmlPreviewHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/edit',
    postV21AccountsAccountIdTemplatesTemplateIdViewsEditHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/recipient_preview',
    postV21AccountsAccountIdTemplatesTemplateIdViewsRecipientPreviewHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    getV21AccountsAccountIdTemplatesTemplateIdWorkflowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    putV21AccountsAccountIdTemplatesTemplateIdWorkflowHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    getV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSendingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    putV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSendingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowScheduledSendingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps',
    postV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    getV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    putV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    getV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    putV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    deleteV21AccountsAccountIdTemplatesTemplateIdWorkflowStepsWorkflowStepIdDelayedRoutingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    putV21AccountsAccountIdTemplatesTemplateIdTemplatePartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    deleteV21AccountsAccountIdTemplatesTemplateIdTemplatePartHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/unsupported_file_types',
    getV21AccountsAccountIdUnsupportedFileTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users',
    getV21AccountsAccountIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/users',
    putV21AccountsAccountIdUsersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/users',
    postV21AccountsAccountIdUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/users',
    deleteV21AccountsAccountIdUsersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId',
    getV21AccountsAccountIdUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId',
    putV21AccountsAccountIdUsersUserIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    getV21AccountsAccountIdUsersUserIdCloudStorageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    postV21AccountsAccountIdUsersUserIdCloudStorageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    deleteV21AccountsAccountIdUsersUserIdCloudStorageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    getV21AccountsAccountIdUsersUserIdCloudStorageServiceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    deleteV21AccountsAccountIdUsersUserIdCloudStorageServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders',
    getV21AccountsAccountIdUsersUserIdCloudStorageServiceIdFoldersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders/:folderId',
    getV21AccountsAccountIdUsersUserIdCloudStorageServiceIdFoldersFolderIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    getV21AccountsAccountIdUsersUserIdCustomSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    putV21AccountsAccountIdUsersUserIdCustomSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    deleteV21AccountsAccountIdUsersUserIdCustomSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    getV21AccountsAccountIdUsersUserIdProfileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    putV21AccountsAccountIdUsersUserIdProfileHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    getV21AccountsAccountIdUsersUserIdProfileImageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    putV21AccountsAccountIdUsersUserIdProfileImageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    deleteV21AccountsAccountIdUsersUserIdProfileImageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    getV21AccountsAccountIdUsersUserIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    putV21AccountsAccountIdUsersUserIdSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    getV21AccountsAccountIdUsersUserIdSignaturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    putV21AccountsAccountIdUsersUserIdSignaturesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    postV21AccountsAccountIdUsersUserIdSignaturesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    getV21AccountsAccountIdUsersUserIdSignaturesSignatureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    putV21AccountsAccountIdUsersUserIdSignaturesSignatureIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    deleteV21AccountsAccountIdUsersUserIdSignaturesSignatureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    getV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    putV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    deleteV21AccountsAccountIdUsersUserIdSignaturesSignatureIdImageTypeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/views/console',
    postV21AccountsAccountIdViewsConsoleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/watermark',
    getV21AccountsAccountIdWatermarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/watermark',
    putV21AccountsAccountIdWatermarkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/watermark/preview',
    putV21AccountsAccountIdWatermarkPreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces',
    getV21AccountsAccountIdWorkspacesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces',
    postV21AccountsAccountIdWorkspacesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    getV21AccountsAccountIdWorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    putV21AccountsAccountIdWorkspacesWorkspaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    deleteV21AccountsAccountIdWorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    deleteV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files',
    postV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    putV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId/pages',
    getV21AccountsAccountIdWorkspacesWorkspaceIdFoldersFolderIdFilesFileIdPagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2.1/billing_plans',
    getV21BillingPlansHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/billing_plans/:billingPlanId',
    getV21BillingPlansBillingPlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/current_user/notary',
    getV21CurrentUserNotaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/current_user/notary',
    putV21CurrentUserNotaryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/current_user/notary',
    postV21CurrentUserNotaryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/current_user/notary/journals',
    getV21CurrentUserNotaryJournalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/current_user/notary/jurisdictions',
    getV21CurrentUserNotaryJurisdictionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2.1/current_user/notary/jurisdictions',
    postV21CurrentUserNotaryJurisdictionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    getV21CurrentUserNotaryJurisdictionsJurisdictionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    putV21CurrentUserNotaryJurisdictionsJurisdictionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    deleteV21CurrentUserNotaryJurisdictionsJurisdictionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/current_user/password_rules',
    getV21CurrentUserPasswordRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/diagnostics/request_logs',
    getV21DiagnosticsRequestLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2.1/diagnostics/request_logs',
    deleteV21DiagnosticsRequestLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/diagnostics/request_logs/:requestLogId',
    getV21DiagnosticsRequestLogsRequestLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2.1/diagnostics/settings',
    getV21DiagnosticsSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2.1/diagnostics/settings',
    putV21DiagnosticsSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
