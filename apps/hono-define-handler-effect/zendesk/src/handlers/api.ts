import { Hono } from 'hono'
import {
  getApiV2TargetTypeTargetIdRelationshipFieldsFieldIdSourceTypeHandler,
  getApiV2AccountEmailSettingsHandler,
  putApiV2AccountEmailSettingsHandler,
  getApiV2AccountSettingsHandler,
  putApiV2AccountSettingsHandler,
  postApiV2AccountsHandler,
  getApiV2AccountsAvailableHandler,
  getApiV2ActivitiesHandler,
  getApiV2ActivitiesActivityIdHandler,
  getApiV2ActivitiesCountHandler,
  postApiV2AnyChannelChannelbackReportErrorHandler,
  postApiV2AnyChannelPushHandler,
  postApiV2AnyChannelValidateTokenHandler,
  getApiV2ApiTokensHandler,
  postApiV2ApiTokensHandler,
  putApiV2ApiTokensIdHandler,
  deleteApiV2ApiTokensIdHandler,
  postApiV2ApprovalClarificationFlowMessagesHandler,
  getApiV2ApprovalClarificationFlowMessagesApprovalRequestIdHandler,
  getApiV2ApprovalRequestsHandler,
  postApiV2ApprovalRequestsHandler,
  getApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsIdHandler,
  patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsIdDecisionHandler,
  patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdWithdrawHandler,
  getApiV2AttachmentsAttachmentIdHandler,
  putApiV2AttachmentsAttachmentIdHandler,
  deleteApiV2AttachmentsAttachmentIdHandler,
  getApiV2AuditLogsHandler,
  getApiV2AuditLogsAuditLogIdHandler,
  postApiV2AuditLogsExportHandler,
  getApiV2AutocompleteTagsHandler,
  postApiV2AutocompleteTagsHandler,
  getApiV2AutomationsHandler,
  postApiV2AutomationsHandler,
  getApiV2AutomationsAutomationIdHandler,
  putApiV2AutomationsAutomationIdHandler,
  deleteApiV2AutomationsAutomationIdHandler,
  getApiV2AutomationsActiveHandler,
  deleteApiV2AutomationsDestroyManyHandler,
  getApiV2AutomationsSearchHandler,
  putApiV2AutomationsUpdateManyHandler,
  getApiV2BookmarksHandler,
  postApiV2BookmarksHandler,
  deleteApiV2BookmarksBookmarkIdHandler,
  getApiV2BrandAgentsHandler,
  postApiV2BrandAgentsHandler,
  getApiV2BrandAgentsBrandAgentIdHandler,
  deleteApiV2BrandAgentsBrandAgentIdHandler,
  getApiV2BrandsHandler,
  postApiV2BrandsHandler,
  getApiV2BrandsBrandIdHandler,
  putApiV2BrandsBrandIdHandler,
  deleteApiV2BrandsBrandIdHandler,
  getApiV2BrandsBrandIdAgentsHandler,
  getApiV2BrandsBrandIdCheckHostMappingHandler,
  putApiV2BrandsBrandIdLogoHandler,
  deleteApiV2BrandsBrandIdLogoHandler,
  getApiV2BrandsBrandIdUserMigrationsHandler,
  postApiV2BrandsBrandIdUserMigrationsHandler,
  getApiV2BrandsBrandIdUserMigrationsMigrationIdHandler,
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersHandler,
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrateHandler,
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrateHandler,
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersInconsistentHandler,
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersMigrateManyHandler,
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersPreviewManyHandler,
  postApiV2BrandsBrandIdUserMigrationsMigrationIdValidationsHandler,
  getApiV2BrandsCheckHostMappingHandler,
  getApiV2ChannelsTwitterMonitoredTwitterHandlesHandler,
  getApiV2ChannelsTwitterMonitoredTwitterHandlesMonitoredTwitterHandleIdHandler,
  postApiV2ChannelsTwitterTicketsHandler,
  getApiV2ChannelsTwitterTicketsCommentIdStatusesHandler,
  postApiV2ChannelsVoiceAgentsAgentIdTicketsTicketIdDisplayHandler,
  postApiV2ChannelsVoiceAgentsAgentIdUsersUserIdDisplayHandler,
  postApiV2ChannelsVoiceTicketsHandler,
  getApiV2ChannelsWhatsappTemplatesHandler,
  putApiV2ChannelsWhatsappTemplatesTemplateIdToggleHandler,
  getApiV2ChannelsWhatsappTemplatesLanguagesHandler,
  putApiV2ChannelsWhatsappTemplatesToggleManyHandler,
  putApiV2ChatFileRedactionsTicketIdHandler,
  putApiV2ChatRedactionsTicketIdHandler,
  putApiV2CommentRedactionsTicketCommentIdHandler,
  getApiV2CountriesJsonHandler,
  getApiV2CountriesIdJsonHandler,
  getApiV2CustomObjectsHandler,
  postApiV2CustomObjectsHandler,
  getApiV2CustomObjectsCustomObjectKeyHandler,
  deleteApiV2CustomObjectsCustomObjectKeyHandler,
  patchApiV2CustomObjectsCustomObjectKeyHandler,
  getApiV2CustomObjectsCustomObjectKeyAccessRulesHandler,
  postApiV2CustomObjectsCustomObjectKeyAccessRulesHandler,
  getApiV2CustomObjectsCustomObjectKeyAccessRulesIdHandler,
  deleteApiV2CustomObjectsCustomObjectKeyAccessRulesIdHandler,
  patchApiV2CustomObjectsCustomObjectKeyAccessRulesIdHandler,
  getApiV2CustomObjectsCustomObjectKeyAccessRulesDefinitionsHandler,
  getApiV2CustomObjectsCustomObjectKeyFieldsHandler,
  postApiV2CustomObjectsCustomObjectKeyFieldsHandler,
  getApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrIdHandler,
  deleteApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrIdHandler,
  patchApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrIdHandler,
  putApiV2CustomObjectsCustomObjectKeyFieldsReorderHandler,
  postApiV2CustomObjectsCustomObjectKeyJobsHandler,
  getApiV2CustomObjectsCustomObjectKeyLimitsFieldLimitHandler,
  getApiV2CustomObjectsCustomObjectKeyPermissionPoliciesHandler,
  getApiV2CustomObjectsCustomObjectKeyPermissionPoliciesIdHandler,
  patchApiV2CustomObjectsCustomObjectKeyPermissionPoliciesIdHandler,
  getApiV2CustomObjectsCustomObjectKeyRecordsHandler,
  postApiV2CustomObjectsCustomObjectKeyRecordsHandler,
  deleteApiV2CustomObjectsCustomObjectKeyRecordsHandler,
  patchApiV2CustomObjectsCustomObjectKeyRecordsHandler,
  getApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordIdHandler,
  deleteApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordIdHandler,
  patchApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordIdHandler,
  getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsHandler,
  postApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsHandler,
  putApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdHandler,
  deleteApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdHandler,
  getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdDownloadHandler,
  getApiV2CustomObjectsCustomObjectKeyRecordsAutocompleteHandler,
  getApiV2CustomObjectsCustomObjectKeyRecordsCountHandler,
  getApiV2CustomObjectsCustomObjectKeyRecordsSearchHandler,
  postApiV2CustomObjectsCustomObjectKeyRecordsSearchHandler,
  getApiV2CustomObjectsCustomObjectKeyRecordsShowByUniqueIdentifierHandler,
  putApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifierHandler,
  patchApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifierHandler,
  getApiV2CustomObjectsCustomObjectKeyTriggersHandler,
  postApiV2CustomObjectsCustomObjectKeyTriggersHandler,
  getApiV2CustomObjectsCustomObjectKeyTriggersTriggerIdHandler,
  putApiV2CustomObjectsCustomObjectKeyTriggersTriggerIdHandler,
  deleteApiV2CustomObjectsCustomObjectKeyTriggersTriggerIdHandler,
  getApiV2CustomObjectsCustomObjectKeyTriggersActiveHandler,
  getApiV2CustomObjectsCustomObjectKeyTriggersDefinitionsHandler,
  deleteApiV2CustomObjectsCustomObjectKeyTriggersDestroyManyHandler,
  getApiV2CustomObjectsCustomObjectKeyTriggersSearchHandler,
  putApiV2CustomObjectsCustomObjectKeyTriggersUpdateManyHandler,
  getApiV2CustomObjectsLimitsObjectLimitHandler,
  getApiV2CustomObjectsLimitsRecordLimitHandler,
  getApiV2CustomRolesHandler,
  postApiV2CustomRolesHandler,
  getApiV2CustomRolesCustomRoleIdHandler,
  putApiV2CustomRolesCustomRoleIdHandler,
  deleteApiV2CustomRolesCustomRoleIdHandler,
  putApiV2CustomStatusDefaultHandler,
  getApiV2CustomStatusesHandler,
  postApiV2CustomStatusesHandler,
  getApiV2CustomStatusesCustomStatusIdHandler,
  putApiV2CustomStatusesCustomStatusIdHandler,
  deleteApiV2CustomStatusesCustomStatusIdHandler,
  postApiV2CustomStatusesCustomStatusIdTicketFormStatusesHandler,
  getApiV2CustomStatusesShowManyHandler,
  getApiV2DeletedTicketsHandler,
  deleteApiV2DeletedTicketsTicketIdHandler,
  putApiV2DeletedTicketsTicketIdRestoreHandler,
  deleteApiV2DeletedTicketsDestroyManyHandler,
  putApiV2DeletedTicketsRestoreManyHandler,
  getApiV2DeletedUsersHandler,
  getApiV2DeletedUsersDeletedUserIdHandler,
  deleteApiV2DeletedUsersDeletedUserIdHandler,
  getApiV2DeletedUsersCountHandler,
  getApiV2DeletionSchedulesHandler,
  postApiV2DeletionSchedulesHandler,
  getApiV2DeletionSchedulesDeletionScheduleIdHandler,
  putApiV2DeletionSchedulesDeletionScheduleIdHandler,
  deleteApiV2DeletionSchedulesDeletionScheduleIdHandler,
  getApiV2DynamicContentItemsHandler,
  postApiV2DynamicContentItemsHandler,
  getApiV2DynamicContentItemsDynamicContentItemIdHandler,
  putApiV2DynamicContentItemsDynamicContentItemIdHandler,
  deleteApiV2DynamicContentItemsDynamicContentItemIdHandler,
  getApiV2DynamicContentItemsDynamicContentItemIdVariantsHandler,
  postApiV2DynamicContentItemsDynamicContentItemIdVariantsHandler,
  getApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantIdHandler,
  putApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantIdHandler,
  deleteApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantIdHandler,
  postApiV2DynamicContentItemsDynamicContentItemIdVariantsCreateManyHandler,
  putApiV2DynamicContentItemsDynamicContentItemIdVariantsUpdateManyHandler,
  getApiV2DynamicContentItemsShowManyHandler,
  getApiV2EmailNotificationsHandler,
  getApiV2EmailNotificationsNotificationIdHandler,
  getApiV2EmailNotificationsShowManyHandler,
  getApiV2EndUsersUserIdIdentitiesHandler,
  postApiV2EndUsersUserIdIdentitiesHandler,
  getApiV2EndUsersUserIdIdentitiesUserIdentityIdHandler,
  deleteApiV2EndUsersUserIdIdentitiesUserIdentityIdHandler,
  putApiV2EndUsersUserIdIdentitiesUserIdentityIdMakePrimaryHandler,
  putApiV2EndUsersUserIdIdentitiesUserIdentityIdRequestVerificationHandler,
  getApiV2GroupMembershipsHandler,
  postApiV2GroupMembershipsHandler,
  getApiV2GroupMembershipsGroupMembershipIdHandler,
  deleteApiV2GroupMembershipsGroupMembershipIdHandler,
  getApiV2GroupMembershipsAssignableHandler,
  postApiV2GroupMembershipsCreateManyHandler,
  deleteApiV2GroupMembershipsDestroyManyHandler,
  getApiV2GroupSlasPoliciesHandler,
  postApiV2GroupSlasPoliciesHandler,
  getApiV2GroupSlasPoliciesGroupSlaPolicyIdHandler,
  putApiV2GroupSlasPoliciesGroupSlaPolicyIdHandler,
  deleteApiV2GroupSlasPoliciesGroupSlaPolicyIdHandler,
  getApiV2GroupSlasPoliciesDefinitionsHandler,
  putApiV2GroupSlasPoliciesReorderHandler,
  getApiV2GroupsHandler,
  postApiV2GroupsHandler,
  getApiV2GroupsGroupIdHandler,
  putApiV2GroupsGroupIdHandler,
  deleteApiV2GroupsGroupIdHandler,
  getApiV2GroupsGroupIdMembershipsHandler,
  getApiV2GroupsGroupIdMembershipsAssignableHandler,
  getApiV2GroupsGroupIdUsersHandler,
  getApiV2GroupsGroupIdUsersCountHandler,
  getApiV2GroupsAssignableHandler,
  getApiV2GroupsAutocompleteHandler,
  getApiV2GroupsAvailableAgentsHandler,
  getApiV2GroupsCountHandler,
  getApiV2GroupsDefaultHandler,
  postApiV2ImportsTicketsHandler,
  postApiV2ImportsTicketsCreateManyHandler,
  getApiV2IncrementalIncrementalResourceSampleHandler,
  getApiV2IncrementalCustomObjectsCustomObjectKeyCursorHandler,
  getApiV2IncrementalOrganizationsHandler,
  getApiV2IncrementalRoutingAttributeValuesHandler,
  getApiV2IncrementalRoutingAttributesHandler,
  getApiV2IncrementalRoutingInstanceValuesHandler,
  getApiV2IncrementalTicketEventsHandler,
  getApiV2IncrementalTicketMetricEventsHandler,
  getApiV2IncrementalTicketsHandler,
  getApiV2IncrementalTicketsCursorHandler,
  getApiV2IncrementalUsersHandler,
  getApiV2IncrementalUsersCursorHandler,
  getApiV2ItAssetManagementAssetTypesHandler,
  postApiV2ItAssetManagementAssetTypesHandler,
  getApiV2ItAssetManagementAssetTypesAssetTypeIdHandler,
  deleteApiV2ItAssetManagementAssetTypesAssetTypeIdHandler,
  patchApiV2ItAssetManagementAssetTypesAssetTypeIdHandler,
  getApiV2ItAssetManagementAssetTypesAssetTypeIdFieldsHandler,
  getApiV2ItAssetManagementAssetTypesAssetTypeIdFieldsAssetTypeFieldIdHandler,
  getApiV2ItAssetManagementAssetsHandler,
  postApiV2ItAssetManagementAssetsHandler,
  getApiV2ItAssetManagementAssetsAssetIdHandler,
  deleteApiV2ItAssetManagementAssetsAssetIdHandler,
  patchApiV2ItAssetManagementAssetsAssetIdHandler,
  postApiV2ItAssetManagementAssetsJobsHandler,
  getApiV2ItAssetManagementAssetsSearchHandler,
  postApiV2ItAssetManagementAssetsSearchHandler,
  getApiV2ItAssetManagementFieldsHandler,
  postApiV2ItAssetManagementFieldsHandler,
  getApiV2ItAssetManagementFieldsIdHandler,
  deleteApiV2ItAssetManagementFieldsIdHandler,
  patchApiV2ItAssetManagementFieldsIdHandler,
  getApiV2ItAssetManagementLocationsHandler,
  postApiV2ItAssetManagementLocationsHandler,
  getApiV2ItAssetManagementLocationsLocationIdHandler,
  deleteApiV2ItAssetManagementLocationsLocationIdHandler,
  patchApiV2ItAssetManagementLocationsLocationIdHandler,
  getApiV2ItAssetManagementStatusesHandler,
  postApiV2ItAssetManagementStatusesHandler,
  getApiV2ItAssetManagementStatusesStatusIdHandler,
  deleteApiV2ItAssetManagementStatusesStatusIdHandler,
  patchApiV2ItAssetManagementStatusesStatusIdHandler,
  getApiV2JobStatusesHandler,
  getApiV2JobStatusesJobStatusIdHandler,
  getApiV2JobStatusesShowManyHandler,
  getApiV2LocalesHandler,
  getApiV2LocalesLocaleIdHandler,
  getApiV2LocalesAgentHandler,
  getApiV2LocalesCurrentHandler,
  getApiV2LocalesDetectBestLocaleHandler,
  getApiV2LocalesPublicHandler,
  getApiV2MacrosHandler,
  postApiV2MacrosHandler,
  getApiV2MacrosMacroIdHandler,
  putApiV2MacrosMacroIdHandler,
  deleteApiV2MacrosMacroIdHandler,
  getApiV2MacrosMacroIdApplyHandler,
  getApiV2MacrosMacroIdAttachmentsHandler,
  postApiV2MacrosMacroIdAttachmentsHandler,
  getApiV2MacrosActionsHandler,
  getApiV2MacrosActiveHandler,
  postApiV2MacrosAttachmentsHandler,
  getApiV2MacrosAttachmentsAttachmentIdHandler,
  getApiV2MacrosAttachmentsAttachmentIdContentHandler,
  getApiV2MacrosCategoriesHandler,
  getApiV2MacrosDefinitionsHandler,
  deleteApiV2MacrosDestroyManyHandler,
  getApiV2MacrosGroupsHandler,
  getApiV2MacrosMostUsedHandler,
  getApiV2MacrosNewHandler,
  getApiV2MacrosSearchHandler,
  putApiV2MacrosUpdateManyHandler,
  getApiV2OauthClientsHandler,
  postApiV2OauthClientsHandler,
  getApiV2OauthClientsOauthClientIdHandler,
  putApiV2OauthClientsOauthClientIdHandler,
  deleteApiV2OauthClientsOauthClientIdHandler,
  putApiV2OauthClientsOauthClientIdGenerateSecretHandler,
  getApiV2OauthGlobalClientsHandler,
  getApiV2OauthGlobalClientsGlobalClientIdHandler,
  getApiV2OauthGlobalClientsTokenSummaryHandler,
  getApiV2OauthTokensHandler,
  getApiV2OauthTokensOauthTokenIdHandler,
  deleteApiV2OauthTokensOauthTokenIdHandler,
  getApiV2OauthTokensCurrentHandler,
  deleteApiV2OauthTokensCurrentHandler,
  postApiV2OauthTokensDeleteManyHandler,
  getApiV2OrganizationFieldsHandler,
  postApiV2OrganizationFieldsHandler,
  getApiV2OrganizationFieldsOrganizationFieldIdHandler,
  putApiV2OrganizationFieldsOrganizationFieldIdHandler,
  deleteApiV2OrganizationFieldsOrganizationFieldIdHandler,
  putApiV2OrganizationFieldsReorderHandler,
  getApiV2OrganizationMembershipsHandler,
  postApiV2OrganizationMembershipsHandler,
  getApiV2OrganizationMembershipsOrganizationMembershipIdHandler,
  deleteApiV2OrganizationMembershipsOrganizationMembershipIdHandler,
  postApiV2OrganizationMembershipsCreateManyHandler,
  deleteApiV2OrganizationMembershipsDestroyManyHandler,
  getApiV2OrganizationMergesOrganizationMergeIdHandler,
  getApiV2OrganizationSubscriptionsHandler,
  postApiV2OrganizationSubscriptionsHandler,
  getApiV2OrganizationSubscriptionsOrganizationSubscriptionIdHandler,
  deleteApiV2OrganizationSubscriptionsOrganizationSubscriptionIdHandler,
  getApiV2OrganizationsHandler,
  postApiV2OrganizationsHandler,
  getApiV2OrganizationsOrganizationIdHandler,
  putApiV2OrganizationsOrganizationIdHandler,
  deleteApiV2OrganizationsOrganizationIdHandler,
  postApiV2OrganizationsOrganizationIdMergeHandler,
  getApiV2OrganizationsOrganizationIdMergesHandler,
  getApiV2OrganizationsOrganizationIdOrganizationMembershipsHandler,
  getApiV2OrganizationsOrganizationIdRelatedHandler,
  getApiV2OrganizationsOrganizationIdRequestsHandler,
  getApiV2OrganizationsOrganizationIdSubscriptionsHandler,
  getApiV2OrganizationsOrganizationIdTagsHandler,
  putApiV2OrganizationsOrganizationIdTagsHandler,
  postApiV2OrganizationsOrganizationIdTagsHandler,
  deleteApiV2OrganizationsOrganizationIdTagsHandler,
  getApiV2OrganizationsOrganizationIdTicketsHandler,
  getApiV2OrganizationsOrganizationIdTicketsCountHandler,
  getApiV2OrganizationsOrganizationIdUsersHandler,
  getApiV2OrganizationsOrganizationIdUsersCountHandler,
  getApiV2OrganizationsAutocompleteHandler,
  getApiV2OrganizationsCountHandler,
  postApiV2OrganizationsCreateManyHandler,
  postApiV2OrganizationsCreateOrUpdateHandler,
  deleteApiV2OrganizationsDestroyManyHandler,
  getApiV2OrganizationsSearchHandler,
  getApiV2OrganizationsShowManyHandler,
  putApiV2OrganizationsUpdateManyHandler,
  getApiV2ProblemsHandler,
  postApiV2ProblemsAutocompleteHandler,
  postApiV2PushNotificationDevicesDestroyManyHandler,
  getApiV2QueuesHandler,
  postApiV2QueuesHandler,
  getApiV2QueuesQueueIdHandler,
  putApiV2QueuesQueueIdHandler,
  deleteApiV2QueuesQueueIdHandler,
  getApiV2QueuesDefinitionsHandler,
  patchApiV2QueuesOrderHandler,
  getApiV2RecipientAddressesHandler,
  postApiV2RecipientAddressesHandler,
  getApiV2RecipientAddressesSupportAddressIdHandler,
  putApiV2RecipientAddressesSupportAddressIdHandler,
  deleteApiV2RecipientAddressesSupportAddressIdHandler,
  putApiV2RecipientAddressesSupportAddressIdVerifyHandler,
  getApiV2RelationshipsDefinitionsTargetTypeHandler,
  getApiV2RemoteAuthenticationsHandler,
  getApiV2RequestsHandler,
  postApiV2RequestsHandler,
  getApiV2RequestsRequestIdHandler,
  putApiV2RequestsRequestIdHandler,
  getApiV2RequestsRequestIdCommentsHandler,
  getApiV2RequestsRequestIdCommentsTicketCommentIdHandler,
  getApiV2RequestsCcdHandler,
  getApiV2RequestsOpenHandler,
  getApiV2RequestsSearchHandler,
  getApiV2RequestsSolvedHandler,
  getApiV2ResourceCollectionsHandler,
  postApiV2ResourceCollectionsHandler,
  getApiV2ResourceCollectionsResourceCollectionIdHandler,
  putApiV2ResourceCollectionsResourceCollectionIdHandler,
  deleteApiV2ResourceCollectionsResourceCollectionIdHandler,
  getApiV2RoutingAgentsUserIdInstanceValuesHandler,
  postApiV2RoutingAgentsUserIdInstanceValuesHandler,
  getApiV2RoutingAgentsInstanceValuesHandler,
  postApiV2RoutingAgentsInstanceValuesJobsHandler,
  getApiV2RoutingAttributesHandler,
  postApiV2RoutingAttributesHandler,
  getApiV2RoutingAttributesAttributeIdHandler,
  putApiV2RoutingAttributesAttributeIdHandler,
  deleteApiV2RoutingAttributesAttributeIdHandler,
  getApiV2RoutingAttributesAttributeIdValuesHandler,
  postApiV2RoutingAttributesAttributeIdValuesHandler,
  getApiV2RoutingAttributesAttributeIdValuesAttributeValueIdHandler,
  putApiV2RoutingAttributesAttributeIdValuesAttributeValueIdHandler,
  deleteApiV2RoutingAttributesAttributeIdValuesAttributeValueIdHandler,
  patchApiV2RoutingAttributesAttributeIdValuesAttributeValueIdHandler,
  getApiV2RoutingAttributesDefinitionsHandler,
  getApiV2RoutingRequirementsFulfilledHandler,
  getApiV2RoutingTicketsTicketIdInstanceValuesHandler,
  postApiV2RoutingTicketsTicketIdInstanceValuesHandler,
  getApiV2SatisfactionRatingsHandler,
  getApiV2SatisfactionRatingsSatisfactionRatingIdHandler,
  getApiV2SatisfactionRatingsCountHandler,
  getApiV2SatisfactionReasonsHandler,
  getApiV2SatisfactionReasonsSatisfactionReasonIdHandler,
  getApiV2SavedSearchesHandler,
  postApiV2SavedSearchesHandler,
  putApiV2SavedSearchesIdHandler,
  deleteApiV2SavedSearchesIdHandler,
  getApiV2SearchHandler,
  getApiV2SearchCountHandler,
  getApiV2SearchExportHandler,
  getApiV2SecuritySettingsHandler,
  getApiV2SessionsHandler,
  getApiV2SharingAgreementsHandler,
  postApiV2SharingAgreementsHandler,
  getApiV2SharingAgreementsSharingAgreementIdHandler,
  putApiV2SharingAgreementsSharingAgreementIdHandler,
  deleteApiV2SharingAgreementsSharingAgreementIdHandler,
  getApiV2SkipsHandler,
  postApiV2SkipsHandler,
  getApiV2SlasPoliciesHandler,
  postApiV2SlasPoliciesHandler,
  getApiV2SlasPoliciesSlaPolicyIdHandler,
  putApiV2SlasPoliciesSlaPolicyIdHandler,
  deleteApiV2SlasPoliciesSlaPolicyIdHandler,
  getApiV2SlasPoliciesDefinitionsHandler,
  putApiV2SlasPoliciesReorderHandler,
  getApiV2SuspendedTicketsHandler,
  getApiV2SuspendedTicketsIdHandler,
  deleteApiV2SuspendedTicketsIdHandler,
  putApiV2SuspendedTicketsIdRecoverHandler,
  postApiV2SuspendedTicketsAttachmentsHandler,
  putApiV2SuspendedTicketsBulkRecoverHandler,
  deleteApiV2SuspendedTicketsDestroyManyHandler,
  postApiV2SuspendedTicketsExportHandler,
  putApiV2SuspendedTicketsRecoverManyHandler,
  getApiV2TagsHandler,
  getApiV2TagsCountHandler,
  getApiV2TargetFailuresHandler,
  getApiV2TargetFailuresTargetFailureIdHandler,
  getApiV2TargetsHandler,
  postApiV2TargetsHandler,
  getApiV2TargetsTargetIdHandler,
  putApiV2TargetsTargetIdHandler,
  deleteApiV2TargetsTargetIdHandler,
  getApiV2TaskListTemplatesHandler,
  postApiV2TaskListTemplatesHandler,
  getApiV2TaskListTemplatesTaskListTemplateIdHandler,
  putApiV2TaskListTemplatesTaskListTemplateIdHandler,
  deleteApiV2TaskListTemplatesTaskListTemplateIdHandler,
  getApiV2TaskListTemplatesTaskListTemplateIdTasksHandler,
  getApiV2TaskListsTaskListIdHandler,
  putApiV2TaskListsTaskListIdHandler,
  deleteApiV2TaskListsTaskListIdHandler,
  getApiV2TaskListsTaskListIdTaskItemsHandler,
  postApiV2TaskListsTaskListIdTaskItemsHandler,
  getApiV2TaskListsTaskListIdTaskItemsTaskItemIdHandler,
  putApiV2TaskListsTaskListIdTaskItemsTaskItemIdHandler,
  deleteApiV2TaskListsTaskListIdTaskItemsTaskItemIdHandler,
  getApiV2TicketAuditsHandler,
  getApiV2TicketContentPinsHandler,
  postApiV2TicketContentPinsHandler,
  deleteApiV2TicketContentPinsContentPinIdHandler,
  getApiV2TicketFieldsHandler,
  postApiV2TicketFieldsHandler,
  getApiV2TicketFieldsTicketFieldIdHandler,
  putApiV2TicketFieldsTicketFieldIdHandler,
  deleteApiV2TicketFieldsTicketFieldIdHandler,
  getApiV2TicketFieldsTicketFieldIdOptionsHandler,
  postApiV2TicketFieldsTicketFieldIdOptionsHandler,
  getApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionIdHandler,
  deleteApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionIdHandler,
  getApiV2TicketFieldsCountHandler,
  putApiV2TicketFieldsReorderHandler,
  getApiV2TicketFieldsShowManyHandler,
  getApiV2TicketFormStatusesHandler,
  getApiV2TicketFormStatusesShowManyHandler,
  getApiV2TicketFormsHandler,
  postApiV2TicketFormsHandler,
  getApiV2TicketFormsTicketFormIdHandler,
  putApiV2TicketFormsTicketFormIdHandler,
  deleteApiV2TicketFormsTicketFormIdHandler,
  postApiV2TicketFormsTicketFormIdCloneHandler,
  getApiV2TicketFormsTicketFormIdTicketFormStatusesHandler,
  putApiV2TicketFormsTicketFormIdTicketFormStatusesHandler,
  postApiV2TicketFormsTicketFormIdTicketFormStatusesHandler,
  deleteApiV2TicketFormsTicketFormIdTicketFormStatusesHandler,
  putApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusIdHandler,
  deleteApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusIdHandler,
  putApiV2TicketFormsReorderHandler,
  getApiV2TicketFormsShowManyHandler,
  getApiV2TicketMetricsHandler,
  getApiV2TicketMetricsTicketMetricIdHandler,
  getApiV2TicketsHandler,
  postApiV2TicketsHandler,
  getApiV2TicketsTicketIdHandler,
  putApiV2TicketsTicketIdHandler,
  deleteApiV2TicketsTicketIdHandler,
  getApiV2TicketsTicketIdAuditsHandler,
  getApiV2TicketsTicketIdAuditsTicketAuditIdHandler,
  putApiV2TicketsTicketIdAuditsTicketAuditIdMakePrivateHandler,
  getApiV2TicketsTicketIdAuditsCountHandler,
  getApiV2TicketsTicketIdCollaboratorsHandler,
  getApiV2TicketsTicketIdCommentsHandler,
  putApiV2TicketsTicketIdCommentsCommentIdAttachmentsAttachmentIdRedactHandler,
  putApiV2TicketsTicketIdCommentsTicketCommentIdMakePrivateHandler,
  putApiV2TicketsTicketIdCommentsTicketCommentIdRedactHandler,
  getApiV2TicketsTicketIdCommentsCountHandler,
  getApiV2TicketsTicketIdConversationLogHandler,
  getApiV2TicketsTicketIdEmailCcsHandler,
  getApiV2TicketsTicketIdFollowersHandler,
  getApiV2TicketsTicketIdGroupSlasPolicyMetricsHandler,
  getApiV2TicketsTicketIdIncidentsHandler,
  getApiV2TicketsTicketIdMacrosMacroIdApplyHandler,
  putApiV2TicketsTicketIdMarkAsSpamHandler,
  postApiV2TicketsTicketIdMergeHandler,
  getApiV2TicketsTicketIdMetricEventsHandler,
  getApiV2TicketsTicketIdMetricsHandler,
  getApiV2TicketsTicketIdParentTicketTasksHandler,
  getApiV2TicketsTicketIdRelatedHandler,
  postApiV2TicketsTicketIdSatisfactionRatingHandler,
  getApiV2TicketsTicketIdSkipsHandler,
  getApiV2TicketsTicketIdSlasPolicyMetricsHandler,
  getApiV2TicketsTicketIdTagsHandler,
  putApiV2TicketsTicketIdTagsHandler,
  postApiV2TicketsTicketIdTagsHandler,
  deleteApiV2TicketsTicketIdTagsHandler,
  postApiV2TicketsTicketIdTaskItemsTaskItemIdSubticketHandler,
  getApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksHandler,
  postApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksHandler,
  deleteApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksTaskObjectLinkIdHandler,
  getApiV2TicketsTicketIdTaskListsHandler,
  postApiV2TicketsTicketIdTaskListsHandler,
  getApiV2TicketsAutocompleteHandler,
  getApiV2TicketsCountHandler,
  postApiV2TicketsCreateManyHandler,
  deleteApiV2TicketsDestroyManyHandler,
  putApiV2TicketsMarkManyAsSpamHandler,
  getApiV2TicketsMessagingConversationsConversationIdTicketHandler,
  getApiV2TicketsRecentHandler,
  getApiV2TicketsShowManyHandler,
  putApiV2TicketsUpdateManyHandler,
  getApiV2TriggerCategoriesHandler,
  postApiV2TriggerCategoriesHandler,
  getApiV2TriggerCategoriesTriggerCategoryIdHandler,
  deleteApiV2TriggerCategoriesTriggerCategoryIdHandler,
  patchApiV2TriggerCategoriesTriggerCategoryIdHandler,
  postApiV2TriggerCategoriesJobsHandler,
  getApiV2TriggersHandler,
  postApiV2TriggersHandler,
  getApiV2TriggersTriggerIdHandler,
  putApiV2TriggersTriggerIdHandler,
  deleteApiV2TriggersTriggerIdHandler,
  getApiV2TriggersTriggerIdRevisionsHandler,
  getApiV2TriggersTriggerIdRevisionsTriggerRevisionIdHandler,
  getApiV2TriggersActiveHandler,
  getApiV2TriggersDefinitionsHandler,
  deleteApiV2TriggersDestroyManyHandler,
  getApiV2TriggersLimitsHandler,
  putApiV2TriggersReorderHandler,
  getApiV2TriggersSearchHandler,
  putApiV2TriggersUpdateManyHandler,
  postApiV2TriggersValidateHandler,
  postApiV2UploadsHandler,
  deleteApiV2UploadsTokenHandler,
  getApiV2UserFieldsHandler,
  postApiV2UserFieldsHandler,
  getApiV2UserFieldsUserFieldIdHandler,
  putApiV2UserFieldsUserFieldIdHandler,
  deleteApiV2UserFieldsUserFieldIdHandler,
  getApiV2UserFieldsUserFieldIdOptionsHandler,
  postApiV2UserFieldsUserFieldIdOptionsHandler,
  getApiV2UserFieldsUserFieldIdOptionsUserFieldOptionIdHandler,
  deleteApiV2UserFieldsUserFieldIdOptionsUserFieldOptionIdHandler,
  putApiV2UserFieldsReorderHandler,
  getApiV2UserFieldsShowManyHandler,
  getApiV2UsersHandler,
  postApiV2UsersHandler,
  getApiV2UsersUserIdHandler,
  putApiV2UsersUserIdHandler,
  deleteApiV2UsersUserIdHandler,
  getApiV2UsersUserIdBrandAgentsHandler,
  getApiV2UsersUserIdBrandAgentsBrandAgentIdHandler,
  postApiV2UsersUserIdCloneHandler,
  getApiV2UsersUserIdComplianceDeletionStatusesHandler,
  getApiV2UsersUserIdEntitlementsFullHandler,
  getApiV2UsersUserIdGroupMembershipsHandler,
  postApiV2UsersUserIdGroupMembershipsHandler,
  getApiV2UsersUserIdGroupMembershipsGroupMembershipIdHandler,
  deleteApiV2UsersUserIdGroupMembershipsGroupMembershipIdHandler,
  putApiV2UsersUserIdGroupMembershipsGroupMembershipIdMakeDefaultHandler,
  getApiV2UsersUserIdGroupsHandler,
  getApiV2UsersUserIdGroupsCountHandler,
  getApiV2UsersUserIdIdentitiesHandler,
  postApiV2UsersUserIdIdentitiesHandler,
  getApiV2UsersUserIdIdentitiesUserIdentityIdHandler,
  putApiV2UsersUserIdIdentitiesUserIdentityIdHandler,
  deleteApiV2UsersUserIdIdentitiesUserIdentityIdHandler,
  putApiV2UsersUserIdIdentitiesUserIdentityIdMakePrimaryHandler,
  putApiV2UsersUserIdIdentitiesUserIdentityIdRequestVerificationHandler,
  putApiV2UsersUserIdIdentitiesUserIdentityIdVerifyHandler,
  putApiV2UsersUserIdMergeHandler,
  postApiV2UsersUserIdMoveReferencesHandler,
  getApiV2UsersUserIdOrganizationMembershipsHandler,
  postApiV2UsersUserIdOrganizationMembershipsHandler,
  getApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdHandler,
  deleteApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdHandler,
  putApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdMakeDefaultHandler,
  getApiV2UsersUserIdOrganizationSubscriptionsHandler,
  getApiV2UsersUserIdOrganizationsHandler,
  deleteApiV2UsersUserIdOrganizationsOrganizationIdHandler,
  putApiV2UsersUserIdOrganizationsOrganizationIdMakeDefaultHandler,
  getApiV2UsersUserIdOrganizationsCountHandler,
  putApiV2UsersUserIdPasswordHandler,
  postApiV2UsersUserIdPasswordHandler,
  getApiV2UsersUserIdPasswordRequirementsHandler,
  getApiV2UsersUserIdRelatedHandler,
  getApiV2UsersUserIdRequestsHandler,
  getApiV2UsersUserIdSessionsHandler,
  deleteApiV2UsersUserIdSessionsHandler,
  getApiV2UsersUserIdSessionsSessionIdHandler,
  deleteApiV2UsersUserIdSessionsSessionIdHandler,
  getApiV2UsersUserIdSkipsHandler,
  getApiV2UsersUserIdSuspensionHandler,
  putApiV2UsersUserIdSuspensionHandler,
  postApiV2UsersUserIdSuspensionHandler,
  deleteApiV2UsersUserIdSuspensionHandler,
  getApiV2UsersUserIdTagsHandler,
  putApiV2UsersUserIdTagsHandler,
  postApiV2UsersUserIdTagsHandler,
  deleteApiV2UsersUserIdTagsHandler,
  getApiV2UsersUserIdTicketsAssignedHandler,
  getApiV2UsersUserIdTicketsAssignedCountHandler,
  getApiV2UsersUserIdTicketsCcdHandler,
  getApiV2UsersUserIdTicketsCcdCountHandler,
  getApiV2UsersUserIdTicketsFollowedHandler,
  getApiV2UsersUserIdTicketsRequestedHandler,
  getApiV2UsersAutocompleteHandler,
  postApiV2UsersAutocompleteHandler,
  getApiV2UsersCountHandler,
  postApiV2UsersCreateManyHandler,
  postApiV2UsersCreateOrUpdateHandler,
  postApiV2UsersCreateOrUpdateManyHandler,
  deleteApiV2UsersDestroyManyHandler,
  postApiV2UsersLogoutManyHandler,
  getApiV2UsersMeHandler,
  deleteApiV2UsersMeLogoutHandler,
  getApiV2UsersMeOauthClientsHandler,
  getApiV2UsersMeSessionHandler,
  getApiV2UsersMeSessionRenewHandler,
  getApiV2UsersMeSettingsHandler,
  putApiV2UsersMeSettingsHandler,
  postApiV2UsersRequestCreateHandler,
  getApiV2UsersSearchHandler,
  getApiV2UsersShowManyHandler,
  putApiV2UsersUpdateManyHandler,
  getApiV2ViewsHandler,
  postApiV2ViewsHandler,
  getApiV2ViewsViewIdHandler,
  putApiV2ViewsViewIdHandler,
  deleteApiV2ViewsViewIdHandler,
  getApiV2ViewsViewIdCountHandler,
  getApiV2ViewsViewIdExecuteHandler,
  getApiV2ViewsViewIdExportHandler,
  getApiV2ViewsViewIdTicketsHandler,
  getApiV2ViewsActiveHandler,
  getApiV2ViewsCompactHandler,
  getApiV2ViewsCountHandler,
  getApiV2ViewsCountManyHandler,
  getApiV2ViewsDefinitionsHandler,
  deleteApiV2ViewsDestroyManyHandler,
  postApiV2ViewsPreviewHandler,
  postApiV2ViewsPreviewCountHandler,
  getApiV2ViewsSearchHandler,
  getApiV2ViewsShowManyHandler,
  putApiV2ViewsUpdateManyHandler,
  getApiV2WorkspacesHandler,
  postApiV2WorkspacesHandler,
  getApiV2WorkspacesWorkspaceIdHandler,
  putApiV2WorkspacesWorkspaceIdHandler,
  deleteApiV2WorkspacesWorkspaceIdHandler,
  deleteApiV2WorkspacesDestroyManyHandler,
  putApiV2WorkspacesReorderHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v2/:target_type/:target_id/relationship_fields/:field_id/:source_type',
    getApiV2TargetTypeTargetIdRelationshipFieldsFieldIdSourceTypeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/account/email_settings',
    getApiV2AccountEmailSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/account/email_settings',
    putApiV2AccountEmailSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/account/settings',
    getApiV2AccountSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/account/settings',
    putApiV2AccountSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/accounts',
    postApiV2AccountsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/accounts/available',
    getApiV2AccountsAvailableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/activities',
    getApiV2ActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/activities/:activity_id',
    getApiV2ActivitiesActivityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/activities/count',
    getApiV2ActivitiesCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/any_channel/channelback/report_error',
    postApiV2AnyChannelChannelbackReportErrorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/any_channel/push',
    postApiV2AnyChannelPushHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/any_channel/validate_token',
    postApiV2AnyChannelValidateTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/api_tokens',
    getApiV2ApiTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/api_tokens',
    postApiV2ApiTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/api_tokens/:id',
    putApiV2ApiTokensIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/api_tokens/:id',
    deleteApiV2ApiTokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/approval_clarification_flow_messages',
    postApiV2ApprovalClarificationFlowMessagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/approval_clarification_flow_messages/:approval_request_id',
    getApiV2ApprovalClarificationFlowMessagesApprovalRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/approval_requests',
    getApiV2ApprovalRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/approval_requests',
    postApiV2ApprovalRequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id',
    getApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id/decision',
    patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsIdDecisionHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/withdraw',
    patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdWithdrawHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/attachments/:attachment_id',
    getApiV2AttachmentsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/attachments/:attachment_id',
    putApiV2AttachmentsAttachmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/attachments/:attachment_id',
    deleteApiV2AttachmentsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/audit_logs',
    getApiV2AuditLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/audit_logs/:audit_log_id',
    getApiV2AuditLogsAuditLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/audit_logs/export',
    postApiV2AuditLogsExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/autocomplete/tags',
    getApiV2AutocompleteTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/autocomplete/tags',
    postApiV2AutocompleteTagsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/automations',
    getApiV2AutomationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/automations',
    postApiV2AutomationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/automations/:automation_id',
    getApiV2AutomationsAutomationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/automations/:automation_id',
    putApiV2AutomationsAutomationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/automations/:automation_id',
    deleteApiV2AutomationsAutomationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/automations/active',
    getApiV2AutomationsActiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/automations/destroy_many',
    deleteApiV2AutomationsDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/automations/search',
    getApiV2AutomationsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/automations/update_many',
    putApiV2AutomationsUpdateManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/bookmarks',
    getApiV2BookmarksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/bookmarks',
    postApiV2BookmarksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/bookmarks/:bookmark_id',
    deleteApiV2BookmarksBookmarkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brand_agents',
    getApiV2BrandAgentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/brand_agents',
    postApiV2BrandAgentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brand_agents/:brand_agent_id',
    getApiV2BrandAgentsBrandAgentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/brand_agents/:brand_agent_id',
    deleteApiV2BrandAgentsBrandAgentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brands',
    getApiV2BrandsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/brands',
    postApiV2BrandsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brands/:brand_id',
    getApiV2BrandsBrandIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/brands/:brand_id',
    putApiV2BrandsBrandIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/brands/:brand_id',
    deleteApiV2BrandsBrandIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brands/:brand_id/agents',
    getApiV2BrandsBrandIdAgentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brands/:brand_id/check_host_mapping',
    getApiV2BrandsBrandIdCheckHostMappingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/brands/:brand_id/logo',
    putApiV2BrandsBrandIdLogoHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/brands/:brand_id/logo',
    deleteApiV2BrandsBrandIdLogoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations',
    getApiV2BrandsBrandIdUserMigrationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations',
    postApiV2BrandsBrandIdUserMigrationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id',
    getApiV2BrandsBrandIdUserMigrationsMigrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users',
    getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrateHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrateHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/inconsistent',
    getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersInconsistentHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/migrate_many',
    postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersMigrateManyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/preview_many',
    postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersPreviewManyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/validations',
    postApiV2BrandsBrandIdUserMigrationsMigrationIdValidationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/brands/check_host_mapping',
    getApiV2BrandsCheckHostMappingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/channels/twitter/monitored_twitter_handles',
    getApiV2ChannelsTwitterMonitoredTwitterHandlesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/channels/twitter/monitored_twitter_handles/:monitored_twitter_handle_id',
    getApiV2ChannelsTwitterMonitoredTwitterHandlesMonitoredTwitterHandleIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/channels/twitter/tickets',
    postApiV2ChannelsTwitterTicketsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/channels/twitter/tickets/:comment_id/statuses',
    getApiV2ChannelsTwitterTicketsCommentIdStatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/tickets/:ticket_id/display',
    postApiV2ChannelsVoiceAgentsAgentIdTicketsTicketIdDisplayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/channels/voice/agents/:agent_id/users/:user_id/display',
    postApiV2ChannelsVoiceAgentsAgentIdUsersUserIdDisplayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/channels/voice/tickets',
    postApiV2ChannelsVoiceTicketsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/channels/whatsapp_templates',
    getApiV2ChannelsWhatsappTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/channels/whatsapp_templates/:template_id/toggle',
    putApiV2ChannelsWhatsappTemplatesTemplateIdToggleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/channels/whatsapp_templates/languages',
    getApiV2ChannelsWhatsappTemplatesLanguagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/channels/whatsapp_templates/toggle_many',
    putApiV2ChannelsWhatsappTemplatesToggleManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/chat_file_redactions/:ticket_id',
    putApiV2ChatFileRedactionsTicketIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/chat_redactions/:ticket_id',
    putApiV2ChatRedactionsTicketIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/comment_redactions/:ticket_comment_id',
    putApiV2CommentRedactionsTicketCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/countries.json',
    getApiV2CountriesJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/countries/:id.json',
    getApiV2CountriesIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects',
    getApiV2CustomObjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/custom_objects',
    postApiV2CustomObjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key',
    getApiV2CustomObjectsCustomObjectKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key',
    deleteApiV2CustomObjectsCustomObjectKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key',
    patchApiV2CustomObjectsCustomObjectKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    getApiV2CustomObjectsCustomObjectKeyAccessRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/access_rules',
    postApiV2CustomObjectsCustomObjectKeyAccessRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    getApiV2CustomObjectsCustomObjectKeyAccessRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    deleteApiV2CustomObjectsCustomObjectKeyAccessRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/access_rules/:id',
    patchApiV2CustomObjectsCustomObjectKeyAccessRulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/access_rules/definitions',
    getApiV2CustomObjectsCustomObjectKeyAccessRulesDefinitionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields',
    getApiV2CustomObjectsCustomObjectKeyFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/fields',
    postApiV2CustomObjectsCustomObjectKeyFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    getApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    deleteApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    patchApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/fields/reorder',
    putApiV2CustomObjectsCustomObjectKeyFieldsReorderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/jobs',
    postApiV2CustomObjectsCustomObjectKeyJobsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/limits/field_limit',
    getApiV2CustomObjectsCustomObjectKeyLimitsFieldLimitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies',
    getApiV2CustomObjectsCustomObjectKeyPermissionPoliciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    getApiV2CustomObjectsCustomObjectKeyPermissionPoliciesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    patchApiV2CustomObjectsCustomObjectKeyPermissionPoliciesIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records',
    getApiV2CustomObjectsCustomObjectKeyRecordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records',
    postApiV2CustomObjectsCustomObjectKeyRecordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records',
    deleteApiV2CustomObjectsCustomObjectKeyRecordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records',
    patchApiV2CustomObjectsCustomObjectKeyRecordsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    getApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    deleteApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    patchApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments',
    postApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsHandler(
      async (c, { param, form }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    putApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id',
    deleteApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:record_id/attachments/:id/download',
    getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdDownloadHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/autocomplete',
    getApiV2CustomObjectsCustomObjectKeyRecordsAutocompleteHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/count',
    getApiV2CustomObjectsCustomObjectKeyRecordsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    getApiV2CustomObjectsCustomObjectKeyRecordsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    postApiV2CustomObjectsCustomObjectKeyRecordsSearchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/show_by_unique_identifier',
    getApiV2CustomObjectsCustomObjectKeyRecordsShowByUniqueIdentifierHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    putApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifierHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    patchApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifierHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    getApiV2CustomObjectsCustomObjectKeyTriggersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/triggers',
    postApiV2CustomObjectsCustomObjectKeyTriggersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    getApiV2CustomObjectsCustomObjectKeyTriggersTriggerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    putApiV2CustomObjectsCustomObjectKeyTriggersTriggerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id',
    deleteApiV2CustomObjectsCustomObjectKeyTriggersTriggerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/active',
    getApiV2CustomObjectsCustomObjectKeyTriggersActiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/definitions',
    getApiV2CustomObjectsCustomObjectKeyTriggersDefinitionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/destroy_many',
    deleteApiV2CustomObjectsCustomObjectKeyTriggersDestroyManyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/triggers/search',
    getApiV2CustomObjectsCustomObjectKeyTriggersSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/triggers/update_many',
    putApiV2CustomObjectsCustomObjectKeyTriggersUpdateManyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/limits/object_limit',
    getApiV2CustomObjectsLimitsObjectLimitHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_objects/limits/record_limit',
    getApiV2CustomObjectsLimitsRecordLimitHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_roles',
    getApiV2CustomRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/custom_roles',
    postApiV2CustomRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_roles/:custom_role_id',
    getApiV2CustomRolesCustomRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/custom_roles/:custom_role_id',
    putApiV2CustomRolesCustomRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/custom_roles/:custom_role_id',
    deleteApiV2CustomRolesCustomRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/custom_status/default',
    putApiV2CustomStatusDefaultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_statuses',
    getApiV2CustomStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/custom_statuses',
    postApiV2CustomStatusesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/custom_statuses/:custom_status_id',
    getApiV2CustomStatusesCustomStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/custom_statuses/:custom_status_id',
    putApiV2CustomStatusesCustomStatusIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/custom_statuses/:custom_status_id',
    deleteApiV2CustomStatusesCustomStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/custom_statuses/:custom_status_id/ticket_form_statuses',
    postApiV2CustomStatusesCustomStatusIdTicketFormStatusesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/custom_statuses/show_many',
    getApiV2CustomStatusesShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/deleted_tickets',
    getApiV2DeletedTicketsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/deleted_tickets/:ticket_id',
    deleteApiV2DeletedTicketsTicketIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/deleted_tickets/:ticket_id/restore',
    putApiV2DeletedTicketsTicketIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/deleted_tickets/destroy_many',
    deleteApiV2DeletedTicketsDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/deleted_tickets/restore_many',
    putApiV2DeletedTicketsRestoreManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/deleted_users',
    getApiV2DeletedUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/deleted_users/:deleted_user_id',
    getApiV2DeletedUsersDeletedUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/deleted_users/:deleted_user_id',
    deleteApiV2DeletedUsersDeletedUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/deleted_users/count',
    getApiV2DeletedUsersCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/deletion_schedules',
    getApiV2DeletionSchedulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/deletion_schedules',
    postApiV2DeletionSchedulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    getApiV2DeletionSchedulesDeletionScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    putApiV2DeletionSchedulesDeletionScheduleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/deletion_schedules/:deletion_schedule_id',
    deleteApiV2DeletionSchedulesDeletionScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dynamic_content/items',
    getApiV2DynamicContentItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/dynamic_content/items',
    postApiV2DynamicContentItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    getApiV2DynamicContentItemsDynamicContentItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    putApiV2DynamicContentItemsDynamicContentItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id',
    deleteApiV2DynamicContentItemsDynamicContentItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    getApiV2DynamicContentItemsDynamicContentItemIdVariantsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    postApiV2DynamicContentItemsDynamicContentItemIdVariantsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    getApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    putApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    deleteApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/create_many',
    postApiV2DynamicContentItemsDynamicContentItemIdVariantsCreateManyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/update_many',
    putApiV2DynamicContentItemsDynamicContentItemIdVariantsUpdateManyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/dynamic_content/items/show_many',
    getApiV2DynamicContentItemsShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/email_notifications',
    getApiV2EmailNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/email_notifications/:notification_id',
    getApiV2EmailNotificationsNotificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/email_notifications/show_many',
    getApiV2EmailNotificationsShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/end_users/:user_id/identities',
    getApiV2EndUsersUserIdIdentitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/end_users/:user_id/identities',
    postApiV2EndUsersUserIdIdentitiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    getApiV2EndUsersUserIdIdentitiesUserIdentityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/end_users/:user_id/identities/:user_identity_id',
    deleteApiV2EndUsersUserIdIdentitiesUserIdentityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/make_primary',
    putApiV2EndUsersUserIdIdentitiesUserIdentityIdMakePrimaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/request_verification',
    putApiV2EndUsersUserIdIdentitiesUserIdentityIdRequestVerificationHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/group_memberships',
    getApiV2GroupMembershipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/group_memberships',
    postApiV2GroupMembershipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/group_memberships/:group_membership_id',
    getApiV2GroupMembershipsGroupMembershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/group_memberships/:group_membership_id',
    deleteApiV2GroupMembershipsGroupMembershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/group_memberships/assignable',
    getApiV2GroupMembershipsAssignableHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/group_memberships/create_many',
    postApiV2GroupMembershipsCreateManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/group_memberships/destroy_many',
    deleteApiV2GroupMembershipsDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/group_slas/policies',
    getApiV2GroupSlasPoliciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/group_slas/policies',
    postApiV2GroupSlasPoliciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    getApiV2GroupSlasPoliciesGroupSlaPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    putApiV2GroupSlasPoliciesGroupSlaPolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/group_slas/policies/:group_sla_policy_id',
    deleteApiV2GroupSlasPoliciesGroupSlaPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/group_slas/policies/definitions',
    getApiV2GroupSlasPoliciesDefinitionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/group_slas/policies/reorder',
    putApiV2GroupSlasPoliciesReorderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups',
    getApiV2GroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/groups',
    postApiV2GroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups/:group_id',
    getApiV2GroupsGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/groups/:group_id',
    putApiV2GroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/groups/:group_id',
    deleteApiV2GroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups/:group_id/memberships',
    getApiV2GroupsGroupIdMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups/:group_id/memberships/assignable',
    getApiV2GroupsGroupIdMembershipsAssignableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups/:group_id/users',
    getApiV2GroupsGroupIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups/:group_id/users/count',
    getApiV2GroupsGroupIdUsersCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups/assignable',
    getApiV2GroupsAssignableHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups/autocomplete',
    getApiV2GroupsAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups/available_agents',
    getApiV2GroupsAvailableAgentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups/count',
    getApiV2GroupsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/groups/default',
    getApiV2GroupsDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/imports/tickets',
    postApiV2ImportsTicketsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/imports/tickets/create_many',
    postApiV2ImportsTicketsCreateManyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/:incremental_resource/sample',
    getApiV2IncrementalIncrementalResourceSampleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/custom_objects/:custom_object_key/cursor',
    getApiV2IncrementalCustomObjectsCustomObjectKeyCursorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/organizations',
    getApiV2IncrementalOrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/routing/attribute_values',
    getApiV2IncrementalRoutingAttributeValuesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/routing/attributes',
    getApiV2IncrementalRoutingAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/routing/instance_values',
    getApiV2IncrementalRoutingInstanceValuesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/ticket_events',
    getApiV2IncrementalTicketEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/ticket_metric_events',
    getApiV2IncrementalTicketMetricEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/tickets',
    getApiV2IncrementalTicketsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/tickets/cursor',
    getApiV2IncrementalTicketsCursorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/users',
    getApiV2IncrementalUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/incremental/users/cursor',
    getApiV2IncrementalUsersCursorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/asset_types',
    getApiV2ItAssetManagementAssetTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/it_asset_management/asset_types',
    postApiV2ItAssetManagementAssetTypesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    getApiV2ItAssetManagementAssetTypesAssetTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    deleteApiV2ItAssetManagementAssetTypesAssetTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/it_asset_management/asset_types/:asset_type_id',
    patchApiV2ItAssetManagementAssetTypesAssetTypeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields',
    getApiV2ItAssetManagementAssetTypesAssetTypeIdFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields/:asset_type_field_id',
    getApiV2ItAssetManagementAssetTypesAssetTypeIdFieldsAssetTypeFieldIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/it_asset_management/assets',
    getApiV2ItAssetManagementAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/it_asset_management/assets',
    postApiV2ItAssetManagementAssetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/assets/:asset_id',
    getApiV2ItAssetManagementAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/it_asset_management/assets/:asset_id',
    deleteApiV2ItAssetManagementAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/it_asset_management/assets/:asset_id',
    patchApiV2ItAssetManagementAssetsAssetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/it_asset_management/assets/jobs',
    postApiV2ItAssetManagementAssetsJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/assets/search',
    getApiV2ItAssetManagementAssetsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/it_asset_management/assets/search',
    postApiV2ItAssetManagementAssetsSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/fields',
    getApiV2ItAssetManagementFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/it_asset_management/fields',
    postApiV2ItAssetManagementFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/fields/:id',
    getApiV2ItAssetManagementFieldsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/it_asset_management/fields/:id',
    deleteApiV2ItAssetManagementFieldsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/it_asset_management/fields/:id',
    patchApiV2ItAssetManagementFieldsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/locations',
    getApiV2ItAssetManagementLocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/it_asset_management/locations',
    postApiV2ItAssetManagementLocationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/locations/:location_id',
    getApiV2ItAssetManagementLocationsLocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/it_asset_management/locations/:location_id',
    deleteApiV2ItAssetManagementLocationsLocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/it_asset_management/locations/:location_id',
    patchApiV2ItAssetManagementLocationsLocationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/statuses',
    getApiV2ItAssetManagementStatusesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/it_asset_management/statuses',
    postApiV2ItAssetManagementStatusesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/it_asset_management/statuses/:status_id',
    getApiV2ItAssetManagementStatusesStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/it_asset_management/statuses/:status_id',
    deleteApiV2ItAssetManagementStatusesStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/it_asset_management/statuses/:status_id',
    patchApiV2ItAssetManagementStatusesStatusIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/job_statuses',
    getApiV2JobStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/job_statuses/:job_status_id',
    getApiV2JobStatusesJobStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/job_statuses/show_many',
    getApiV2JobStatusesShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/locales',
    getApiV2LocalesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/locales/:locale_id',
    getApiV2LocalesLocaleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/locales/agent',
    getApiV2LocalesAgentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/locales/current',
    getApiV2LocalesCurrentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/locales/detect_best_locale',
    getApiV2LocalesDetectBestLocaleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/locales/public',
    getApiV2LocalesPublicHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros',
    getApiV2MacrosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/macros',
    postApiV2MacrosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/:macro_id',
    getApiV2MacrosMacroIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/macros/:macro_id',
    putApiV2MacrosMacroIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/macros/:macro_id',
    deleteApiV2MacrosMacroIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/:macro_id/apply',
    getApiV2MacrosMacroIdApplyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/:macro_id/attachments',
    getApiV2MacrosMacroIdAttachmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/macros/:macro_id/attachments',
    postApiV2MacrosMacroIdAttachmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/actions',
    getApiV2MacrosActionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/active',
    getApiV2MacrosActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/macros/attachments',
    postApiV2MacrosAttachmentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/attachments/:attachment_id',
    getApiV2MacrosAttachmentsAttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/attachments/:attachment_id/content',
    getApiV2MacrosAttachmentsAttachmentIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/categories',
    getApiV2MacrosCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/definitions',
    getApiV2MacrosDefinitionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/macros/destroy_many',
    deleteApiV2MacrosDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/groups',
    getApiV2MacrosGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/most_used',
    getApiV2MacrosMostUsedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/new',
    getApiV2MacrosNewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/macros/search',
    getApiV2MacrosSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/macros/update_many',
    putApiV2MacrosUpdateManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/oauth/clients',
    getApiV2OauthClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/oauth/clients',
    postApiV2OauthClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/oauth/clients/:oauth_client_id',
    getApiV2OauthClientsOauthClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id',
    putApiV2OauthClientsOauthClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/oauth/clients/:oauth_client_id',
    deleteApiV2OauthClientsOauthClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/oauth/clients/:oauth_client_id/generate_secret',
    putApiV2OauthClientsOauthClientIdGenerateSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/oauth/global_clients',
    getApiV2OauthGlobalClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/oauth/global_clients/:global_client_id',
    getApiV2OauthGlobalClientsGlobalClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/oauth/global_clients/token_summary',
    getApiV2OauthGlobalClientsTokenSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/oauth/tokens',
    getApiV2OauthTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/oauth/tokens/:oauth_token_id',
    getApiV2OauthTokensOauthTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/oauth/tokens/:oauth_token_id',
    deleteApiV2OauthTokensOauthTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/oauth/tokens/current',
    getApiV2OauthTokensCurrentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/oauth/tokens/current',
    deleteApiV2OauthTokensCurrentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/oauth/tokens/delete_many',
    postApiV2OauthTokensDeleteManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organization_fields',
    getApiV2OrganizationFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/organization_fields',
    postApiV2OrganizationFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organization_fields/:organization_field_id',
    getApiV2OrganizationFieldsOrganizationFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/organization_fields/:organization_field_id',
    putApiV2OrganizationFieldsOrganizationFieldIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/organization_fields/:organization_field_id',
    deleteApiV2OrganizationFieldsOrganizationFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/organization_fields/reorder',
    putApiV2OrganizationFieldsReorderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organization_memberships',
    getApiV2OrganizationMembershipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/organization_memberships',
    postApiV2OrganizationMembershipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organization_memberships/:organization_membership_id',
    getApiV2OrganizationMembershipsOrganizationMembershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/organization_memberships/:organization_membership_id',
    deleteApiV2OrganizationMembershipsOrganizationMembershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/organization_memberships/create_many',
    postApiV2OrganizationMembershipsCreateManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/organization_memberships/destroy_many',
    deleteApiV2OrganizationMembershipsDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organization_merges/:organization_merge_id',
    getApiV2OrganizationMergesOrganizationMergeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organization_subscriptions',
    getApiV2OrganizationSubscriptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/organization_subscriptions',
    postApiV2OrganizationSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organization_subscriptions/:organization_subscription_id',
    getApiV2OrganizationSubscriptionsOrganizationSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/organization_subscriptions/:organization_subscription_id',
    deleteApiV2OrganizationSubscriptionsOrganizationSubscriptionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/organizations',
    getApiV2OrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/organizations',
    postApiV2OrganizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id',
    getApiV2OrganizationsOrganizationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/organizations/:organization_id',
    putApiV2OrganizationsOrganizationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/organizations/:organization_id',
    deleteApiV2OrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/organizations/:organization_id/merge',
    postApiV2OrganizationsOrganizationIdMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id/merges',
    getApiV2OrganizationsOrganizationIdMergesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id/organization_memberships',
    getApiV2OrganizationsOrganizationIdOrganizationMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id/related',
    getApiV2OrganizationsOrganizationIdRelatedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id/requests',
    getApiV2OrganizationsOrganizationIdRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id/subscriptions',
    getApiV2OrganizationsOrganizationIdSubscriptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id/tags',
    getApiV2OrganizationsOrganizationIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/organizations/:organization_id/tags',
    putApiV2OrganizationsOrganizationIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/organizations/:organization_id/tags',
    postApiV2OrganizationsOrganizationIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/organizations/:organization_id/tags',
    deleteApiV2OrganizationsOrganizationIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets',
    getApiV2OrganizationsOrganizationIdTicketsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id/tickets/count',
    getApiV2OrganizationsOrganizationIdTicketsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id/users',
    getApiV2OrganizationsOrganizationIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/:organization_id/users/count',
    getApiV2OrganizationsOrganizationIdUsersCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/autocomplete',
    getApiV2OrganizationsAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/count',
    getApiV2OrganizationsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/organizations/create_many',
    postApiV2OrganizationsCreateManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/organizations/create_or_update',
    postApiV2OrganizationsCreateOrUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/organizations/destroy_many',
    deleteApiV2OrganizationsDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/search',
    getApiV2OrganizationsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/organizations/show_many',
    getApiV2OrganizationsShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/organizations/update_many',
    putApiV2OrganizationsUpdateManyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/problems',
    getApiV2ProblemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/problems/autocomplete',
    postApiV2ProblemsAutocompleteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/push_notification_devices/destroy_many',
    postApiV2PushNotificationDevicesDestroyManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/queues',
    getApiV2QueuesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/queues',
    postApiV2QueuesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/queues/:queue_id',
    getApiV2QueuesQueueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/queues/:queue_id',
    putApiV2QueuesQueueIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/queues/:queue_id',
    deleteApiV2QueuesQueueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/queues/definitions',
    getApiV2QueuesDefinitionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/queues/order',
    patchApiV2QueuesOrderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/recipient_addresses',
    getApiV2RecipientAddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/recipient_addresses',
    postApiV2RecipientAddressesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/recipient_addresses/:support_address_id',
    getApiV2RecipientAddressesSupportAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id',
    putApiV2RecipientAddressesSupportAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/recipient_addresses/:support_address_id',
    deleteApiV2RecipientAddressesSupportAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/recipient_addresses/:support_address_id/verify',
    putApiV2RecipientAddressesSupportAddressIdVerifyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/relationships/definitions/:target_type',
    getApiV2RelationshipsDefinitionsTargetTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/remote_authentications',
    getApiV2RemoteAuthenticationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/requests',
    getApiV2RequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/requests',
    postApiV2RequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/requests/:request_id',
    getApiV2RequestsRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/requests/:request_id',
    putApiV2RequestsRequestIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/requests/:request_id/comments',
    getApiV2RequestsRequestIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/requests/:request_id/comments/:ticket_comment_id',
    getApiV2RequestsRequestIdCommentsTicketCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/requests/ccd',
    getApiV2RequestsCcdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/requests/open',
    getApiV2RequestsOpenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/requests/search',
    getApiV2RequestsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/requests/solved',
    getApiV2RequestsSolvedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/resource_collections',
    getApiV2ResourceCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/resource_collections',
    postApiV2ResourceCollectionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/resource_collections/:resource_collection_id',
    getApiV2ResourceCollectionsResourceCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/resource_collections/:resource_collection_id',
    putApiV2ResourceCollectionsResourceCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/resource_collections/:resource_collection_id',
    deleteApiV2ResourceCollectionsResourceCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/routing/agents/:user_id/instance_values',
    getApiV2RoutingAgentsUserIdInstanceValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/routing/agents/:user_id/instance_values',
    postApiV2RoutingAgentsUserIdInstanceValuesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/routing/agents/instance_values',
    getApiV2RoutingAgentsInstanceValuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/routing/agents/instance_values/jobs',
    postApiV2RoutingAgentsInstanceValuesJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/routing/attributes',
    getApiV2RoutingAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/routing/attributes',
    postApiV2RoutingAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id',
    getApiV2RoutingAttributesAttributeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id',
    putApiV2RoutingAttributesAttributeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id',
    deleteApiV2RoutingAttributesAttributeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values',
    getApiV2RoutingAttributesAttributeIdValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/routing/attributes/:attribute_id/values',
    postApiV2RoutingAttributesAttributeIdValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    getApiV2RoutingAttributesAttributeIdValuesAttributeValueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    putApiV2RoutingAttributesAttributeIdValuesAttributeValueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    deleteApiV2RoutingAttributesAttributeIdValuesAttributeValueIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    patchApiV2RoutingAttributesAttributeIdValuesAttributeValueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/routing/attributes/definitions',
    getApiV2RoutingAttributesDefinitionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/routing/requirements/fulfilled',
    getApiV2RoutingRequirementsFulfilledHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    getApiV2RoutingTicketsTicketIdInstanceValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/routing/tickets/:ticket_id/instance_values',
    postApiV2RoutingTicketsTicketIdInstanceValuesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/satisfaction_ratings',
    getApiV2SatisfactionRatingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/satisfaction_ratings/:satisfaction_rating_id',
    getApiV2SatisfactionRatingsSatisfactionRatingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/satisfaction_ratings/count',
    getApiV2SatisfactionRatingsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/satisfaction_reasons',
    getApiV2SatisfactionReasonsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/satisfaction_reasons/:satisfaction_reason_id',
    getApiV2SatisfactionReasonsSatisfactionReasonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/saved_searches',
    getApiV2SavedSearchesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/saved_searches',
    postApiV2SavedSearchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/saved_searches/:id',
    putApiV2SavedSearchesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/saved_searches/:id',
    deleteApiV2SavedSearchesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/search',
    getApiV2SearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/search/count',
    getApiV2SearchCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/search/export',
    getApiV2SearchExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/security_settings',
    getApiV2SecuritySettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/sessions',
    getApiV2SessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/sharing_agreements',
    getApiV2SharingAgreementsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/sharing_agreements',
    postApiV2SharingAgreementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    getApiV2SharingAgreementsSharingAgreementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    putApiV2SharingAgreementsSharingAgreementIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/sharing_agreements/:sharing_agreement_id',
    deleteApiV2SharingAgreementsSharingAgreementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/skips',
    getApiV2SkipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/skips',
    postApiV2SkipsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/slas/policies',
    getApiV2SlasPoliciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/slas/policies',
    postApiV2SlasPoliciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/slas/policies/:sla_policy_id',
    getApiV2SlasPoliciesSlaPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/slas/policies/:sla_policy_id',
    putApiV2SlasPoliciesSlaPolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/slas/policies/:sla_policy_id',
    deleteApiV2SlasPoliciesSlaPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/slas/policies/definitions',
    getApiV2SlasPoliciesDefinitionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/slas/policies/reorder',
    putApiV2SlasPoliciesReorderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/suspended_tickets',
    getApiV2SuspendedTicketsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/suspended_tickets/:id',
    getApiV2SuspendedTicketsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/suspended_tickets/:id',
    deleteApiV2SuspendedTicketsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/suspended_tickets/:id/recover',
    putApiV2SuspendedTicketsIdRecoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/suspended_tickets/attachments',
    postApiV2SuspendedTicketsAttachmentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/suspended_tickets/bulk_recover',
    putApiV2SuspendedTicketsBulkRecoverHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/suspended_tickets/destroy_many',
    deleteApiV2SuspendedTicketsDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/suspended_tickets/export',
    postApiV2SuspendedTicketsExportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/suspended_tickets/recover_many',
    putApiV2SuspendedTicketsRecoverManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tags',
    getApiV2TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tags/count',
    getApiV2TagsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/target_failures',
    getApiV2TargetFailuresHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/target_failures/:target_failure_id',
    getApiV2TargetFailuresTargetFailureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/targets',
    getApiV2TargetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/targets',
    postApiV2TargetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/targets/:target_id',
    getApiV2TargetsTargetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/targets/:target_id',
    putApiV2TargetsTargetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/targets/:target_id',
    deleteApiV2TargetsTargetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/task_list_templates',
    getApiV2TaskListTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/task_list_templates',
    postApiV2TaskListTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/task_list_templates/:task_list_template_id',
    getApiV2TaskListTemplatesTaskListTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/task_list_templates/:task_list_template_id',
    putApiV2TaskListTemplatesTaskListTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/task_list_templates/:task_list_template_id',
    deleteApiV2TaskListTemplatesTaskListTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/task_list_templates/:task_list_template_id/tasks',
    getApiV2TaskListTemplatesTaskListTemplateIdTasksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/task_lists/:task_list_id',
    getApiV2TaskListsTaskListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/task_lists/:task_list_id',
    putApiV2TaskListsTaskListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/task_lists/:task_list_id',
    deleteApiV2TaskListsTaskListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items',
    getApiV2TaskListsTaskListIdTaskItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/task_lists/:task_list_id/task_items',
    postApiV2TaskListsTaskListIdTaskItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    getApiV2TaskListsTaskListIdTaskItemsTaskItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    putApiV2TaskListsTaskListIdTaskItemsTaskItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/task_lists/:task_list_id/task_items/:task_item_id',
    deleteApiV2TaskListsTaskListIdTaskItemsTaskItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_audits',
    getApiV2TicketAuditsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_content_pins',
    getApiV2TicketContentPinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/ticket_content_pins',
    postApiV2TicketContentPinsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/ticket_content_pins/:content_pin_id',
    deleteApiV2TicketContentPinsContentPinIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_fields',
    getApiV2TicketFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/ticket_fields',
    postApiV2TicketFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id',
    getApiV2TicketFieldsTicketFieldIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ticket_fields/:ticket_field_id',
    putApiV2TicketFieldsTicketFieldIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id',
    deleteApiV2TicketFieldsTicketFieldIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    getApiV2TicketFieldsTicketFieldIdOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/ticket_fields/:ticket_field_id/options',
    postApiV2TicketFieldsTicketFieldIdOptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    getApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    deleteApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/ticket_fields/count',
    getApiV2TicketFieldsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ticket_fields/reorder',
    putApiV2TicketFieldsReorderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_fields/show_many',
    getApiV2TicketFieldsShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_form_statuses',
    getApiV2TicketFormStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_form_statuses/show_many',
    getApiV2TicketFormStatusesShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_forms',
    getApiV2TicketFormsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/ticket_forms',
    postApiV2TicketFormsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_forms/:ticket_form_id',
    getApiV2TicketFormsTicketFormIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id',
    putApiV2TicketFormsTicketFormIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id',
    deleteApiV2TicketFormsTicketFormIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/clone',
    postApiV2TicketFormsTicketFormIdCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    getApiV2TicketFormsTicketFormIdTicketFormStatusesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    putApiV2TicketFormsTicketFormIdTicketFormStatusesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    postApiV2TicketFormsTicketFormIdTicketFormStatusesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses',
    deleteApiV2TicketFormsTicketFormIdTicketFormStatusesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    putApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    deleteApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/ticket_forms/reorder',
    putApiV2TicketFormsReorderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_forms/show_many',
    getApiV2TicketFormsShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_metrics',
    getApiV2TicketMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ticket_metrics/:ticket_metric_id',
    getApiV2TicketMetricsTicketMetricIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets',
    getApiV2TicketsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/tickets',
    postApiV2TicketsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id',
    getApiV2TicketsTicketIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/tickets/:ticket_id',
    putApiV2TicketsTicketIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/tickets/:ticket_id',
    deleteApiV2TicketsTicketIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits',
    getApiV2TicketsTicketIdAuditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id',
    getApiV2TicketsTicketIdAuditsTicketAuditIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/tickets/:ticket_id/audits/:ticket_audit_id/make_private',
    putApiV2TicketsTicketIdAuditsTicketAuditIdMakePrivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/audits/count',
    getApiV2TicketsTicketIdAuditsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/collaborators',
    getApiV2TicketsTicketIdCollaboratorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments',
    getApiV2TicketsTicketIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:comment_id/attachments/:attachment_id/redact',
    putApiV2TicketsTicketIdCommentsCommentIdAttachmentsAttachmentIdRedactHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/make_private',
    putApiV2TicketsTicketIdCommentsTicketCommentIdMakePrivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/redact',
    putApiV2TicketsTicketIdCommentsTicketCommentIdRedactHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/comments/count',
    getApiV2TicketsTicketIdCommentsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/conversation_log',
    getApiV2TicketsTicketIdConversationLogHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/email_ccs',
    getApiV2TicketsTicketIdEmailCcsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/followers',
    getApiV2TicketsTicketIdFollowersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/group_slas/policy_metrics',
    getApiV2TicketsTicketIdGroupSlasPolicyMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/incidents',
    getApiV2TicketsTicketIdIncidentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/macros/:macro_id/apply',
    getApiV2TicketsTicketIdMacrosMacroIdApplyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/tickets/:ticket_id/mark_as_spam',
    putApiV2TicketsTicketIdMarkAsSpamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/tickets/:ticket_id/merge',
    postApiV2TicketsTicketIdMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/metric_events',
    getApiV2TicketsTicketIdMetricEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/metrics',
    getApiV2TicketsTicketIdMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/parent_ticket_tasks',
    getApiV2TicketsTicketIdParentTicketTasksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/related',
    getApiV2TicketsTicketIdRelatedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/tickets/:ticket_id/satisfaction_rating',
    postApiV2TicketsTicketIdSatisfactionRatingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/skips',
    getApiV2TicketsTicketIdSkipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/slas/policy_metrics',
    getApiV2TicketsTicketIdSlasPolicyMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/tags',
    getApiV2TicketsTicketIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/tickets/:ticket_id/tags',
    putApiV2TicketsTicketIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/tickets/:ticket_id/tags',
    postApiV2TicketsTicketIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/tickets/:ticket_id/tags',
    deleteApiV2TicketsTicketIdTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/subticket',
    postApiV2TicketsTicketIdTaskItemsTaskItemIdSubticketHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    getApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    postApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links/:task_object_link_id',
    deleteApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksTaskObjectLinkIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/tickets/:ticket_id/task_lists',
    getApiV2TicketsTicketIdTaskListsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/tickets/:ticket_id/task_lists',
    postApiV2TicketsTicketIdTaskListsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/autocomplete',
    getApiV2TicketsAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/count',
    getApiV2TicketsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/tickets/create_many',
    postApiV2TicketsCreateManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/tickets/destroy_many',
    deleteApiV2TicketsDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/tickets/mark_many_as_spam',
    putApiV2TicketsMarkManyAsSpamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/messaging/conversations/:conversation_id/ticket',
    getApiV2TicketsMessagingConversationsConversationIdTicketHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/recent',
    getApiV2TicketsRecentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/tickets/show_many',
    getApiV2TicketsShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/tickets/update_many',
    putApiV2TicketsUpdateManyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/trigger_categories',
    getApiV2TriggerCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/trigger_categories',
    postApiV2TriggerCategoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/trigger_categories/:trigger_category_id',
    getApiV2TriggerCategoriesTriggerCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/trigger_categories/:trigger_category_id',
    deleteApiV2TriggerCategoriesTriggerCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v2/trigger_categories/:trigger_category_id',
    patchApiV2TriggerCategoriesTriggerCategoryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/trigger_categories/jobs',
    postApiV2TriggerCategoriesJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/triggers',
    getApiV2TriggersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/triggers',
    postApiV2TriggersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/triggers/:trigger_id',
    getApiV2TriggersTriggerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/triggers/:trigger_id',
    putApiV2TriggersTriggerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/triggers/:trigger_id',
    deleteApiV2TriggersTriggerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions',
    getApiV2TriggersTriggerIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/triggers/:trigger_id/revisions/:trigger_revision_id',
    getApiV2TriggersTriggerIdRevisionsTriggerRevisionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/triggers/active',
    getApiV2TriggersActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/triggers/definitions',
    getApiV2TriggersDefinitionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/triggers/destroy_many',
    deleteApiV2TriggersDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/triggers/limits',
    getApiV2TriggersLimitsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/triggers/reorder',
    putApiV2TriggersReorderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/triggers/search',
    getApiV2TriggersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/triggers/update_many',
    putApiV2TriggersUpdateManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/triggers/validate',
    postApiV2TriggersValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/uploads',
    postApiV2UploadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/uploads/:token',
    deleteApiV2UploadsTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/user_fields',
    getApiV2UserFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/user_fields',
    postApiV2UserFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/user_fields/:user_field_id',
    getApiV2UserFieldsUserFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/user_fields/:user_field_id',
    putApiV2UserFieldsUserFieldIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/user_fields/:user_field_id',
    deleteApiV2UserFieldsUserFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options',
    getApiV2UserFieldsUserFieldIdOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/user_fields/:user_field_id/options',
    postApiV2UserFieldsUserFieldIdOptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    getApiV2UserFieldsUserFieldIdOptionsUserFieldOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/user_fields/:user_field_id/options/:user_field_option_id',
    deleteApiV2UserFieldsUserFieldIdOptionsUserFieldOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/user_fields/reorder',
    putApiV2UserFieldsReorderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/user_fields/show_many',
    getApiV2UserFieldsShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users',
    getApiV2UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users',
    postApiV2UsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id',
    getApiV2UsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/:user_id',
    putApiV2UsersUserIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/:user_id',
    deleteApiV2UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/brand_agents',
    getApiV2UsersUserIdBrandAgentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/brand_agents/:brand_agent_id',
    getApiV2UsersUserIdBrandAgentsBrandAgentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/:user_id/clone',
    postApiV2UsersUserIdCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/compliance_deletion_statuses',
    getApiV2UsersUserIdComplianceDeletionStatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/entitlements/full',
    getApiV2UsersUserIdEntitlementsFullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/group_memberships',
    getApiV2UsersUserIdGroupMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/:user_id/group_memberships',
    postApiV2UsersUserIdGroupMembershipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    getApiV2UsersUserIdGroupMembershipsGroupMembershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id',
    deleteApiV2UsersUserIdGroupMembershipsGroupMembershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id/make_default',
    putApiV2UsersUserIdGroupMembershipsGroupMembershipIdMakeDefaultHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/users/:user_id/groups',
    getApiV2UsersUserIdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/groups/count',
    getApiV2UsersUserIdGroupsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/identities',
    getApiV2UsersUserIdIdentitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/:user_id/identities',
    postApiV2UsersUserIdIdentitiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    getApiV2UsersUserIdIdentitiesUserIdentityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    putApiV2UsersUserIdIdentitiesUserIdentityIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/:user_id/identities/:user_identity_id',
    deleteApiV2UsersUserIdIdentitiesUserIdentityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/make_primary',
    putApiV2UsersUserIdIdentitiesUserIdentityIdMakePrimaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/request_verification',
    putApiV2UsersUserIdIdentitiesUserIdentityIdRequestVerificationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/verify',
    putApiV2UsersUserIdIdentitiesUserIdentityIdVerifyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/:user_id/merge',
    putApiV2UsersUserIdMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/:user_id/move_references',
    postApiV2UsersUserIdMoveReferencesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/organization_memberships',
    getApiV2UsersUserIdOrganizationMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/:user_id/organization_memberships',
    postApiV2UsersUserIdOrganizationMembershipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    getApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    deleteApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id/make_default',
    putApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdMakeDefaultHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v2/users/:user_id/organization_subscriptions',
    getApiV2UsersUserIdOrganizationSubscriptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/organizations',
    getApiV2UsersUserIdOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/:user_id/organizations/:organization_id',
    deleteApiV2UsersUserIdOrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/:user_id/organizations/:organization_id/make_default',
    putApiV2UsersUserIdOrganizationsOrganizationIdMakeDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/organizations/count',
    getApiV2UsersUserIdOrganizationsCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/:user_id/password',
    putApiV2UsersUserIdPasswordHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/:user_id/password',
    postApiV2UsersUserIdPasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/password/requirements',
    getApiV2UsersUserIdPasswordRequirementsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/related',
    getApiV2UsersUserIdRelatedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/requests',
    getApiV2UsersUserIdRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/sessions',
    getApiV2UsersUserIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/:user_id/sessions',
    deleteApiV2UsersUserIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/sessions/:session_id',
    getApiV2UsersUserIdSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/:user_id/sessions/:session_id',
    deleteApiV2UsersUserIdSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/skips',
    getApiV2UsersUserIdSkipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/suspension',
    getApiV2UsersUserIdSuspensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/:user_id/suspension',
    putApiV2UsersUserIdSuspensionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/:user_id/suspension',
    postApiV2UsersUserIdSuspensionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/:user_id/suspension',
    deleteApiV2UsersUserIdSuspensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/tags',
    getApiV2UsersUserIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/:user_id/tags',
    putApiV2UsersUserIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/:user_id/tags',
    postApiV2UsersUserIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/:user_id/tags',
    deleteApiV2UsersUserIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned',
    getApiV2UsersUserIdTicketsAssignedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/tickets/assigned/count',
    getApiV2UsersUserIdTicketsAssignedCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd',
    getApiV2UsersUserIdTicketsCcdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/tickets/ccd/count',
    getApiV2UsersUserIdTicketsCcdCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/tickets/followed',
    getApiV2UsersUserIdTicketsFollowedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/:user_id/tickets/requested',
    getApiV2UsersUserIdTicketsRequestedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/autocomplete',
    getApiV2UsersAutocompleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/autocomplete',
    postApiV2UsersAutocompleteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/count',
    getApiV2UsersCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/create_many',
    postApiV2UsersCreateManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/create_or_update',
    postApiV2UsersCreateOrUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/create_or_update_many',
    postApiV2UsersCreateOrUpdateManyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/destroy_many',
    deleteApiV2UsersDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/logout_many',
    postApiV2UsersLogoutManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/me',
    getApiV2UsersMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/users/me/logout',
    deleteApiV2UsersMeLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/me/oauth/clients',
    getApiV2UsersMeOauthClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/me/session',
    getApiV2UsersMeSessionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/me/session/renew',
    getApiV2UsersMeSessionRenewHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/me/settings',
    getApiV2UsersMeSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/me/settings',
    putApiV2UsersMeSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/users/request_create',
    postApiV2UsersRequestCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/search',
    getApiV2UsersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/users/show_many',
    getApiV2UsersShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/users/update_many',
    putApiV2UsersUpdateManyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views',
    getApiV2ViewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/views',
    postApiV2ViewsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/:view_id',
    getApiV2ViewsViewIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/views/:view_id',
    putApiV2ViewsViewIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/views/:view_id',
    deleteApiV2ViewsViewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/:view_id/count',
    getApiV2ViewsViewIdCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/:view_id/execute',
    getApiV2ViewsViewIdExecuteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/:view_id/export',
    getApiV2ViewsViewIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/:view_id/tickets',
    getApiV2ViewsViewIdTicketsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/active',
    getApiV2ViewsActiveHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/compact',
    getApiV2ViewsCompactHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/count',
    getApiV2ViewsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/count_many',
    getApiV2ViewsCountManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/definitions',
    getApiV2ViewsDefinitionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/views/destroy_many',
    deleteApiV2ViewsDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/views/preview',
    postApiV2ViewsPreviewHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/views/preview/count',
    postApiV2ViewsPreviewCountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/search',
    getApiV2ViewsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/views/show_many',
    getApiV2ViewsShowManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/views/update_many',
    putApiV2ViewsUpdateManyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/workspaces',
    getApiV2WorkspacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v2/workspaces',
    postApiV2WorkspacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/workspaces/:workspace_id',
    getApiV2WorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/workspaces/:workspace_id',
    putApiV2WorkspacesWorkspaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/workspaces/:workspace_id',
    deleteApiV2WorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v2/workspaces/destroy_many',
    deleteApiV2WorkspacesDestroyManyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v2/workspaces/reorder',
    putApiV2WorkspacesReorderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
