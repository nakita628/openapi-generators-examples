import { Elysia, t } from 'elysia'
import {
  AccessRuleSchema,
  AccessRuleConditionSchema,
  AccessRuleCreateRequestSchema,
  AccessRuleDefinitionsResponseSchema,
  AccessRuleFieldDefinitionSchema,
  AccessRuleResponseSchema,
  AccessRuleUpdateRequestSchema,
  AccessRulesResponseSchema,
  AccountSettingsActiveFeaturesInputSchema,
  AccountSettingsActiveFeaturesObjectSchema,
  AccountSettingsAgentObjectSchema,
  AccountSettingsAgentsInputSchema,
  AccountSettingsAiInputSchema,
  AccountSettingsApiInputSchema,
  AccountSettingsApiObjectSchema,
  AccountSettingsApprovalsInputSchema,
  AccountSettingsAppsObjectSchema,
  AccountSettingsAutomaticAnswersInputSchema,
  AccountSettingsBillingObjectSchema,
  AccountSettingsBrandingInputSchema,
  AccountSettingsBrandingObjectSchema,
  AccountSettingsBrandsInputSchema,
  AccountSettingsBrandsObjectSchema,
  AccountSettingsCdnObjectSchema,
  AccountSettingsChatObjectSchema,
  AccountSettingsCrossSellInputSchema,
  AccountSettingsCrossSellObjectSchema,
  AccountSettingsDeviceMetadataInputSchema,
  AccountSettingsDeviceObjectSchema,
  AccountSettingsEmailInputSchema,
  AccountSettingsEmailObjectSchema,
  AccountSettingsGoogleAppsInputSchema,
  AccountSettingsGoogleAppsObjectSchema,
  AccountSettingsGroupObjectSchema,
  AccountSettingsGroupsInputSchema,
  AccountSettingsItAssetManagementInputSchema,
  AccountSettingsKnowledgeInputSchema,
  AccountSettingsKnowledgeObjectSchema,
  AccountSettingsLimitsObjectSchema,
  AccountSettingsLocalizationInputSchema,
  AccountSettingsLocalizationObjectSchema,
  AccountSettingsLotusObjectSchema,
  AccountSettingsMessageInactivityObjectSchema,
  AccountSettingsMessagingInactivityInputSchema,
  AccountSettingsMessagingInputSchema,
  AccountSettingsMessagingRoutingInputSchema,
  AccountSettingsMetricsObjectSchema,
  AccountSettingsNotificationsInputSchema,
  AccountSettingsObjectSchema,
  AccountSettingsOnboardingInputSchema,
  AccountSettingsOnboardingObjectSchema,
  AccountSettingsQaInputSchema,
  AccountSettingsRealtimeInsightsInputSchema,
  AccountSettingsResponseSchema,
  AccountSettingsRoutingInputSchema,
  AccountSettingsRoutingObjectSchema,
  AccountSettingsRuleInputSchema,
  AccountSettingsRuleObjectSchema,
  AccountSettingsSandboxInputSchema,
  AccountSettingsSideConversationsInputSchema,
  AccountSettingsSideConversationsObjectSchema,
  AccountSettingsStatisticsObjectSchema,
  AccountSettingsSurveysInputSchema,
  AccountSettingsTicketFormInputSchema,
  AccountSettingsTicketFormObjectSchema,
  AccountSettingsTicketObjectSchema,
  AccountSettingsTicketsInputSchema,
  AccountSettingsTwitterObjectSchema,
  AccountSettingsUpdateInputSchema,
  AccountSettingsUpdateRequestSchema,
  AccountSettingsUserInputSchema,
  AccountSettingsUserObjectSchema,
  AccountSettingsVoiceObjectSchema,
  ActionObjectSchema,
  ActivitiesCountResponseSchema,
  ActivitiesResponseSchema,
  ActivityObjectSchema,
  ActivityResponseSchema,
  AdHocUserMigrationResponseSchema,
  ApiTokenErrorResponseSchema,
  ApiTokenObjectSchema,
  ApiTokenResponseSchema,
  ApiTokenValidationErrorResponseSchema,
  ApiTokensResponseSchema,
  ApprovalClarificationFlowMessagesShowResponseSchema,
  ApprovalRequestCreateRequestSchema,
  ApprovalRequestCreateResponseSchema,
  ApprovalRequestErrorSchema,
  ApprovalRequestErrorsSchema,
  ApprovalRequestObjectSchema,
  ApprovalRequestShowResponseSchema,
  ApprovalRequestsListResponseSchema,
  ApprovalWorkflowInstanceWithdrawResponseSchema,
  AttachmentBaseObjectSchema,
  AttachmentObjectSchema,
  AttachmentResponseSchema,
  AttachmentThumbnailsSchema,
  AttachmentUpdateInputSchema,
  AttachmentUpdateRequestSchema,
  AttachmentUploadResponseSchema,
  AuditLogObjectSchema,
  AuditLogResponseSchema,
  AuditLogsResponseSchema,
  AuditObjectSchema,
  AuthorObjectSchema,
  AutomationActionInputSchema,
  AutomationBulkUpdateItemSchema,
  AutomationInputSchema,
  AutomationObjectSchema,
  AutomationRequestSchema,
  AutomationResponseSchema,
  AutomationUpdateInputSchema,
  AutomationUpdateRequestSchema,
  AutomationsResponseSchema,
  AutomationsUpdateManyRequestSchema,
  AvailableAgentsResponseSchema,
  BatchErrorItemSchema,
  BatchJobRequestSchema,
  BatchJobResponseSchema,
  BookmarkCreateRequestSchema,
  BookmarkInputSchema,
  BookmarkObjectSchema,
  BookmarkResponseSchema,
  BookmarksResponseSchema,
  BrandAgentCreateRequestSchema,
  BrandAgentObjectSchema,
  BrandAgentResponseSchema,
  BrandAgentsResponseSchema,
  BrandCreateRequestSchema,
  BrandObjectSchema,
  BrandPermissionsObjectSchema,
  BrandResponseSchema,
  BrandUpdateRequestSchema,
  BrandUserMigrationSchema,
  BrandUserMigrationBatchRequestSchema,
  BrandUserMigrationCreateRequestSchema,
  BrandUserMigrationDirectionSchema,
  BrandUserMigrationErrorResponseSchema,
  BrandUserMigrationInconsistenciesResponseSchema,
  BrandUserMigrationJobResultSchema,
  BrandUserMigrationPlaceholderUserSchema,
  BrandUserMigrationPreviewSchema,
  BrandUserMigrationPreviewJobResultSchema,
  BrandUserMigrationPreviewResponseSchema,
  BrandUserMigrationResponseSchema,
  BrandUserMigrationResultResponseSchema,
  BrandUserMigrationScopeSchema,
  BrandUserMigrationUserSchema,
  BrandUserMigrationUsersResponseSchema,
  BrandUserMigrationValidationResultSchema,
  BrandUserMigrationsResponseSchema,
  BrandsResponseSchema,
  BulkCreateGroupMembershipsRequestSchema,
  BulkSkillBasedRoutingAttributeValueJobSchema,
  BulkSkillBasedRoutingAttributeValuesRequestSchema,
  BulkUpdateDefaultCustomStatusRequestSchema,
  BulkUpdateDefaultCustomStatusResponseSchema,
  ChannelFrameworkPushResultsResponseSchema,
  ChannelFrameworkResultObjectSchema,
  ChannelFrameworkResultStatusObjectSchema,
  CloneTicketFormRequestSchema,
  CollaboratorObjectSchema,
  ComplianceDeletionStatusObjectSchema,
  ComplianceDeletionStatusesResponseSchema,
  ConditionObjectSchema,
  ConditionsObjectSchema,
  ConversationLogObjectSchema,
  ConversationLogResponseSchema,
  CountOrganizationObjectSchema,
  CountOrganizationResponseSchema,
  CountResponseSchema,
  CountryObjectSchema,
  CreateApiTokenRequestSchema,
  CreateGroupMembershipRequestSchema,
  CreateGroupRequestSchema,
  CreateManyOrganizationsRequestSchema,
  CreateOrUpdateOrganizationRequestSchema,
  CreateOrganizationRequestSchema,
  CreateResourceResultSchema,
  CreateUserGroupMembershipRequestSchema,
  CurrentUserResponseSchema,
  CursorBasedExportIncrementalTicketsResponseSchema,
  CursorBasedExportIncrementalUsersResponseSchema,
  CursorPaginationMetaSchema,
  CustomFieldObjectSchema,
  CustomFieldOptionObjectSchema,
  CustomFieldOptionResponseSchema,
  CustomFieldOptionsResponseSchema,
  CustomObjectSchema,
  CustomObjectCreateInputSchema,
  CustomObjectFieldSchema,
  CustomObjectFieldFilterConditionInputSchema,
  CustomObjectFieldOptionInputSchema,
  CustomObjectFieldPropertiesObjectSchema,
  CustomObjectFieldRelationshipFilterInputSchema,
  CustomObjectFieldResponseSchema,
  CustomObjectFieldUpdateInputSchema,
  CustomObjectFieldsCreateRequestSchema,
  CustomObjectFieldsReorderRequestSchema,
  CustomObjectFieldsResponseSchema,
  CustomObjectFieldsUpdateRequestSchema,
  CustomObjectLimitsResponseSchema,
  CustomObjectRecordSchema,
  CustomObjectRecordAttachmentSchema,
  CustomObjectRecordAttachmentResponseSchema,
  CustomObjectRecordAttachmentUpdateRequestSchema,
  CustomObjectRecordAttachmentsResponseSchema,
  CustomObjectRecordFilterExpressionSchema,
  CustomObjectRecordFilterExpressionLevel1Schema,
  CustomObjectRecordFilterExpressionLevel2Schema,
  CustomObjectRecordFilterExpressionLevel3Schema,
  CustomObjectRecordFilterExpressionLevel4Schema,
  CustomObjectRecordFilterExpressionLevel5Schema,
  CustomObjectRecordFilteredSearchConditionSchema,
  CustomObjectRecordResponseSchema,
  CustomObjectRecordUpdateInputSchema,
  CustomObjectRecordsBulkCreateRequestSchema,
  CustomObjectRecordsCreateRequestSchema,
  CustomObjectRecordsFilteredSearchRequestBasicSchema,
  CustomObjectRecordsFilteredSearchRequestComplexSchema,
  CustomObjectRecordsJobsResponseSchema,
  CustomObjectRecordsResponseSchema,
  CustomObjectRecordsUpdateRequestSchema,
  CustomObjectRecordsUpsertRequestSchema,
  CustomObjectResponseSchema,
  CustomObjectUpdateInputSchema,
  CustomObjectsCreateRequestSchema,
  CustomObjectsResponseSchema,
  CustomObjectsUpdateRequestSchema,
  CustomRoleConfigurationObjectSchema,
  CustomRoleObjectSchema,
  CustomRoleResponseSchema,
  CustomRolesResponseSchema,
  CustomStatusCreateInputSchema,
  CustomStatusCreateRequestSchema,
  CustomStatusObjectSchema,
  CustomStatusResponseSchema,
  CustomStatusUpdateInputSchema,
  CustomStatusUpdateRequestSchema,
  CustomStatusesResponseSchema,
  DefinitionsResponseSchema,
  DeletedUserObjectSchema,
  DeletedUserResponseSchema,
  DeletedUsersResponseSchema,
  DeletionScheduleSchema,
  DynamicContentInputSchema,
  DynamicContentItemVariantInputSchema,
  DynamicContentObjectSchema,
  DynamicContentRequestSchema,
  DynamicContentResponseSchema,
  DynamicContentUpdateInputSchema,
  DynamicContentUpdateRequestSchema,
  DynamicContentVariantBulkUpdateItemSchema,
  DynamicContentVariantInputSchema,
  DynamicContentVariantObjectSchema,
  DynamicContentVariantRequestSchema,
  DynamicContentVariantResponseSchema,
  DynamicContentVariantUpdateInputSchema,
  DynamicContentVariantUpdateRequestSchema,
  DynamicContentVariantsCreateManyRequestSchema,
  DynamicContentVariantsResponseSchema,
  DynamicContentVariantsUpdateManyRequestSchema,
  DynamicContentsResponseSchema,
  EmailCCObjectSchema,
  EmailNotificationObjectSchema,
  EmailNotificationResponseSchema,
  EmailNotificationsResponseSchema,
  EmailSettingsResponseSchema,
  EndUserIdentityCreateInputSchema,
  EndUserIdentityCreateRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  ExportIncrementalOrganizationsResponseSchema,
  ExportIncrementalTicketEventsResponseSchema,
  FailedResultSchema,
  FollowerObjectSchema,
  GlobalClientObjectSchema,
  GlobalClientResponseSchema,
  GlobalClientTokenSummaryObjectSchema,
  GlobalClientsResponseSchema,
  GlobalClientsTokenSummaryResponseSchema,
  GroupMembershipObjectSchema,
  GroupMembershipResponseSchema,
  GroupMembershipsResponseSchema,
  GroupObjectSchema,
  GroupResponseSchema,
  GroupSLAPoliciesResponseSchema,
  GroupSLAPolicyFilterConditionInputSchema,
  GroupSLAPolicyFilterConditionObjectSchema,
  GroupSLAPolicyFilterDefinitionResponseSchema,
  GroupSLAPolicyFilterInputSchema,
  GroupSLAPolicyFilterObjectSchema,
  GroupSLAPolicyInputSchema,
  GroupSLAPolicyMetricInputSchema,
  GroupSLAPolicyMetricObjectSchema,
  GroupSLAPolicyObjectSchema,
  GroupSLAPolicyReorderRequestSchema,
  GroupSLAPolicyRequestSchema,
  GroupSLAPolicyResponseSchema,
  GroupSLAPolicyUpdateInputSchema,
  GroupSLAPolicyUpdateRequestSchema,
  GroupsCountObjectSchema,
  GroupsResponseSchema,
  HostMappingObjectSchema,
  IncrementalCustomObjectRecordsResponseSchema,
  IncrementalSkillBasedRoutingSchema,
  IncrementalSkillBasedRoutingAttributeSchema,
  IncrementalSkillBasedRoutingAttributeValueSchema,
  IncrementalSkillBasedRoutingInstanceValueSchema,
  ItamAssetSchema,
  ItamAssetBulkJobRequestSchema,
  ItamAssetBulkJobResponseSchema,
  ItamAssetCreateRequestSchema,
  ItamAssetFieldSchema,
  ItamAssetFieldGlobalCreateRequestSchema,
  ItamAssetFieldGlobalUpdateRequestSchema,
  ItamAssetFieldResponseSchema,
  ItamAssetFieldsResponseSchema,
  ItamAssetFilteredSearchConditionSchema,
  ItamAssetFilteredSearchRequestBasicSchema,
  ItamAssetFilteredSearchRequestComplexSchema,
  ItamAssetLocationSchema,
  ItamAssetLocationCreateRequestSchema,
  ItamAssetLocationResponseSchema,
  ItamAssetLocationUpdateRequestSchema,
  ItamAssetLocationsResponseSchema,
  ItamAssetResponseSchema,
  ItamAssetStatusSchema,
  ItamAssetStatusCreateRequestSchema,
  ItamAssetStatusResponseSchema,
  ItamAssetStatusUpdateRequestSchema,
  ItamAssetStatusesResponseSchema,
  ItamAssetTypeSchema,
  ItamAssetTypeCreateRequestSchema,
  ItamAssetTypeFieldsResponseSchema,
  ItamAssetTypeResponseSchema,
  ItamAssetTypeUpdateRequestSchema,
  ItamAssetTypesResponseSchema,
  ItamAssetUpdateRequestSchema,
  ItamAssetsResponseSchema,
  ItamRecordInvalidErrorSchema,
  JobStatusObjectSchema,
  JobStatusResponseSchema,
  JobStatusResultObjectSchema,
  JobStatusesResponseSchema,
  ListDeletedTicketsResponseSchema,
  ListTicketCollaboratorsResponseSchema,
  ListTicketEmailCCsResponseSchema,
  ListTicketFollowersResponseSchema,
  ListTicketIncidentsResponseSchema,
  ListTicketProblemsResponseSchema,
  LocaleObjectSchema,
  LocaleResponseSchema,
  LocalesResponseSchema,
  MacroApplyTicketResponseSchema,
  MacroAttachmentObjectSchema,
  MacroAttachmentResponseSchema,
  MacroAttachmentsResponseSchema,
  MacroCategoriesResponseSchema,
  MacroCommonObjectSchema,
  MacroInputSchema,
  MacroObjectSchema,
  MacroResponseSchema,
  MacroUpdateManyInputSchema,
  MacrosResponseSchema,
  ManySkillBasedRoutingAttributeValuesSchema,
  ManySkillBasedRoutingAttributeValuesResponseSchema,
  MostUsedMacroObjectSchema,
  MostUsedMacrosResponseSchema,
  OAuthClientObjectSchema,
  OAuthClientsResponseSchema,
  OAuthTokenResponseSchema,
  OAuthTokensDeleteManyRequestSchema,
  OAuthTokensResponseSchema,
  OauthClientResponseSchema,
  OauthTokenObjectSchema,
  ObjectTriggerActionDefinitionObjectSchema,
  ObjectTriggerBulkUpdateItemSchema,
  ObjectTriggerBulkUpdateRequestSchema,
  ObjectTriggerConditionDefinitionObjectAllSchema,
  ObjectTriggerConditionDefinitionObjectAnySchema,
  ObjectTriggerDefinitionObjectSchema,
  ObjectTriggerDefinitionResponseSchema,
  ObjectTriggerObjectSchema,
  ObjectTriggerRequestSchema,
  ObjectTriggerResponseSchema,
  ObjectTriggerUpdateObjectSchema,
  ObjectTriggerUpdateRequestSchema,
  ObjectTriggersResponseSchema,
  OffsetPaginationObjectSchema,
  OrganizationBatchUpdateItemInputSchema,
  OrganizationBatchUpdateRequestSchema,
  OrganizationBulkUpdateInputSchema,
  OrganizationBulkUpdateRequestSchema,
  OrganizationCreateInputSchema,
  OrganizationCreateOrUpdateInputSchema,
  OrganizationFieldInputSchema,
  OrganizationFieldObjectSchema,
  OrganizationFieldOptionInputSchema,
  OrganizationFieldOptionUpdateInputSchema,
  OrganizationFieldRelationshipFilterConditionSchema,
  OrganizationFieldRequestSchema,
  OrganizationFieldResponseSchema,
  OrganizationFieldUpdateInputSchema,
  OrganizationFieldUpdateRequestSchema,
  OrganizationFieldsReorderRequestSchema,
  OrganizationFieldsResponseSchema,
  OrganizationMembershipCreateManyItemInputSchema,
  OrganizationMembershipCreateManyRequestSchema,
  OrganizationMembershipInputSchema,
  OrganizationMembershipObjectSchema,
  OrganizationMembershipRequestSchema,
  OrganizationMembershipResponseSchema,
  OrganizationMembershipsResponseSchema,
  OrganizationMergeListResponseSchema,
  OrganizationMergeRequestSchema,
  OrganizationMergeResponseSchema,
  OrganizationMetadataObjectSchema,
  OrganizationObjectSchema,
  OrganizationResponseSchema,
  OrganizationSubscriptionCreateRequestSchema,
  OrganizationSubscriptionInputSchema,
  OrganizationSubscriptionObjectSchema,
  OrganizationSubscriptionResponseSchema,
  OrganizationSubscriptionsResponseSchema,
  OrganizationUpdateInputSchema,
  OrganizationsRelatedResponseSchema,
  OrganizationsResponseSchema,
  PaginationSchema,
  ParentTicketTaskItemObjectSchema,
  ParentTicketTaskReferenceObjectSchema,
  ParentTicketTasksResponseSchema,
  PermissionActionSchema,
  PermissionPoliciesResponseSchema,
  PermissionPolicySchema,
  PermissionPolicyResponseSchema,
  PermissionPolicyUpdateRequestSchema,
  PushNotificationDevicesInputSchema,
  PushNotificationDevicesRequestSchema,
  QueueConditionInputSchema,
  QueueDefinitionInputSchema,
  QueueInputSchema,
  QueueObjectSchema,
  QueueRequestSchema,
  QueueResponseSchema,
  QueueSubqueueInputSchema,
  QueueUpdateInputSchema,
  QueueUpdateRequestSchema,
  QueuesReorderRequestSchema,
  QueuesResponseSchema,
  RecipientObjectSchema,
  RecoverSuspendedTicketResponseSchema,
  RecoverSuspendedTicketsResponseSchema,
  RelationshipFilterDefinitionSchema,
  RelationshipFilterDefinitionResponseSchema,
  RemoteAuthenticationObjectSchema,
  RemoteAuthenticationsResponseSchema,
  RenewSessionResponseSchema,
  ReorderTicketFormsRequestSchema,
  RequestCommentInputSchema,
  RequestCreateRequestSchema,
  RequestEmailCCInputSchema,
  RequestInputSchema,
  RequestObjectSchema,
  RequestResponseSchema,
  RequestUpdateInputSchema,
  RequestUpdateRequestSchema,
  RequestViaInputSchema,
  RequestsResponseSchema,
  ResourceCollectionObjectSchema,
  ResourceCollectionResponseSchema,
  ResourceCollectionsResponseSchema,
  ReverseLookupResponseSchema,
  RoleAuthenticationObjectSchema,
  SLAPoliciesReorderRequestSchema,
  SLAPoliciesResponseSchema,
  SLAPolicyFilterConditionInputSchema,
  SLAPolicyFilterConditionObjectSchema,
  SLAPolicyFilterDefinitionResponseSchema,
  SLAPolicyFilterInputSchema,
  SLAPolicyFilterObjectSchema,
  SLAPolicyInputSchema,
  SLAPolicyMetricInputSchema,
  SLAPolicyMetricObjectSchema,
  SLAPolicyMetricSettingsInputSchema,
  SLAPolicyObjectSchema,
  SLAPolicyRequestSchema,
  SLAPolicyResponseSchema,
  SLAPolicyTriggerInputSchema,
  SLAPolicyUpdateInputSchema,
  SLAPolicyUpdateRequestSchema,
  SatisfactionRatingInputSchema,
  SatisfactionRatingObjectSchema,
  SatisfactionRatingRequestSchema,
  SatisfactionRatingResponseSchema,
  SatisfactionRatingsCountResponseSchema,
  SatisfactionRatingsResponseSchema,
  SatisfactionReasonObjectSchema,
  SatisfactionReasonResponseSchema,
  SatisfactionReasonsResponseSchema,
  SavedSearchErrorSchema,
  SavedSearchInputSchema,
  SavedSearchObjectSchema,
  SavedSearchResponseSchema,
  SavedSearchValidationErrorSchema,
  SavedSearchesResponseSchema,
  SearchCountResponseSchema,
  SearchExportResponseSchema,
  SearchResponseSchema,
  SearchResultObjectSchema,
  SecuritySettingsObjectSchema,
  SecuritySettingsResponseSchema,
  SessionObjectSchema,
  SessionResponseSchema,
  SessionsResponseSchema,
  SharingAgreementCreateInputSchema,
  SharingAgreementCreateRequestSchema,
  SharingAgreementInputSchema,
  SharingAgreementObjectSchema,
  SharingAgreementResponseSchema,
  SharingAgreementUpdateInputSchema,
  SharingAgreementUpdateRequestSchema,
  SharingAgreementsResponseSchema,
  SkillBasedRoutingAttributeDefinitionsSchema,
  SkillBasedRoutingAttributeObjectSchema,
  SkillBasedRoutingAttributeResponseSchema,
  SkillBasedRoutingAttributeValueIdsRequestSchema,
  SkillBasedRoutingAttributeValueObjectSchema,
  SkillBasedRoutingAttributeValueResponseSchema,
  SkillBasedRoutingAttributeValueWithoutPriorityObjectSchema,
  SkillBasedRoutingAttributeValuesErrorSchema,
  SkillBasedRoutingAttributeValuesResponseSchema,
  SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema,
  SkillBasedRoutingAttributesResponseSchema,
  SkillBasedRoutingTicketFulfilledResponseSchema,
  SubticketCreateRequestSchema,
  SubticketCreateResponseSchema,
  SupportAddressObjectSchema,
  SupportAddressResponseSchema,
  SupportAddressesResponseSchema,
  SuspendedByActorObjectSchema,
  SuspendedByAgentSummaryObjectSchema,
  SuspendedTicketObjectSchema,
  SuspendedTicketResponseSchema,
  SuspendedTicketsAttachmentsResponseSchema,
  SuspendedTicketsExportResponseSchema,
  SuspendedTicketsResponseSchema,
  SuspendedUserSummaryObjectSchema,
  SuspensionCreateRequestSchema,
  SuspensionObjectSchema,
  SuspensionResponseSchema,
  SuspensionUpdateRequestSchema,
  SystemFieldOptionObjectSchema,
  TagCountObjectSchema,
  TagCountResponseSchema,
  TagListTagObjectSchema,
  TagsAddRequestSchema,
  TagsByObjectIdResponseSchema,
  TagsRequestSchema,
  TagsResponseSchema,
  TargetBasecampSchema,
  TargetCampfireSchema,
  TargetClickatellSchema,
  TargetCommonFieldsSchema,
  TargetEmailSchema,
  TargetFailureObjectSchema,
  TargetFailureResponseSchema,
  TargetFailuresResponseSchema,
  TargetFlowdockSchema,
  TargetGetSatisfactionSchema,
  TargetHTTPSchema,
  TargetJiraSchema,
  TargetObjectSchema,
  TargetPivotalSchema,
  TargetResponseSchema,
  TargetTwitterSchema,
  TargetURLSchema,
  TargetYammerSchema,
  TargetsResponseSchema,
  TaskItemCreateRequestSchema,
  TaskItemInstanceObjectSchema,
  TaskItemInstanceResponseSchema,
  TaskItemInstancesResponseSchema,
  TaskItemUpdateRequestSchema,
  TaskListByTicketIdResponseSchema,
  TaskListCreateRequestSchema,
  TaskListCreateResponseSchema,
  TaskListInstanceObjectSchema,
  TaskListInstanceResponseSchema,
  TaskListInstanceUpdateRequestSchema,
  TaskListObjectSchema,
  TaskListTemplateCreateRequestSchema,
  TaskListTemplateObjectSchema,
  TaskListTemplateResponseSchema,
  TaskListTemplateUpdateRequestSchema,
  TaskListTemplatesResponseSchema,
  TaskListValidationErrorResponseSchema,
  TaskObjectSchema,
  TaskObjectLinkCreateRequestSchema,
  TaskObjectLinkObjectSchema,
  TaskObjectLinkResponseSchema,
  TaskObjectLinkUserObjectSchema,
  TaskObjectLinksResponseSchema,
  TasksByTaskListTemplateIdResponseSchema,
  TicketAuditObjectSchema,
  TicketAuditResponseSchema,
  TicketAuditViaObjectSchema,
  TicketAuditsCountResponseSchema,
  TicketAuditsResponseSchema,
  TicketAuditsResponseNoneCursorSchema,
  TicketBulkImportRequestSchema,
  TicketChatCommentRedactionResponseSchema,
  TicketCommentObjectSchema,
  TicketCommentResponseSchema,
  TicketCommentsCountResponseSchema,
  TicketCommentsResponseSchema,
  TicketContentPinSchema,
  TicketCreateRequestSchema,
  TicketCreateVoicemailTicketInputSchema,
  TicketCreateVoicemailTicketRequestSchema,
  TicketCreateVoicemailTicketVoiceCommentInputSchema,
  TicketFieldCountResponseSchema,
  TicketFieldCustomStatusObjectSchema,
  TicketFieldInputSchema,
  TicketFieldObjectSchema,
  TicketFieldOptionInputSchema,
  TicketFieldOptionUpdateInputSchema,
  TicketFieldRelationshipFilterConditionSchema,
  TicketFieldRequestSchema,
  TicketFieldResponseSchema,
  TicketFieldUpdateInputSchema,
  TicketFieldUpdateRequestSchema,
  TicketFieldValueInputSchema,
  TicketFieldsResponseSchema,
  TicketFieldsShowManyResponseSchema,
  TicketFormAgentConditionObjectSchema,
  TicketFormEndUserConditionObjectSchema,
  TicketFormInputSchema,
  TicketFormObjectSchema,
  TicketFormRequestSchema,
  TicketFormResponseSchema,
  TicketFormStatusObjectSchema,
  TicketFormStatusesCreateParamsSchema,
  TicketFormStatusesParamsSchema,
  TicketFormStatusesResponseSchema,
  TicketFormStatusesUpdateParamsSchema,
  TicketFormUpdateInputSchema,
  TicketFormUpdateRequestSchema,
  TicketFormsResponseSchema,
  TicketImportInputSchema,
  TicketImportRequestSchema,
  TicketMergeInputSchema,
  TicketMetricEventBaseObjectSchema,
  TicketMetricEventsResponseSchema,
  TicketMetricObjectSchema,
  TicketMetricTimeObjectSchema,
  TicketMetricsByTicketMetricIdResponseSchema,
  TicketMetricsResponseSchema,
  TicketObjectSchema,
  TicketPriorityEnumSchema,
  TicketRedactionConflictErrorSchema,
  TicketRelatedInformationSchema,
  TicketResponseSchema,
  TicketSkipCreateInputSchema,
  TicketSkipCreationSchema,
  TicketSkipObjectSchema,
  TicketSkipsResponseSchema,
  TicketUpdateRequestSchema,
  TicketUpdateResponseSchema,
  TicketsCreateRequestSchema,
  TicketsResponseSchema,
  TicketsUpdateRequestSchema,
  TimeBasedExportIncrementalTicketsResponseSchema,
  TimeBasedExportIncrementalUsersResponseSchema,
  TrialAccountAddressInputSchema,
  TrialAccountAgentInputSchema,
  TrialAccountInputSchema,
  TrialAccountObjectSchema,
  TrialAccountOwnerInputSchema,
  TrialAccountPartnerInputSchema,
  TrialAccountRemoteAuthenticationInputSchema,
  TrialAccountRequestSchema,
  TrialAccountResponseSchema,
  TriggerActionDefinitionObjectSchema,
  TriggerActionDiffObjectSchema,
  TriggerActionObjectSchema,
  TriggerBatchRequestSchema,
  TriggerBulkUpdateItemSchema,
  TriggerBulkUpdateRequestSchema,
  TriggerCategoriesResponseSchema,
  TriggerCategorySchema,
  TriggerCategoryBatchRequestSchema,
  TriggerCategoryRequestSchema,
  TriggerCategoryResponseSchema,
  TriggerCategoryRuleCountsSchema,
  TriggerChangeObjectSchema,
  TriggerConditionDefinitionObjectAllSchema,
  TriggerConditionDefinitionObjectAnySchema,
  TriggerConditionDiffObjectSchema,
  TriggerConditionObjectSchema,
  TriggerConditionsDiffObjectSchema,
  TriggerConditionsObjectSchema,
  TriggerDefinitionObjectSchema,
  TriggerDefinitionResponseSchema,
  TriggerLimitsResponseSchema,
  TriggerObjectSchema,
  TriggerReorderRequestSchema,
  TriggerResponseSchema,
  TriggerRevisionErrorResponseSchema,
  TriggerRevisionObjectSchema,
  TriggerRevisionResponseSchema,
  TriggerRevisionsResponseSchema,
  TriggerSnapshotObjectSchema,
  TriggerUpdateObjectSchema,
  TriggerUpdateRequestSchema,
  TriggerValidationResponseSchema,
  TriggerWithCategoryRequestSchema,
  TriggersResponseSchema,
  TwitterChannelObjectSchema,
  TwitterChannelResponseSchema,
  TwitterChannelTwicketStatusResponseSchema,
  TwitterChannelsResponseSchema,
  UpdateApiTokenRequestSchema,
  UpdateEmailSettingsRequestSchema,
  UpdateGroupRequestSchema,
  UpdateOrganizationRequestSchema,
  UpdateResourceResultSchema,
  UpdateTicketFormStatusesParamsSchema,
  UserBrandSeparationInputSchema,
  UserCloneRequestSchema,
  UserCreateInputSchema,
  UserEntitlementObjectSchema,
  UserEntitlementsFullResponseSchema,
  UserFieldInputSchema,
  UserFieldObjectSchema,
  UserFieldOptionCreateOrUpdateInputSchema,
  UserFieldOptionInputSchema,
  UserFieldOptionRequestSchema,
  UserFieldOptionUpdateInputSchema,
  UserFieldPermissionsInputSchema,
  UserFieldPermissionsRoleInputSchema,
  UserFieldRelationshipFilterConditionSchema,
  UserFieldRequestSchema,
  UserFieldResponseSchema,
  UserFieldUpdateInputSchema,
  UserFieldUpdateRequestSchema,
  UserFieldsReorderRequestSchema,
  UserFieldsResponseSchema,
  UserForAdminSchema,
  UserForEndUserSchema,
  UserIdentitiesResponseSchema,
  UserIdentityCreateInputSchema,
  UserIdentityCreateRequestSchema,
  UserIdentityInputSchema,
  UserIdentityObjectSchema,
  UserIdentityResponseSchema,
  UserIdentityUpdateInputSchema,
  UserIdentityUpdateRequestSchema,
  UserInputSchema,
  UserMergeInputSchema,
  UserMigrationExecutionResultSchema,
  UserMigrationJobStatusSchema,
  UserMigrationJobStatusResponseSchema,
  UserMoveReferencesRequestSchema,
  UserMoveReferencesResponseSchema,
  UserObjectSchema,
  UserOrganizationMembershipInputSchema,
  UserOrganizationMembershipRequestSchema,
  UserPasswordRequirementsResponseSchema,
  UserRelatedObjectSchema,
  UserRelatedResponseSchema,
  UserRequestSchema,
  UserResponseSchema,
  UserSettingsResponseSchema,
  UserSettingsUpdateRequestSchema,
  UserUpdateInputSchema,
  UserUpdateRequestSchema,
  UserUpdateWithSeparationRequestSchema,
  UsersRequestSchema,
  UsersResponseSchema,
  ViaObjectSchema,
  ViewConditionInputSchema,
  ViewCountObjectSchema,
  ViewCountResponseSchema,
  ViewCountsResponseSchema,
  ViewExportResponseSchema,
  ViewInputSchema,
  ViewObjectSchema,
  ViewOutputInputSchema,
  ViewPreviewConditionInputSchema,
  ViewPreviewCountConditionInputSchema,
  ViewPreviewCountInputSchema,
  ViewPreviewCountRequestSchema,
  ViewPreviewInputSchema,
  ViewPreviewOutputInputSchema,
  ViewPreviewRequestSchema,
  ViewRequestSchema,
  ViewResponseSchema,
  ViewRestrictionInputSchema,
  ViewUpdateInputSchema,
  ViewUpdateRequestSchema,
  ViewsCountResponseSchema,
  ViewsResponseSchema,
  WhatsappTemplateLanguagesResponseSchema,
  WhatsappTemplateObjectSchema,
  WhatsappTemplatesResponseSchema,
  WorkspaceInputSchema,
  WorkspaceObjectSchema,
  WorkspaceResponseSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AccessRule: AccessRuleSchema,
    AccessRuleCondition: AccessRuleConditionSchema,
    AccessRuleCreateRequest: AccessRuleCreateRequestSchema,
    AccessRuleDefinitionsResponse: AccessRuleDefinitionsResponseSchema,
    AccessRuleFieldDefinition: AccessRuleFieldDefinitionSchema,
    AccessRuleResponse: AccessRuleResponseSchema,
    AccessRuleUpdateRequest: AccessRuleUpdateRequestSchema,
    AccessRulesResponse: AccessRulesResponseSchema,
    AccountSettingsActiveFeaturesInput: AccountSettingsActiveFeaturesInputSchema,
    AccountSettingsActiveFeaturesObject: AccountSettingsActiveFeaturesObjectSchema,
    AccountSettingsAgentObject: AccountSettingsAgentObjectSchema,
    AccountSettingsAgentsInput: AccountSettingsAgentsInputSchema,
    AccountSettingsAiInput: AccountSettingsAiInputSchema,
    AccountSettingsApiInput: AccountSettingsApiInputSchema,
    AccountSettingsApiObject: AccountSettingsApiObjectSchema,
    AccountSettingsApprovalsInput: AccountSettingsApprovalsInputSchema,
    AccountSettingsAppsObject: AccountSettingsAppsObjectSchema,
    AccountSettingsAutomaticAnswersInput: AccountSettingsAutomaticAnswersInputSchema,
    AccountSettingsBillingObject: AccountSettingsBillingObjectSchema,
    AccountSettingsBrandingInput: AccountSettingsBrandingInputSchema,
    AccountSettingsBrandingObject: AccountSettingsBrandingObjectSchema,
    AccountSettingsBrandsInput: AccountSettingsBrandsInputSchema,
    AccountSettingsBrandsObject: AccountSettingsBrandsObjectSchema,
    AccountSettingsCdnObject: AccountSettingsCdnObjectSchema,
    AccountSettingsChatObject: AccountSettingsChatObjectSchema,
    AccountSettingsCrossSellInput: AccountSettingsCrossSellInputSchema,
    AccountSettingsCrossSellObject: AccountSettingsCrossSellObjectSchema,
    AccountSettingsDeviceMetadataInput: AccountSettingsDeviceMetadataInputSchema,
    AccountSettingsDeviceObject: AccountSettingsDeviceObjectSchema,
    AccountSettingsEmailInput: AccountSettingsEmailInputSchema,
    AccountSettingsEmailObject: AccountSettingsEmailObjectSchema,
    AccountSettingsGoogleAppsInput: AccountSettingsGoogleAppsInputSchema,
    AccountSettingsGoogleAppsObject: AccountSettingsGoogleAppsObjectSchema,
    AccountSettingsGroupObject: AccountSettingsGroupObjectSchema,
    AccountSettingsGroupsInput: AccountSettingsGroupsInputSchema,
    AccountSettingsItAssetManagementInput: AccountSettingsItAssetManagementInputSchema,
    AccountSettingsKnowledgeInput: AccountSettingsKnowledgeInputSchema,
    AccountSettingsKnowledgeObject: AccountSettingsKnowledgeObjectSchema,
    AccountSettingsLimitsObject: AccountSettingsLimitsObjectSchema,
    AccountSettingsLocalizationInput: AccountSettingsLocalizationInputSchema,
    AccountSettingsLocalizationObject: AccountSettingsLocalizationObjectSchema,
    AccountSettingsLotusObject: AccountSettingsLotusObjectSchema,
    AccountSettingsMessageInactivityObject: AccountSettingsMessageInactivityObjectSchema,
    AccountSettingsMessagingInactivityInput: AccountSettingsMessagingInactivityInputSchema,
    AccountSettingsMessagingInput: AccountSettingsMessagingInputSchema,
    AccountSettingsMessagingRoutingInput: AccountSettingsMessagingRoutingInputSchema,
    AccountSettingsMetricsObject: AccountSettingsMetricsObjectSchema,
    AccountSettingsNotificationsInput: AccountSettingsNotificationsInputSchema,
    AccountSettingsObject: AccountSettingsObjectSchema,
    AccountSettingsOnboardingInput: AccountSettingsOnboardingInputSchema,
    AccountSettingsOnboardingObject: AccountSettingsOnboardingObjectSchema,
    AccountSettingsQaInput: AccountSettingsQaInputSchema,
    AccountSettingsRealtimeInsightsInput: AccountSettingsRealtimeInsightsInputSchema,
    AccountSettingsResponse: AccountSettingsResponseSchema,
    AccountSettingsRoutingInput: AccountSettingsRoutingInputSchema,
    AccountSettingsRoutingObject: AccountSettingsRoutingObjectSchema,
    AccountSettingsRuleInput: AccountSettingsRuleInputSchema,
    AccountSettingsRuleObject: AccountSettingsRuleObjectSchema,
    AccountSettingsSandboxInput: AccountSettingsSandboxInputSchema,
    AccountSettingsSideConversationsInput: AccountSettingsSideConversationsInputSchema,
    AccountSettingsSideConversationsObject: AccountSettingsSideConversationsObjectSchema,
    AccountSettingsStatisticsObject: AccountSettingsStatisticsObjectSchema,
    AccountSettingsSurveysInput: AccountSettingsSurveysInputSchema,
    AccountSettingsTicketFormInput: AccountSettingsTicketFormInputSchema,
    AccountSettingsTicketFormObject: AccountSettingsTicketFormObjectSchema,
    AccountSettingsTicketObject: AccountSettingsTicketObjectSchema,
    AccountSettingsTicketsInput: AccountSettingsTicketsInputSchema,
    AccountSettingsTwitterObject: AccountSettingsTwitterObjectSchema,
    AccountSettingsUpdateInput: AccountSettingsUpdateInputSchema,
    AccountSettingsUpdateRequest: AccountSettingsUpdateRequestSchema,
    AccountSettingsUserInput: AccountSettingsUserInputSchema,
    AccountSettingsUserObject: AccountSettingsUserObjectSchema,
    AccountSettingsVoiceObject: AccountSettingsVoiceObjectSchema,
    ActionObject: ActionObjectSchema,
    ActivitiesCountResponse: ActivitiesCountResponseSchema,
    ActivitiesResponse: ActivitiesResponseSchema,
    ActivityObject: ActivityObjectSchema,
    ActivityResponse: ActivityResponseSchema,
    AdHocUserMigrationResponse: AdHocUserMigrationResponseSchema,
    ApiTokenErrorResponse: ApiTokenErrorResponseSchema,
    ApiTokenObject: ApiTokenObjectSchema,
    ApiTokenResponse: ApiTokenResponseSchema,
    ApiTokenValidationErrorResponse: ApiTokenValidationErrorResponseSchema,
    ApiTokensResponse: ApiTokensResponseSchema,
    ApprovalClarificationFlowMessagesShowResponse:
      ApprovalClarificationFlowMessagesShowResponseSchema,
    ApprovalRequestCreateRequest: ApprovalRequestCreateRequestSchema,
    ApprovalRequestCreateResponse: ApprovalRequestCreateResponseSchema,
    ApprovalRequestError: ApprovalRequestErrorSchema,
    ApprovalRequestErrors: ApprovalRequestErrorsSchema,
    ApprovalRequestObject: ApprovalRequestObjectSchema,
    ApprovalRequestShowResponse: ApprovalRequestShowResponseSchema,
    ApprovalRequestsListResponse: ApprovalRequestsListResponseSchema,
    ApprovalWorkflowInstanceWithdrawResponse: ApprovalWorkflowInstanceWithdrawResponseSchema,
    AttachmentBaseObject: AttachmentBaseObjectSchema,
    AttachmentObject: AttachmentObjectSchema,
    AttachmentResponse: AttachmentResponseSchema,
    AttachmentThumbnails: AttachmentThumbnailsSchema,
    AttachmentUpdateInput: AttachmentUpdateInputSchema,
    AttachmentUpdateRequest: AttachmentUpdateRequestSchema,
    AttachmentUploadResponse: AttachmentUploadResponseSchema,
    AuditLogObject: AuditLogObjectSchema,
    AuditLogResponse: AuditLogResponseSchema,
    AuditLogsResponse: AuditLogsResponseSchema,
    AuditObject: AuditObjectSchema,
    AuthorObject: AuthorObjectSchema,
    AutomationActionInput: AutomationActionInputSchema,
    AutomationBulkUpdateItem: AutomationBulkUpdateItemSchema,
    AutomationInput: AutomationInputSchema,
    AutomationObject: AutomationObjectSchema,
    AutomationRequest: AutomationRequestSchema,
    AutomationResponse: AutomationResponseSchema,
    AutomationUpdateInput: AutomationUpdateInputSchema,
    AutomationUpdateRequest: AutomationUpdateRequestSchema,
    AutomationsResponse: AutomationsResponseSchema,
    AutomationsUpdateManyRequest: AutomationsUpdateManyRequestSchema,
    AvailableAgentsResponse: AvailableAgentsResponseSchema,
    BatchErrorItem: BatchErrorItemSchema,
    BatchJobRequest: BatchJobRequestSchema,
    BatchJobResponse: BatchJobResponseSchema,
    BookmarkCreateRequest: BookmarkCreateRequestSchema,
    BookmarkInput: BookmarkInputSchema,
    BookmarkObject: BookmarkObjectSchema,
    BookmarkResponse: BookmarkResponseSchema,
    BookmarksResponse: BookmarksResponseSchema,
    BrandAgentCreateRequest: BrandAgentCreateRequestSchema,
    BrandAgentObject: BrandAgentObjectSchema,
    BrandAgentResponse: BrandAgentResponseSchema,
    BrandAgentsResponse: BrandAgentsResponseSchema,
    BrandCreateRequest: BrandCreateRequestSchema,
    BrandObject: BrandObjectSchema,
    BrandPermissionsObject: BrandPermissionsObjectSchema,
    BrandResponse: BrandResponseSchema,
    BrandUpdateRequest: BrandUpdateRequestSchema,
    BrandUserMigration: BrandUserMigrationSchema,
    BrandUserMigrationBatchRequest: BrandUserMigrationBatchRequestSchema,
    BrandUserMigrationCreateRequest: BrandUserMigrationCreateRequestSchema,
    BrandUserMigrationDirection: BrandUserMigrationDirectionSchema,
    BrandUserMigrationErrorResponse: BrandUserMigrationErrorResponseSchema,
    BrandUserMigrationInconsistenciesResponse: BrandUserMigrationInconsistenciesResponseSchema,
    BrandUserMigrationJobResult: BrandUserMigrationJobResultSchema,
    BrandUserMigrationPlaceholderUser: BrandUserMigrationPlaceholderUserSchema,
    BrandUserMigrationPreview: BrandUserMigrationPreviewSchema,
    BrandUserMigrationPreviewJobResult: BrandUserMigrationPreviewJobResultSchema,
    BrandUserMigrationPreviewResponse: BrandUserMigrationPreviewResponseSchema,
    BrandUserMigrationResponse: BrandUserMigrationResponseSchema,
    BrandUserMigrationResultResponse: BrandUserMigrationResultResponseSchema,
    BrandUserMigrationScope: BrandUserMigrationScopeSchema,
    BrandUserMigrationUser: BrandUserMigrationUserSchema,
    BrandUserMigrationUsersResponse: BrandUserMigrationUsersResponseSchema,
    BrandUserMigrationValidationResult: BrandUserMigrationValidationResultSchema,
    BrandUserMigrationsResponse: BrandUserMigrationsResponseSchema,
    BrandsResponse: BrandsResponseSchema,
    BulkCreateGroupMembershipsRequest: BulkCreateGroupMembershipsRequestSchema,
    BulkSkillBasedRoutingAttributeValueJob: BulkSkillBasedRoutingAttributeValueJobSchema,
    BulkSkillBasedRoutingAttributeValuesRequest: BulkSkillBasedRoutingAttributeValuesRequestSchema,
    BulkUpdateDefaultCustomStatusRequest: BulkUpdateDefaultCustomStatusRequestSchema,
    BulkUpdateDefaultCustomStatusResponse: BulkUpdateDefaultCustomStatusResponseSchema,
    ChannelFrameworkPushResultsResponse: ChannelFrameworkPushResultsResponseSchema,
    ChannelFrameworkResultObject: ChannelFrameworkResultObjectSchema,
    ChannelFrameworkResultStatusObject: ChannelFrameworkResultStatusObjectSchema,
    CloneTicketFormRequest: CloneTicketFormRequestSchema,
    CollaboratorObject: CollaboratorObjectSchema,
    ComplianceDeletionStatusObject: ComplianceDeletionStatusObjectSchema,
    ComplianceDeletionStatusesResponse: ComplianceDeletionStatusesResponseSchema,
    ConditionObject: ConditionObjectSchema,
    ConditionsObject: ConditionsObjectSchema,
    ConversationLogObject: ConversationLogObjectSchema,
    ConversationLogResponse: ConversationLogResponseSchema,
    CountOrganizationObject: CountOrganizationObjectSchema,
    CountOrganizationResponse: CountOrganizationResponseSchema,
    CountResponse: CountResponseSchema,
    CountryObject: CountryObjectSchema,
    CreateApiTokenRequest: CreateApiTokenRequestSchema,
    CreateGroupMembershipRequest: CreateGroupMembershipRequestSchema,
    CreateGroupRequest: CreateGroupRequestSchema,
    CreateManyOrganizationsRequest: CreateManyOrganizationsRequestSchema,
    CreateOrUpdateOrganizationRequest: CreateOrUpdateOrganizationRequestSchema,
    CreateOrganizationRequest: CreateOrganizationRequestSchema,
    CreateResourceResult: CreateResourceResultSchema,
    CreateUserGroupMembershipRequest: CreateUserGroupMembershipRequestSchema,
    CurrentUserResponse: CurrentUserResponseSchema,
    CursorBasedExportIncrementalTicketsResponse: CursorBasedExportIncrementalTicketsResponseSchema,
    CursorBasedExportIncrementalUsersResponse: CursorBasedExportIncrementalUsersResponseSchema,
    CursorPaginationMeta: CursorPaginationMetaSchema,
    CustomFieldObject: CustomFieldObjectSchema,
    CustomFieldOptionObject: CustomFieldOptionObjectSchema,
    CustomFieldOptionResponse: CustomFieldOptionResponseSchema,
    CustomFieldOptionsResponse: CustomFieldOptionsResponseSchema,
    CustomObject: CustomObjectSchema,
    CustomObjectCreateInput: CustomObjectCreateInputSchema,
    CustomObjectField: CustomObjectFieldSchema,
    CustomObjectFieldFilterConditionInput: CustomObjectFieldFilterConditionInputSchema,
    CustomObjectFieldOptionInput: CustomObjectFieldOptionInputSchema,
    CustomObjectFieldPropertiesObject: CustomObjectFieldPropertiesObjectSchema,
    CustomObjectFieldRelationshipFilterInput: CustomObjectFieldRelationshipFilterInputSchema,
    CustomObjectFieldResponse: CustomObjectFieldResponseSchema,
    CustomObjectFieldUpdateInput: CustomObjectFieldUpdateInputSchema,
    CustomObjectFieldsCreateRequest: CustomObjectFieldsCreateRequestSchema,
    CustomObjectFieldsReorderRequest: CustomObjectFieldsReorderRequestSchema,
    CustomObjectFieldsResponse: CustomObjectFieldsResponseSchema,
    CustomObjectFieldsUpdateRequest: CustomObjectFieldsUpdateRequestSchema,
    CustomObjectLimitsResponse: CustomObjectLimitsResponseSchema,
    CustomObjectRecord: CustomObjectRecordSchema,
    CustomObjectRecordAttachment: CustomObjectRecordAttachmentSchema,
    CustomObjectRecordAttachmentResponse: CustomObjectRecordAttachmentResponseSchema,
    CustomObjectRecordAttachmentUpdateRequest: CustomObjectRecordAttachmentUpdateRequestSchema,
    CustomObjectRecordAttachmentsResponse: CustomObjectRecordAttachmentsResponseSchema,
    CustomObjectRecordFilterExpression: CustomObjectRecordFilterExpressionSchema,
    CustomObjectRecordFilterExpressionLevel1: CustomObjectRecordFilterExpressionLevel1Schema,
    CustomObjectRecordFilterExpressionLevel2: CustomObjectRecordFilterExpressionLevel2Schema,
    CustomObjectRecordFilterExpressionLevel3: CustomObjectRecordFilterExpressionLevel3Schema,
    CustomObjectRecordFilterExpressionLevel4: CustomObjectRecordFilterExpressionLevel4Schema,
    CustomObjectRecordFilterExpressionLevel5: CustomObjectRecordFilterExpressionLevel5Schema,
    CustomObjectRecordFilteredSearchCondition: CustomObjectRecordFilteredSearchConditionSchema,
    CustomObjectRecordResponse: CustomObjectRecordResponseSchema,
    CustomObjectRecordUpdateInput: CustomObjectRecordUpdateInputSchema,
    CustomObjectRecordsBulkCreateRequest: CustomObjectRecordsBulkCreateRequestSchema,
    CustomObjectRecordsCreateRequest: CustomObjectRecordsCreateRequestSchema,
    CustomObjectRecordsFilteredSearchRequestBasic:
      CustomObjectRecordsFilteredSearchRequestBasicSchema,
    CustomObjectRecordsFilteredSearchRequestComplex:
      CustomObjectRecordsFilteredSearchRequestComplexSchema,
    CustomObjectRecordsJobsResponse: CustomObjectRecordsJobsResponseSchema,
    CustomObjectRecordsResponse: CustomObjectRecordsResponseSchema,
    CustomObjectRecordsUpdateRequest: CustomObjectRecordsUpdateRequestSchema,
    CustomObjectRecordsUpsertRequest: CustomObjectRecordsUpsertRequestSchema,
    CustomObjectResponse: CustomObjectResponseSchema,
    CustomObjectUpdateInput: CustomObjectUpdateInputSchema,
    CustomObjectsCreateRequest: CustomObjectsCreateRequestSchema,
    CustomObjectsResponse: CustomObjectsResponseSchema,
    CustomObjectsUpdateRequest: CustomObjectsUpdateRequestSchema,
    CustomRoleConfigurationObject: CustomRoleConfigurationObjectSchema,
    CustomRoleObject: CustomRoleObjectSchema,
    CustomRoleResponse: CustomRoleResponseSchema,
    CustomRolesResponse: CustomRolesResponseSchema,
    CustomStatusCreateInput: CustomStatusCreateInputSchema,
    CustomStatusCreateRequest: CustomStatusCreateRequestSchema,
    CustomStatusObject: CustomStatusObjectSchema,
    CustomStatusResponse: CustomStatusResponseSchema,
    CustomStatusUpdateInput: CustomStatusUpdateInputSchema,
    CustomStatusUpdateRequest: CustomStatusUpdateRequestSchema,
    CustomStatusesResponse: CustomStatusesResponseSchema,
    DefinitionsResponse: DefinitionsResponseSchema,
    DeletedUserObject: DeletedUserObjectSchema,
    DeletedUserResponse: DeletedUserResponseSchema,
    DeletedUsersResponse: DeletedUsersResponseSchema,
    DeletionSchedule: DeletionScheduleSchema,
    DynamicContentInput: DynamicContentInputSchema,
    DynamicContentItemVariantInput: DynamicContentItemVariantInputSchema,
    DynamicContentObject: DynamicContentObjectSchema,
    DynamicContentRequest: DynamicContentRequestSchema,
    DynamicContentResponse: DynamicContentResponseSchema,
    DynamicContentUpdateInput: DynamicContentUpdateInputSchema,
    DynamicContentUpdateRequest: DynamicContentUpdateRequestSchema,
    DynamicContentVariantBulkUpdateItem: DynamicContentVariantBulkUpdateItemSchema,
    DynamicContentVariantInput: DynamicContentVariantInputSchema,
    DynamicContentVariantObject: DynamicContentVariantObjectSchema,
    DynamicContentVariantRequest: DynamicContentVariantRequestSchema,
    DynamicContentVariantResponse: DynamicContentVariantResponseSchema,
    DynamicContentVariantUpdateInput: DynamicContentVariantUpdateInputSchema,
    DynamicContentVariantUpdateRequest: DynamicContentVariantUpdateRequestSchema,
    DynamicContentVariantsCreateManyRequest: DynamicContentVariantsCreateManyRequestSchema,
    DynamicContentVariantsResponse: DynamicContentVariantsResponseSchema,
    DynamicContentVariantsUpdateManyRequest: DynamicContentVariantsUpdateManyRequestSchema,
    DynamicContentsResponse: DynamicContentsResponseSchema,
    EmailCCObject: EmailCCObjectSchema,
    EmailNotificationObject: EmailNotificationObjectSchema,
    EmailNotificationResponse: EmailNotificationResponseSchema,
    EmailNotificationsResponse: EmailNotificationsResponseSchema,
    EmailSettingsResponse: EmailSettingsResponseSchema,
    EndUserIdentityCreateInput: EndUserIdentityCreateInputSchema,
    EndUserIdentityCreateRequest: EndUserIdentityCreateRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    ExportIncrementalOrganizationsResponse: ExportIncrementalOrganizationsResponseSchema,
    ExportIncrementalTicketEventsResponse: ExportIncrementalTicketEventsResponseSchema,
    FailedResult: FailedResultSchema,
    FollowerObject: FollowerObjectSchema,
    GlobalClientObject: GlobalClientObjectSchema,
    GlobalClientResponse: GlobalClientResponseSchema,
    GlobalClientTokenSummaryObject: GlobalClientTokenSummaryObjectSchema,
    GlobalClientsResponse: GlobalClientsResponseSchema,
    GlobalClientsTokenSummaryResponse: GlobalClientsTokenSummaryResponseSchema,
    GroupMembershipObject: GroupMembershipObjectSchema,
    GroupMembershipResponse: GroupMembershipResponseSchema,
    GroupMembershipsResponse: GroupMembershipsResponseSchema,
    GroupObject: GroupObjectSchema,
    GroupResponse: GroupResponseSchema,
    GroupSLAPoliciesResponse: GroupSLAPoliciesResponseSchema,
    GroupSLAPolicyFilterConditionInput: GroupSLAPolicyFilterConditionInputSchema,
    GroupSLAPolicyFilterConditionObject: GroupSLAPolicyFilterConditionObjectSchema,
    GroupSLAPolicyFilterDefinitionResponse: GroupSLAPolicyFilterDefinitionResponseSchema,
    GroupSLAPolicyFilterInput: GroupSLAPolicyFilterInputSchema,
    GroupSLAPolicyFilterObject: GroupSLAPolicyFilterObjectSchema,
    GroupSLAPolicyInput: GroupSLAPolicyInputSchema,
    GroupSLAPolicyMetricInput: GroupSLAPolicyMetricInputSchema,
    GroupSLAPolicyMetricObject: GroupSLAPolicyMetricObjectSchema,
    GroupSLAPolicyObject: GroupSLAPolicyObjectSchema,
    GroupSLAPolicyReorderRequest: GroupSLAPolicyReorderRequestSchema,
    GroupSLAPolicyRequest: GroupSLAPolicyRequestSchema,
    GroupSLAPolicyResponse: GroupSLAPolicyResponseSchema,
    GroupSLAPolicyUpdateInput: GroupSLAPolicyUpdateInputSchema,
    GroupSLAPolicyUpdateRequest: GroupSLAPolicyUpdateRequestSchema,
    GroupsCountObject: GroupsCountObjectSchema,
    GroupsResponse: GroupsResponseSchema,
    HostMappingObject: HostMappingObjectSchema,
    IncrementalCustomObjectRecordsResponse: IncrementalCustomObjectRecordsResponseSchema,
    IncrementalSkillBasedRouting: IncrementalSkillBasedRoutingSchema,
    IncrementalSkillBasedRoutingAttribute: IncrementalSkillBasedRoutingAttributeSchema,
    IncrementalSkillBasedRoutingAttributeValue: IncrementalSkillBasedRoutingAttributeValueSchema,
    IncrementalSkillBasedRoutingInstanceValue: IncrementalSkillBasedRoutingInstanceValueSchema,
    ItamAsset: ItamAssetSchema,
    ItamAssetBulkJobRequest: ItamAssetBulkJobRequestSchema,
    ItamAssetBulkJobResponse: ItamAssetBulkJobResponseSchema,
    ItamAssetCreateRequest: ItamAssetCreateRequestSchema,
    ItamAssetField: ItamAssetFieldSchema,
    ItamAssetFieldGlobalCreateRequest: ItamAssetFieldGlobalCreateRequestSchema,
    ItamAssetFieldGlobalUpdateRequest: ItamAssetFieldGlobalUpdateRequestSchema,
    ItamAssetFieldResponse: ItamAssetFieldResponseSchema,
    ItamAssetFieldsResponse: ItamAssetFieldsResponseSchema,
    ItamAssetFilteredSearchCondition: ItamAssetFilteredSearchConditionSchema,
    ItamAssetFilteredSearchRequestBasic: ItamAssetFilteredSearchRequestBasicSchema,
    ItamAssetFilteredSearchRequestComplex: ItamAssetFilteredSearchRequestComplexSchema,
    ItamAssetLocation: ItamAssetLocationSchema,
    ItamAssetLocationCreateRequest: ItamAssetLocationCreateRequestSchema,
    ItamAssetLocationResponse: ItamAssetLocationResponseSchema,
    ItamAssetLocationUpdateRequest: ItamAssetLocationUpdateRequestSchema,
    ItamAssetLocationsResponse: ItamAssetLocationsResponseSchema,
    ItamAssetResponse: ItamAssetResponseSchema,
    ItamAssetStatus: ItamAssetStatusSchema,
    ItamAssetStatusCreateRequest: ItamAssetStatusCreateRequestSchema,
    ItamAssetStatusResponse: ItamAssetStatusResponseSchema,
    ItamAssetStatusUpdateRequest: ItamAssetStatusUpdateRequestSchema,
    ItamAssetStatusesResponse: ItamAssetStatusesResponseSchema,
    ItamAssetType: ItamAssetTypeSchema,
    ItamAssetTypeCreateRequest: ItamAssetTypeCreateRequestSchema,
    ItamAssetTypeFieldsResponse: ItamAssetTypeFieldsResponseSchema,
    ItamAssetTypeResponse: ItamAssetTypeResponseSchema,
    ItamAssetTypeUpdateRequest: ItamAssetTypeUpdateRequestSchema,
    ItamAssetTypesResponse: ItamAssetTypesResponseSchema,
    ItamAssetUpdateRequest: ItamAssetUpdateRequestSchema,
    ItamAssetsResponse: ItamAssetsResponseSchema,
    ItamRecordInvalidError: ItamRecordInvalidErrorSchema,
    JobStatusObject: JobStatusObjectSchema,
    JobStatusResponse: JobStatusResponseSchema,
    JobStatusResultObject: JobStatusResultObjectSchema,
    JobStatusesResponse: JobStatusesResponseSchema,
    ListDeletedTicketsResponse: ListDeletedTicketsResponseSchema,
    ListTicketCollaboratorsResponse: ListTicketCollaboratorsResponseSchema,
    ListTicketEmailCCsResponse: ListTicketEmailCCsResponseSchema,
    ListTicketFollowersResponse: ListTicketFollowersResponseSchema,
    ListTicketIncidentsResponse: ListTicketIncidentsResponseSchema,
    ListTicketProblemsResponse: ListTicketProblemsResponseSchema,
    LocaleObject: LocaleObjectSchema,
    LocaleResponse: LocaleResponseSchema,
    LocalesResponse: LocalesResponseSchema,
    MacroApplyTicketResponse: MacroApplyTicketResponseSchema,
    MacroAttachmentObject: MacroAttachmentObjectSchema,
    MacroAttachmentResponse: MacroAttachmentResponseSchema,
    MacroAttachmentsResponse: MacroAttachmentsResponseSchema,
    MacroCategoriesResponse: MacroCategoriesResponseSchema,
    MacroCommonObject: MacroCommonObjectSchema,
    MacroInput: MacroInputSchema,
    MacroObject: MacroObjectSchema,
    MacroResponse: MacroResponseSchema,
    MacroUpdateManyInput: MacroUpdateManyInputSchema,
    MacrosResponse: MacrosResponseSchema,
    ManySkillBasedRoutingAttributeValues: ManySkillBasedRoutingAttributeValuesSchema,
    ManySkillBasedRoutingAttributeValuesResponse:
      ManySkillBasedRoutingAttributeValuesResponseSchema,
    MostUsedMacroObject: MostUsedMacroObjectSchema,
    MostUsedMacrosResponse: MostUsedMacrosResponseSchema,
    OAuthClientObject: OAuthClientObjectSchema,
    OAuthClientsResponse: OAuthClientsResponseSchema,
    OAuthTokenResponse: OAuthTokenResponseSchema,
    OAuthTokensDeleteManyRequest: OAuthTokensDeleteManyRequestSchema,
    OAuthTokensResponse: OAuthTokensResponseSchema,
    OauthClientResponse: OauthClientResponseSchema,
    OauthTokenObject: OauthTokenObjectSchema,
    ObjectTriggerActionDefinitionObject: ObjectTriggerActionDefinitionObjectSchema,
    ObjectTriggerBulkUpdateItem: ObjectTriggerBulkUpdateItemSchema,
    ObjectTriggerBulkUpdateRequest: ObjectTriggerBulkUpdateRequestSchema,
    ObjectTriggerConditionDefinitionObjectAll: ObjectTriggerConditionDefinitionObjectAllSchema,
    ObjectTriggerConditionDefinitionObjectAny: ObjectTriggerConditionDefinitionObjectAnySchema,
    ObjectTriggerDefinitionObject: ObjectTriggerDefinitionObjectSchema,
    ObjectTriggerDefinitionResponse: ObjectTriggerDefinitionResponseSchema,
    ObjectTriggerObject: ObjectTriggerObjectSchema,
    ObjectTriggerRequest: ObjectTriggerRequestSchema,
    ObjectTriggerResponse: ObjectTriggerResponseSchema,
    ObjectTriggerUpdateObject: ObjectTriggerUpdateObjectSchema,
    ObjectTriggerUpdateRequest: ObjectTriggerUpdateRequestSchema,
    ObjectTriggersResponse: ObjectTriggersResponseSchema,
    OffsetPaginationObject: OffsetPaginationObjectSchema,
    OrganizationBatchUpdateItemInput: OrganizationBatchUpdateItemInputSchema,
    OrganizationBatchUpdateRequest: OrganizationBatchUpdateRequestSchema,
    OrganizationBulkUpdateInput: OrganizationBulkUpdateInputSchema,
    OrganizationBulkUpdateRequest: OrganizationBulkUpdateRequestSchema,
    OrganizationCreateInput: OrganizationCreateInputSchema,
    OrganizationCreateOrUpdateInput: OrganizationCreateOrUpdateInputSchema,
    OrganizationFieldInput: OrganizationFieldInputSchema,
    OrganizationFieldObject: OrganizationFieldObjectSchema,
    OrganizationFieldOptionInput: OrganizationFieldOptionInputSchema,
    OrganizationFieldOptionUpdateInput: OrganizationFieldOptionUpdateInputSchema,
    OrganizationFieldRelationshipFilterCondition:
      OrganizationFieldRelationshipFilterConditionSchema,
    OrganizationFieldRequest: OrganizationFieldRequestSchema,
    OrganizationFieldResponse: OrganizationFieldResponseSchema,
    OrganizationFieldUpdateInput: OrganizationFieldUpdateInputSchema,
    OrganizationFieldUpdateRequest: OrganizationFieldUpdateRequestSchema,
    OrganizationFieldsReorderRequest: OrganizationFieldsReorderRequestSchema,
    OrganizationFieldsResponse: OrganizationFieldsResponseSchema,
    OrganizationMembershipCreateManyItemInput: OrganizationMembershipCreateManyItemInputSchema,
    OrganizationMembershipCreateManyRequest: OrganizationMembershipCreateManyRequestSchema,
    OrganizationMembershipInput: OrganizationMembershipInputSchema,
    OrganizationMembershipObject: OrganizationMembershipObjectSchema,
    OrganizationMembershipRequest: OrganizationMembershipRequestSchema,
    OrganizationMembershipResponse: OrganizationMembershipResponseSchema,
    OrganizationMembershipsResponse: OrganizationMembershipsResponseSchema,
    OrganizationMergeListResponse: OrganizationMergeListResponseSchema,
    OrganizationMergeRequest: OrganizationMergeRequestSchema,
    OrganizationMergeResponse: OrganizationMergeResponseSchema,
    OrganizationMetadataObject: OrganizationMetadataObjectSchema,
    OrganizationObject: OrganizationObjectSchema,
    OrganizationResponse: OrganizationResponseSchema,
    OrganizationSubscriptionCreateRequest: OrganizationSubscriptionCreateRequestSchema,
    OrganizationSubscriptionInput: OrganizationSubscriptionInputSchema,
    OrganizationSubscriptionObject: OrganizationSubscriptionObjectSchema,
    OrganizationSubscriptionResponse: OrganizationSubscriptionResponseSchema,
    OrganizationSubscriptionsResponse: OrganizationSubscriptionsResponseSchema,
    OrganizationUpdateInput: OrganizationUpdateInputSchema,
    OrganizationsRelatedResponse: OrganizationsRelatedResponseSchema,
    OrganizationsResponse: OrganizationsResponseSchema,
    Pagination: PaginationSchema,
    ParentTicketTaskItemObject: ParentTicketTaskItemObjectSchema,
    ParentTicketTaskReferenceObject: ParentTicketTaskReferenceObjectSchema,
    ParentTicketTasksResponse: ParentTicketTasksResponseSchema,
    PermissionAction: PermissionActionSchema,
    PermissionPoliciesResponse: PermissionPoliciesResponseSchema,
    PermissionPolicy: PermissionPolicySchema,
    PermissionPolicyResponse: PermissionPolicyResponseSchema,
    PermissionPolicyUpdateRequest: PermissionPolicyUpdateRequestSchema,
    PushNotificationDevicesInput: PushNotificationDevicesInputSchema,
    PushNotificationDevicesRequest: PushNotificationDevicesRequestSchema,
    QueueConditionInput: QueueConditionInputSchema,
    QueueDefinitionInput: QueueDefinitionInputSchema,
    QueueInput: QueueInputSchema,
    QueueObject: QueueObjectSchema,
    QueueRequest: QueueRequestSchema,
    QueueResponse: QueueResponseSchema,
    QueueSubqueueInput: QueueSubqueueInputSchema,
    QueueUpdateInput: QueueUpdateInputSchema,
    QueueUpdateRequest: QueueUpdateRequestSchema,
    QueuesReorderRequest: QueuesReorderRequestSchema,
    QueuesResponse: QueuesResponseSchema,
    RecipientObject: RecipientObjectSchema,
    RecoverSuspendedTicketResponse: RecoverSuspendedTicketResponseSchema,
    RecoverSuspendedTicketsResponse: RecoverSuspendedTicketsResponseSchema,
    RelationshipFilterDefinition: RelationshipFilterDefinitionSchema,
    RelationshipFilterDefinitionResponse: RelationshipFilterDefinitionResponseSchema,
    RemoteAuthenticationObject: RemoteAuthenticationObjectSchema,
    RemoteAuthenticationsResponse: RemoteAuthenticationsResponseSchema,
    RenewSessionResponse: RenewSessionResponseSchema,
    ReorderTicketFormsRequest: ReorderTicketFormsRequestSchema,
    RequestCommentInput: RequestCommentInputSchema,
    RequestCreateRequest: RequestCreateRequestSchema,
    RequestEmailCCInput: RequestEmailCCInputSchema,
    RequestInput: RequestInputSchema,
    RequestObject: RequestObjectSchema,
    RequestResponse: RequestResponseSchema,
    RequestUpdateInput: RequestUpdateInputSchema,
    RequestUpdateRequest: RequestUpdateRequestSchema,
    RequestViaInput: RequestViaInputSchema,
    RequestsResponse: RequestsResponseSchema,
    ResourceCollectionObject: ResourceCollectionObjectSchema,
    ResourceCollectionResponse: ResourceCollectionResponseSchema,
    ResourceCollectionsResponse: ResourceCollectionsResponseSchema,
    ReverseLookupResponse: ReverseLookupResponseSchema,
    RoleAuthenticationObject: RoleAuthenticationObjectSchema,
    SLAPoliciesReorderRequest: SLAPoliciesReorderRequestSchema,
    SLAPoliciesResponse: SLAPoliciesResponseSchema,
    SLAPolicyFilterConditionInput: SLAPolicyFilterConditionInputSchema,
    SLAPolicyFilterConditionObject: SLAPolicyFilterConditionObjectSchema,
    SLAPolicyFilterDefinitionResponse: SLAPolicyFilterDefinitionResponseSchema,
    SLAPolicyFilterInput: SLAPolicyFilterInputSchema,
    SLAPolicyFilterObject: SLAPolicyFilterObjectSchema,
    SLAPolicyInput: SLAPolicyInputSchema,
    SLAPolicyMetricInput: SLAPolicyMetricInputSchema,
    SLAPolicyMetricObject: SLAPolicyMetricObjectSchema,
    SLAPolicyMetricSettingsInput: SLAPolicyMetricSettingsInputSchema,
    SLAPolicyObject: SLAPolicyObjectSchema,
    SLAPolicyRequest: SLAPolicyRequestSchema,
    SLAPolicyResponse: SLAPolicyResponseSchema,
    SLAPolicyTriggerInput: SLAPolicyTriggerInputSchema,
    SLAPolicyUpdateInput: SLAPolicyUpdateInputSchema,
    SLAPolicyUpdateRequest: SLAPolicyUpdateRequestSchema,
    SatisfactionRatingInput: SatisfactionRatingInputSchema,
    SatisfactionRatingObject: SatisfactionRatingObjectSchema,
    SatisfactionRatingRequest: SatisfactionRatingRequestSchema,
    SatisfactionRatingResponse: SatisfactionRatingResponseSchema,
    SatisfactionRatingsCountResponse: SatisfactionRatingsCountResponseSchema,
    SatisfactionRatingsResponse: SatisfactionRatingsResponseSchema,
    SatisfactionReasonObject: SatisfactionReasonObjectSchema,
    SatisfactionReasonResponse: SatisfactionReasonResponseSchema,
    SatisfactionReasonsResponse: SatisfactionReasonsResponseSchema,
    SavedSearchError: SavedSearchErrorSchema,
    SavedSearchInput: SavedSearchInputSchema,
    SavedSearchObject: SavedSearchObjectSchema,
    SavedSearchResponse: SavedSearchResponseSchema,
    SavedSearchValidationError: SavedSearchValidationErrorSchema,
    SavedSearchesResponse: SavedSearchesResponseSchema,
    SearchCountResponse: SearchCountResponseSchema,
    SearchExportResponse: SearchExportResponseSchema,
    SearchResponse: SearchResponseSchema,
    SearchResultObject: SearchResultObjectSchema,
    SecuritySettingsObject: SecuritySettingsObjectSchema,
    SecuritySettingsResponse: SecuritySettingsResponseSchema,
    SessionObject: SessionObjectSchema,
    SessionResponse: SessionResponseSchema,
    SessionsResponse: SessionsResponseSchema,
    SharingAgreementCreateInput: SharingAgreementCreateInputSchema,
    SharingAgreementCreateRequest: SharingAgreementCreateRequestSchema,
    SharingAgreementInput: SharingAgreementInputSchema,
    SharingAgreementObject: SharingAgreementObjectSchema,
    SharingAgreementResponse: SharingAgreementResponseSchema,
    SharingAgreementUpdateInput: SharingAgreementUpdateInputSchema,
    SharingAgreementUpdateRequest: SharingAgreementUpdateRequestSchema,
    SharingAgreementsResponse: SharingAgreementsResponseSchema,
    SkillBasedRoutingAttributeDefinitions: SkillBasedRoutingAttributeDefinitionsSchema,
    SkillBasedRoutingAttributeObject: SkillBasedRoutingAttributeObjectSchema,
    SkillBasedRoutingAttributeResponse: SkillBasedRoutingAttributeResponseSchema,
    SkillBasedRoutingAttributeValueIdsRequest: SkillBasedRoutingAttributeValueIdsRequestSchema,
    SkillBasedRoutingAttributeValueObject: SkillBasedRoutingAttributeValueObjectSchema,
    SkillBasedRoutingAttributeValueResponse: SkillBasedRoutingAttributeValueResponseSchema,
    SkillBasedRoutingAttributeValueWithoutPriorityObject:
      SkillBasedRoutingAttributeValueWithoutPriorityObjectSchema,
    SkillBasedRoutingAttributeValuesError: SkillBasedRoutingAttributeValuesErrorSchema,
    SkillBasedRoutingAttributeValuesResponse: SkillBasedRoutingAttributeValuesResponseSchema,
    SkillBasedRoutingAttributeValuesWithoutPriorityResponse:
      SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema,
    SkillBasedRoutingAttributesResponse: SkillBasedRoutingAttributesResponseSchema,
    SkillBasedRoutingTicketFulfilledResponse: SkillBasedRoutingTicketFulfilledResponseSchema,
    SubticketCreateRequest: SubticketCreateRequestSchema,
    SubticketCreateResponse: SubticketCreateResponseSchema,
    SupportAddressObject: SupportAddressObjectSchema,
    SupportAddressResponse: SupportAddressResponseSchema,
    SupportAddressesResponse: SupportAddressesResponseSchema,
    SuspendedByActorObject: SuspendedByActorObjectSchema,
    SuspendedByAgentSummaryObject: SuspendedByAgentSummaryObjectSchema,
    SuspendedTicketObject: SuspendedTicketObjectSchema,
    SuspendedTicketResponse: SuspendedTicketResponseSchema,
    SuspendedTicketsAttachmentsResponse: SuspendedTicketsAttachmentsResponseSchema,
    SuspendedTicketsExportResponse: SuspendedTicketsExportResponseSchema,
    SuspendedTicketsResponse: SuspendedTicketsResponseSchema,
    SuspendedUserSummaryObject: SuspendedUserSummaryObjectSchema,
    SuspensionCreateRequest: SuspensionCreateRequestSchema,
    SuspensionObject: SuspensionObjectSchema,
    SuspensionResponse: SuspensionResponseSchema,
    SuspensionUpdateRequest: SuspensionUpdateRequestSchema,
    SystemFieldOptionObject: SystemFieldOptionObjectSchema,
    TagCountObject: TagCountObjectSchema,
    TagCountResponse: TagCountResponseSchema,
    TagListTagObject: TagListTagObjectSchema,
    TagsAddRequest: TagsAddRequestSchema,
    TagsByObjectIdResponse: TagsByObjectIdResponseSchema,
    TagsRequest: TagsRequestSchema,
    TagsResponse: TagsResponseSchema,
    TargetBasecamp: TargetBasecampSchema,
    TargetCampfire: TargetCampfireSchema,
    TargetClickatell: TargetClickatellSchema,
    TargetCommonFields: TargetCommonFieldsSchema,
    TargetEmail: TargetEmailSchema,
    TargetFailureObject: TargetFailureObjectSchema,
    TargetFailureResponse: TargetFailureResponseSchema,
    TargetFailuresResponse: TargetFailuresResponseSchema,
    TargetFlowdock: TargetFlowdockSchema,
    TargetGetSatisfaction: TargetGetSatisfactionSchema,
    TargetHTTP: TargetHTTPSchema,
    TargetJira: TargetJiraSchema,
    TargetObject: TargetObjectSchema,
    TargetPivotal: TargetPivotalSchema,
    TargetResponse: TargetResponseSchema,
    TargetTwitter: TargetTwitterSchema,
    TargetURL: TargetURLSchema,
    TargetYammer: TargetYammerSchema,
    TargetsResponse: TargetsResponseSchema,
    TaskItemCreateRequest: TaskItemCreateRequestSchema,
    TaskItemInstanceObject: TaskItemInstanceObjectSchema,
    TaskItemInstanceResponse: TaskItemInstanceResponseSchema,
    TaskItemInstancesResponse: TaskItemInstancesResponseSchema,
    TaskItemUpdateRequest: TaskItemUpdateRequestSchema,
    TaskListByTicketIdResponse: TaskListByTicketIdResponseSchema,
    TaskListCreateRequest: TaskListCreateRequestSchema,
    TaskListCreateResponse: TaskListCreateResponseSchema,
    TaskListInstanceObject: TaskListInstanceObjectSchema,
    TaskListInstanceResponse: TaskListInstanceResponseSchema,
    TaskListInstanceUpdateRequest: TaskListInstanceUpdateRequestSchema,
    TaskListObject: TaskListObjectSchema,
    TaskListTemplateCreateRequest: TaskListTemplateCreateRequestSchema,
    TaskListTemplateObject: TaskListTemplateObjectSchema,
    TaskListTemplateResponse: TaskListTemplateResponseSchema,
    TaskListTemplateUpdateRequest: TaskListTemplateUpdateRequestSchema,
    TaskListTemplatesResponse: TaskListTemplatesResponseSchema,
    TaskListValidationErrorResponse: TaskListValidationErrorResponseSchema,
    TaskObject: TaskObjectSchema,
    TaskObjectLinkCreateRequest: TaskObjectLinkCreateRequestSchema,
    TaskObjectLinkObject: TaskObjectLinkObjectSchema,
    TaskObjectLinkResponse: TaskObjectLinkResponseSchema,
    TaskObjectLinkUserObject: TaskObjectLinkUserObjectSchema,
    TaskObjectLinksResponse: TaskObjectLinksResponseSchema,
    TasksByTaskListTemplateIdResponse: TasksByTaskListTemplateIdResponseSchema,
    TicketAuditObject: TicketAuditObjectSchema,
    TicketAuditResponse: TicketAuditResponseSchema,
    TicketAuditViaObject: TicketAuditViaObjectSchema,
    TicketAuditsCountResponse: TicketAuditsCountResponseSchema,
    TicketAuditsResponse: TicketAuditsResponseSchema,
    TicketAuditsResponseNoneCursor: TicketAuditsResponseNoneCursorSchema,
    TicketBulkImportRequest: TicketBulkImportRequestSchema,
    TicketChatCommentRedactionResponse: TicketChatCommentRedactionResponseSchema,
    TicketCommentObject: TicketCommentObjectSchema,
    TicketCommentResponse: TicketCommentResponseSchema,
    TicketCommentsCountResponse: TicketCommentsCountResponseSchema,
    TicketCommentsResponse: TicketCommentsResponseSchema,
    TicketContentPin: TicketContentPinSchema,
    TicketCreateRequest: TicketCreateRequestSchema,
    TicketCreateVoicemailTicketInput: TicketCreateVoicemailTicketInputSchema,
    TicketCreateVoicemailTicketRequest: TicketCreateVoicemailTicketRequestSchema,
    TicketCreateVoicemailTicketVoiceCommentInput:
      TicketCreateVoicemailTicketVoiceCommentInputSchema,
    TicketFieldCountResponse: TicketFieldCountResponseSchema,
    TicketFieldCustomStatusObject: TicketFieldCustomStatusObjectSchema,
    TicketFieldInput: TicketFieldInputSchema,
    TicketFieldObject: TicketFieldObjectSchema,
    TicketFieldOptionInput: TicketFieldOptionInputSchema,
    TicketFieldOptionUpdateInput: TicketFieldOptionUpdateInputSchema,
    TicketFieldRelationshipFilterCondition: TicketFieldRelationshipFilterConditionSchema,
    TicketFieldRequest: TicketFieldRequestSchema,
    TicketFieldResponse: TicketFieldResponseSchema,
    TicketFieldUpdateInput: TicketFieldUpdateInputSchema,
    TicketFieldUpdateRequest: TicketFieldUpdateRequestSchema,
    TicketFieldValueInput: TicketFieldValueInputSchema,
    TicketFieldsResponse: TicketFieldsResponseSchema,
    TicketFieldsShowManyResponse: TicketFieldsShowManyResponseSchema,
    TicketFormAgentConditionObject: TicketFormAgentConditionObjectSchema,
    TicketFormEndUserConditionObject: TicketFormEndUserConditionObjectSchema,
    TicketFormInput: TicketFormInputSchema,
    TicketFormObject: TicketFormObjectSchema,
    TicketFormRequest: TicketFormRequestSchema,
    TicketFormResponse: TicketFormResponseSchema,
    TicketFormStatusObject: TicketFormStatusObjectSchema,
    TicketFormStatusesCreateParams: TicketFormStatusesCreateParamsSchema,
    TicketFormStatusesParams: TicketFormStatusesParamsSchema,
    TicketFormStatusesResponse: TicketFormStatusesResponseSchema,
    TicketFormStatusesUpdateParams: TicketFormStatusesUpdateParamsSchema,
    TicketFormUpdateInput: TicketFormUpdateInputSchema,
    TicketFormUpdateRequest: TicketFormUpdateRequestSchema,
    TicketFormsResponse: TicketFormsResponseSchema,
    TicketImportInput: TicketImportInputSchema,
    TicketImportRequest: TicketImportRequestSchema,
    TicketMergeInput: TicketMergeInputSchema,
    TicketMetricEventBaseObject: TicketMetricEventBaseObjectSchema,
    TicketMetricEventsResponse: TicketMetricEventsResponseSchema,
    TicketMetricObject: TicketMetricObjectSchema,
    TicketMetricTimeObject: TicketMetricTimeObjectSchema,
    TicketMetricsByTicketMetricIdResponse: TicketMetricsByTicketMetricIdResponseSchema,
    TicketMetricsResponse: TicketMetricsResponseSchema,
    TicketObject: TicketObjectSchema,
    TicketPriorityEnum: TicketPriorityEnumSchema,
    TicketRedactionConflictError: TicketRedactionConflictErrorSchema,
    TicketRelatedInformation: TicketRelatedInformationSchema,
    TicketResponse: TicketResponseSchema,
    TicketSkipCreateInput: TicketSkipCreateInputSchema,
    TicketSkipCreation: TicketSkipCreationSchema,
    TicketSkipObject: TicketSkipObjectSchema,
    TicketSkipsResponse: TicketSkipsResponseSchema,
    TicketUpdateRequest: TicketUpdateRequestSchema,
    TicketUpdateResponse: TicketUpdateResponseSchema,
    TicketsCreateRequest: TicketsCreateRequestSchema,
    TicketsResponse: TicketsResponseSchema,
    TicketsUpdateRequest: TicketsUpdateRequestSchema,
    TimeBasedExportIncrementalTicketsResponse: TimeBasedExportIncrementalTicketsResponseSchema,
    TimeBasedExportIncrementalUsersResponse: TimeBasedExportIncrementalUsersResponseSchema,
    TrialAccountAddressInput: TrialAccountAddressInputSchema,
    TrialAccountAgentInput: TrialAccountAgentInputSchema,
    TrialAccountInput: TrialAccountInputSchema,
    TrialAccountObject: TrialAccountObjectSchema,
    TrialAccountOwnerInput: TrialAccountOwnerInputSchema,
    TrialAccountPartnerInput: TrialAccountPartnerInputSchema,
    TrialAccountRemoteAuthenticationInput: TrialAccountRemoteAuthenticationInputSchema,
    TrialAccountRequest: TrialAccountRequestSchema,
    TrialAccountResponse: TrialAccountResponseSchema,
    TriggerActionDefinitionObject: TriggerActionDefinitionObjectSchema,
    TriggerActionDiffObject: TriggerActionDiffObjectSchema,
    TriggerActionObject: TriggerActionObjectSchema,
    TriggerBatchRequest: TriggerBatchRequestSchema,
    TriggerBulkUpdateItem: TriggerBulkUpdateItemSchema,
    TriggerBulkUpdateRequest: TriggerBulkUpdateRequestSchema,
    TriggerCategoriesResponse: TriggerCategoriesResponseSchema,
    TriggerCategory: TriggerCategorySchema,
    TriggerCategoryBatchRequest: TriggerCategoryBatchRequestSchema,
    TriggerCategoryRequest: TriggerCategoryRequestSchema,
    TriggerCategoryResponse: TriggerCategoryResponseSchema,
    TriggerCategoryRuleCounts: TriggerCategoryRuleCountsSchema,
    TriggerChangeObject: TriggerChangeObjectSchema,
    TriggerConditionDefinitionObjectAll: TriggerConditionDefinitionObjectAllSchema,
    TriggerConditionDefinitionObjectAny: TriggerConditionDefinitionObjectAnySchema,
    TriggerConditionDiffObject: TriggerConditionDiffObjectSchema,
    TriggerConditionObject: TriggerConditionObjectSchema,
    TriggerConditionsDiffObject: TriggerConditionsDiffObjectSchema,
    TriggerConditionsObject: TriggerConditionsObjectSchema,
    TriggerDefinitionObject: TriggerDefinitionObjectSchema,
    TriggerDefinitionResponse: TriggerDefinitionResponseSchema,
    TriggerLimitsResponse: TriggerLimitsResponseSchema,
    TriggerObject: TriggerObjectSchema,
    TriggerReorderRequest: TriggerReorderRequestSchema,
    TriggerResponse: TriggerResponseSchema,
    TriggerRevisionErrorResponse: TriggerRevisionErrorResponseSchema,
    TriggerRevisionObject: TriggerRevisionObjectSchema,
    TriggerRevisionResponse: TriggerRevisionResponseSchema,
    TriggerRevisionsResponse: TriggerRevisionsResponseSchema,
    TriggerSnapshotObject: TriggerSnapshotObjectSchema,
    TriggerUpdateObject: TriggerUpdateObjectSchema,
    TriggerUpdateRequest: TriggerUpdateRequestSchema,
    TriggerValidationResponse: TriggerValidationResponseSchema,
    TriggerWithCategoryRequest: TriggerWithCategoryRequestSchema,
    TriggersResponse: TriggersResponseSchema,
    TwitterChannelObject: TwitterChannelObjectSchema,
    TwitterChannelResponse: TwitterChannelResponseSchema,
    TwitterChannelTwicketStatusResponse: TwitterChannelTwicketStatusResponseSchema,
    TwitterChannelsResponse: TwitterChannelsResponseSchema,
    UpdateApiTokenRequest: UpdateApiTokenRequestSchema,
    UpdateEmailSettingsRequest: UpdateEmailSettingsRequestSchema,
    UpdateGroupRequest: UpdateGroupRequestSchema,
    UpdateOrganizationRequest: UpdateOrganizationRequestSchema,
    UpdateResourceResult: UpdateResourceResultSchema,
    UpdateTicketFormStatusesParams: UpdateTicketFormStatusesParamsSchema,
    UserBrandSeparationInput: UserBrandSeparationInputSchema,
    UserCloneRequest: UserCloneRequestSchema,
    UserCreateInput: UserCreateInputSchema,
    UserEntitlementObject: UserEntitlementObjectSchema,
    UserEntitlementsFullResponse: UserEntitlementsFullResponseSchema,
    UserFieldInput: UserFieldInputSchema,
    UserFieldObject: UserFieldObjectSchema,
    UserFieldOptionCreateOrUpdateInput: UserFieldOptionCreateOrUpdateInputSchema,
    UserFieldOptionInput: UserFieldOptionInputSchema,
    UserFieldOptionRequest: UserFieldOptionRequestSchema,
    UserFieldOptionUpdateInput: UserFieldOptionUpdateInputSchema,
    UserFieldPermissionsInput: UserFieldPermissionsInputSchema,
    UserFieldPermissionsRoleInput: UserFieldPermissionsRoleInputSchema,
    UserFieldRelationshipFilterCondition: UserFieldRelationshipFilterConditionSchema,
    UserFieldRequest: UserFieldRequestSchema,
    UserFieldResponse: UserFieldResponseSchema,
    UserFieldUpdateInput: UserFieldUpdateInputSchema,
    UserFieldUpdateRequest: UserFieldUpdateRequestSchema,
    UserFieldsReorderRequest: UserFieldsReorderRequestSchema,
    UserFieldsResponse: UserFieldsResponseSchema,
    UserForAdmin: UserForAdminSchema,
    UserForEndUser: UserForEndUserSchema,
    UserIdentitiesResponse: UserIdentitiesResponseSchema,
    UserIdentityCreateInput: UserIdentityCreateInputSchema,
    UserIdentityCreateRequest: UserIdentityCreateRequestSchema,
    UserIdentityInput: UserIdentityInputSchema,
    UserIdentityObject: UserIdentityObjectSchema,
    UserIdentityResponse: UserIdentityResponseSchema,
    UserIdentityUpdateInput: UserIdentityUpdateInputSchema,
    UserIdentityUpdateRequest: UserIdentityUpdateRequestSchema,
    UserInput: UserInputSchema,
    UserMergeInput: UserMergeInputSchema,
    UserMigrationExecutionResult: UserMigrationExecutionResultSchema,
    UserMigrationJobStatus: UserMigrationJobStatusSchema,
    UserMigrationJobStatusResponse: UserMigrationJobStatusResponseSchema,
    UserMoveReferencesRequest: UserMoveReferencesRequestSchema,
    UserMoveReferencesResponse: UserMoveReferencesResponseSchema,
    UserObject: UserObjectSchema,
    UserOrganizationMembershipInput: UserOrganizationMembershipInputSchema,
    UserOrganizationMembershipRequest: UserOrganizationMembershipRequestSchema,
    UserPasswordRequirementsResponse: UserPasswordRequirementsResponseSchema,
    UserRelatedObject: UserRelatedObjectSchema,
    UserRelatedResponse: UserRelatedResponseSchema,
    UserRequest: UserRequestSchema,
    UserResponse: UserResponseSchema,
    UserSettingsResponse: UserSettingsResponseSchema,
    UserSettingsUpdateRequest: UserSettingsUpdateRequestSchema,
    UserUpdateInput: UserUpdateInputSchema,
    UserUpdateRequest: UserUpdateRequestSchema,
    UserUpdateWithSeparationRequest: UserUpdateWithSeparationRequestSchema,
    UsersRequest: UsersRequestSchema,
    UsersResponse: UsersResponseSchema,
    ViaObject: ViaObjectSchema,
    ViewConditionInput: ViewConditionInputSchema,
    ViewCountObject: ViewCountObjectSchema,
    ViewCountResponse: ViewCountResponseSchema,
    ViewCountsResponse: ViewCountsResponseSchema,
    ViewExportResponse: ViewExportResponseSchema,
    ViewInput: ViewInputSchema,
    ViewObject: ViewObjectSchema,
    ViewOutputInput: ViewOutputInputSchema,
    ViewPreviewConditionInput: ViewPreviewConditionInputSchema,
    ViewPreviewCountConditionInput: ViewPreviewCountConditionInputSchema,
    ViewPreviewCountInput: ViewPreviewCountInputSchema,
    ViewPreviewCountRequest: ViewPreviewCountRequestSchema,
    ViewPreviewInput: ViewPreviewInputSchema,
    ViewPreviewOutputInput: ViewPreviewOutputInputSchema,
    ViewPreviewRequest: ViewPreviewRequestSchema,
    ViewRequest: ViewRequestSchema,
    ViewResponse: ViewResponseSchema,
    ViewRestrictionInput: ViewRestrictionInputSchema,
    ViewUpdateInput: ViewUpdateInputSchema,
    ViewUpdateRequest: ViewUpdateRequestSchema,
    ViewsCountResponse: ViewsCountResponseSchema,
    ViewsResponse: ViewsResponseSchema,
    WhatsappTemplateLanguagesResponse: WhatsappTemplateLanguagesResponseSchema,
    WhatsappTemplateObject: WhatsappTemplateObjectSchema,
    WhatsappTemplatesResponse: WhatsappTemplatesResponseSchema,
    WorkspaceInput: WorkspaceInputSchema,
    WorkspaceObject: WorkspaceObjectSchema,
    WorkspaceResponse: WorkspaceResponseSchema,
  })
  .get(
    '/api/v2/:target_type/:target_id/relationship_fields/:field_id/:source_type',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetSourcesByTargetParams,
      response: { 200: 'ReverseLookupResponse' },
      detail: {
        tags: ['Lookup Relationships'],
        summary: 'Get sources by target',
        description:
          'Returns a list of source objects whose values are populated with the id of a related target object.  For example,\nif you have a lookup field called "Success Manager" on a ticket, this endpoint can answer the question,\n"What tickets (sources) is this user (found by `target_type` and `target_id`)\nassigned as the \'Success Manager\' (field referenced by `field_id`)?"\n\nThis endpoint also resolves [multi-lookup fields](/api-reference/ticketing/lookup_relationships/lookup_relationships/#about-multi-lookup-relationship-fields).\nPass the multi-lookup field\'s id as `field_id` and "zen:ticket" as `source_type` to list the tickets that\nreference a target record through the field. Multi-lookup reverse lookups are resolved through search, so tickets\nthe requesting agent can\'t view are excluded.\n\n#### Allowed For\n\n* Agents\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nFor a multi-lookup `field_id`, only cursor pagination applies. Offset pagination parameters are ignored and the\nresponse uses cursor pagination.\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
        operationId: 'GetSourcesByTarget',
        security: [{ oauth2: ['read'] }],
      },
    },
  )
  .get('/api/v2/account/email_settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EmailSettingsResponse' },
    detail: {
      tags: ['Account Settings'],
      summary: 'Show Email Settings',
      description:
        'Returns the email settings for the account.\n\n#### Allowed For\n\n* Admins\n* Agents with extensions_and_channel_management permission\n',
      operationId: 'GetAccountEmailSettings',
    },
  })
  .put('/api/v2/account/email_settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateEmailSettingsRequest',
    response: { 200: 'EmailSettingsResponse', 400: ApiModel.UpdateAccountEmailSettingsResponse400 },
    detail: {
      tags: ['Account Settings'],
      summary: 'Update Email Settings',
      description:
        'Updates email settings for the account.\n\n#### Allowed For\n\n* Admins\n* Agents with extensions_and_channel_management permission\n',
      operationId: 'UpdateAccountEmailSettings',
    },
  })
  .get('/api/v2/account/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowAccountSettingsQuery,
    response: { 200: 'AccountSettingsResponse' },
    detail: {
      tags: ['Account Settings'],
      summary: 'Show Settings',
      description:
        'Shows the settings that are available for the account.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowAccountSettings',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .put('/api/v2/account/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountSettingsUpdateRequest',
    response: { 200: 'AccountSettingsResponse' },
    detail: {
      tags: ['Account Settings'],
      summary: 'Update Account Settings',
      description:
        'Updates settings for the account. See [JSON Format](#json-format) above for the settings you can update.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateAccountSettings',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .post('/api/v2/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TrialAccountRequest',
    response: { 201: 'TrialAccountResponse' },
    detail: {
      tags: ['Reseller'],
      summary: 'Create Trial Account',
      operationId: 'CreateTrialAccount',
      security: [{ oauth2: ['accounts:write'] }],
    },
  })
  .get('/api/v2/accounts/available', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.VerifySubdomainAvailabilityQuery,
    response: { 200: ApiModel.VerifySubdomainAvailabilityResponse200 },
    detail: {
      tags: ['Reseller'],
      summary: 'Verify Subdomain Availability',
      description:
        'Zendesk Support credentials are not required to access this endpoint. You can use any Zendesk Support subdomain.\n\nReturns "true" if the subdomain is available.\n',
      operationId: 'VerifySubdomainAvailability',
      security: [{ oauth2: ['accounts:read'] }],
    },
  })
  .get('/api/v2/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListActivitiesQuery,
    response: { 200: 'ActivitiesResponse' },
    detail: {
      tags: ['Activity Stream'],
      summary: 'List Activities',
      description:
        'Lists ticket activities in the last 30 days affecting the agent making the request.\nAlso sideloads the following arrays of user records:\n\n- actors - All actors involved in the listed activities\n- users - All users involved in the listed activities\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListActivities',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/activities/:activity_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowActivityParams,
    response: { 200: 'ActivityResponse' },
    detail: {
      tags: ['Activity Stream'],
      summary: 'Show Activity',
      description: 'Lists a specific activity.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowActivity',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/activities/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ActivitiesCountResponse' },
    detail: {
      tags: ['Activity Stream'],
      summary: 'Count Activities',
      description:
        'Returns an approximate count of ticket activities in the last 30 days affecting the agent making the request. If the count exceeds 100,000, the count will return a cached result. This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents',
      operationId: 'CountActivities',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/any_channel/channelback/report_error', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.ReportChannelbackErrorResponse200 },
    detail: {
      tags: ['Channel Framework'],
      summary: 'Report Channelback Error to Zendesk',
      description:
        '#### Allowed For\n\n* Admins\n\n#### Request parameters\n\nThe POST request takes a JSON object parameter which contains information about the\nproblematic [channelback](/documentation/channel_framework/understanding-the-channel-framework/channelback/).\n\n| Name               | Type      | Required  | Comments\n| ------------------ | ----------| --------- | -------------------\n| instance_push_id   | string    | yes       | The ID of the account to which data will be pushed.  This was passed to the integration service when the administrator set up the account\n| external_id        | string    | yes       | Unique identifier of the external resource from the original channelback (string)\n| description        | string    | no        | A human readable description of the error\n| request_id         | string    | no        | A unique identifier for the request\n\n\n#### Response format\n\nThe response does not include a response body\n',
      operationId: 'ReportChannelbackError',
      security: [{ oauth2: ['any_channel:write'] }],
    },
  })
  .post('/api/v2/any_channel/push', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ChannelFrameworkPushResultsResponse' },
    detail: {
      tags: ['Channel Framework'],
      summary: 'Push Content to Support',
      description:
        "Pushes Channel framework content to Zendesk.\n\n#### Allowed For\n\n* Admins\n\n#### Request parameters\n\nThe POST request takes a JSON object parameter which contains data about all\nthe resources that the client is pushing.\n\n| Name               | Type      | Required  | Comments\n| ------------------ | ----------| --------- | -------------------\n| instance_push_id   | string    | yes       | The account ID where data will be pushed. This was passed to the integration service when the administrator set up the account\n| request_id         | string    | no        | A unique identifier for the push request\n| external_resources | array     | yes       | The [resources](#external_resource-object) to push\n\n#### external_resource object\n\n| Name               | Type                               | Max length | Mandatory | Comments\n|------------------- | ---------------------------------- |------------| --------- | ----------\n| external_id        | string                             | 255        | yes       | Unique identifier of the external resource. Must be ASCII characters\n| internal_note      | boolean                            |            | no        | If true creates a new internal note comment\n| message            | string                             | 65535      | yes       | Text to be converted to a ticket or comment\n| html_message       | string                             | 65535      | no        | HTML version of message\n| parent_id          | string                             | 511        | no        | Unique identifier of the external resource for which this is a response. Used to choose the correct thread. Responses may include `parent_id` or `thread_id`, but not both. See [Conversation threads](/documentation/channel_framework/understanding-the-channel-framework/pull_endpoint/#conversation-threads)\n| thread_id          | string                             | 255        | no        | Arbitrary identifier of the thread to which this item should belong. Responses may include `parent_id` or `thread_id`, but not both. See [Conversation threads](/documentation/channel_framework/understanding-the-channel-framework/pull_endpoint/#conversation-threads)\n| created_at         | string                             |            | yes       | When the resource was created in the origin system, as an ISO 8601 extended format date-time. Example: '2015-09-08T22:48:09Z'\n| author             | object                             |            | yes       | See [author object](#author-object) below\n| display_info       | array                              |            | no        | Array of integration-specific data used by apps to modify the agent UI. See [display_info object](#display_info-object) below\n| allow_channelback  | boolean                            |            | no        | If false, prevents the agent from making additional comments on the message in the Zendesk interface\n| fields             | array                              |            | no        | Array of ticket fields to set in Zendesk and their values. See [fields array](#fields-array)\n| file_urls          | array                              | 10         | no        | Array of files to be imported into Zendesk. See [file urls](/documentation/channel_framework/understanding-the-channel-framework/pull_endpoint/#file-urls) in the Channel framework docs\n\n#### author object\n\n| Name        | Type   | Max chars | Mandatory | Comments\n|------------ | ------ |---------- |---------- |-----------\n| external_id | string | 255       | yes       | Unique identifier of the user in the origin service\n| name        | string | 255       | no        | If not supplied, defaults to external id\n| image_url   | string | 255       | no        | URL to an image for the user\n| locale      | String | 255       | no        | The user's locale. Must be one of the supported [locales](/api-reference/ticketing/account-configuration/locales/#list-available-public-locales) in Zendesk\n| fields      | array  |           | no        | Array of items containing user field identifier ('id') and value of field ('value'.)  For system fields ('notes' or 'details'), the identifier is the English name. For custom fields, the identifier may be the ID or the name\n\n#### display_info object\n\n| Name | Type   | Max chars | Mandatory | Comments\n|----- | ------ |---------- |---------- |-----------\n| type | string | 255       | yes       | Globally unique type identifier defined by the integration origin service. Examples: a GUID or URI\n| data | string | 65535     | yes       | JSON data containing display hints\n\n#### fields array\n\nThe `fields` array lists ticket fields to set in Zendesk and their values. Each item consists of a field identifier (`id`) and a value (`value`) for the field. For Zendesk system fields such as `subject`, the identifier is the English name. For custom fields, the identifier may be a field ID or a name. See [Ticket Fields](/api-reference/ticketing/tickets/ticket_fields/).\n\nThe `fields` array can only set ticket values on ticket creation, not on ticket updates.\n\n#### Response format\n\nThe response is a JSON object containing a single key:\n\n| Name      | Type     | Comments\n| --------- | -------- | -------------------\n| results   | array    | An array of [result objects](#result-object)\n\nThe `results` array contains an entry for each item in the incoming `external_resources` array, in the\nsame order.  For example, if you call `push` with 3 external resources, a successful response will include\n`results` with three entries, corresponding to your 3 resources.\n\n#### result object\n\n| Name                 | Type                           | Comments\n| -------------------- | ------------------------------ | -------------------\n| external_resource_id | string                         | The external ID of the resource, as passed in\n| status               | object                         | The status of the import for the indicated resource. See [status object](#status-object)\n\n#### status object\n\n| Name        | Type   | Comments\n| ----------- | ------ | -------------------\n| code        | string | A code indicating the status of the import of the resource, as described in [status codes](#status-codes)\n| description | string | In the case of an exception, a description of the exception. Otherwise, not present.\n\n#### status codes\n\n| Key                                       | Description\n| ----------------------------------------- | ----------------\n| success                                   | The external resource was successfully converted to a ticket or comment\n| already_imported                          | Reimport of the external resource was skipped due to a pre-existing ticket or comment for the resource\n| could_not_locate_parent_external_resource | The parent resource, as identified by parent_id in the [request](#request-parameters), could not be found. The unrecognized parent ID is returned in the description of the [status](#status-object)\n| processing_error                          | An internal exception occurred while processing the resource. See `description` in the [status object](#status-object)\n| halted                                    | This resource was not processed because processing of previous resources failed\n",
      operationId: 'PushContentToSupport',
      security: [{ oauth2: ['any_channel:write'] }],
    },
  })
  .post('/api/v2/any_channel/validate_token', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.ValidateTokenResponse200 },
    detail: {
      tags: ['Channel Framework'],
      summary: 'Validate Token',
      description:
        '#### Allowed For\n\n* Admins\n\n#### Request parameters\n\nThe POST request takes a JSON object parameter which contains the token to be validated.\n\n| Name               | Type      | Required  | Comments\n| ------------------ | ----------| --------- | -------------------\n| instance_push_id   | string    | yes       | The ID of the account to which data will be pushed. This was passed to the integration service when the administrator set up the account\n| request_id         | string    | no        | A unique identifier for the push request\n\n#### Response format\n\nThe response body is empty.\n',
      operationId: 'ValidateToken',
      security: [{ oauth2: ['any_channel:write'] }],
    },
  })
  .get('/api/v2/api_tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListApiTokensQuery,
    response: { 200: 'ApiTokensResponse', 403: 'ApiTokenErrorResponse', 404: t.Void() },
    detail: {
      tags: ['API Tokens'],
      summary: 'List API Tokens',
      description:
        'Lists the API tokens for the account. Token values are truncated in the response — see the\n`visible_token` property.\n\n**Deprecated.** API tokens are being removed as a supported authentication method for API\nrequests. This endpoint is scheduled for removal on April 30, 2027.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
      operationId: 'ListApiTokens',
    },
  })
  .post('/api/v2/api_tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateApiTokenRequest',
    response: {
      201: 'ApiTokenResponse',
      403: 'ApiTokenErrorResponse',
      404: t.Void(),
      422: 'ApiTokenValidationErrorResponse',
    },
    detail: {
      tags: ['API Tokens'],
      summary: 'Create API Token',
      description:
        "Creates a new API token for the account. The response includes the full, unencrypted token\nvalue in the `token` property. This is the only time the full value is returned — store it\nsecurely, as it can't be retrieved again. On every subsequent request, the token is\nrepresented by its truncated `visible_token` value instead.\n\n**Deprecated.** API tokens are being removed as a supported authentication method for API\nrequests. This endpoint is scheduled for removal on April 30, 2027.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n",
      operationId: 'CreateApiToken',
    },
  })
  .put('/api/v2/api_tokens/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateApiTokenParams,
    body: 'UpdateApiTokenRequest',
    response: {
      200: 'ApiTokenResponse',
      403: 'ApiTokenErrorResponse',
      404: 'ApiTokenErrorResponse',
      422: 'ApiTokenValidationErrorResponse',
    },
    detail: {
      tags: ['API Tokens'],
      summary: 'Update API Token',
      description:
        'Updates the description of an API token, or activates or deactivates it. Setting `active` to\nfalse deactivates the token, preventing it from being used to authenticate future API\nrequests without deleting it.\n\n**Deprecated.** API tokens are being removed as a supported authentication method for API\nrequests. This endpoint is scheduled for removal on April 30, 2027.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
      operationId: 'UpdateApiToken',
    },
  })
  .delete('/api/v2/api_tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteApiTokenParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      403: 'ApiTokenErrorResponse',
      404: 'ApiTokenErrorResponse',
    },
    detail: {
      tags: ['API Tokens'],
      summary: 'Delete API Token',
      description:
        "Permanently deletes an API token. An active token can't be deleted — it must be deactivated\nfirst by setting `active` to false on the Update API Token request.\n\n**Deprecated.** API tokens are being removed as a supported authentication method for API\nrequests. This endpoint is scheduled for removal on April 30, 2027.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n",
      operationId: 'DeleteApiToken',
    },
  })
  .post('/api/v2/approval_clarification_flow_messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.CreateApprovalClarificationFlowMessageBody,
    response: {
      201: 'ApprovalClarificationFlowMessagesShowResponse',
      400: ApiModel.CreateApprovalClarificationFlowMessageResponse400,
      403: ApiModel.CreateApprovalClarificationFlowMessageResponse403,
      404: ApiModel.CreateApprovalClarificationFlowMessageResponse404,
      422: ApiModel.CreateApprovalClarificationFlowMessageResponse422,
    },
    detail: {
      tags: ['Approval Requests'],
      summary: 'Create Approval Clarification Flow Message',
      description:
        "Adds a message to the clarification flow thread for an approval request and returns the\nfull, updated thread.\n\n#### Allowed For\n\n* The approval request's assignee or creator, the ticket assignee, or a member of the\n  assigned group\n* Any user who can view the ticket\n",
      operationId: 'CreateApprovalClarificationFlowMessage',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/approval_clarification_flow_messages/:approval_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowApprovalClarificationFlowMessagesParams,
    response: {
      200: 'ApprovalClarificationFlowMessagesShowResponse',
      403: ApiModel.ShowApprovalClarificationFlowMessagesResponse403,
      404: ApiModel.ShowApprovalClarificationFlowMessagesResponse404,
    },
    detail: {
      tags: ['Approval Requests'],
      summary: 'Show Approval Clarification Flow Messages',
      description:
        "Returns the clarification flow thread (comments exchanged between the requester and the\napprover) for an approval request.\n\n#### Allowed For\n\n* Agents\n* End users who can view the approval request's ticket, or who are its assignee\n",
      operationId: 'ShowApprovalClarificationFlowMessages',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/approval_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListApprovalRequestsQuery,
    response: { 200: 'ApprovalRequestsListResponse', 400: 'ApprovalRequestErrors' },
    detail: {
      tags: ['Approval Requests'],
      summary: 'List Approval Requests',
      description:
        "Lists all approval requests for the current account with optional filtering by status and assignee.\n\n#### Allowed For\n\n* Admins\n\n#### Query Parameters\n\n| Name                      | Type   | Description\n|---------------------------|--------|--------------------------------------------------------------------------------------------\n| filter[status]            | string | Filter by a comma-separated list of one or more approval statuses. Values: active, approved, rejected, withdrawn. Case-insensitive\n| filter[assignee_user_id]  | string | Filter by a comma-separated list of assigned user ids. Maximum 100 ids\n| filter[assignee_group_id] | string | Filter by a comma-separated list of assigned group ids. Maximum 100 ids\n| include                   | string | Comma-separated list of extra fields to sideload. Supports `deeplinks` — adds a `deeplink` field to each approval request, resolving to that request's agent-facing or Help Center decision page. Omitting `include` leaves the response unchanged.\n\n`include=deeplinks` requires the `approvals_api_parity` feature to be enabled for the account. When it isn't, `include=deeplinks` is silently ignored: no `deeplink` field is added, and the rest of the response is unaffected.\n\n#### Filtering Logic\n\n- When multiple values are provided for a filter, `or` logic is used. For example, `filter[status]=active,approved` is evaluated as `status=active OR status=approved`.\n- If multiple filters are applied to a single request, `AND` logic is used. For example, `filter[status]=active AND filter[assignee_user_id]=123`.\n- Each filter parameter supports a maximum 100 values.\n- Numeric ids must be valid integers.\n\n#### Pagination\n\nThis endpoint supports cursor-based pagination. Use `after_cursor` and `before_cursor` parameters to navigate through results.\n",
      operationId: 'ListApprovalRequests',
      security: [{ oauth2: ['read'] }],
    },
  })
  .post('/api/v2/approval_requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApprovalRequestCreateRequest',
    response: { 201: 'ApprovalRequestCreateResponse', 422: 'ApprovalRequestErrors' },
    detail: {
      tags: ['Approval Requests'],
      summary: 'Create Approval Request',
      description:
        'Creates one or more approval requests for a ticket.\n\nWhen manual approval requests are turned off for the account, approval requests can still be created through this API. Approval requests created by the API have a `Sent by` value of `API`.\n\n#### Allowed For\n\n* System users (flowstate)\n* Agents\n\n#### Single approval request\n\nTo create a single approval request, supply a top-level `assignee_user_id` or `assignee_group_id`. This is helpful when only one approval is required or approvals need to be received in a specific order.\n\nThe response returns the created request under the\n`approval_request` key. See the **Example body** and **Example response(s)**\nsections below for the single-request request and response shapes.\n\n#### Parallel approval requests\n\nTo create multiple approval requests at once, for the approvers to review and respond to in parallel, supply an `approval_requests` array. The approval request\'s `subject` and `message` are set once at the top level and apply to every individual approval request in the array.\n\nThe approval requests are created atomically as an array under the `approval_requests` key, and all share the same `approval_workflow_instance_id`. If any of the approval request entries are invalid, none of the requests are created. To avoid invalid entries, do the following:\n\n * Specify exactly one `assignee_user_id` or `assignee_group_id` for each entry in the `approval_requests` array.\n * Make sure you don\'t combine a top-level `assignee_user_id` or `assignee_group_id` with the\n  `approval_requests` array. Doing so returns a `422`.\n\nExample request:\n\n```bash\ncurl https://{subdomain}.zendesk.com/api/v2/approval_requests \\\n  -H "Content-Type: application/json" -X POST \\\n  -d \'{"ticket_id": 123, "subject": "Budget Approval", "message": "Please approve the Q1 budget", "approval_requests": [{"assignee_user_id": 101}, {"assignee_group_id": 202}]}\' \\\n  -v -u {email_address}/token:{api_token}\n```\n\nExample response:\n\n```json\n{\n  "approval_requests": [\n    {\n      "id": "01KFP3S9EVXF9CKAYY080NV98C",\n      "approval_workflow_instance_id": "01KFP3S9EVXF9CKAYY080NV98D",\n      "subject": "Budget Approval",\n      "message": "Please approve the Q1 budget",\n      "status": "active",\n      "created_at": "2026-01-23T19:02:36Z",\n      "created_by_id": 789,\n      "assignee_user_id": 101,\n      "assignee_group_id": null,\n      "ticket_id": 123,\n      "origination_type": "API_ORIGINATION"\n    },\n    {\n      "id": "01KFP3S9EVXF9CKAYY080NV98E",\n      "approval_workflow_instance_id": "01KFP3S9EVXF9CKAYY080NV98D",\n      "subject": "Budget Approval",\n      "message": "Please approve the Q1 budget",\n      "status": "active",\n      "created_at": "2026-01-23T19:02:36Z",\n      "created_by_id": 789,\n      "assignee_user_id": null,\n      "assignee_group_id": 202,\n      "ticket_id": 123,\n      "origination_type": "API_ORIGINATION"\n    }\n  ]\n}\n```\n',
      operationId: 'CreateApprovalRequest',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ShowApprovalWorkflowInstanceApprovalRequestParams,
      response: {
        200: 'ApprovalRequestShowResponse',
        403: ApiModel.ShowApprovalWorkflowInstanceApprovalRequestResponse403,
        404: ApiModel.ShowApprovalWorkflowInstanceApprovalRequestResponse404,
      },
      detail: {
        tags: ['Approval Requests'],
        summary: 'Show Approval Request',
        description:
          'Shows a single approval request nested under its approval workflow instance.\n\n#### Allowed For\n\n* Agents assigned to the approval request\n',
        operationId: 'ShowApprovalWorkflowInstanceApprovalRequest',
        security: [{ oauth2: ['read'] }],
      },
    },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/approval_requests/:id/decision',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DecideApprovalRequestParams,
      body: ApiModel.DecideApprovalRequestBody,
      response: {
        200: 'ApprovalRequestShowResponse',
        400: ApiModel.DecideApprovalRequestResponse400,
        403: ApiModel.DecideApprovalRequestResponse403,
        404: ApiModel.DecideApprovalRequestResponse404,
        422: ApiModel.DecideApprovalRequestResponse422,
      },
      detail: {
        tags: ['Approval Requests'],
        summary: 'Decide Approval Request',
        description:
          'Records a decision (approve, reject, or withdraw) on an approval request, with optional notes.\n\n#### Allowed For\n\n* The user or a member of the group assigned to review the approval request\n\nThe ticket requester, the ticket assignee, and the user who created the approval request are not\nallowed to decide on it, even when they are also the assignee.\n',
        operationId: 'DecideApprovalRequest',
        security: [{ oauth2: ['write'] }],
      },
    },
  )
  .patch(
    '/api/v2/approval_workflow_instances/:workflow_instance_id/withdraw',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.WithdrawApprovalWorkflowInstanceParams,
      body: ApiModel.WithdrawApprovalWorkflowInstanceBody,
      response: {
        200: 'ApprovalWorkflowInstanceWithdrawResponse',
        400: ApiModel.WithdrawApprovalWorkflowInstanceResponse400,
        403: ApiModel.WithdrawApprovalWorkflowInstanceResponse403,
        404: ApiModel.WithdrawApprovalWorkflowInstanceResponse404,
        422: ApiModel.WithdrawApprovalWorkflowInstanceResponse422,
      },
      detail: {
        tags: ['Approval Requests'],
        summary: 'Withdraw Approval Workflow Instance',
        description:
          "Withdraws every non-withdrawn approval request in the given workflow instance and marks\nthe workflow instance as withdrawn. Works for both parallel and non-parallel workflow\ninstances.\n\n#### Allowed For\n\n* Agents who can manage approval requests and edit the associated ticket, and who are\n  either the approval request's requester or the ticket's assignee\n",
        operationId: 'WithdrawApprovalWorkflowInstance',
        security: [{ oauth2: ['write'] }],
      },
    },
  )
  .get('/api/v2/attachments/:attachment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowAttachmentParams,
    response: { 200: 'AttachmentResponse' },
    detail: {
      tags: ['Attachments'],
      summary: 'Show Attachment',
      description:
        "Shows attachment details. You can get the value of the `attachment_id` parameter by listing the ticket's comments.\nSee [List Comments](/api-reference/ticketing/tickets/ticket_comments/#list-comments). Each comment\nin the list has an `attachments` list that specifies an `id` for each attachment.\n\n\n #### Allowed for\n\n * Agents\n",
      operationId: 'ShowAttachment',
      security: [{ oauth2: ['ticket_attachments:read'] }],
    },
  })
  .put('/api/v2/attachments/:attachment_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateAttachmentParams,
    body: 'AttachmentUpdateRequest',
    response: { 200: 'AttachmentResponse' },
    detail: {
      tags: ['Attachments'],
      summary: 'Update Attachment for Malware',
      description:
        'Toggles enabling or restricting agent access to attachments with detected malware.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateAttachment',
      security: [{ oauth2: ['ticket_attachments:write'] }],
    },
  })
  .delete('/api/v2/attachments/:attachment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteAttachmentParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Delete Attachment',
      description: 'Deletes the attachment.\n\n#### Allowed for\n\n* Agents\n',
      operationId: 'DeleteAttachment',
      security: [{ oauth2: ['ticket_attachments:write'] }],
    },
  })
  .get('/api/v2/audit_logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListAuditLogsQuery,
    response: { 200: 'AuditLogsResponse' },
    detail: {
      tags: ['Audit Logs'],
      summary: 'List Audit Logs',
      description:
        '#### Allowed For\n\n* Admins on accounts that have audit log access\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Filtering by multiple values\n\nTo filter by multiple values for the same field, repeat the filter parameter and append empty square brackets "[]" to the name of each repeated parameter. For example, to return audit logs where `action` is "create", "update", or "destroy":\n\n`/api/v2/audit_logs?filter[action][]=create&filter[action][]=update&filter[action][]=destroy`\n',
      operationId: 'ListAuditLogs',
      security: [{ oauth2: ['auditlogs:read'] }],
    },
  })
  .get('/api/v2/audit_logs/:audit_log_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowAuditLogParams,
    response: { 200: 'AuditLogResponse' },
    detail: {
      tags: ['Audit Logs'],
      summary: 'Show Audit Log',
      description: '#### Allowed For\n\n* Admins on accounts that have audit-log access\n',
      operationId: 'ShowAuditLog',
      security: [{ oauth2: ['auditlogs:read'] }],
    },
  })
  .post('/api/v2/audit_logs/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ExportAuditLogsQuery,
    response: { 202: ApiModel.ExportAuditLogsResponse202 },
    detail: {
      tags: ['Audit Logs'],
      summary: 'Export Audit Logs',
      description:
        "#### Allowed For\n\n* Admins on accounts that have audit log access\n\n#### Limits\nThis endpoint's rate limit is different from the account-wide rate limit. The rate limit is one request per minute per account.  When this limit is reached, you'll get a `429 Too Many Requests` response code.\n\n##### Headers\nAPI responses include usage limit information in the headers for this endpoint.\n\n```\nZendesk-RateLimit-audit-logs-export: total={number}; remaining={number}; resets={number}\n```\n\nWithin this header, “Total” signifies the initial allocation, “Remaining” indicates the remaining allowance for the current interval, and “Resets” denotes the wait time in seconds before the limit refreshes. You can see the Total, and Interval values in the below table.\n\n##### Details\n\nThe rate limit is one request per minute per account. If you exceed this, you'll receive the following error: \"Rate limit for Audit log CSV Export exceeded. Please wait 1 minute and try again.\"\n",
      operationId: 'ExportAuditLogs',
      security: [{ oauth2: ['auditlogs:read'] }],
    },
  })
  .get('/api/v2/autocomplete/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AutocompleteTagsQuery,
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Search Tags',
      description:
        'Returns an array of registered and recent tag names that start with the characters specified in the `name` query parameter. This includes tags where any word within the tag (separated by underscores, hyphens, spaces, or other punctuation) starts with the specified characters. You must specify at least 2 characters.\n\n#### How tag matching works\n\nWhen tags contain delimiters like underscores, hyphens, or spaces, each word is indexed separately. A tag matches if the tag itself or any word within it starts with your search term.\n\nFor example, searching for `trig` will match the tag `set_by_this_trigger` because one of its words ("trigger") starts with "trig". However, searching for `rigger` won\'t match this tag because neither the full tag nor any of its individual words ("set", "by", "this", "trigger") start with "rigger".\n\n#### Autocomplete limitations\n\nAutocomplete returns up to 15 suggestions from the most commonly used ticket tags in the last 60 days. Tags that match the prefix but aren\'t in that top set won\'t appear in the results.\n\n#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'AutocompleteTags',
      security: [{ oauth2: ['tickets:read'] }, { oauth2: ['tickets:write'] }],
    },
  })
  .post('/api/v2/autocomplete/tags', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AutocompleteTagsPostQuery,
    body: ApiModel.AutocompleteTagsPostBody,
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Search Tags by Request Body',
      description:
        'Returns an array of registered and recent tag names that start with the characters specified in the `name` parameter. This includes tags where any word within the tag (separated by underscores, hyphens, spaces, or other punctuation) starts with the specified characters. You must specify at least 2 characters.\n\nThis endpoint accepts the same parameters as the [GET method](#search-tags) but they are specified in the request body instead of the query string.\n\n#### How tag matching works\n\nWhen tags contain delimiters like underscores, hyphens, or spaces, each word is indexed separately. A tag matches if the tag itself or any word within it starts with your search term.\n\nFor example, searching for `trig` will match the tag `set_by_this_trigger` because one of its words ("trigger") starts with "trig". However, searching for `rigger` won\'t match this tag because neither the full tag nor any of its individual words ("set", "by", "this", "trigger") start with "rigger".\n\n#### Autocomplete limitations\n\nAutocomplete returns up to 15 suggestions from the most commonly used ticket tags in the last 60 days. Tags that match the prefix but aren\'t in that top set won\'t appear in the results.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'AutocompleteTagsPost',
      security: [{ oauth2: ['tickets:read'] }, { oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/automations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListAutomationsQuery,
    response: { 200: 'AutomationsResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'List Automations',
      description:
        'Lists all automations for the current account.\n\n#### Allowed For\n\n* Agents\n\n#### Available Parameters\n\nYou can pass in any combination of the following optional filters:\n\n| Name       | Type    | Comment\n| ---------- | ------- | -------\n| active     | boolean | Only active automations if true, inactive automations if false\n| sort_by    | string  | Possible values are "alphabetical", "created_at", "updated_at", "usage_1h", "usage_24h", or "usage_7d". Defaults to "position"\n| sort_order | string  | One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others\n\n#### Sideloads\n\nThe following sideloads are supported. The usage sideloads are only supported on the Support Professional or Suite Growth plan or above.\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each automation, if present\n| permissions      | The permissions for each automation\n| usage_1h         | The number of tickets processed by an automation in the past hour\n| usage_24h        | The number of tickets processed by an automation in the past day\n| usage_7d         | The number of tickets processed by an automation in the past week\n| usage_30d        | The number of tickets processed by an automation in the past thirty days\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n',
      operationId: 'ListAutomations',
      security: [{ oauth2: ['automations:read'] }, { basicAuth: [] }],
    },
  })
  .post('/api/v2/automations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AutomationRequest',
    response: { 201: 'AutomationResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Create Automation',
      description:
        "Creates an automation.\n\nNew automations must be unique and have at least one condition that is true only once or an action that nullifies at least one of the conditions. Active automations can have overlapping conditions but can't be identical.\n\nThe request must include the following conditions in the `all` array:\n\n- At least one time-based condition\n- At least one condition that checks one of the following fields: `status`, `type`, `group_id`, `assignee_id`, or `requester_id`.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'CreateAutomation',
      security: [{ oauth2: ['automations:write'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/automations/:automation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowAutomationParams,
    response: { 200: 'AutomationResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Show Automation',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'ShowAutomation',
      security: [{ oauth2: ['automations:read'] }, { basicAuth: [] }],
    },
  })
  .put('/api/v2/automations/:automation_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateAutomationParams,
    body: 'AutomationUpdateRequest',
    response: { 200: 'AutomationResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Update Automation',
      description:
        "Updates an automation.\n\nUpdated automations must be unique and have at least one condition that is true only once or an action that nullifies at least one of the conditions. Active automations can have overlapping conditions but can't be identical.\n\nThe request must include the following conditions in the `all` array:\n- At least one time-based condition\n- At least one condition that checks one of the following fields: 'status', 'type', 'group_id', 'assignee_id', or 'requester_id'\n\n**Note**: Updating a condition or action updates both the `conditions` and `actions` arrays, clearing all existing values of both arrays. Include all your conditions and actions when updating any condition or action.\n**Note**: You might be restricted from updating some default automations.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'UpdateAutomation',
      security: [{ oauth2: ['automations:write'] }, { basicAuth: [] }],
    },
  })
  .delete('/api/v2/automations/:automation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteAutomationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Automations'],
      summary: 'Delete Automation',
      description:
        '**Note**: You might be restricted from deleting some default automations.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'DeleteAutomation',
      security: [{ oauth2: ['automations:write'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/automations/active', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AutomationsResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'List Active Automations',
      description:
        'Lists all active automations.\n\n#### Allowed For\n\n* Agents\n\n#### Available Parameters\n\nYou can pass in any combination of the following optional filters:\n\n| Name       | Type   | Comment\n| ---------- | ------ | -------\n| sort_by    | string | Possible values are "alphabetical", "created_at", "updated_at", "usage_1h", "usage_24h", or "usage_7d". Defaults to "position"\n| sort_order | string | One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each automation, if present\n| permissions      | The permissions for each automation\n| usage_1h         | The number of tickets processed by an automation in the past hour\n| usage_24h        | The number of tickets processed by an automation in the past day\n| usage_7d         | The number of tickets processed by an automation in the past week\n| usage_30d        | The number of tickets processed by an automation in the past thirty days\n',
      operationId: 'ListActiveAutomations',
      security: [{ oauth2: ['automations:read'] }, { basicAuth: [] }],
    },
  })
  .delete('/api/v2/automations/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.BulkDeleteAutomationsQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Automations'],
      summary: 'Bulk Delete Automations',
      description:
        'Deletes the automations corresponding to the provided comma-separated list of IDs.\n\n**Note**: You might be restricted from deleting some default automations. If included in a bulk deletion, the unrestricted automations will be deleted.\n\n#### Allowed For\n\n* Agents\n\n#### Request Parameters\n\nThe DELETE request takes one parameter, an `ids` object that lists the automations to delete.\n\n| Name | Description\n| ---- | -----------\n| ids  | The IDs of the automations to delete\n\n#### Example request\n\n```js\n{\n  "ids": "25,23,27,22"\n}\n```\n',
      operationId: 'BulkDeleteAutomations',
      security: [{ oauth2: ['automations:write'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/automations/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SearchAutomationsQuery,
    response: { 200: 'AutomationsResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Search Automations',
      description:
        '#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported. For more information, see [Side-loading](/documentation/ticketing/using-the-zendesk-api/side_loading/).\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each automation, if present\n| permissions      | The permissions for each automation\n| usage_1h         | The number of tickets processed by an automation in the past hour\n| usage_24h        | The number of tickets processed by an automation in the past day\n| usage_7d         | The number of tickets processed by an automation in the past week\n| usage_30d        | The number of tickets processed by an automation in the past thirty days\n',
      operationId: 'SearchAutomations',
      security: [{ oauth2: ['automations:read'] }, { basicAuth: [] }],
    },
  })
  .put('/api/v2/automations/update_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AutomationsUpdateManyRequest',
    response: { 200: 'AutomationsResponse' },
    detail: {
      tags: ['Automations'],
      summary: 'Update Many Automations',
      description:
        '**Note**: You might be restricted from updating some default automations. If included in a bulk update, the unrestricted automations will be updated.\n\n#### Allowed For\n\n* Agents\n\n#### Request Parameters\n\nThe PUT request expects an `automations` object that lists the automations to update.\n\nEach automation may have the following properties:\n\n| Name     | Mandatory | Description\n| -------- | --------- | -----------\n| id       | yes       | The ID of the automation to update\n| position | no        | The new position of the automation\n| active   | no        | The active status of the automation (true or false)\n\n#### Example Request\n\n```js\n{\n  "automations": [\n    {"id": 25, "position": 3},\n    {"id": 23, "position": 5},\n    {"id": 27, "position": 9},\n    {"id": 22, "position": 7}\n  ]\n}\n```\n',
      operationId: 'UpdateManyAutomations',
      security: [{ oauth2: ['automations:write'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/bookmarks', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BookmarksResponse' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'List Bookmarks',
      description:
        'Archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in Zendesk help.\n\n#### Allowed For\n- Agents',
      operationId: 'ListBookmarks',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BookmarkCreateRequest',
    response: { 200: 'BookmarkResponse', 201: 'BookmarkResponse' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Create Bookmark',
      description: '#### Allowed For\n- Agents',
      operationId: 'CreateBookmark',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/bookmarks/:bookmark_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteBookmarkParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Delete Bookmark',
      description:
        '#### Allowed For\n- Agents (own bookmarks only)\n\nIf the bookmark already exists with a specified ticket id, the response status will be `http Status: 200 OK`.',
      operationId: 'DeleteBookmark',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/brand_agents', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListBrandAgentsQuery,
    response: { 200: 'BrandAgentsResponse' },
    detail: {
      tags: ['Brand Agents'],
      summary: 'List Brand Agent Memberships',
      description:
        'Returns a list of all brand agent memberships for your account.\n\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Admins\n',
      operationId: 'ListBrandAgents',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['brands:read'] }],
    },
  })
  .post('/api/v2/brand_agents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BrandAgentCreateRequest',
    response: { 201: 'BrandAgentResponse' },
    detail: {
      tags: ['Brand Agents'],
      summary: 'Create Brand Agent Membership',
      description:
        'Creates a brand agent membership, granting the agent access to the brand.\n\n\nReturns `422` if the user is not an agent, the brand does not belong to the\naccount, or a membership for the same user and brand already exists.\n\n#### Allowed For:\n\n* Admins\n',
      operationId: 'CreateBrandAgent',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['brands:write'] }],
    },
  })
  .get('/api/v2/brand_agents/:brand_agent_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowBrandAgentByIdParams,
    response: { 200: 'BrandAgentResponse' },
    detail: {
      tags: ['Brand Agents'],
      summary: 'Show Brand Agent Membership',
      description:
        'Returns a brand agent membership for your account.\n\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ShowBrandAgentById',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['brands:read'] }],
    },
  })
  .delete('/api/v2/brand_agents/:brand_agent_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteBrandAgentByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Brand Agents'],
      summary: 'Delete Brand Agent Membership',
      description:
        "Deletes a brand agent membership, removing the agent's access to the\nbrand.\n\nThe `brand_agent_id` is the id of the brand agent membership returned by\nthe list and show endpoints, not the id of the brand or the user.\n\n\n#### Allowed For\n\n* Admins\n",
      operationId: 'DeleteBrandAgentById',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['brands:write'] }],
    },
  })
  .get('/api/v2/brands', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListBrandsQuery,
    response: { 200: 'BrandsResponse' },
    detail: {
      tags: ['Brands'],
      summary: 'List Brands',
      description:
        'Returns a list of all brands for your account sorted by name.\n\n#### Allowed for\n\n* Admins\n* Agents with the `assign_tickets_to_any_brand` permission can list all brands for the account\n* Agents without the `assign_tickets_to_any_brand` permission can only list brands they are members of\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).',
      operationId: 'ListBrands',
      security: [{ oauth2: ['brands:read'] }],
    },
  })
  .post('/api/v2/brands', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BrandCreateRequest',
    response: { 201: 'BrandResponse' },
    detail: {
      tags: ['Brands'],
      summary: 'Create Brand',
      description:
        'Creates a brand. To attach a logo, make a follow-up request to\n`PUT /api/v2/brands/{brand_id}/logo`.\n\n#### Allowed for\n- Admins\n- Agents with `manage_brands` set to "all" or "member", when brand-based ticket access is enabled on the account',
      operationId: 'CreateBrand',
      security: [{ oauth2: ['brands:write'] }],
    },
  })
  .get('/api/v2/brands/:brand_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowBrandParams,
    query: ApiModel.ShowBrandQuery,
    response: { 200: 'BrandResponse' },
    detail: {
      tags: ['Brands'],
      summary: 'Show a Brand',
      description: 'Returns a brand for your account.\n\n#### Allowed for\n\n* Admins, Agents',
      operationId: 'ShowBrand',
      security: [{ oauth2: ['brands:read'] }],
    },
  })
  .put('/api/v2/brands/:brand_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateBrandParams,
    body: 'BrandUpdateRequest',
    response: { 200: 'BrandResponse' },
    detail: {
      tags: ['Brands'],
      summary: 'Update a Brand',
      description:
        'Returns an updated brand.\n\n#### Allowed for\n* Admins\n* Agents with `manage_brands` set to "all"\n* Agents with `manage_brands` set to "member", for brands they belong to\n\n#### Updating a Brand\'s Image\nUse `PUT /api/v2/brands/{brand_id}/logo` to set or replace the brand logo,\nand `DELETE /api/v2/brands/{brand_id}/logo` to remove it.',
      operationId: 'UpdateBrand',
      security: [{ oauth2: ['brands:write'] }],
    },
  })
  .delete('/api/v2/brands/:brand_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteBrandParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Brands'],
      summary: 'Delete a Brand',
      description:
        'Deletes a brand.\n\n#### Allowed for\n- Admins\n- Agents with `delete_brands` enabled and `manage_brands` set to "all"\n- Agents with `delete_brands` enabled and `manage_brands` set to "member", for brands they belong to',
      operationId: 'DeleteBrand',
      security: [{ oauth2: ['brands:write'] }],
    },
  })
  .get('/api/v2/brands/:brand_id/agents', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListBrandAgentsByBrandParams,
    response: { 200: 'BrandAgentsResponse' },
    detail: {
      tags: ['Brand Agents', 'Brands'],
      summary: 'List Agents By Brand',
      description:
        'Returns a list of all agents assigned to a specific brand.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Admins\n',
      operationId: 'ListBrandAgentsByBrand',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['brands:read'] }],
    },
  })
  .get('/api/v2/brands/:brand_id/check_host_mapping', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CheckHostMappingValidityForExistingBrandParams,
    response: { 200: 'HostMappingObject' },
    detail: {
      tags: ['Brands'],
      summary: 'Check Host Mapping Validity for an Existing Brand',
      description:
        'Returns a JSON object determining whether a host mapping is valid for the given brand.\n\n#### Allowed for\n- Admins',
      operationId: 'CheckHostMappingValidityForExistingBrand',
      security: [{ oauth2: ['brands:read'] }],
    },
  })
  .put('/api/v2/brands/:brand_id/logo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateBrandLogoParams,
    body: ApiModel.UpdateBrandLogoBody,
    response: { 200: 'BrandResponse' },
    detail: {
      tags: ['Brands'],
      summary: 'Update a Brand Logo',
      description:
        'Sets or replaces the logo on a brand using a multipart file upload.\n\n#### Allowed for\n* Admins',
      operationId: 'UpdateBrandLogo',
      security: [{ oauth2: ['brands:write'] }],
    },
  })
  .delete('/api/v2/brands/:brand_id/logo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteBrandLogoParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Brands'],
      summary: 'Delete a Brand Logo',
      description:
        'Removes the logo from a brand. Returns 204 even if the brand had no logo.\n\n#### Allowed for\n* Admins',
      operationId: 'DeleteBrandLogo',
      security: [{ oauth2: ['brands:write'] }],
    },
  })
  .get('/api/v2/brands/:brand_id/user_migrations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListBrandUserMigrationsParams,
    response: { 200: 'BrandUserMigrationsResponse' },
    detail: {
      tags: ['Brand User Migrations', 'Brands'],
      summary: 'List Brand User Migrations',
      description:
        'Returns a list of brand user migrations for a specific brand, sorted by\ncreation date in descending order.\n\nThe response is not paginated; all migrations for the brand are returned.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nAvailable on accounts with Department Spaces.\n',
      operationId: 'ListBrandUserMigrations',
      security: [{ oauth2: ['brands:read'] }],
    },
  })
  .post('/api/v2/brands/:brand_id/user_migrations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateBrandUserMigrationParams,
    body: 'BrandUserMigrationCreateRequest',
    response: {
      201: 'BrandUserMigrationResponse',
      409: ApiModel.CreateBrandUserMigrationResponse409,
      422: ApiModel.CreateBrandUserMigrationResponse422,
    },
    detail: {
      tags: ['Brand User Migrations', 'Brands'],
      summary: 'Create Brand User Migration',
      description:
        "Creates a brand user migration for the specified brand. Only one active\nmigration may exist per account at a time.\n\nThe `direction.from.scope` must match the brand's current user separation\nsetting, and the from/to scopes must differ.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nAvailable on accounts with Department Spaces.\n",
      operationId: 'CreateBrandUserMigration',
      security: [{ oauth2: ['brands:write'] }],
    },
  })
  .get('/api/v2/brands/:brand_id/user_migrations/:migration_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowBrandUserMigrationParams,
    response: { 200: 'BrandUserMigrationResponse' },
    detail: {
      tags: ['Brand User Migrations', 'Brands'],
      summary: 'Show Brand User Migration',
      description:
        'Returns a single brand user migration by ID.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nAvailable on accounts with Department Spaces.\n',
      operationId: 'ShowBrandUserMigration',
      security: [{ oauth2: ['brands:read'] }],
    },
  })
  .get('/api/v2/brands/:brand_id/user_migrations/:migration_id/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListBrandUserMigrationUsersParams,
    query: ApiModel.ListBrandUserMigrationUsersQuery,
    response: { 200: 'BrandUserMigrationUsersResponse', 422: 'BrandUserMigrationErrorResponse' },
    detail: {
      tags: ['Brand User Migrations', 'Brands'],
      summary: 'List Brand User Migration Users',
      description:
        'Lists users for an `in_progress` migration, ordered by user ID. The default\n`not_started` filter lists active end users in the source scope without an\nattempt for this migration. Attempted statuses include users that have since\nmoved scope or become inactive. Users ignored for no brand interaction are\nnot listed, including with `status=all`.\n\nFor account-to-brand migrations, the initial list uses recorded brand\ninteractions, without confirming them in Search. A migration attempt confirms\ninteraction; users without it are recorded as ignored and drop off the list.\nBrand-to-account migrations list source users assigned to the brand.\n\nEach entry has `user_id` and `status`. Attempted entries also include\n`migration_id`, and `migration_action` when recorded. Failed and conflicted\nentries include `status_info`; conflicted entries also include `matching_users`.\n\n#### Pagination\n\n* Cursor pagination only; default and maximum page size is 100.\n* Use `page[size]`, and either `page[after]` or `page[before]`, not both cursors.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand and brand user migration enabled for the account. Onboarding into an inactive brand is not allowed;\noffboarding from one is allowed.\n',
      operationId: 'ListBrandUserMigrationUsers',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['read'] }],
    },
  })
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PreviewBrandUserMigrationParams,
      response: {
        200: 'BrandUserMigrationPreviewResponse',
        422: 'BrandUserMigrationErrorResponse',
        503: ApiModel.PreviewBrandUserMigrationResponse503,
      },
      detail: {
        tags: ['Brand User Migrations', 'Brands'],
        summary: 'Preview Brand User Migration',
        description:
          'Returns a read-only preview of the migration action for the source user.\nNo request body is required and no records are changed. The decision is\n`ignore`, `update`, `clone`, `merge`, `move_references`, or `conflict`.\nIgnore and conflict decisions are successful previews, not HTTP errors.\nExecution may differ if the underlying data changes after the preview.\n`source_user` uses the standard [User JSON format](/api-reference/ticketing/users/users/#json-format).\nResponse examples below show selected user fields, not the complete user object.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand, brand user migration enabled, and an `in_progress`\nmigration. Onboarding into an inactive brand is not allowed;\noffboarding from one is allowed.\n',
        operationId: 'PreviewBrandUserMigration',
        security: [{ oauth2: ['users:read'] }, { oauth2: ['read'] }],
      },
    },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/:user_id/migrate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.MigrateBrandUserParams,
      response: {
        200: 'BrandUserMigrationResultResponse',
        409: 'BrandUserMigrationErrorResponse',
        422: ApiModel.MigrateBrandUserResponse422,
        429: 'BrandUserMigrationErrorResponse',
        503: ApiModel.MigrateBrandUserResponse503,
      },
      detail: {
        tags: ['Brand User Migrations', 'Brands'],
        summary: 'Migrate Brand User',
        description:
          "Migrates the source user using the server-selected action. No request body\nis required. An `update` runs synchronously and returns a completed per-user\nmigration with `migrated_user`. A `clone`, `merge`, or `move_references` runs\nasynchronously and returns `job_status` instead of `migrated_user`, normally\nwith an `in_progress` row. The row is reloaded after enqueue, so a fast worker\ncan already have advanced its status or changed its action before the response.\nProvisional brand-run heavy decisions are durably finalized when work starts;\nretries execute the saved final outcome. A final ignore/conflict, or a failed\nreselected Update, can leave a null recorded action. Use the completed job\nresult for the final outcome, not the submission snapshot.\n`source_user` and, when returned, `migrated_user` use the standard\n[User JSON format](/api-reference/ticketing/users/users/#json-format).\nResponse examples below show selected user fields, not complete user objects.\n\nPoll `GET /api/v2/job_statuses/{id}` using the job ID or URL. The completed\njob's `results` is a single object, not an array. It has source user `id`,\n`success`, `status`, and optional `action`, `brand_user_migration_id`,\n`migrated_user_id`, or `error` containing a stable `code`.\n\nA completed attempt is immutable and returned as-is on retry while the source\nuser is still active. A merged, now inactive source user returns 404.\nConflicted, failed, and no-brand-interaction ignored outcomes are persisted\nand may be retried using the same attempt while the source user is active.\nIn-flight attempts return 409. Ignore and conflict decisions return 422 with\nthe preview response shape. Other rejections return an error response.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand, brand user migration enabled, and an `in_progress`\nmigration. Onboarding into an inactive brand is not allowed;\noffboarding from one is allowed.\n",
        operationId: 'MigrateBrandUser',
        security: [{ oauth2: ['users:write'] }, { oauth2: ['write'] }],
      },
    },
  )
  .get(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/inconsistent',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListBrandUserMigrationInconsistenciesParams,
      query: ApiModel.ListBrandUserMigrationInconsistenciesQuery,
      response: { 200: 'BrandUserMigrationInconsistenciesResponse' },
      detail: {
        tags: ['Brand User Migrations', 'Brands'],
        summary: 'List Migration Inconsistencies',
        description:
          'Returns persisted migration validation findings, ordered by finding ID.\nA reference is a ticket requester, ticket collaborator, or identity.\n`reference_id` is the ticket API ID or identity ID, respectively.\n\nUser and identity separation scopes are stored with each finding. Ticket\nbrand separation reflects the current brand setting and may be null if the\nbrand cannot be resolved. Ticket references include a nullable stored\n`suggested_user_id`; identity references instead include `reference_scope`\nand a nullable public `identity_type`.\n\nThis endpoint does not start validation or require an `in_progress` migration.\nResults may be partial while detection runs or capped by the detector. An\nempty page does not prove validation succeeded. Restart pagination after\nrequesting validation again. The same reference ID can occur in multiple\nfindings.\n\n#### Pagination\n\n* Cursor pagination only; default and maximum page size is 100.\n* Use `page[size]`, and either `page[after]` or `page[before]`, not both cursors.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand and brand user migration enabled for the account. Stored findings remain readable for reconciling,\ncompleted, and aborted migrations.\n',
        operationId: 'ListBrandUserMigrationInconsistencies',
        security: [{ oauth2: ['users:read'] }, { oauth2: ['read'] }],
      },
    },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/migrate_many',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.MigrateManyBrandUsersParams,
      body: 'BrandUserMigrationBatchRequest',
      response: {
        200: 'UserMigrationJobStatusResponse',
        422: 'BrandUserMigrationErrorResponse',
        429: 'BrandUserMigrationErrorResponse',
      },
      detail: {
        tags: ['Brand User Migrations', 'Brands'],
        summary: 'Migrate Many Brand Users',
        description:
          'Enqueues migration for 1 to 100 source user IDs and returns a job status.\nThe batch waits for any per-user background jobs before recording final\noutcomes. Poll `GET /api/v2/job_statuses/{id}` using the returned ID or URL.\nAn accepted batch does not mean every user migrated successfully.\n\nEach entry in the completed job\'s `results` array has source user `id`,\n`success`, and `status`: `completed`, `conflicted`, `ignored`,\n`already_in_flight`, or `failed`. Entries may also have `action`,\n`brand_user_migration_id`, and `migrated_user_id` when available. Unsuccessful\nentries have an `error` object containing a stable `code`.\n\nExample completed polling response (excerpt, not the initial submission\nresponse; other job-status fields are omitted). A completed job can contain\nan unsuccessful migration outcome:\n\n```json\n{\n  "job_status": {\n    "status": "completed",\n    "results": [\n      {\n        "id": 102,\n        "success": false,\n        "status": "already_in_flight",\n        "error": { "code": "migration_already_in_progress" }\n      }\n    ]\n  }\n}\n```\n\nThe response uses the standard Job Status API. OAuth polling requires a\ntoken with the global `read` scope in addition to the scope needed to submit\nthis request.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand, brand user migration enabled, and an `in_progress` migration. Onboarding into an inactive brand is not allowed;\noffboarding from one is allowed. Returns 403 when bulk migration is disabled.\n',
        operationId: 'MigrateManyBrandUsers',
        security: [{ oauth2: ['users:write'] }, { oauth2: ['write'] }],
      },
    },
  )
  .post(
    '/api/v2/brands/:brand_id/user_migrations/:migration_id/users/preview_many',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PreviewManyBrandUserMigrationsParams,
      body: 'BrandUserMigrationBatchRequest',
      response: {
        200: 'UserMigrationJobStatusResponse',
        422: 'BrandUserMigrationErrorResponse',
        429: 'BrandUserMigrationErrorResponse',
      },
      detail: {
        tags: ['Brand User Migrations', 'Brands'],
        summary: 'Preview Many Brand User Migrations',
        description:
          'Enqueues read-only migration previews for 1 to 100 source user IDs. No users\nor migration attempt records are changed. Poll `GET /api/v2/job_statuses/{id}`\nusing the returned ID or URL. Results reflect data when each item is processed.\nUnlike the single-user preview endpoint, a missing or foreign-account user\nproduces a successful `ignore` preview with a placeholder source user\ncontaining the requested ID, without exposing another account\'s user data.\nSource users use the standard [User JSON format](/api-reference/ticketing/users/users/#json-format);\nthe polling example below shows selected fields, not complete user objects.\n\nEach entry in the completed job\'s `results` array has source user `id` and\n`success`. Successful entries have `user_migration`, with the same payload as\nPreview Brand User Migration. Ignore and conflict are successful preview\ndecisions. Processing failures instead have `error` containing a stable\n`code`. A serialized per-user result larger than 100 KiB returns\n`success: false` and error code `preview_result_too_large`, rather than a\npartial preview.\n\nExample completed polling response (excerpt, not the initial submission\nresponse; other job-status and User fields are omitted). An ignore decision is a\nsuccessful preview, while a processing failure is not:\n\n```json\n{\n  "job_status": {\n    "status": "completed",\n    "results": [\n      {\n        "id": 101,\n        "success": true,\n        "user_migration": {\n          "action": "ignore",\n          "description": "Migrating this user will have no effect.",\n          "reason": "The user has not interacted with the target brand.",\n          "source_user": { "id": 101, "name": "Alex Example", "email": "alex@example.com" }\n        }\n      },\n      { "id": 102, "success": false, "error": { "code": "preview_result_too_large" } }\n    ]\n  }\n}\n```\n\nOAuth requires the global `read` scope for both submission and polling;\n`users:read` alone is not sufficient. Account agents can retrieve job statuses\nand preview results through the standard job status API, even though only\nadmins can submit this request.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand, brand user migration enabled, and an `in_progress` migration. Onboarding into an inactive brand is not allowed;\noffboarding from one is allowed. Returns 403 when bulk preview is disabled.\n',
        operationId: 'PreviewManyBrandUserMigrations',
        security: [{ oauth2: ['read'] }],
      },
    },
  )
  .post('/api/v2/brands/:brand_id/user_migrations/:migration_id/validations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ValidateBrandUserMigrationParams,
    response: {
      200: 'UserMigrationJobStatusResponse',
      400: ApiModel.ValidateBrandUserMigrationResponse400,
      409: 'BrandUserMigrationErrorResponse',
      429: 'BrandUserMigrationErrorResponse',
    },
    detail: {
      tags: ['Brand User Migrations', 'Brands'],
      summary: 'Validate Brand User Migration',
      description:
        'Enqueues user validation for an `in_progress` migration or user references\nvalidation for a `reconciling` migration. Submission itself does not change\nthe migration status, but the background jobs can advance it.\nNo request body is required. Poll `GET /api/v2/job_statuses/{id}` using the\nreturned job ID or URL.\n\nSuccessful user validation moves the migration to `reconciling` and attempts\nto queue reference validation. If `results.next_job_id` is non-null, poll\nthat job too. Scheduling can fail even after user validation succeeds: if\nno reference-validation job is queued or running, retry this endpoint while\nthe migration is `reconciling`.\n\nResults contain the parent migration `id`, `success`, `status`, and nullable\n`next_job_id`. User validation reports `users_migrations_complete`,\n`users_migrations_incomplete`, or `invalid_migration_status`. Reference\nvalidation reports `inconsistencies_detected`, `no_inconsistencies_detected`,\n`job_disabled`, or `invalid_migration_status`, and includes\n`inconsistencies_count` when findings were evaluated.\n\nReference validation completes the migration when no stored findings remain;\notherwise it stays `reconciling`. Validation coverage depends on the checks\navailable for your account: success alone does not guarantee a new or\nexhaustive scan. `job_disabled` means the job did not validate or complete\nthe migration. Inspect the result and current migration status, not just\nwhether the job completed. Findings can be read with List Migration Inconsistencies.\n\nFor example, polling a completed user-validation job can return the following\nexcerpt. The migration is now `reconciling`; poll `next_job_id` for the next phase.\nOther job-status fields are omitted:\n\n```json\n{\n  "job_status": {\n    "status": "completed",\n    "results": {\n      "id": "01J8X4Q3Z9K7M2N5P8R6T0V1WY",\n      "success": true,\n      "status": "users_migrations_complete",\n      "next_job_id": "V3-references-example"\n    }\n  }\n}\n```\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires brand user migration enabled for the account.\nReturns 404 when brand user migration is disabled.\n',
      operationId: 'ValidateBrandUserMigration',
      security: [{ oauth2: ['brands:write'] }, { oauth2: ['write'] }],
    },
  })
  .get('/api/v2/brands/check_host_mapping', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.CheckHostMappingValidityQuery,
    response: { 200: 'HostMappingObject' },
    detail: {
      tags: ['Brands'],
      summary: 'Check Host Mapping Validity',
      description:
        'Returns a JSON object determining whether a host mapping is valid for a given subdomain.\n\n#### Allowed for\n\n* Admins\n* Agents with `manage_brands` set to "all" or "member"',
      operationId: 'CheckHostMappingValidity',
      security: [{ oauth2: ['brands:read'] }],
    },
  })
  .get('/api/v2/channels/twitter/monitored_twitter_handles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TwitterChannelsResponse' },
    detail: {
      tags: ['X Channel'],
      summary: 'List Monitored X Handles',
      description: '#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ListMonitoredTwitterHandles',
    },
  })
  .get(
    '/api/v2/channels/twitter/monitored_twitter_handles/:monitored_twitter_handle_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ShowMonitoredTwitterHandleParams,
      response: { 200: 'TwitterChannelResponse' },
      detail: {
        tags: ['X Channel'],
        summary: 'Show Monitored X Handle',
        description: '#### Allowed For\n\n* Admins\n* Agents\n',
        operationId: 'ShowMonitoredTwitterHandle',
      },
    },
  )
  .post('/api/v2/channels/twitter/tickets', () => { throw new Error('Not implemented') }, {
    response: { 201: ApiModel.CreateTicketFromTweetResponse201 },
    detail: {
      tags: ['X Channel'],
      summary: 'Create Ticket from Tweet',
      description:
        'Turns a tweet into a ticket. You must provide the tweet id as well as the id of a monitored X (formerly Twitter) handle configured for your account.\n\nThe submitter of the ticket is set to be the user submitting the API request.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'CreateTicketFromTweet',
    },
  })
  .get('/api/v2/channels/twitter/tickets/:comment_id/statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GettingTwicketStatusParams,
    query: ApiModel.GettingTwicketStatusQuery,
    response: { 200: 'TwitterChannelTwicketStatusResponse' },
    detail: {
      tags: ['X Channel'],
      summary: 'List Ticket statuses',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'GettingTwicketStatus',
    },
  })
  .post('/api/v2/channels/voice/agents/:agent_id/tickets/:ticket_id/display', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.OpenTicketInAgentBrowserParams,
    response: {
      200: ApiModel.OpenTicketInAgentBrowserResponse200,
      404: ApiModel.OpenTicketInAgentBrowserResponse404,
    },
    detail: {
      tags: ['Basics'],
      summary: "Open Ticket in Agent's Browser",
      description:
        "Allows you to instruct an agent's browser to open a ticket.\n\nWhen the message is successfully delivered to an agent's browser:\n\n```http\nStatus: 200 OK\n```\n\nWhen `agent_id` or `ticket_id` is invalid:\n\n```http\nStatus: 404 Not Found\n```\n\n#### Allowed For\n* Agents",
      operationId: 'OpenTicketInAgentBrowser',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .post('/api/v2/channels/voice/agents/:agent_id/users/:user_id/display', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.OpenUsersProfileInAgentBrowserParams,
    response: {
      200: ApiModel.OpenUsersProfileInAgentBrowserResponse200,
      404: ApiModel.OpenUsersProfileInAgentBrowserResponse404,
    },
    detail: {
      tags: ['Basics'],
      summary: "Open a User's Profile in an Agent's Browser",
      description:
        "Allows you to instruct an agent's browser to open a user's profile.\n\nWhen the message is successfully delivered to an agent's browser:\n\n```http\nStatus: 200 OK\n```\n\nWhen `agent_id` or `user_id` is invalid:\n\n```http\nStatus: 404 Not Found\n```\n\n#### Allowed For\n* Agents",
      operationId: 'OpenUsersProfileInAgentBrowser',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .post('/api/v2/channels/voice/tickets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TicketCreateVoicemailTicketRequest',
    response: {
      201: 'TicketResponse',
      404: ApiModel.CreateTicketOrVoicemailTicketResponse404,
      422: ApiModel.CreateTicketOrVoicemailTicketResponse422,
    },
    detail: {
      tags: ['Basics'],
      summary: 'Create Ticket or Voicemail Ticket',
      description:
        '#### Allowed For\n* Agents\n\n### Creating tickets\n\n#### Introduction\n\nCreating tickets using Talk Partner Edition follows the same conventions as the Create Ticket endpoint. See [Create Ticket](/api-reference/ticketing/tickets/tickets/#create-ticket).\n\n#### Request parameters\n\nThe POST request takes a mandatory `ticket` object that lists the values to set when the ticket is created.\nYou may also include an optional `display_to_agent` value such as the ID of the agent that will see the newly created ticket.\nThe `display_to_agent` is validated before creating the ticket, returning a 422 error if it is invalid.\n\nTickets created using this endpoint must have a `via_id` parameter. See the following\nsection for possible values.\n\n#### Zendesk Talk Integration Via IDs\n\nTickets created using this endpoint must have one of the following `via_id` parameters:\n\n| ID       | Description\n| ---------| -------------\n| 44       | Voicemail\n| 45       | Phone call (inbound)\n| 46       | Phone call (outbound)\n\n### Creating voicemail tickets\n#### Request parameters\n\nThe POST request takes a mandatory `ticket` object that lists the values to set when the ticket is created.\nThe ticket must have a `voice_comment` with the following values:\n\n| Name               | Type                  | Comment\n| ------------------ | ----------------------| -------\n| from               | string                | Incoming phone number\n| to                 | string                | Dialed phone number\n| recording_url      | string                | URL of the recording\n| recording_type     | string                | Type of recording (call, voicemail, or ai)\n| started_at         | date                  | [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) timestamp of the call starting time\n| call_duration      | integer               | Duration in seconds of the call\n| answered_by_id     | integer               | The agent who answered the call\n| transcription_text | string                | Transcription of the call (optional)\n| location           | string                | Location of the caller (optional)',
      operationId: 'CreateTicketOrVoicemailTicket',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/channels/whatsapp_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListWhatsappTemplatesQuery,
    response: { 200: 'WhatsappTemplatesResponse', 404: ApiModel.ListWhatsappTemplatesResponse404 },
    detail: {
      tags: ['WhatsApp Templates'],
      summary: 'List WhatsApp Templates',
      description:
        "Returns the WhatsApp message templates synced from SunCo for the account's\nWhatsApp integrations. Only templates approved by WhatsApp are synced.\n\nListing triggers a freshness check per integration. If local data is missing or stale, a\nbackground sync is started and the `syncing` flag is set in the response. The list may be\nincomplete while that flag is set, so poll until it clears.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'ListWhatsappTemplates',
      security: [{ oauth2: ['read'] }],
    },
  })
  .put('/api/v2/channels/whatsapp_templates/:template_id/toggle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ToggleWhatsappTemplateParams,
    body: ApiModel.ToggleWhatsappTemplateBody,
    response: {
      200: ApiModel.ToggleWhatsappTemplateResponse200,
      400: ApiModel.ToggleWhatsappTemplateResponse400,
      403: ApiModel.ToggleWhatsappTemplateResponse403,
      404: ApiModel.ToggleWhatsappTemplateResponse404,
    },
    detail: {
      tags: ['WhatsApp Templates'],
      summary: 'Toggle WhatsApp Template',
      description:
        'Enables or disables a single WhatsApp message template for the account. Activation is\ncontrolled by admins and is never overwritten by a sync from SunCo.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ToggleWhatsappTemplate',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/channels/whatsapp_templates/languages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListWhatsappTemplateLanguagesQuery,
    response: {
      200: 'WhatsappTemplateLanguagesResponse',
      404: ApiModel.ListWhatsappTemplateLanguagesResponse404,
    },
    detail: {
      tags: ['WhatsApp Templates'],
      summary: 'List WhatsApp Template Languages',
      description:
        "Returns the distinct languages present across the account's synced WhatsApp message\ntemplates. Use it to populate a language filter for\n[List WhatsApp Templates](#list-whatsapp-templates).\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'ListWhatsappTemplateLanguages',
      security: [{ oauth2: ['read'] }],
    },
  })
  .put('/api/v2/channels/whatsapp_templates/toggle_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ToggleManyWhatsappTemplatesBody,
    response: {
      200: 'WhatsappTemplatesResponse',
      400: ApiModel.ToggleManyWhatsappTemplatesResponse400,
      403: ApiModel.ToggleManyWhatsappTemplatesResponse403,
      404: ApiModel.ToggleManyWhatsappTemplatesResponse404,
      422: t.Void(),
    },
    detail: {
      tags: ['WhatsApp Templates'],
      summary: 'Bulk Toggle WhatsApp Templates',
      description:
        'Enables or disables several WhatsApp message templates in one request. All templates are\nset to the same `is_active` value. The update is applied only if every supplied\n`template_id` exists on the account.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ToggleManyWhatsappTemplates',
      security: [{ oauth2: ['write'] }],
    },
  })
  .put('/api/v2/chat_file_redactions/:ticket_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RedactChatCommentAttachmentParams,
    body: ApiModel.RedactChatCommentAttachmentBody,
    response: { 200: 'TicketChatCommentRedactionResponse' },
    detail: {
      tags: ['Ticket Comments'],
      summary: 'Redact Chat Comment Attachment',
      description:
        'Permanently removes one or more chat attachments from a chat ticket.\n\n**Note**: This does not work on active chats. For chat tickets that predate March 2020, consider using [Redact Ticket Comment In Agent Workspace](#redact-ticket-comment-in-agent-workspace).\n\n#### Allowed For\n\n- Agents\n\n[Agent Workspace](https://support.zendesk.com/hc/en-us/articles/4408821259930) must enabled for the account. Deleting tickets must be enabled for agents.\n\n#### Request Body Properties\n\n| Name         | Type    | Required | Description                                                                                                                                                                                                                                            |\n| ------------ | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |\n| chat_id      | string  | true     | The `chat_id` in the `ChatStartedEvent` event in the ticket audit. See [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits)                                                                                                                 |\n| chat_indexes | array   | false    | The array of `chat_index` in the `ChatFileAttachment` event in the ticket audit. See [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits). Mandatory if `message_ids` is not used                                                           |\n| message_ids  | array   | false    | The array of `message_id` in the `ChatFileAttachment` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatFileAttachment that is part of a conversation history. Mandatory if `chat_indexes` is not used |\n\nTo get the required body properties, make a request to the [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits) endpoint. Example response:\n\n```http\nStatus 200 OK\n{\n  "audits": [\n    "events": [\n      {\n        "id": 1932802680168,\n        "type": "ChatStartedEvent",\n        "value": {\n          "visitor_id": "10502823-16EkM3T6VNq7KMd",\n          "chat_id": "2109.10502823.Sjuj2YrBpXwei",\n          "history": [\n            {\n              "chat_index": 0,\n              "type": "ChatFileAttachment",\n              "filename": "image1.jpg"\n            },\n            {\n              "chat_index": 1,\n              "type": "ChatFileAttachment",\n              "filename": "image2.jpg"\n            }\n          ]\n        }\n      }\n    ]\n  ]\n}\n```\n',
      operationId: 'RedactChatCommentAttachment',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .put('/api/v2/chat_redactions/:ticket_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RedactChatCommentParams,
    body: ApiModel.RedactChatCommentBody,
    response: { 200: 'TicketChatCommentRedactionResponse', 409: 'TicketRedactionConflictError' },
    detail: {
      tags: ['Ticket Comments'],
      summary: 'Redact Chat Comment',
      description:
        'Permanently removes words or strings from a chat ticket\'s comment. \n\nWrap `<redact>` tags around the content in the chat comment you want redacted. Example: \n\n```json\n{\n  "text": "My ID number is <redact>847564</redact>!"\n}\n```\n\nThe characters contained in the tag will be replaced by the ▇ symbol.\n\n**Note**: This does not work on active chats. For chat tickets that predate March 2020, consider using [Redact Ticket Comment In Agent Workspace](#redact-ticket-comment-in-agent-workspace).\n\n**Limitations**:\n\n- Redaction is a synchronous process. For archived tickets, only one redaction request can be processed at a time per ticket. Concurrent redaction requests on the same archived ticket will receive a 409 Conflict response with a `Retry-After` header indicating how many seconds to wait before retrying (up to 30 seconds). The lock is released immediately when the redaction completes. This limit does not apply to requests from the Zendesk UI.\n\n#### Allowed For\n\n- Agents\n\n[Agent Workspace](https://support.zendesk.com/hc/en-us/articles/4408821259930) must enabled for the account. Deleting tickets must be enabled for agents.\n\n#### Request Body Properties\n\n| Name                     | Type    | Required | Description                                                                                                                                                                                                                                       |\n| ------------------------ | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| chat_id                  | string  | true     | The `chat_id` in the `ChatStartedEvent` event in the ticket audit. See [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits)                                                                                                            |\n| chat_index               | integer | false    | The `chat_index` in the `ChatMessage` event in the ticket audit. See [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits). Mandatory if `message_id` is not used                                                                       |\n| message_id               | string  | false    | The `message_id` of the `ChatMessage` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatMessage that is part of a conversation history. Mandatory if `chat_index` is not used                     |\n| text                     | string  | true     | The `message` in the `ChatMessage` event in the ticket audit. See [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits).  Wrap `message` with `<redact>` tags                                                                           |\n\nTo get the required body properties, make a request to the [Ticket Audit](/api-reference/ticketing/tickets/ticket_audits) endpoint. Example response:\n\n```http\nStatus 200 OK\n{\n  "audits": [\n    "events": [\n      {\n        "id": 1932802680168,\n        "type": "ChatStartedEvent",\n        "value": {\n          "visitor_id": "10502823-16EkM3T6VNq7KMd",\n          "chat_id": "2109.10502823.Sjuj2YrBpXwei",\n          "history": [\n            {\n              "chat_index": 0,\n              "type": "ChatMessage",\n              "message": "My ID number is 847564!"\n            }\n          ]\n        }\n      }\n    ]\n  ]\n}\n```\n',
      operationId: 'RedactChatComment',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .put('/api/v2/comment_redactions/:ticket_comment_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RedactTicketCommentInAgentWorkspaceParams,
    body: ApiModel.RedactTicketCommentInAgentWorkspaceBody,
    response: {
      200: 'TicketCommentResponse',
      409: 'TicketRedactionConflictError',
      429: ApiModel.RedactTicketCommentInAgentWorkspaceResponse429,
    },
    detail: {
      tags: ['Ticket Comments'],
      summary: 'Redact Ticket Comment In Agent Workspace',
      description:
        'Redaction allows you to permanently remove words, strings, or attachments from a ticket comment.\n\nIn the `html_body` of the comment, wrap the content you want redacted in `<redact>` tags. Example:\n\n```json\n{\n  "html_body": "<div class=\\"zd-comment\\" dir=\\"auto\\">My ID number is <redact>847564</redact>!</div>",\n  "ticket_id":100\n}\n```\n\nThe characters in the redact tag will be replaced by the ▇ symbol.\n\nTo redact HTML elements such inline images, anchor tags, and links, add the `redact` tag attribute to the element as well as the `<redact>` tag to inner text, if any. Example: \n\n`<a href="http://example.com" redact><redact>some link</redact></a>`\n\nThe `redact` attribute only redacts the tag. Any inner text will be left behind if not enclosed in a `<redact>` tag.\n\nRedaction is permanent and can not be undone. Data is permanently deleted from Zendesk servers with no way to recover it.\n\nThis endpoint provides all the same functionality that the [Redact String in Comment](/api-reference/ticketing/tickets/ticket_comments/#redact-string-in-comment) endpoint provides, plus:\n\n- Redaction of comments in closed tickets\n\n- Redaction of comments in archived tickets\n\n- Redaction of formatted text (bold, italics, hyperlinks)\n\n**Limitations**:\n\n- When content is redacted from an email comment, the content is also redacted from the original email through a background job. It may take a while for the changes to be completed.\n\n- Redaction is a synchronous process. For archived tickets, only one redaction request can be processed at a time per ticket. Concurrent redaction requests on the same archived ticket will receive a 409 Conflict response with a `Retry-After` header indicating how many seconds to wait before retrying (up to 30 seconds). The lock is released immediately when the redaction completes. This limit does not apply to requests from the Zendesk UI.\n\n**Note**: We recommend using this endpoint instead of the [Redact String in Comment](/api-reference/ticketing/tickets/ticket_comments/#redact-string-in-comment) endpoint, which will eventually be deprecated.\n\n#### Allowed For\n\n- Agents\n\n[Agent Workspace](https://support.zendesk.com/hc/en-us/articles/4408821259930) must be enabled on the account. For professional accounts, deleting tickets must be enabled for agents. On Enterprise accounts, you can assign agents to a custom role with permissions to redact ticket content.\n\n#### Rate limits\n\nWhen enabled, this endpoint has a rate limit shared by all agents and tickets in an account. The burst allowance holds up to 400 requests and replenishes at 9 requests per second, up to that capacity. Requests from the Zendesk UI are exempt from this endpoint-specific limit.\n\nApplicable account API limits also apply and can reduce throughput. Account API rate-limit headers do not report this endpoint-specific allowance.\n\nRequests that exceed this limit receive a 429 Too Many Requests response. Wait for the number of seconds specified in the returned `Retry-After` header before retrying. A retry can still be rate limited.\n\n#### Request Body Properties\n\n| Name                     | Type    | Required | Description                                                                                                                                      |\n| -------------------------| ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |\n| ticket_id                | integer | true     | The ID of the ticket                                                                                                                             |\n| html_body                | string  | false    | The `html_body` of the comment containing `<redact>` tags or `redact` attributes                                           |\n| external_attachment_urls | array   | false    | Array of attachment URLs belonging to the comment to be redacted. See [`content_url` property of Attachment](/api-reference/ticketing/tickets/ticket-attachments/) |\n',
      operationId: 'RedactTicketCommentInAgentWorkspace',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/countries.json', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.ListCountriesResponse200 },
    detail: {
      tags: ['Countries'],
      summary: 'List Countries and Calling Codes',
      description:
        'Returns a list of all countries with their calling codes.\n\nThis endpoint is publicly accessible and does not require authentication.\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'ListCountries',
    },
  })
  .get('/api/v2/custom_objects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListCustomObjectsQuery,
    response: { 200: 'CustomObjectsResponse' },
    detail: {
      tags: ['Custom Objects'],
      summary: 'List Custom Objects',
      description: 'Lists all undeleted custom objects for the account\n#### Allowed For\n* Agents',
      operationId: 'ListCustomObjects',
      security: [{ oauth2: ['custom_objects:read'] }],
    },
  })
  .post('/api/v2/custom_objects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomObjectsCreateRequest',
    response: { 201: 'CustomObjectResponse' },
    detail: {
      tags: ['Custom Objects'],
      summary: 'Create Custom Object',
      description:
        'Creates an object describing all the properties required to create a custom object record\n#### Allowed For\n* Admins\n',
      operationId: 'CreateCustomObject',
      security: [{ oauth2: ['custom_objects:write'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowCustomObjectParams,
    query: ApiModel.ShowCustomObjectQuery,
    response: { 200: 'CustomObjectResponse' },
    detail: {
      tags: ['Custom Objects'],
      summary: 'Show Custom Object',
      description: 'Returns an object with the specified key\n#### Allowed For\n* Agents\n',
      operationId: 'ShowCustomObject',
      security: [{ oauth2: ['custom_objects:read'] }],
    },
  })
  .delete('/api/v2/custom_objects/:custom_object_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteCustomObjectParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Custom Objects'],
      summary: 'Delete Custom Object',
      description:
        'Permanently deletes the custom object with the specified key\n#### Allowed For\n* Admins',
      operationId: 'DeleteCustomObject',
      security: [{ oauth2: ['custom_objects:write'] }],
    },
  })
  .patch('/api/v2/custom_objects/:custom_object_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateCustomObjectParams,
    body: 'CustomObjectsUpdateRequest',
    response: { 200: 'CustomObjectResponse' },
    detail: {
      tags: ['Custom Objects'],
      summary: 'Update Custom Object',
      description:
        'Updates an individual custom object. The updating rules are as follows:\n* Takes a `custom_object` object that specifies the properties to update\n* The `key` property cannot be updated\n#### Allowed For\n* Admins',
      operationId: 'UpdateCustomObject',
      security: [{ oauth2: ['custom_objects:write'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/access_rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListAccessRulesParams,
    response: { 200: 'AccessRulesResponse' },
    detail: {
      tags: ['Custom Object Permissions'],
      summary: 'List Access Rules',
      description:
        'Returns a list of access rules for a custom object.\nAccess rules define conditions that restrict which custom object records a role can access.\n#### Allowed For\n* Admins\n',
      operationId: 'ListAccessRules',
      security: [{ oauth2: ['read'] }],
    },
  })
  .post('/api/v2/custom_objects/:custom_object_key/access_rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateAccessRuleParams,
    body: 'AccessRuleCreateRequest',
    response: { 201: 'AccessRuleResponse' },
    detail: {
      tags: ['Custom Object Permissions'],
      summary: 'Create Access Rule',
      description:
        'Creates a new access rule for a custom object.\nAccess rules define conditions that restrict which records a role can access based on field values or relationships.\n#### Allowed For\n* Admins\n',
      operationId: 'CreateAccessRule',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/access_rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowAccessRuleParams,
    response: { 200: 'AccessRuleResponse' },
    detail: {
      tags: ['Custom Object Permissions'],
      summary: 'Show Access Rule',
      description:
        'Returns a specific access rule for a custom object.\n#### Allowed For\n* Admins \n',
      operationId: 'ShowAccessRule',
      security: [{ oauth2: ['read'] }],
    },
  })
  .delete('/api/v2/custom_objects/:custom_object_key/access_rules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteAccessRuleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Custom Object Permissions'],
      summary: 'Delete Access Rule',
      description:
        'Permanently deletes an access rule for a custom object.\n#### Allowed For\n* Admins\n',
      operationId: 'DeleteAccessRule',
      security: [{ oauth2: ['write'] }],
    },
  })
  .patch('/api/v2/custom_objects/:custom_object_key/access_rules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateAccessRuleParams,
    body: 'AccessRuleUpdateRequest',
    response: { 200: 'AccessRuleResponse' },
    detail: {
      tags: ['Custom Object Permissions'],
      summary: 'Update Access Rule',
      description:
        'Updates an existing access rule for a custom object.\n#### Allowed For\n* Admins\n',
      operationId: 'UpdateAccessRule',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/access_rules/definitions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListAccessRuleDefinitionsParams,
    response: { 200: 'AccessRuleDefinitionsResponse' },
    detail: {
      tags: ['Custom Object Permissions'],
      summary: 'List Access Rule Definitions',
      description:
        'Returns the available field definitions and operators that can be used when creating access rules for a custom object.\nThis endpoint helps you understand what fields are available for filtering and what operators can be applied to each field type.\n#### Allowed For\n* Admins\n',
      operationId: 'ListAccessRuleDefinitions',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListCustomObjectFieldsParams,
    query: ApiModel.ListCustomObjectFieldsQuery,
    response: { 200: 'CustomObjectFieldsResponse' },
    detail: {
      tags: ['Custom Object Fields'],
      summary: 'List Custom Object Fields',
      description:
        'Lists all undeleted custom fields for the specified object.\n\n#### Allowed For\n* Agents\n\n#### Pagination\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).',
      operationId: 'ListCustomObjectFields',
      security: [{ oauth2: ['read'] }],
    },
  })
  .post('/api/v2/custom_objects/:custom_object_key/fields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateCustomObjectFieldParams,
    body: 'CustomObjectFieldsCreateRequest',
    response: { 201: 'CustomObjectFieldResponse' },
    detail: {
      tags: ['Custom Object Fields'],
      summary: 'Create Custom Object Field',
      description:
        'Creates any of the following custom field types:\n\n* text (default when no "type" is specified)\n* textarea\n* checkbox\n* currency\n* date\n* integer\n* decimal\n* regexp\n* dropdown\n* lookup\n* multiselect\n* parent\n\nAdditionally, you can create a roll-up summary field by specifying an existing type (`integer`, `decimal`, or `date`) with roll-up configuration in the `properties` object. See [About roll-up summary fields](/api-reference/custom-data/custom-objects/custom_object_fields/#about-roll-up-summary-fields).\n\nTo make a text, integer, regexp, or lookup field require unique values, set `is_unique` to true in the `properties` object. See [About unique fields](/api-reference/custom-data/custom-objects/custom_object_fields/#about-unique-fields).\n\nSee [About custom field types](https://support.zendesk.com/hc/en-us/articles/4408838961562) in Zendesk help.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateCustomObjectField',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ShowCustomObjectFieldParams,
      query: ApiModel.ShowCustomObjectFieldQuery,
      response: { 200: 'CustomObjectFieldResponse' },
      detail: {
        tags: ['Custom Object Fields'],
        summary: 'Show Custom Object Field',
        description:
          'Returns a custom field for a specific object using a provided key or id of the field.\n#### Allowed For\n* Agents\n',
        operationId: 'ShowCustomObjectField',
        security: [{ oauth2: ['read'] }],
      },
    },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteCustomObjectFieldParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Custom Object Fields'],
        summary: 'Delete Custom Object Field',
        description:
          "Deletes a field with the specified key. Note: You can't delete standard fields.\n#### Allowed For\n* Admins",
        operationId: 'DeleteCustomObjectField',
        security: [{ oauth2: ['write'] }],
      },
    },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/fields/:custom_object_field_key_or_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateCustomObjectFieldParams,
      body: 'CustomObjectFieldsUpdateRequest',
      response: { 200: 'CustomObjectFieldResponse' },
      detail: {
        tags: ['Custom Object Fields'],
        summary: 'Update Custom Object Field',
        description:
          'Updates individual custom object fields. The updating rules are as follows:\n* Takes a `custom_object_field` object that specifies the properties to update.\n* The `key` property cannot be updated.\n* If updating a standard field, only the `title`, `description`, and `properties` attributes can be updated.\n* Standard name field is always required. Therefore, the `required` property for standard name field isn\'t editable.\n* The `properties` parameter is comprised of four parts and can\'t be changed if any records exist for the object.\n    * `autoincrement_enabled`: A Boolean that enables and disables autonumbering. Must be false if is_unique is true.\n    * `autoincrement_prefix`: A string value that is used as a prefix to the autogenerated numbers. It can\'t exceed 30 characters.\n    * `autoincrement_padding`: An integer specifying the starting number of digits in the autogenerated numbers. This value may be between 0-9. However, if you create records in excess of of these digits, additional digits are added as necessary.\n    * `autoincrement_next_sequence`: An integer that will be used as the next number in the autonumbering sequence. It can\'t be negative or less than the current autonumbering value.\n    * `is_unique`: A Boolean that enforces uniqueness for manually entered record names. When true, custom object record names must be unique. Must be false if autoincrement_enabled is true.\n* For text, integer, regexp, and lookup fields, `properties` can include `is_unique`, a Boolean that requires each record to have a different value in the field. Unlike the name field\'s properties, it can be changed when records exist: it can be turned on only if no record has a value for the field, and it can always be turned off. See [About unique fields](#about-unique-fields).\n\n#### Updating drop-down field options\n\nYou can also use the update endpoint to add, update, or remove options in a drop-down custom field. Updating field options for multi-select fields works exactly the same as drop-down field options.\n\n**Important**: Unless you want to remove some options, you must specify all existing options in any update request. Omitting an option removes it from the drop-down field, which removes its values from any tickets or macros.\n\nUse the `custom_field_options` attribute to update the options. The attribute consists of an array of option objects, with each object consisting of an `id`, `name`, and `value` property. The name and value properties correspond to the "Title" and "Tag" text boxes in the admin interface respectively. For new drop-down options, specify `"id":"null"`. Example request body:\n\n```json\n{"custom_object_field": {\n    "custom_field_options": [\n      {"id": "null", "name": "Apple Pie", "value": "apple"},\n      {"id": "null", "name": "Pecan Pie", "value": "pecan"}\n    ]\n  }\n}\n```\n\n#### Example Request\n\n```bash\ncurl https://{subdomain}.zendesk.com/api/v2/custom_objects/{custom_object_key}/fields/{custom_object_field_key_or_id}\n  -d \'{"ticket_field": {"custom_field_options": [{"name": "Apple Pie", "value": "apple"}, {"name": "Pecan Pie", "value": "pecan"}]}}\' \\\n  -H "Content-Type: application/json" -X PUT \\\n  -v -H "Authorization: Bearer {access_token}"\n```\n#### Allowed For\n* Admins',
        operationId: 'UpdateCustomObjectField',
        security: [{ oauth2: ['write'] }],
      },
    },
  )
  .put('/api/v2/custom_objects/:custom_object_key/fields/reorder', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ReorderCustomObjectFieldsParams,
    body: 'CustomObjectFieldsReorderRequest',
    response: { 200: ApiModel.ReorderCustomObjectFieldsResponse200 },
    detail: {
      tags: ['Custom Object Fields'],
      summary: 'Reorder Custom Fields of an Object',
      description:
        'Sets a preferred order of custom fields for a specific object by providing field ids in the desired order.\n#### Allowed For\n\n* Admins\n',
      operationId: 'ReorderCustomObjectFields',
      security: [{ oauth2: ['write'] }],
    },
  })
  .post('/api/v2/custom_objects/:custom_object_key/jobs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CustomObjectRecordBulkJobsParams,
    body: 'CustomObjectRecordsBulkCreateRequest',
    response: {
      201: 'CustomObjectRecordsJobsResponse',
      400: ApiModel.CustomObjectRecordBulkJobsResponse400,
    },
    detail: {
      tags: ['Custom Object Records'],
      summary: 'Custom Object Record Bulk Jobs',
      description:
        'Queues a background job to perform bulk actions on up to 100 custom object records per single request.\nTakes a `job` object with the following nested fields:\n* `action`, one of:\n    * `"create"`\n    * `"delete"`\n    * `"delete_by_external_id"`\n    * `"delete_by_unique_field"`\n    * `"create_or_update_by_external_id"`\n    * `"create_or_update_by_name"`\n    * `"create_or_update_by_unique_field"`\n    * `"update"`\n* `items`\n    * For a `"create"` action, an array of JSON objects representing the custom object records being created\n    * For a `"delete"` action, an array of strings representing Zendesk record ids\n    * For a `"delete_by_external_id"` action, an array of strings representing external ids\n    * For a `"delete_by_unique_field"` action, an array of strings representing values of the unique field named in `unique_field_key`\n    * For a `"create_or_update_by_external_id"` action, an array of JSON objects representing the custom object records being created or updated by external id\n    * For a `"create_or_update_by_name"` action, an array of JSON objects representing the custom object records being created or updated by name. The `is_unique` property on the custom object\'s name field must be enabled.\n    * For a `"create_or_update_by_unique_field"` action, an array of JSON objects representing the custom object records being created or updated by the unique field named in `unique_field_key`. Each object must include that field\'s value in `custom_object_fields`.\n    * For an `"update"` action, an array of JSON objects representing the custom object records being updated\n* `unique_field_key`, required for the `"create_or_update_by_unique_field"` and `"delete_by_unique_field"` actions: the key of the custom object field that identifies the records. The field\'s `is_unique` property must be enabled. Use the `*_by_name` actions to identify records by name.\n\nNote: If autonumbering is selected for the custom object\'s name field, record names aren\'t allowed in the request body because they are generated automatically. If uniqueness is enabled, the record names must be unique.\n\n#### Identifying records by a unique field\nReturns a `400 Bad Request` with the error `InvalidUniqueFieldKey` if `unique_field_key` is missing or isn\'t the key of a unique field on the custom object.\n\nIn the job status `results`, each item of a `"delete_by_unique_field"` job reports the `unique_field_key` and `value` from the request, along with its `index` and `status` (for example, `"Deleted"`). An item that matches no record fails with "Record not found". Each item in a `"create_or_update_by_unique_field"` job reports the record\'s `id`, its `index` and `status`. An item without a value for the unique field fails with "Unique field value cannot be blank". If the field\'s uniqueness is turned off before the job runs, its items fail with "Uniqueness must be enabled on the field to identify records by it".\n\n#### Allowed For\n* Agents\n\n#### Response ###\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job\'s completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n',
      operationId: 'CustomObjectRecordBulkJobs',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/limits/field_limit', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CustomObjectFieldsLimitParams,
    response: { 200: 'CustomObjectLimitsResponse' },
    detail: {
      tags: ['Custom Object Fields'],
      summary: 'Custom Object Fields Limit',
      description:
        "List the current count and the limit for a custom object's fields\n#### Allowed For\n* Agents",
      operationId: 'CustomObjectFieldsLimit',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/permission_policies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListPermissionPoliciesParams,
    response: { 200: 'PermissionPoliciesResponse' },
    detail: {
      tags: ['Custom Object Permissions'],
      summary: 'List Permission Policies',
      description:
        "Returns a list of permission policies for a custom object.\nPermission policies define what actions (create, read, update, delete) different roles can perform on custom object records.\nThe list also includes an `anonymous` policy that controls whether unauthenticated users can read the object's records. See [Anonymous Access](/api-reference/custom-data/custom-objects/custom_object_permissions/#anonymous-access).\n#### Allowed For\n* Admins\n",
      operationId: 'ListPermissionPolicies',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/permission_policies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowPermissionPolicyParams,
    response: { 200: 'PermissionPolicyResponse' },
    detail: {
      tags: ['Custom Object Permissions'],
      summary: 'Show Permission Policy',
      description:
        'Returns a permission policy for a specific role on a custom object.\nThe policy ID can be:\n- `custom-role-{custom_role_id}` for custom roles\n- `end-user` for the end user system role\n- `anonymous` for unauthenticated users. See [Anonymous Access](/api-reference/custom-data/custom-objects/custom_object_permissions/#anonymous-access).\n#### Allowed For\n* Admins\n',
      operationId: 'ShowPermissionPolicy',
      security: [{ oauth2: ['read'] }],
    },
  })
  .patch(
    '/api/v2/custom_objects/:custom_object_key/permission_policies/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdatePermissionPolicyParams,
      body: 'PermissionPolicyUpdateRequest',
      response: { 200: 'PermissionPolicyResponse', 400: t.Void(), 422: t.Void() },
      detail: {
        tags: ['Custom Object Permissions'],
        summary: 'Update Permission Policy',
        description:
          "Updates a permission policy for a specific role on a custom object.\nDefine what actions (create, read, update, delete) the role can perform and optionally specify access rules.\n\nFor the `anonymous` policy, only the `read` scope can be set: `records.read.allowed` turns anonymous read access on or off, and `rule_id` has no effect. Allowing a write scope returns `400 Bad Request`. See [Anonymous Access](/api-reference/custom-data/custom-objects/custom_object_permissions/#anonymous-access).\n\nWhile anonymous reads are allowed, every role has object-level read access, but read access rules still limit the records that each role, and anonymous users through the `end-user` policy, can read. A request that changes the `read` scope of any other policy returns `422 Unprocessable Entity`.\n\nWhile anonymous reads are allowed, allowing a write scope on a policy other than `anonymous` also grants that policy full read access if its `read` scope doesn't allow it. A full write scope replaces a rule-scoped read with full read. The read access stays if you later remove the write scopes or turn off anonymous access.\n\n#### Allowed For\n* Admins\n",
        operationId: 'UpdatePermissionPolicy',
        security: [{ oauth2: ['write'] }],
      },
    },
  )
  .get('/api/v2/custom_objects/:custom_object_key/records', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListCustomObjectRecordsParams,
    query: ApiModel.ListCustomObjectRecordsQuery,
    response: { 200: 'CustomObjectRecordsResponse', 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Custom Object Records'],
      summary: 'List Custom Object Records',
      description:
        'Lists all undeleted custom object records for the specified object.\n\nIf the object has a parent field with `cascade_permissions_enabled`, non-admin agents receive a `403 Forbidden` response. Use the [Filtered Search endpoint](#filtered-search-of-custom-object-records) with a filter on the parent field instead.\n\n #### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)',
      operationId: 'ListCustomObjectRecords',
      security: [{ oauth2: ['read'] }, { basicAuth: [] }],
    },
  })
  .post('/api/v2/custom_objects/:custom_object_key/records', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateCustomObjectRecordParams,
    body: 'CustomObjectRecordsCreateRequest',
    response: { 201: 'CustomObjectRecordResponse' },
    detail: {
      tags: ['Custom Object Records'],
      summary: 'Create Custom Object Record',
      description:
        'Creates a custom object record according to all the properties described by a custom object definition. If `autoincrement_enabled` is true, record names aren\'t allowed in the request body because they are generated automatically. If `is_unique` is true, record names must be unique.\n\nIf the custom object has a parent relationship field, the parent field is required and must reference a valid parent record. Set the value in `custom_object_fields` using the parent record\'s id, external id (`"external_id:value"`), or name (`"name:value"`).\n#### Allowed For\n* Agents\n',
      operationId: 'CreateCustomObjectRecord',
      security: [{ oauth2: ['write'] }],
    },
  })
  .delete('/api/v2/custom_objects/:custom_object_key/records', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteCustomObjectRecordByExternalIdOrNameParams,
    query: ApiModel.DeleteCustomObjectRecordByExternalIdOrNameQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Custom Object Records'],
      summary: 'Delete Custom Object Record by External Id Or Name',
      description:
        "Deletes a record with the specified external id, name, or unique field value. Specify only one identifier per request.\n\n* The `is_unique` property on the custom object's name field must be enabled in order to delete by name.\n* To delete by a unique field, send the field's key as the query parameter, for example `?vin=1HGCM82633A004352`. The field's `is_unique` property must be enabled.\n\nIf the record is a parent in a parent-child relationship, all associated child records are also deleted asynchronously via a background job.\n#### Allowed For\n* Agents\n",
      operationId: 'DeleteCustomObjectRecordByExternalIdOrName',
      security: [{ oauth2: ['write'] }],
    },
  })
  .patch('/api/v2/custom_objects/:custom_object_key/records', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpsertCustomObjectRecordByExternalIdOrNameParams,
    query: ApiModel.UpsertCustomObjectRecordByExternalIdOrNameQuery,
    body: 'CustomObjectRecordsUpsertRequest',
    response: { 200: 'CustomObjectRecordResponse' },
    detail: {
      tags: ['Custom Object Records'],
      summary: 'Create or Update Custom Object Record',
      description:
        "Creates or updates a custom object record based on the provided external id, name, or unique field value. If a record exists for the given identifier, the endpoint updates it. Only the specified attributes are updated. Otherwise, the endpoint creates a new record with the provided identifier and other attributes. Specify only one identifier per request.\n\n* The `is_unique` property on the custom object's name field must be enabled in order to update or create by name.\n* To update or create by a unique field, send the field's key as the query parameter, for example `?vin=1HGCM82633A004352`. The field's `is_unique` property must be enabled. A new record is created with that value in the field.\n#### Allowed For\n* Agents\n",
      operationId: 'UpsertCustomObjectRecordByExternalIdOrName',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ShowCustomObjectRecordParams,
      response: { 200: 'CustomObjectRecordResponse', 401: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Custom Object Records'],
        summary: 'Show Custom Object Record',
        description:
          'Returns a custom record for a specific object using a provided id.\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)\n',
        operationId: 'ShowCustomObjectRecord',
        security: [{ oauth2: ['read'] }, { basicAuth: [] }],
      },
    },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteCustomObjectRecordParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Custom Object Records'],
        summary: 'Delete Custom Object Record',
        description:
          'Deletes a record with the specified id.\n\nIf the record is a parent in a parent-child relationship, all associated child records are also deleted asynchronously via a background job. Child records are soft-deleted first and then permanently deleted after a 30-day retention period. The delete request returns immediately; the cascade deletion happens in the background.\n\n#### Allowed For\n* Agents',
        operationId: 'DeleteCustomObjectRecord',
        security: [{ oauth2: ['write'] }],
      },
    },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateCustomObjectRecordParams,
      body: 'CustomObjectRecordsUpdateRequest',
      response: { 200: 'CustomObjectRecordResponse' },
      detail: {
        tags: ['Custom Object Records'],
        summary: 'Update Custom Object Record',
        description:
          'Updates an individual custom object record. The updating rules are as follows:\n* Takes a `custom_object_record` object that specifies the properties to update\n* The custom object fields should be nested inside a `custom_object_fields` object\n#### Allowed For\n* Agents',
        operationId: 'UpdateCustomObjectRecord',
        security: [{ oauth2: ['write'] }],
      },
    },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id/attachments',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ListCustomObjectRecordAttachmentsParams,
      response: {
        200: 'CustomObjectRecordAttachmentsResponse',
        400: ApiModel.ListCustomObjectRecordAttachmentsResponse400,
        401: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['Custom Object Record Attachments'],
        summary: 'List Custom Object Record Attachments',
        description:
          'Lists all attachments associated with a custom object record.\n\n#### Allowed For\n* Agents\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)',
        operationId: 'ListCustomObjectRecordAttachments',
        security: [{ oauth2: ['custom_objects:read'] }, { basicAuth: [] }],
      },
    },
  )
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id/attachments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateCustomObjectRecordAttachmentParams,
      body: ApiModel.CreateCustomObjectRecordAttachmentBody,
      response: {
        200: 'CustomObjectRecordAttachmentResponse',
        400: ApiModel.CreateCustomObjectRecordAttachmentResponse400,
      },
      detail: {
        tags: ['Custom Object Record Attachments'],
        summary: 'Create Custom Object Record Attachment',
        description:
          'Creates a new attachment associated with a custom object record. The custom object must have the "allows_attachments" setting enabled.\n\n#### Allowed For\n* Agents\n',
        operationId: 'CreateCustomObjectRecordAttachment',
        security: [{ oauth2: ['custom_objects:write'] }],
      },
    },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id/attachments/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateCustomObjectRecordAttachmentParams,
      body: 'CustomObjectRecordAttachmentUpdateRequest',
      response: {
        200: 'CustomObjectRecordAttachmentResponse',
        400: ApiModel.UpdateCustomObjectRecordAttachmentResponse400,
      },
      detail: {
        tags: ['Custom Object Record Attachments'],
        summary: 'Update Custom Object Record Attachment for Malware',
        description:
          'Updates malware access settings for the specified attachment. This is typically used to allow access to attachments that were flagged as containing malware.\n\n#### Allowed For\n* Admins\n',
        operationId: 'UpdateCustomObjectRecordAttachment',
        security: [{ oauth2: ['custom_objects:write'] }],
      },
    },
  )
  .delete(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id/attachments/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteCustomObjectRecordAttachmentParams,
      response: { 204: t.Void(), 400: ApiModel.DeleteCustomObjectRecordAttachmentResponse400 },
      detail: {
        tags: ['Custom Object Record Attachments'],
        summary: 'Delete Custom Object Record Attachment',
        description:
          'Deletes the specified attachment associated with a custom object record.\n\n#### Allowed For\n* Agents\n',
        operationId: 'DeleteCustomObjectRecordAttachment',
        security: [{ oauth2: ['custom_objects:write'] }],
      },
    },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/:custom_object_record_id/attachments/:id/download',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DownloadCustomObjectRecordAttachmentParams,
      query: ApiModel.DownloadCustomObjectRecordAttachmentQuery,
      response: {
        200: t.Void(),
        400: ApiModel.DownloadCustomObjectRecordAttachmentResponse400,
        401: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['Custom Object Record Attachments'],
        summary: 'Download Custom Object Record Attachment',
        description:
          "Downloads the specified attachment content. Returns a redirect to the attachment's content URL.\nAccess to malicious attachments is controlled by the `malware_access_override` setting.\n\n#### Allowed For\n* Agents\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)\n",
        operationId: 'DownloadCustomObjectRecordAttachment',
        security: [{ oauth2: ['custom_objects:read'] }, { basicAuth: [] }],
      },
    },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/autocomplete',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.AutocompleteCustomObjectRecordSearchParams,
      query: ApiModel.AutocompleteCustomObjectRecordSearchQuery,
      response: { 200: 'CustomObjectRecordsResponse', 401: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Custom Object Records'],
        summary: 'Autocomplete Custom Object Record Search',
        description:
          'Retrieves an array of custom object records that have a field value that matches the value specified in the `name` parameter.\n\nIf the object has a parent field with `cascade_permissions_enabled`, the request must be made in the context of a cascade parent field using the `field_id` and `source` parameters.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n* Returns the first 10,000 records sorted by relevancy with page limits.\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)',
        operationId: 'AutocompleteCustomObjectRecordSearch',
        security: [{ oauth2: ['read'] }, { basicAuth: [] }],
      },
    },
  )
  .get('/api/v2/custom_objects/:custom_object_key/records/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountCustomObjectRecordsParams,
    response: { 200: ApiModel.CountCustomObjectRecordsResponse200, 401: t.Void() },
    detail: {
      tags: ['Custom Object Records'],
      summary: 'Count Custom Object Records',
      description:
        'Returns a total count of records for a specific custom object as well as the time the count was refreshed.\n\nIf the object has a parent field with `cascade_permissions_enabled`, non-admin agents receive a `403 Forbidden` response. Use the [Filtered Search endpoint](/api-reference/custom-data/custom-objects/custom_object_records/#filtered-search-of-custom-object-records) with a filter on the parent field instead.\n\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)',
      operationId: 'CountCustomObjectRecords',
      security: [{ oauth2: ['read'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/records/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SearchCustomObjectRecordsParams,
    query: ApiModel.SearchCustomObjectRecordsQuery,
    response: { 200: 'CustomObjectRecordsResponse', 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Custom Object Records'],
      summary: 'Search Custom Object Records',
      description:
        'Returns an array of custom object records where the search query matches the values in Text Fields, Multi Line Text fields, and RegExp fields. To find records in other fields, use the [Filtered Search API](/api-reference/custom-data/custom-objects/custom_object_records/#filtered-search-of-custom-object-records) endpoint.\n\nIf the object has a parent field with `cascade_permissions_enabled`, non-admin agents receive a `403 Forbidden` response. Use the [Filtered Search endpoint](/api-reference/custom-data/custom-objects/custom_object_records/#filtered-search-of-custom-object-records) with a filter on the parent field instead.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n* Returns the records sorted by relevancy with page limits. Without a `sort` parameter, only the first 10,000 records are returned. With a `sort` parameter, all records are returned.\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)',
      operationId: 'SearchCustomObjectRecords',
      security: [{ oauth2: ['read'] }, { basicAuth: [] }],
    },
  })
  .post(
    '/api/v2/custom_objects/:custom_object_key/records/search',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.FilteredSearchCustomObjectRecordsParams,
      query: ApiModel.FilteredSearchCustomObjectRecordsQuery,
      body: ApiModel.FilteredSearchCustomObjectRecordsBody,
      response: { 200: 'CustomObjectRecordsResponse', 401: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Custom Object Records'],
        summary: 'Filtered Search of Custom Object Records',
        description:
          'Returns an array of custom object records that meet the search and filter criteria. For simple searches limited to only text fields and no complex logic, use the [Search Custom Object Records API](/api-reference/custom-data/custom-objects/custom_object_records/#search-custom-object-records) endpoint.\n\nIf the object has a parent field with `cascade_permissions_enabled`, non-admin agents must include a filter on the parent field (for example, `"custom_object_fields.parent_field_key": { "$eq": "parent_record_id" }`). Requests without a parent filter return `403 Forbidden`.\n\nFilters can contain either an individual [comparison object](#comparison-object) or an array of filter expressions within logical namespaces. Filter expressions can themselves be either comparison objects or `$and` / `$or` groups, so logical operators can be nested to build complex Boolean queries.\n\nA filter is a JSON object that has the following properties:\n\n| Name      | Type   | Required | Description\n| --------- | ------ | -------- | -----------\n| ATTRIBUTE | object | no       | A [comparison object](#comparison-object) specifying an attribute value condition to be met for records to match.<br/><br/>Examples are marked below.\n| $and      | array  | no       | Array of filter expressions combined with logical AND. Each element may be a comparison object or a nested `$and` / `$or` group.\n| $or       | array  | no       | Array of filter expressions combined with logical OR. Each element may be a comparison object or a nested `$and` / `$or` group.\n\nLimits for nested `$and` / `$or` groups:\n\n* Maximum nesting depth: `5` (outermost `$and` / `$or` counts as level 1). Exceeding it returns `422 Invalid Condition`.\n* Attribute keys cannot share a level with `$and` / `$or` once the payload contains any `$and` / `$or` nested inside another `$and` / `$or`. The request returns `422 Invalid Condition`; wrap the attribute inside the group instead.\n\n##### Examples\n\n```js\n{\n  "filter": {\n    "custom_object_fields.field_key": { "$eq": "value" } // ATTRIBUTE\n  }\n}\n```\n\n```js\n{\n  "filter": {\n    "$or": [\n      { "custom_object_fields.field_key": { "$eq": "value" } }, // ATTRIBUTE\n      { "external_id": { "$eq": "Record123" } } // ATTRIBUTE\n    ]\n  }\n}\n```\n\n```js\n// Nested $and / $or\n{\n  "filter": {\n    "$and": [\n      { "custom_object_fields.contract_term_months": { "$gt": 5 } },\n      {\n        "$or": [\n          { "custom_object_fields.status": { "$eq": "active" } },\n          { "custom_object_fields.status": { "$eq": "pending" } }\n        ]\n      }\n    ]\n  }\n}\n```\n\n#### Comparison Object\n\nA comparison object defines a condition a record must meet to be considered a match. The condition is based on an attribute value or object type.\n\nA comparison object is a JSON object that has the following properties:\n\n| Name      | Type          | Required | Description\n| --------- | ------------- | -------- | -----------\n| FIELD_KEY | string        | yes      | When filtering on a custom field, they must be namedspaced with `custom_object_fields.`. ex. `custom_object_fields.field_key`<br/><br/>When filtering on a standard field, no namespace is required. The following fields are considered standard: `created_at`, `updated_at`, `created_by_user`, `updated_by_user`, `name`, `external_id`\n| OPERATOR  | string        | yes      | [Supported operators](/documentation/custom-data/v2/searching-custom-object-records/) vary by the value\'s data type\n| VALUE     | string, array | yes      | The value you\'re filtering for\n\n* Date values should be in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n* Returns the records sorted by relevancy with page limits. Without a `sort` parameter, only the first 10,000 records are returned. With a `sort` parameter, all records are returned.\n\n#### Allowed For\n\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)',
        operationId: 'FilteredSearchCustomObjectRecords',
        security: [{ oauth2: ['read'] }, { basicAuth: [] }],
      },
    },
  )
  .get(
    '/api/v2/custom_objects/:custom_object_key/records/show_by_unique_identifier',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ShowCustomObjectRecordByUniqueIdentifierParams,
      query: ApiModel.ShowCustomObjectRecordByUniqueIdentifierQuery,
      response: { 200: 'CustomObjectRecordResponse', 401: t.Void(), 429: t.Void() },
      detail: {
        tags: ['Custom Object Records'],
        summary: 'Show Custom Object Record by Unique Identifier',
        description:
          "Returns a custom object record identified by its external id, its name, or the value of one of the custom object's unique fields. Send exactly one identifier per request.\n\n* To identify the record by name, the `is_unique` property on the custom object's name field must be enabled.\n* To identify the record by a unique field, send the field's key as the query parameter, for example `?vin=1HGCM82633A004352`. The field's `is_unique` property must be enabled. For a unique lookup field, the value is the id of the record the field references.\n\nReturns a `400 Bad Request` if more than one identifier is sent, if `name` is sent and the name field isn't unique, or if no identifier is sent. A parameter that isn't the key of a unique field doesn't count as an identifier. Returns a `404 Not Found` if no record matches.\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)\n",
        operationId: 'ShowCustomObjectRecordByUniqueIdentifier',
        security: [{ oauth2: ['read'] }, { basicAuth: [] }],
      },
    },
  )
  .put(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateCustomObjectRecordByUniqueIdentifierViaPutParams,
      query: ApiModel.UpdateCustomObjectRecordByUniqueIdentifierViaPutQuery,
      body: 'CustomObjectRecordsUpsertRequest',
      response: { 200: 'CustomObjectRecordResponse' },
      detail: {
        tags: ['Custom Object Records'],
        summary: 'Update Custom Object Record by Unique Identifier (PUT)',
        description:
          'Same as [Update Custom Object Record by Unique Identifier](#update-custom-object-record-by-unique-identifier), using PUT.\n#### Allowed For\n* Agents',
        operationId: 'UpdateCustomObjectRecordByUniqueIdentifierViaPut',
        security: [{ oauth2: ['write'] }],
      },
    },
  )
  .patch(
    '/api/v2/custom_objects/:custom_object_key/records/update_by_unique_identifier',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateCustomObjectRecordByUniqueIdentifierParams,
      query: ApiModel.UpdateCustomObjectRecordByUniqueIdentifierQuery,
      body: 'CustomObjectRecordsUpsertRequest',
      response: { 200: 'CustomObjectRecordResponse' },
      detail: {
        tags: ['Custom Object Records'],
        summary: 'Update Custom Object Record by Unique Identifier',
        description:
          "Updates a custom object record identified by its external id, its name, or the value of one of the custom object's unique fields. Unlike [Create or Update Custom Object Record](#create-or-update-custom-object-record), it never creates a record. Send exactly one identifier per request.\n\n* To identify the record by name, the `is_unique` property on the custom object's name field must be enabled.\n* To identify the record by a unique field, send the field's key as the query parameter, for example `?vin=1HGCM82633A004352`. The field's `is_unique` property must be enabled. For a unique lookup field, the value is the id of the record the field references.\n\nThe update rules are the same as for [Update Custom Object Record](#update-custom-object-record):\n* Send a `custom_object_record` object that specifies the properties to update\n* Nest the custom object fields inside a `custom_object_fields` object\n\nReturns a `400 Bad Request` if more than one identifier is sent, if `name` is sent and the name field isn't unique, or if no identifier is sent. A parameter that isn't the key of a unique field doesn't count as an identifier. Returns a `404 Not Found` if no record matches.\n#### Allowed For\n* Agents",
        operationId: 'UpdateCustomObjectRecordByUniqueIdentifier',
        security: [{ oauth2: ['write'] }],
      },
    },
  )
  .get('/api/v2/custom_objects/:custom_object_key/triggers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListObjectTriggersParams,
    query: ApiModel.ListObjectTriggersQuery,
    response: { 200: 'ObjectTriggersResponse' },
    detail: {
      tags: ['Object Triggers'],
      summary: 'List Object Triggers',
      description:
        'Lists all triggers for the specified custom object.\n\n#### Allowed For \n* Agents\n',
      operationId: 'ListObjectTriggers',
      security: [{ oauth2: ['read'] }],
    },
  })
  .post('/api/v2/custom_objects/:custom_object_key/triggers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateObjectTriggerParams,
    body: 'ObjectTriggerRequest',
    response: { 201: 'ObjectTriggerResponse' },
    detail: {
      tags: ['Object Triggers'],
      summary: 'Create Object Trigger',
      description:
        'Creates a new object trigger for a specified object.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n',
      operationId: 'CreateObjectTrigger',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetObjectTriggerParams,
    response: { 200: 'ObjectTriggerResponse' },
    detail: {
      tags: ['Object Triggers'],
      summary: 'Show Object Trigger',
      description: 'Returns details of a specific object trigger.\n#### Allowed For\n\n* Agents\n',
      operationId: 'GetObjectTrigger',
      security: [{ oauth2: ['read'] }],
    },
  })
  .put('/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateObjectTriggerParams,
    body: 'ObjectTriggerUpdateRequest',
    response: { 200: 'ObjectTriggerResponse' },
    detail: {
      tags: ['Object Triggers'],
      summary: 'Update Object Trigger',
      description:
        'Updates a specified object trigger.\n\n**Note**: Updating a condition or action updates both the conditions and actions arrays,\nclearing all existing values of both arrays. Include all your conditions\nand actions when updating any condition or action.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n',
      operationId: 'UpdateObjectTrigger',
      security: [{ oauth2: ['write'] }],
    },
  })
  .delete('/api/v2/custom_objects/:custom_object_key/triggers/:trigger_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteObjectTriggerParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Object Triggers'],
      summary: 'Delete Object Trigger',
      description:
        'Deletes a specified object trigger.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n',
      operationId: 'DeleteObjectTrigger',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/triggers/active', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListActiveObjectTriggersParams,
    query: ApiModel.ListActiveObjectTriggersQuery,
    response: { 200: 'ObjectTriggersResponse' },
    detail: {
      tags: ['Object Triggers'],
      summary: 'List Active Object Triggers',
      description:
        'Lists all active object triggers.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n',
      operationId: 'ListActiveObjectTriggers',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/custom_objects/:custom_object_key/triggers/definitions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListObjectTriggersDefinitionsParams,
    response: { 200: 'ObjectTriggerDefinitionResponse' },
    detail: {
      tags: ['Object Triggers'],
      summary: 'List Object Trigger Action and Condition Definitions',
      description:
        'Lists the conditions and actions of all triggers for the specified custom object.\n\n#### Allowed For \n* Agents\n',
      operationId: 'ListObjectTriggersDefinitions',
      security: [{ oauth2: ['read'] }],
    },
  })
  .delete(
    '/api/v2/custom_objects/:custom_object_key/triggers/destroy_many',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteManyObjectTriggersParams,
      query: ApiModel.DeleteManyObjectTriggersQuery,
      response: { 204: t.Void() },
      detail: {
        tags: ['Object Triggers'],
        summary: 'Delete Many Object Triggers',
        description:
          'Deletes the object triggers corresponding to the provided comma-separated list of ids. \n\n**Note**: You can only bulk-delete triggers associated with one object at a time, specified by the `custom_object_key` in the request.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n\n#### Request Parameters\n\nThe DELETE request takes an `ids` object that lists the\nobject triggers to delete. All of the specified object trigger `ids` must be associated with a single object.\n\n| Name | Description\n| ---- | -----------\n| ids  | The ids of the triggers to delete\n\n#### Example request\n\n```js\n{\n  "ids": "25,23,27,22"\n}\n```\n',
        operationId: 'DeleteManyObjectTriggers',
        security: [{ oauth2: ['write'] }],
      },
    },
  )
  .get('/api/v2/custom_objects/:custom_object_key/triggers/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SearchObjectTriggersParams,
    query: ApiModel.SearchObjectTriggersQuery,
    response: { 200: 'ObjectTriggersResponse' },
    detail: {
      tags: ['Object Triggers'],
      summary: 'Search Object Triggers',
      description:
        'Returns a list of object triggers that meet your filter or search criteria.\n\n#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n\n#### Filter\n\nUse the `filter` query parameter to filter an object trigger search by one or more attributes. For example, the following `filter` argument filters object triggers by the `title` attribute:\n\n```json\n{\n  "json": {\n    "title": "test"\n  }\n}\n```\n',
      operationId: 'SearchObjectTriggers',
      security: [{ oauth2: ['read'] }],
    },
  })
  .put('/api/v2/custom_objects/:custom_object_key/triggers/update_many', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateManyObjectTriggersParams,
    body: 'ObjectTriggerBulkUpdateRequest',
    response: { 200: 'ObjectTriggersResponse' },
    detail: {
      tags: ['Object Triggers'],
      summary: 'Update Many Object Triggers',
      description:
        'Updates the position or the active status of multiple object triggers. Any additional properties are ignored.\n\n**Note**: You can only bulk-update triggers associated with one object at a time, specified by the `custom_object_key` in the request.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n\n#### Request Parameters\n\nThe PUT request expects a `triggers` object that lists the object triggers to update. All of the specified object trigger `ids` must be associated with a single object.\n\nYou can specify the following properties for each object trigger you\'re updating:\n\n| Name        | Mandatory | Description\n| --------    | --------- | -----------\n| id          | yes       | The ID of the object trigger to update\n| position    | no        | The new position of the object trigger\n| active      | no        | The active status of the object trigger (true or false)\n\n#### Example Request\n\n```js\n{\n  "triggers": [\n    {"id": 25, "position": 3},\n    {"id": 23, "active": true},\n    {"id": 27, "position": 9, "active": false},\n    {"id": 22, "position": 7}\n  ]\n}\n```\n',
      operationId: 'UpdateManyObjectTriggers',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/custom_objects/limits/object_limit', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CustomObjectLimitsResponse' },
    detail: {
      tags: ['Custom Objects'],
      summary: 'Custom Objects Limit',
      description:
        'List the current count and the limit for custom objects\n#### Allowed For\n* Admins',
      operationId: 'CustomObjectsLimit',
      security: [{ oauth2: ['custom_objects:read'] }],
    },
  })
  .get('/api/v2/custom_objects/limits/record_limit', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CustomObjectLimitsResponse' },
    detail: {
      tags: ['Custom Object Records'],
      summary: 'Custom Object Records Limit',
      description:
        'List the current count and the limit for custom object records\n#### Allowed For\n* Agents',
      operationId: 'CustomObjectRecordsLimit',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/custom_roles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CustomRolesResponse' },
    detail: {
      tags: ['Custom Roles'],
      summary: 'List Custom Roles',
      description:
        '#### Availability\n\n* Accounts on the Enterprise plan or above\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListCustomRoles',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .post('/api/v2/custom_roles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CustomRoleResponse' },
    detail: {
      tags: ['Custom Roles'],
      summary: 'Create Custom Role',
      description:
        '#### Availability\n\n* Accounts on the Enterprise plan or above\n\n#### Allowed for\n\n* Administrators\n* Agents with the `manage_roles` permission\n',
      operationId: 'CreateCustomRole',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/custom_roles/:custom_role_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowCustomRoleByIdParams,
    response: { 200: 'CustomRoleResponse' },
    detail: {
      tags: ['Custom Roles'],
      summary: 'Show Custom Role',
      description:
        '#### Availability\n\n* Accounts on the Enterprise plan or above\n\n#### Allowed for\n\n* Agents\n',
      operationId: 'ShowCustomRoleById',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .put('/api/v2/custom_roles/:custom_role_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateCustomRoleByIdParams,
    response: { 200: 'CustomRoleResponse' },
    detail: {
      tags: ['Custom Roles'],
      summary: 'Update Custom Role',
      description:
        '#### Availability\n\n* Accounts on the Enterprise plan or above\n\n#### Allowed for\n\n* Administrators\nAgents with the `manage_roles` permission\n',
      operationId: 'UpdateCustomRoleById',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .delete('/api/v2/custom_roles/:custom_role_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteCustomRoleByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Custom Roles'],
      summary: 'Delete Custom Role',
      description:
        '#### Availability\n\n* Accounts on the Enterprise plan or above\n\n#### Allowed for\n\n* Administrators\n* Agents with the `manage_roles` permission\n',
      operationId: 'DeleteCustomRoleById',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .put('/api/v2/custom_status/default', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkUpdateDefaultCustomStatusRequest',
    response: { 200: 'BulkUpdateDefaultCustomStatusResponse' },
    detail: {
      tags: ['Custom Ticket Statuses'],
      summary: 'Bulk Update Default Custom Ticket Status',
      description:
        'Updates the default values for many custom ticket statuses at once.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'BulkUpdateDefaultCustomStatus',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/custom_statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListCustomStatusesQuery,
    response: { 200: 'CustomStatusesResponse' },
    detail: {
      tags: ['Custom Ticket Statuses'],
      summary: 'List Custom Ticket Statuses',
      description:
        'Lists all undeleted custom ticket statuses for the account. No pagination is provided.\n\n#### Allowed For\n\n* End Users\n',
      operationId: 'ListCustomStatuses',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/custom_statuses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomStatusCreateRequest',
    response: { 201: 'CustomStatusResponse' },
    detail: {
      tags: ['Custom Ticket Statuses'],
      summary: 'Create Custom Ticket Status',
      description:
        'Takes a `custom_status` object that specifies the custom ticket status properties to create.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateCustomStatus',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/custom_statuses/:custom_status_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowCustomStatusParams,
    response: { 200: 'CustomStatusResponse' },
    detail: {
      tags: ['Custom Ticket Statuses'],
      summary: 'Show Custom Ticket Status',
      description: 'Returns the custom ticket status object.\n\n#### Allowed For\n\n* End Users\n',
      operationId: 'ShowCustomStatus',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put('/api/v2/custom_statuses/:custom_status_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateCustomStatusParams,
    body: 'CustomStatusUpdateRequest',
    response: { 200: 'CustomStatusResponse' },
    detail: {
      tags: ['Custom Ticket Statuses'],
      summary: 'Update Custom Ticket Status',
      description:
        'Takes a `custom_status` object that specifies the properties to update.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateCustomStatus',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/custom_statuses/:custom_status_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteCustomStatusParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Custom Ticket Statuses'],
      summary: 'Delete Custom Ticket Status',
      description:
        'Deletes the custom ticket status. The status must first be unassigned\nfrom all active (non-closed) tickets before it can be deleted.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'DeleteCustomStatus',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .post(
    '/api/v2/custom_statuses/:custom_status_id/ticket_form_statuses',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateTicketFormStatusesForCustomStatusParams,
      body: ApiModel.CreateTicketFormStatusesForCustomStatusBody,
      response: { 200: 'TicketFormStatusesResponse' },
      detail: {
        tags: ['Custom Ticket Statuses', 'Ticket Form Statuses'],
        summary: 'Create Ticket Form Statuses for a Custom Status',
        description:
          'Creates one or many tickets form status associations for a custom status.\n\n#### Allowed For\n\n* Admins\n',
        operationId: 'CreateTicketFormStatusesForCustomStatus',
        security: [{ oauth2: ['tickets:write'] }],
      },
    },
  )
  .get('/api/v2/custom_statuses/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowManyCustomStatusesQuery,
    response: { 200: 'CustomStatusesResponse' },
    detail: {
      tags: ['Custom Ticket Statuses'],
      summary: 'Show Many Custom Ticket Statuses',
      description:
        'Returns the undeleted custom ticket statuses specified by a comma-separated list of ids.\nUp to 100 ids are accepted. If `ids` is not provided, all undeleted custom ticket statuses for the account are returned.\n\nThe response payload matches the [List Custom Ticket Statuses](#list-custom-ticket-statuses) response format.\n\n#### Allowed For\n\n* End Users\n',
      operationId: 'ShowManyCustomStatuses',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/deleted_tickets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListDeletedTicketsQuery,
    response: { 200: 'ListDeletedTicketsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List Deleted Tickets',
      description:
        'Returns a maximum of 100 deleted tickets per page. See [Pagination](/api-reference/introduction/pagination/).\n\nThe results includes all deleted (and not yet archived) tickets that\nhave not yet been [scrubbed](https://support.zendesk.com/hc/en-us/articles/4408845703194#topic_fv5_w51_sdb) in the past 30 days. Archived tickets are\nnot included in the results. See [About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050)\nin the Support Help Center.\n\nThe tickets are ordered chronologically by created date, from oldest to newest.\nThe first ticket listed may not be the oldest ticket in your\naccount due to [ticket archiving](https://support.zendesk.com/hc/en-us/articles/4408887617050).\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n\n#### Rate Limit\n\nYou can make 10 requests every 1 minute using this endpoint.\nWhen making requests beyond page 100, you can make 5 requests every 1 minute. These rate limits apply to both API calls and actions performed in the Admin Center.\nThe rate limiting mechanism behaves as described in\n[Monitoring your request activity](/api-reference/ticketing/account-configuration/usage_limits/#monitoring-your-request-activity) in the API introduction.',
      operationId: 'ListDeletedTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .delete('/api/v2/deleted_tickets/:ticket_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTicketPermanentlyParams,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Delete Ticket Permanently',
      description:
        "Permanently deletes a soft-deleted ticket. See [Soft delete](https://support.zendesk.com/hc/en-us/articles/4408834005530#topic_zrm_wbj_1db)\nin the Zendesk GDPR docs. To soft delete a ticket, use the [Delete Ticket](#delete-ticket) endpoint.\n\nThis endpoint enqueues a ticket deletion job and returns a payload with the jobs status.\n\nIf the job succeeds, the ticket is permanently deleted. This operation can't be undone.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work.\nUse the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion.\n\n#### Allowed For\n\n* Agents",
      operationId: 'DeleteTicketPermanently',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .put('/api/v2/deleted_tickets/:ticket_id/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RestoreDeletedTicketParams,
    response: { 200: ApiModel.RestoreDeletedTicketResponse200 },
    detail: {
      tags: ['Tickets'],
      summary: 'Restore a Previously Deleted Ticket',
      description: '#### Allowed For\n\n* Agents',
      operationId: 'RestoreDeletedTicket',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/deleted_tickets/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.BulkPermanentlyDeleteTicketsQuery,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Delete Multiple Tickets Permanently',
      description:
        "Permanently deletes up to 100 soft-deleted tickets. See [Soft delete](https://support.zendesk.com/hc/en-us/articles/4408834005530#topic_zrm_wbj_1db)\nin the Zendesk GDPR docs. To soft delete tickets, use the [Bulk Delete Tickets](#bulk-delete-tickets) endpoint.\n\nThis endpoint accepts a comma-separated list of up to 100 ticket ids. It enqueues\na ticket deletion job and returns a payload with the jobs status.\n\nIf one ticket fails to be deleted, the endpoint still attempts to delete the others. If the job succeeds,\nthe tickets that were successfully deleted are permanently deleted. This operation can't be undone.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Agents",
      operationId: 'BulkPermanentlyDeleteTickets',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .put('/api/v2/deleted_tickets/restore_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.BulkRestoreDeletedTicketsQuery,
    response: { 200: ApiModel.BulkRestoreDeletedTicketsResponse200 },
    detail: {
      tags: ['Tickets'],
      summary: 'Restore Previously Deleted Tickets in Bulk',
      description: '#### Allowed For\n\n* Agents',
      operationId: 'BulkRestoreDeletedTickets',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/deleted_users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListDeletedUsersQuery,
    response: { 200: 'DeletedUsersResponse' },
    detail: {
      tags: ['Users'],
      summary: 'List Deleted Users',
      description:
        'Returns deleted users, including permanently deleted users.\n\nIf the results contains permanently deleted users, the users\' properties\nthat normally contain personal data, such as `email` and `phone`,\nare null. The `name` property is "Permanently Deleted User".\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListDeletedUsers',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/deleted_users/:deleted_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowDeletedUserParams,
    response: { 200: 'DeletedUserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Show Deleted User',
      description:
        'Returns users that have been deleted but not permanently yet. See [Permanently Delete User](#permanently-delete-user).\n\n#### Allowed For:\n\n* Agents\n',
      operationId: 'ShowDeletedUser',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .delete('/api/v2/deleted_users/:deleted_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PermanentlyDeleteUserParams,
    response: { 200: 'DeletedUserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Permanently Delete User',
      description:
        'Before permanently deleting a user, you must delete the user first. See [Delete User](/api-reference/ticketing/users/users/#delete-user).\n\nWARNING: Permanently deleting a user deletes all of their information. This information is not recoverable.\n\n#### Permanent user deletion rate limit\n\nYou can permanently delete 700 users every 10 minutes.\nThe rate limiting mechanism behaves as described in\n[Rates Limits](/api-reference/introduction/rate-limits/#monitoring-your-request-activity) in the API introduction.\nZendesk recommends that you obey the Retry-After header values.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n',
      operationId: 'PermanentlyDeleteUser',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/deleted_users/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CountResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Count Deleted Users',
      description:
        'Returns an approximate count of deleted users, including permanently deleted users. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe response includes a `refreshed_at` property in a `count` object that contains a timestamp indicating when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'CountDeletedUsers',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/deletion_schedules', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.ListDeletionSchedulesResponse200 },
    detail: {
      tags: ['Deletion Schedules'],
      summary: 'List Deletion Schedules',
      description:
        'Lists all deletion schedules for the account. Deletion schedules are used to automatically delete data from the account after a certain period of time.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListDeletionSchedules',
      security: [{ oauth2: ['deletion_schedules:read'] }],
    },
  })
  .post('/api/v2/deletion_schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.CreateDeletionScheduleBody,
    response: { 201: ApiModel.CreateDeletionScheduleResponse201 },
    detail: {
      tags: ['Deletion Schedules'],
      summary: 'Create Deletion Schedule',
      description: 'Creates a new deletion schedule.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateDeletionSchedule',
      security: [{ oauth2: ['deletion_schedules:write'] }],
    },
  })
  .get('/api/v2/deletion_schedules/:deletion_schedule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetDeletionScheduleParams,
    response: { 200: ApiModel.GetDeletionScheduleResponse200 },
    detail: {
      tags: ['Deletion Schedules'],
      summary: 'Get Deletion Schedule',
      description: 'Gets a deletion schedule by its id.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'GetDeletionSchedule',
      security: [{ oauth2: ['deletion_schedules:read'] }],
    },
  })
  .put('/api/v2/deletion_schedules/:deletion_schedule_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateDeletionScheduleParams,
    body: ApiModel.UpdateDeletionScheduleBody,
    response: { 200: ApiModel.UpdateDeletionScheduleResponse200 },
    detail: {
      tags: ['Deletion Schedules'],
      summary: 'Update Deletion Schedule',
      description:
        'Updates a deletion schedule by its id.\n\n**Note**: Updating a condition updates the conditions array, clearing all existing values of the array. Include all your conditions when updating any condition.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateDeletionSchedule',
      security: [{ oauth2: ['deletion_schedules:write'] }],
    },
  })
  .delete('/api/v2/deletion_schedules/:deletion_schedule_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteDeletionScheduleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Deletion Schedules'],
      summary: 'Delete Deletion Schedule',
      description: 'Deletes a deletion schedule by its id.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'DeleteDeletionSchedule',
      security: [{ oauth2: ['deletion_schedules:write'] }],
    },
  })
  .get('/api/v2/dynamic_content/items', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListDynamicContentsQuery,
    response: { 200: 'DynamicContentsResponse' },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'List Items',
      description:
        'Returns a list of all dynamic content items for your account if accessed as an admin or agents who have permission to manage dynamic content.\n\n#### Allowed For\n\n* Admins, Agents\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
      operationId: 'ListDynamicContents',
      security: [{ oauth2: ['dynamic_content:read'] }],
    },
  })
  .post('/api/v2/dynamic_content/items', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DynamicContentRequest',
    response: { 201: 'DynamicContentResponse' },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'Create Item',
      description:
        "Create a new content item, with one or more variants in the item's `variants` array. See [Specifying item variants](#specifying-item-variants).\n\nThe `default_locale_id` and variant `locale_id` values must be one of the locales the account has active. You can get the list with the [List Locales](/api-reference/ticketing/account-configuration/locales/#list-locales) endpoint.\n\n#### Allowed For\n\n* Admins, Agents\n",
      operationId: 'CreateDynamicContent',
      security: [{ oauth2: ['dynamic_content:write'] }],
    },
  })
  .get('/api/v2/dynamic_content/items/:dynamic_content_item_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowDynamicContentItemParams,
    response: { 200: 'DynamicContentResponse' },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'Show Item',
      description: '#### Allowed For\n\n* Admins, Agents\n',
      operationId: 'ShowDynamicContentItem',
      security: [{ oauth2: ['dynamic_content:read'] }],
    },
  })
  .put('/api/v2/dynamic_content/items/:dynamic_content_item_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateDynamicContentItemParams,
    body: 'DynamicContentUpdateRequest',
    response: { 200: 'DynamicContentResponse' },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'Update Item',
      description:
        'The only attribute you can change is the name.\n\nTo add a variant to the item, or to update or delete the variants of the item, use the [Item Variants API](/api-reference/ticketing/ticket-management/dynamic_content_item_variants/#update-many-variants).\n\n#### Allowed For\n\n* Admins, Agents\n',
      operationId: 'UpdateDynamicContentItem',
      security: [{ oauth2: ['dynamic_content:write'] }],
    },
  })
  .delete('/api/v2/dynamic_content/items/:dynamic_content_item_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteDynamicContentItemParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'Delete Item',
      description: '#### Allowed For\n\n* Admins, Agents\n',
      operationId: 'DeleteDynamicContentItem',
      security: [{ oauth2: ['dynamic_content:write'] }],
    },
  })
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DynamicContentListVariantsParams,
      query: ApiModel.DynamicContentListVariantsQuery,
      response: { 200: 'DynamicContentVariantsResponse' },
      detail: {
        tags: ['Dynamic Content Item Variants'],
        summary: 'List Variants',
        description:
          'Returns all the variants of the specified dynamic content item.\n\n#### Allowed For\n\n* Admins\n* Agents who have permission to manage dynamic content\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
        operationId: 'DynamicContentListVariants',
        security: [{ oauth2: ['dynamic_content:read'] }],
      },
    },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateDynamicContentVariantParams,
      body: 'DynamicContentVariantRequest',
      response: { 201: 'DynamicContentVariantResponse' },
      detail: {
        tags: ['Dynamic Content Item Variants'],
        summary: 'Create Variant',
        description:
          'You can only create one variant for each locale id. If a locale variant already exists, the request is rejected.\n\n#### Allowed For\n\n* Admins, Agents\n',
        operationId: 'CreateDynamicContentVariant',
        security: [{ oauth2: ['dynamic_content:write'] }],
      },
    },
  )
  .get(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ShowDynamicContentVariantParams,
      response: { 200: 'DynamicContentVariantResponse' },
      detail: {
        tags: ['Dynamic Content Item Variants'],
        summary: 'Show Variant',
        description: '#### Allowed For\n\n* Admins, Agents\n',
        operationId: 'ShowDynamicContentVariant',
        security: [{ oauth2: ['dynamic_content:read'] }],
      },
    },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateDynamicContentVariantParams,
      body: 'DynamicContentVariantUpdateRequest',
      response: { 200: 'DynamicContentVariantResponse' },
      detail: {
        tags: ['Dynamic Content Item Variants'],
        summary: 'Update Variant',
        description:
          "Updates the specified variant. You don't need to include all the properties. If you just want to update content, for example, then include just that.\n\nYou can't switch the active state of the default variant of an item. Similarly, you can't switch the default to false if the variant is the default. You must make another variant default instead.\n\n#### Allowed For\n\n* Admins, Agents\n",
        operationId: 'UpdateDynamicContentVariant',
        security: [{ oauth2: ['dynamic_content:write'] }],
      },
    },
  )
  .delete(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/:dynamic_content_variant_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteDynamicContentVariantParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Dynamic Content Item Variants'],
        summary: 'Delete Variant',
        description: '#### Allowed For\n\n* Admins, Agents\n',
        operationId: 'DeleteDynamicContentVariant',
        security: [{ oauth2: ['dynamic_content:write'] }],
      },
    },
  )
  .post(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/create_many',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateManyDynamicContentVariantsParams,
      body: 'DynamicContentVariantsCreateManyRequest',
      response: { 200: 'JobStatusResponse' },
      detail: {
        tags: ['Dynamic Content Item Variants'],
        summary: 'Create Many Variants',
        description:
          "Creates one or more variants. See [Create Variant](/api-reference/ticketing/ticket-management/dynamic_content_item_variants/#create-variant).\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Admins, Agents\n",
        operationId: 'CreateManyDynamicContentVariants',
        security: [{ oauth2: ['dynamic_content:write'] }],
      },
    },
  )
  .put(
    '/api/v2/dynamic_content/items/:dynamic_content_item_id/variants/update_many',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateManyDynamicContentVariantsParams,
      body: 'DynamicContentVariantsUpdateManyRequest',
      response: { 200: 'JobStatusResponse' },
      detail: {
        tags: ['Dynamic Content Item Variants'],
        summary: 'Update Many Variants',
        description:
          "Updates one or more variants. See [Update Variant](/api-reference/ticketing/ticket-management/dynamic_content_item_variants/#update-variant).\n\nYou must specify the variants by id in the body. To get the variant ids, see [List Variants](/api-reference/ticketing/ticket-management/dynamic_content_item_variants/#list-variants).\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Admins, Agents\n",
        operationId: 'UpdateManyDynamicContentVariants',
        security: [{ oauth2: ['dynamic_content:write'] }],
      },
    },
  )
  .get('/api/v2/dynamic_content/items/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowManyDynamicContentsQuery,
    response: { 200: 'DynamicContentsResponse' },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'Show Many Items',
      description: '#### Stability\n\n* Development\n\n#### Allowed For\n\n* Admins, Agents\n',
      operationId: 'ShowManyDynamicContents',
      security: [{ oauth2: ['dynamic_content:read'] }],
    },
  })
  .get('/api/v2/email_notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListEmailNotificationsQuery,
    response: { 200: 'EmailNotificationsResponse' },
    detail: {
      tags: ['Email Notifications'],
      summary: 'List Email Notifications',
      description:
        "Deleted and archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in Zendesk help.\n\n#### Allowed For\n\n* Agents\n\n#### Request parameters\n\n##### Filters\n\n**Important**: You must specify a `filter` query parameter to narrow the scope of the search for this endpoint.\n\n* By notification: `api/v2/email_notifications?filter[notification_id]=7824075373693`\n* By comment: `api/v2/email_notifications?filter[comment_id]=782407`\n* By ticket: `api/v2/email_notifications?filter[ticket_id]=623`\n\n##### Pagination\n\nBy default, a maximum of 100 email notifications are included per page. Use cursor-based pagination parameters (`page[after]` and `page[before]`) to navigate the records (can't be used together in the same request). See [Pagination](/api-reference/introduction/pagination/) for more details.\n\n##### Sorting\n\nBy default, email notifications are sorted by creation time (newest first). The query parameter is not supported for this endpoint.\n",
      operationId: 'ListEmailNotifications',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/email_notifications/:notification_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowEmailNotificationParams,
    response: { 200: 'EmailNotificationResponse' },
    detail: {
      tags: ['Email Notifications'],
      summary: 'Show Email Notification',
      description:
        "Shows details on an email notification. You can get the value of the `notification_id` parameter by listing the ticket's outbound emails.\n\nDeleted and archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in Zendesk help.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'ShowEmailNotification',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/email_notifications/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowManyEmailNotificationsQuery,
    response: { 200: 'EmailNotificationsResponse' },
    detail: {
      tags: ['Email Notifications'],
      summary: 'Show Many Email Notifications',
      description:
        'Shows details of many email notifications. Allows you to query by providing a list of notifications, comments, or tickets IDs.\n\nDeleted and archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in Zendesk help.\n\n#### Allowed For\n\n* Agents\n\n#### Filters\n\n* By notification: `?ids=8433702508541,8433348111869`\n* By comment: `?comment_ids=8433348111741,8433544226045,8433702508413`\n* By ticket: `?ticket_ids=730,723`\n',
      operationId: 'ShowManyEmailNotifications',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/end_users/:user_id/identities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListEndUserIdentitiesParams,
    query: ApiModel.ListEndUserIdentitiesQuery,
    response: { 200: 'UserIdentitiesResponse' },
    detail: {
      tags: ['User Identities'],
      summary: 'List End User Identities',
      description:
        'Returns a list of identities for the given end user.\n\nEnd users can only list email and phone number identities.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page for cursor pagination.\n\n#### Allowed For\n\n* Verified end users\n',
      operationId: 'ListEndUserIdentities',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .post('/api/v2/end_users/:user_id/identities', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateEndUserIdentityParams,
    query: ApiModel.CreateEndUserIdentityQuery,
    body: 'EndUserIdentityCreateRequest',
    response: { 201: 'UserIdentityResponse' },
    detail: {
      tags: ['User Identities'],
      summary: 'Create End User Identity',
      description:
        'Adds an identity to an end user\'s profile.\n\nSupported identity types for end users:\n\n| Type             | Example |\n| ---------------- | ------- |\n| email            | `{ "type" : "email", "value" : "someone@example.com" }` |\n| phone_number     | `{ "type" : "phone_number", "value" : "+1 555-123-4567" }` |\n\n#### Allowed For\n\n* Verified end users\n',
      operationId: 'CreateEndUserIdentity',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/end_users/:user_id/identities/:user_identity_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowEndUserIdentityParams,
    response: { 200: 'UserIdentityResponse' },
    detail: {
      tags: ['User Identities'],
      summary: 'Show End User Identity',
      description:
        'Shows the identity with the given id for a given end user.\n\nEnd users can only view email or phone number identity.\n\n#### Allowed For\n\n* Verified end users\n',
      operationId: 'ShowEndUserIdentity',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .delete('/api/v2/end_users/:user_id/identities/:user_identity_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteEndUserIdentityParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['User Identities'],
      summary: 'Delete End User Identity',
      description:
        'Deletes the identity for a given end user.\n\nIn certain cases, a phone number associated with an identity is still visible on the user profile after the identity has been deleted via API.\n\n#### Allowed For\n\n* Verified end users\n',
      operationId: 'DeleteEndUserIdentity',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .put('/api/v2/end_users/:user_id/identities/:user_identity_id/make_primary', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MakeEndUserIdentityPrimaryParams,
    response: { 200: 'UserIdentitiesResponse' },
    detail: {
      tags: ['User Identities'],
      summary: 'Make End User Identity Primary',
      description:
        'Sets the specified identity as primary for the end user. This is a collection-level operation and the correct behavior for an API client is to subsequently reload the entire collection.\n\nAn end user can only make an email identity primary if the email is verified.\n\n#### Allowed For\n\n* Verified end users\n',
      operationId: 'MakeEndUserIdentityPrimary',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .put(
    '/api/v2/end_users/:user_id/identities/:user_identity_id/request_verification',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RequestEndUserVerificationParams,
      response: { 200: ApiModel.RequestEndUserVerificationResponse200 },
      detail: {
        tags: ['User Identities'],
        summary: 'Request End User Verification',
        description:
          'Sends the end user a verification email with a link to verify ownership of the email address.\n\n#### Allowed For\n\n* Verified end users\n',
        operationId: 'RequestEndUserVerification',
        security: [{ oauth2: ['users:write'] }],
      },
    },
  )
  .get('/api/v2/group_memberships', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListGroupMembershipsQuery,
    response: { 200: 'GroupMembershipsResponse' },
    detail: {
      tags: ['Group Memberships'],
      summary: 'List Memberships',
      description:
        '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n',
      operationId: 'ListGroupMemberships',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['groups:read'] }],
    },
  })
  .post('/api/v2/group_memberships', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateGroupMembershipRequest',
    response: { 201: 'GroupMembershipResponse' },
    detail: {
      tags: ['Group Memberships'],
      summary: 'Create Membership',
      description:
        'Assigns an agent to a given group.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n',
      operationId: 'CreateGroupMembership',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['groups:write'] }],
    },
  })
  .get('/api/v2/group_memberships/:group_membership_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowGroupMembershipByIdParams,
    response: { 200: 'GroupMembershipResponse' },
    detail: {
      tags: ['Group Memberships'],
      summary: 'Show Membership',
      description:
        "The 'id' is the group membership id, not a group id.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'ShowGroupMembershipById',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['groups:read'] }],
    },
  })
  .delete('/api/v2/group_memberships/:group_membership_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteGroupMembershipParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Group Memberships'],
      summary: 'Delete Membership',
      description:
        'Immediately removes a user from a group and schedules a job to unassign all working tickets that are assigned to the given user and group combination.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n',
      operationId: 'DeleteGroupMembership',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['groups:write'] }],
    },
  })
  .get('/api/v2/group_memberships/assignable', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GroupMembershipsResponse' },
    detail: {
      tags: ['Group Memberships'],
      summary: 'List Assignable Memberships',
      description:
        'Returns a maximum of 100 group memberships per page.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n',
      operationId: 'ListAssignableGroupMemberships',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['groups:read'] }],
    },
  })
  .post('/api/v2/group_memberships/create_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkCreateGroupMembershipsRequest',
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Group Memberships'],
      summary: 'Bulk Create Memberships',
      description:
        "Assigns up to 100 agents to given groups.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion.\n",
      operationId: 'GroupMembershipBulkCreate',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['groups:write'] }],
    },
  })
  .delete('/api/v2/group_memberships/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GroupMembershipBulkDeleteQuery,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Group Memberships'],
      summary: 'Bulk Delete Memberships',
      description:
        'Immediately removes users from groups and schedules a job to unassign all working tickets that are assigned to the given user and group combinations.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n',
      operationId: 'GroupMembershipBulkDelete',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['groups:write'] }],
    },
  })
  .get('/api/v2/group_slas/policies', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'GroupSLAPoliciesResponse',
      401: ApiModel.ListGroupSLAPoliciesResponse401,
      403: ApiModel.ListGroupSLAPoliciesResponse403,
    },
    detail: {
      tags: ['Group SLA Policies'],
      summary: 'List Group SLA Policies',
      description:
        '#### Availability\n\n* Accounts on the Professional and Enterprise plans\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListGroupSLAPolicies',
      security: [{ oauth2: ['sla_policies:read'] }],
    },
  })
  .post('/api/v2/group_slas/policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupSLAPolicyRequest',
    response: { 201: 'GroupSLAPolicyResponse' },
    detail: {
      tags: ['Group SLA Policies'],
      summary: 'Create Group SLA Policy',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'CreateGroupSLAPolicy',
      security: [{ oauth2: ['sla_policies:write'] }],
    },
  })
  .get('/api/v2/group_slas/policies/:group_sla_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowGroupSLAPolicyParams,
    response: {
      200: 'GroupSLAPolicyResponse',
      401: ApiModel.ShowGroupSLAPolicyResponse401,
      403: ApiModel.ShowGroupSLAPolicyResponse403,
      404: ApiModel.ShowGroupSLAPolicyResponse404,
    },
    detail: {
      tags: ['Group SLA Policies'],
      summary: 'Show Group SLA Policy',
      description:
        '#### Availability\n\n* Accounts on the Professional and Enterprise plans\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ShowGroupSLAPolicy',
      security: [{ oauth2: ['sla_policies:read'] }],
    },
  })
  .put('/api/v2/group_slas/policies/:group_sla_policy_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroupSLAPolicyParams,
    body: 'GroupSLAPolicyUpdateRequest',
    response: { 200: 'GroupSLAPolicyResponse' },
    detail: {
      tags: ['Group SLA Policies'],
      summary: 'Update Group SLA Policy',
      description: 'Updates the specified policy.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateGroupSLAPolicy',
      security: [{ oauth2: ['sla_policies:write'] }],
    },
  })
  .delete('/api/v2/group_slas/policies/:group_sla_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteGroupSLAPolicyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Group SLA Policies'],
      summary: 'Delete Group SLA Policy',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'DeleteGroupSLAPolicy',
      security: [{ oauth2: ['sla_policies:write'] }],
    },
  })
  .get('/api/v2/group_slas/policies/definitions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GroupSLAPolicyFilterDefinitionResponse' },
    detail: {
      tags: ['Group SLA Policies'],
      summary: 'Retrieve Supported Filter Definition Items',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'RetrieveGroupSLAPolicyFilterDefinitionItems',
      security: [{ oauth2: ['sla_policies:read'] }],
    },
  })
  .put('/api/v2/group_slas/policies/reorder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupSLAPolicyReorderRequest',
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ApiModel.ReorderGroupSLAPoliciesResponse401,
      403: ApiModel.ReorderGroupSLAPoliciesResponse403,
      422: ApiModel.ReorderGroupSLAPoliciesResponse422,
    },
    detail: {
      tags: ['Group SLA Policies'],
      summary: 'Reorder Group SLA Policies',
      description:
        'Reorders the group SLA policies. The new order is set in a `group_sla_policy_ids` array in the JSON request body.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ReorderGroupSLAPolicies',
      security: [{ oauth2: ['sla_policies:write'] }],
    },
  })
  .get('/api/v2/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListGroupsQuery,
    response: { 200: 'GroupsResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'List Groups',
      description:
        '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ListGroups',
      security: [{ oauth2: ['groups:read'] }],
    },
  })
  .post('/api/v2/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateGroupRequest',
    response: { 201: 'GroupResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'Create Group',
      description:
        '#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage groups (Enterprise only)\n',
      operationId: 'CreateGroup',
      security: [{ oauth2: ['groups:write'] }],
    },
  })
  .get('/api/v2/groups/:group_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowGroupByIdParams,
    query: ApiModel.ShowGroupByIdQuery,
    response: { 200: 'GroupResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'Show Group',
      description: '#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ShowGroupById',
      security: [{ oauth2: ['groups:read'] }],
    },
  })
  .put('/api/v2/groups/:group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateGroupParams,
    body: 'UpdateGroupRequest',
    response: { 200: 'GroupResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'Update Group',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateGroup',
      security: [{ oauth2: ['groups:write'] }],
    },
  })
  .delete('/api/v2/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteGroupParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Delete Group',
      description:
        '#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage groups (Enterprise only)\n',
      operationId: 'DeleteGroup',
      security: [{ oauth2: ['groups:write'] }],
    },
  })
  .get('/api/v2/groups/:group_id/memberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListGroupMembershipsByGroupParams,
    response: { 200: 'GroupMembershipsResponse' },
    detail: {
      tags: ['Group Memberships', 'Groups'],
      summary: 'List Memberships By Group',
      description:
        'Returns a list of all group memberships for a specific group.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n',
      operationId: 'ListGroupMembershipsByGroup',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['groups:read'] }],
    },
  })
  .get('/api/v2/groups/:group_id/memberships/assignable', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListAssignableGroupMembershipsByGroupParams,
    response: { 200: 'GroupMembershipsResponse' },
    detail: {
      tags: ['Group Memberships', 'Groups'],
      summary: 'List Assignable Memberships By Group',
      description:
        'Returns a list of assignable group memberships for a specific group.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n',
      operationId: 'ListAssignableGroupMembershipsByGroup',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['groups:read'] }],
    },
  })
  .get('/api/v2/groups/:group_id/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListGroupUsersParams,
    query: ApiModel.ListGroupUsersQuery,
    response: { 200: 'UsersResponse' },
    detail: {
      tags: ['Users', 'Groups'],
      summary: 'List Users By Group',
      description:
        '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n',
      operationId: 'ListGroupUsers',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/groups/:group_id/users/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountGroupUsersParams,
    query: ApiModel.CountGroupUsersQuery,
    response: { 200: 'CountResponse' },
    detail: {
      tags: ['Users', 'Groups'],
      summary: 'Count Users By Group',
      description:
        "Returns an approximate count of users in the specified group. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe response includes a `refreshed_at` property in a `count` object that contains a timestamp indicating when the count was last updated.\n\n**Note**: When the count exceeds 100,000, the `refreshed_at` property may occasionally be null.\nThis indicates that the count is being updated in the background. The `count` object's `value` property is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n",
      operationId: 'CountGroupUsers',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/groups/assignable', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GroupsResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'List Assignable Groups',
      description:
        '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ListAssignableGroups',
      security: [{ oauth2: ['groups:read'] }],
    },
  })
  .get('/api/v2/groups/autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AutocompleteGroupsQuery,
    response: { 200: 'GroupsResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'Autocomplete Groups',
      description:
        'Returns an array of groups whose name starts with the value specified in the `name` parameter.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'AutocompleteGroups',
      security: [{ oauth2: ['groups:read'] }],
    },
  })
  .get('/api/v2/groups/available_agents', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListAvailableAgentsQuery,
    response: { 200: 'AvailableAgentsResponse', 403: ApiModel.ListAvailableAgentsResponse403 },
    detail: {
      tags: ['Groups'],
      summary: 'List Available Agents',
      description:
        'Returns a list of all agents available to be added to groups. The current user must have permission to edit group memberships.\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 1000 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to edit group memberships\n',
      operationId: 'ListAvailableAgents',
      security: [{ oauth2: ['groups:read'] }],
    },
  })
  .get('/api/v2/groups/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GroupsCountObject' },
    detail: {
      tags: ['Groups'],
      summary: 'Count Groups',
      description:
        'Returns an approximate count of groups. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe `refreshed_at` property of the `count` object is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `refreshed_at` may occasionally be null. This indicates that the count is being updated in the background, and the `value` property of the `count` object is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'CountGroups',
      security: [{ oauth2: ['groups:read'] }],
    },
  })
  .get('/api/v2/groups/default', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GroupResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'Show Default Group',
      description: '#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ShowDefaultGroup',
      security: [{ oauth2: ['groups:read'] }],
    },
  })
  .post('/api/v2/imports/tickets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.TicketImportQuery,
    body: 'TicketImportRequest',
    response: { 201: 'TicketResponse' },
    detail: {
      tags: ['Ticket Import'],
      summary: 'Ticket Import',
      description: '#### Allowed For\n\n* Admins',
      operationId: 'TicketImport',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .post('/api/v2/imports/tickets/create_many', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.TicketBulkImportQuery,
    body: 'TicketBulkImportRequest',
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Ticket Import'],
      summary: 'Ticket Bulk Import',
      description: 'Accepts an array of up to 100 ticket objects.\n\n#### Allowed For\n\n* Admins',
      operationId: 'TicketBulkImport',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/incremental/:incremental_resource/sample', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.IncrementalSampleExportParams,
    query: ApiModel.IncrementalSampleExportQuery,
    response: { 200: 'TimeBasedExportIncrementalTicketsResponse' },
    detail: {
      tags: ['Incremental Export'],
      summary: 'Incremental Sample Export',
      description:
        'Use this endpoint to test the incremental export format. It\'s more strict in terms of rate limiting,\nat 10 requests per 20 minutes instead of 10 requests per minute. It also returns only up to 50\nresults per request. Otherwise, it\'s identical to the above APIs.\n\nUse the `incremental_resource` parameter to specify the resource. Possible values are "tickets", "ticket_events", "users", or "organizations".\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'IncrementalSampleExport',
    },
  })
  .get('/api/v2/incremental/custom_objects/:custom_object_key/cursor', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.IncrementalCustomObjectRecordExportCursorParams,
    query: ApiModel.IncrementalCustomObjectRecordExportCursorQuery,
    response: {
      200: 'IncrementalCustomObjectRecordsResponse',
      400: ApiModel.IncrementalCustomObjectRecordExportCursorResponse400,
      401: ApiModel.IncrementalCustomObjectRecordExportCursorResponse401,
      403: ApiModel.IncrementalCustomObjectRecordExportCursorResponse403,
      404: ApiModel.IncrementalCustomObjectRecordExportCursorResponse404,
      429: ApiModel.IncrementalCustomObjectRecordExportCursorResponse429,
    },
    detail: {
      tags: ['Custom Object Records', 'Incremental Export'],
      summary: 'Incremental Custom Object Record Export, Cursor Based',
      description:
        'Returns the custom object records that changed since the start time. This endpoint supports \ncursor-based incremental exports for custom object records.\n\nThis endpoint only supports cursor-based pagination and does not support offset-based pagination.\nCursor-based exports provide more consistent performance and response body sizes. For more information, \nsee [Cursor-based incremental exports](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#cursor-based-incremental-exports) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api).\n\n#### Allowed For\n\n* Admins\n* Agents with custom object read permissions\n\n#### Rate Limiting\n\nYou can make up to 10 requests per minute to this endpoint.\n\n#### Notes\n\n- `start_time` is only required for the initial request for the pages in the record set, then `cursor` is required for all subsequent requests\n- The `start_time` must be more than 60 seconds ago\n- Deleted records will have their field values replaced with "[DELETED]" unless excluded via filter\n- Photo fields are excluded from incremental export responses\n',
      operationId: 'IncrementalCustomObjectRecordExportCursor',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/incremental/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.IncrementalOrganizationExportQuery,
    response: { 200: 'ExportIncrementalOrganizationsResponse' },
    detail: {
      tags: ['Incremental Export'],
      summary: 'Incremental Organization Export',
      description:
        '#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nSee [Organizations sideloads](/documentation/ticketing/using-the-zendesk-api/side_loading/#supported-endpoints).\n',
      operationId: 'IncrementalOrganizationExport',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .get('/api/v2/incremental/routing/attribute_values', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IncrementalSkillBasedRouting' },
    detail: {
      tags: ['Incremental Skill Based Routing'],
      summary: 'Incremental Attributes Values Export',
      description:
        "Returns a stream of changes that occurred on routing attribute values.\n\n#### Allowed For\n\n* Admins\n\n#### Parameters\n\nOptional\n\n| Name   | Type   | Comment\n| ------ | ------ | -------\n| cursor | string | The `cursor` parameter is a non-human-readable argument you can use to move forward or backward in time. The cursor is a read-only URL parameter that's only available in API responses. See [Pagination](#pagination).\n",
      operationId: 'IncrementalSkilBasedRoutingAttributeValuesExport',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/incremental/routing/attributes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IncrementalSkillBasedRouting' },
    detail: {
      tags: ['Incremental Skill Based Routing'],
      summary: 'Incremental Attributes Export',
      description:
        "Returns a stream of changes that occurred on routing attributes.\n\n#### Allowed For\n\n* Admins\n\n#### Parameters\n\nOptional\n\n\n| Name   | Type   | Comment\n| ------ | ------ | -------\n| cursor | string | The `cursor` parameter is a non-human-readable argument you can use to move forward or backward in time. The cursor is a read-only URL parameter that's only available in API responses. See [Pagination](#pagination).\n",
      operationId: 'IncrementalSkilBasedRoutingAttributesExport',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/incremental/routing/instance_values', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IncrementalSkillBasedRouting' },
    detail: {
      tags: ['Incremental Skill Based Routing'],
      summary: 'Incremental Instance Values Export',
      description:
        "Returns a stream of changes that occurred on routing instance values. Changes are grouped by `attribute_value_id`,\nwith associate type events listed alongside unassociate type events based on the unassociate event’s timestamp.\n\n#### Allowed For\n\n* Admins\n\n#### Parameters\n\nOptional\n\n| Name   | Type   | Comment\n| ------ | ------ | -------\n| cursor | string | The `cursor` parameter is a non-human-readable argument you can use to move forward or backward in time. The cursor is a read-only URL parameter that's only available in API responses. See [Pagination](#pagination).\n",
      operationId: 'IncrementalSkilBasedRoutingInstanceValuesExport',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/incremental/ticket_events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.IncrementalTicketEventsQuery,
    response: { 200: 'ExportIncrementalTicketEventsResponse' },
    detail: {
      tags: ['Incremental Export'],
      summary: 'Incremental Ticket Event Export',
      description:
        'Returns a stream of changes that occurred on tickets, excluding events occuring within one minute of the request. Each event is tied\nto an update on a ticket and contains all the fields that were updated in that\nchange. For more information, see:\n\n- [Exporting ticket events](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#exporting-ticket-events) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api)\n- [Time-based incremental exports](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#time-based-incremental-exports) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api)\n\nYou can include comments in the event stream by using the `comment_events`\nsideload. See Sideloading below. If you don\'t specify the sideload, any comment\npresent in the ticket update is described only by Boolean `comment_present`\nand `comment_public` object properties in the event\'s `child_events` array.\nThe comment itself is not included.\n\nThe `child_events` within a parent `ticket_event` are ordered by `id` by default, \nwhich reflects the order the changes were actually applied. For example, when \nseveral "Change" events touch the same field in one update, the child event with \nthe highest id is the final value of that field.\n\n#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nThe endpoint supports the `comment_events` sideload. Any comment present in the ticket\nupdate is listed as an object in the event\'s `child_events` array. Example:\n\n```js\n"child_events": [\n  {\n    "id": 91048994488,\n    "via": {\n      "channel": "api",\n      "source": {"from":{},"to":{},"rel":null}},\n    "via_reference_id":null,\n    "type": "Comment",\n    "author_id": 5031726587,\n    "body": "This is a comment",\n    "html_body": "&lt;div class="zd-comment"&gt;&lt;p dir="auto"&gt;This is a comment&lt;/p&gt;",\n    "public": true,\n    "attachments": [],\n    "audit_id": 91048994468,\n    "created_at": "2009-06-25T10:15:18Z",\n    "event_type": "Comment"\n  },\n  ...\n],\n...\n```\n',
      operationId: 'IncrementalTicketEvents',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/incremental/ticket_metric_events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTicketMetricEventsQuery,
    response: {
      200: 'TicketMetricEventsResponse',
      403: ApiModel.ListTicketMetricEventsResponse403,
    },
    detail: {
      tags: ['Ticket Metric Events'],
      summary: 'List Ticket Metric Events',
      description:
        'Returns ticket metric events that occurred on or after the start time.\n\nCursor pagination returns a maximum of 100 records per page. Events are listed in chronological order.\n\nIf the results are not paginated, events will be returned as a time-based incremental export.\n\nSee [Time-based incremental exports](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#time-based-incremental-exports).\n\n#### Pagination\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Admins',
      operationId: 'ListTicketMetricEvents',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/incremental/tickets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.IncrementalTicketExportTimeQuery,
    response: { 200: 'TimeBasedExportIncrementalTicketsResponse' },
    detail: {
      tags: ['Incremental Export'],
      summary: 'Incremental Ticket Export, Time Based',
      description:
        "Returns the tickets that changed since the start time. For more information,\nsee [Exporting tickets](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#exporting-tickets) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api).\n\nThis endpoint supports time-based incremental exports.\nFor more information, see [Time-based incremental exports](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#time-based-incremental-exports) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api). You can also return tickets using cursor-based pagination. See [Incremental Ticket Export, Cursor Based](#incremental-ticket-export-cursor-based).\n\nThe results include tickets that were updated by the system. See\n[Excluding system-updated tickets](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#excluding-system-updated-tickets-time-based-exports) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api).\n\nThe endpoint can return tickets with an `updated_at` time that's earlier than the\n`start_time` time. The reason is that the API compares the `start_time` with the ticket's\n`generated_timestamp` value, not its `updated_at` value. The `updated_at` value is\nupdated only if the update generates a [ticket event](#incremental-ticket-event-export).\nThe `generated_timestamp` value is updated for all ticket updates, including system\nupdates. If a system update occurs after a ticket event, the unchanged\n`updated_at` time will become earlier relative to the updated `generated_timestamp`\ntime.\n\n#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nSee [Tickets sideloads](/documentation/ticketing/using-the-zendesk-api/side_loading/#supported-endpoints). For performance reasons,\n`last_audits` sideloads aren't supported.\n",
      operationId: 'IncrementalTicketExportTime',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/incremental/tickets/cursor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.IncrementalTicketExportCursorQuery,
    response: { 200: 'CursorBasedExportIncrementalTicketsResponse' },
    detail: {
      tags: ['Incremental Export'],
      summary: 'Incremental Ticket Export, Cursor Based',
      description:
        "Returns the tickets that changed since the start time. For more information,\nsee [Exporting tickets](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#exporting-tickets) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api).\n\nThis endpoint supports cursor-based incremental exports.\nCursor-based exports are highly encouraged because they provide more consistent performance and\nresponse body sizes. For more information, see [Cursor-based incremental exports](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#cursor-based-incremental-exports) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api).\n\n\n\n#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nSee [Tickets sideloads](/documentation/ticketing/using-the-zendesk-api/side_loading/#supported-endpoints). For performance reasons,\n`last_audits` sideloads aren't supported.\n",
      operationId: 'IncrementalTicketExportCursor',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/incremental/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.IncrementalUserExportTimeQuery,
    response: { 200: 'TimeBasedExportIncrementalUsersResponse' },
    detail: {
      tags: ['Incremental Export'],
      summary: 'Incremental User Export, Time Based',
      description:
        '#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nSee [Users sideloads](/documentation/ticketing/using-the-zendesk-api/side_loading/#supported-endpoints).\n',
      operationId: 'IncrementalUserExportTime',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/incremental/users/cursor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.IncrementalUserExportCursorQuery,
    response: { 200: 'CursorBasedExportIncrementalUsersResponse' },
    detail: {
      tags: ['Incremental Export'],
      summary: 'Incremental User Export, Cursor Based',
      description:
        '#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nSee [Users sideloads](/documentation/ticketing/using-the-zendesk-api/side_loading/#supported-endpoints).\n',
      operationId: 'IncrementalUserExportCursor',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/it_asset_management/asset_types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ItamAssetTypesResponse' },
    detail: {
      tags: ['ITAM Asset Types'],
      summary: 'List Asset Types',
      description: 'Lists all asset types.\n\n#### Allowed For\n\n* Agents',
      operationId: 'ListItamAssetTypes',
    },
  })
  .post('/api/v2/it_asset_management/asset_types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItamAssetTypeCreateRequest',
    response: { 201: 'ItamAssetTypeResponse', 422: 'ItamRecordInvalidError' },
    detail: {
      tags: ['ITAM Asset Types'],
      summary: 'Create Asset Type',
      description:
        'Creates an asset type. To set an icon at the same time, send a\n`multipart/form-data` request instead of JSON — see the "Create asset\ntype with a photo" code sample.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateItamAssetType',
    },
  })
  .get('/api/v2/it_asset_management/asset_types/:asset_type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowItamAssetTypeParams,
    response: { 200: 'ItamAssetTypeResponse' },
    detail: {
      tags: ['ITAM Asset Types'],
      summary: 'Show Asset Type',
      description: 'Returns an asset type with the specified id.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowItamAssetType',
    },
  })
  .delete('/api/v2/it_asset_management/asset_types/:asset_type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteItamAssetTypeParams,
    response: { 204: t.Void(), 422: 'ItamRecordInvalidError' },
    detail: {
      tags: ['ITAM Asset Types'],
      summary: 'Delete Asset Type',
      description:
        'Deletes an asset type with the specified id. The deletion will fail if\nthe asset type is one of the predefined standard asset types, is a base asset\ntype, has child asset types, has asset records, or still\nhas custom field keys assigned to it.\n\n#### Allowed For\n\n* Admins',
      operationId: 'DeleteItamAssetType',
    },
  })
  .patch('/api/v2/it_asset_management/asset_types/:asset_type_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateItamAssetTypeParams,
    body: 'ItamAssetTypeUpdateRequest',
    response: { 200: 'ItamAssetTypeResponse', 422: 'ItamRecordInvalidError' },
    detail: {
      tags: ['ITAM Asset Types'],
      summary: 'Update Asset Type',
      description:
        'Updates an existing asset type. All fields are optional. Your request should include only the\nproperties you want to change.\n\nThe update will fail if you attempt to change the asset type\'s `parent_id`, the asset type\'s `name` isn\'t unique, the hierarchy depth limit would be exceeded, the asset type is one of the predefined standard asset types.\n\nTo set an icon, send a `multipart/form-data` request\ninstead of JSON — see the "Adding a photo to an asset type" code sample.\nTo remove an existing icon, send `"photo": null` in a normal JSON\nrequest.\n\n#### Allowed For\n\n* Admins',
      operationId: 'UpdateItamAssetType',
    },
  })
  .get('/api/v2/it_asset_management/asset_types/:asset_type_id/fields', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListItamAssetTypeFieldsParams,
    response: { 200: 'ItamAssetTypeFieldsResponse' },
    detail: {
      tags: ['ITAM Asset Fields'],
      summary: 'List Asset Fields',
      description:
        'Lists all standard and custom fields for an asset type.\n\n#### Allowed For\n\n* Agents',
      operationId: 'ListItamAssetTypeFields',
    },
  })
  .get(
    '/api/v2/it_asset_management/asset_types/:asset_type_id/fields/:asset_type_field_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ShowItamAssetTypeFieldParams,
      response: { 200: 'ItamAssetFieldResponse' },
      detail: {
        tags: ['ITAM Asset Fields'],
        summary: 'Show Asset Field',
        description:
          'Returns an asset field with the specified id.\n\n#### Allowed For\n\n* Agents\n',
        operationId: 'ShowItamAssetTypeField',
      },
    },
  )
  .get('/api/v2/it_asset_management/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListItamAssetsQuery,
    response: { 200: 'ItamAssetsResponse', 400: ApiModel.ListItamAssetsResponse400 },
    detail: {
      tags: ['ITAM Assets'],
      summary: 'List Assets',
      description:
        'Lists all assets for all asset types.\n\n#### Filtering\n\nUse the `filter[ids]` or `filter[external_ids]` query parameters to filter results by asset IDs or external IDs. Both parameters accept comma-separated values.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n\n#### Allowed For\n\n* Agents',
      operationId: 'ListItamAssets',
      security: [{ oauth2: ['read'] }],
    },
  })
  .post('/api/v2/it_asset_management/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItamAssetCreateRequest',
    response: { 201: 'ItamAssetResponse', 422: 'ItamRecordInvalidError' },
    detail: {
      tags: ['ITAM Assets'],
      summary: 'Create Asset',
      description: 'Creates an asset.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateItamAsset',
    },
  })
  .get('/api/v2/it_asset_management/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowItamAssetParams,
    response: { 200: 'ItamAssetResponse' },
    detail: {
      tags: ['ITAM Assets'],
      summary: 'Show Asset',
      description: 'Returns the asset with the specified id.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowItamAsset',
    },
  })
  .delete('/api/v2/it_asset_management/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteItamAssetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ITAM Assets'],
      summary: 'Delete Asset',
      description: 'Deletes an asset with the specified id.\n\n#### Allowed For\n\n* Admins',
      operationId: 'DeleteItamAsset',
    },
  })
  .patch('/api/v2/it_asset_management/assets/:asset_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateItamAssetParams,
    body: 'ItamAssetUpdateRequest',
    response: { 200: 'ItamAssetResponse', 422: 'ItamRecordInvalidError' },
    detail: {
      tags: ['ITAM Assets'],
      summary: 'Update Asset',
      description:
        "Updates an individual asset. This request takes an `asset` object that specifies the properties to update, with custom field values nested within a `custom_field_values` object. Values are updated only for the properties specified in the request. Any asset properties that aren't specified in the request are unaffected, and their values are preserved for the asset.\n\n#### Allowed For\n\n* Admins",
      operationId: 'UpdateItamAsset',
    },
  })
  .post('/api/v2/it_asset_management/assets/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItamAssetBulkJobRequest',
    response: { 201: 'ItamAssetBulkJobResponse' },
    detail: {
      tags: ['ITAM Assets'],
      summary: 'Asset Bulk Jobs',
      description:
        'Queues a background job to perform bulk actions on up to 100 asset records per request.\nTakes a `job` object with two nested fields:\n* `action`, one of:\n    * `"create"`\n    * `"update"`\n    * `"delete"`\n    * `"delete_by_external_id"`\n* `items`\n    * For a `"create"` action, an array of JSON objects representing the assets being created\n    * For an `"update"` action, an array of JSON objects representing the assets being updated (must include `id` attribute)\n    * For a `"delete"` action, an array of strings representing Zendesk asset ids\n    * For a `"delete_by_external_id"` action, an array of strings representing external ids\n\nNote: For create and update actions, the `asset_type_id`, `status_id`, and `location_id` fields can be specified using either the ID or the name of the resource. For example, you can use `"asset_type_id": "01K9BW852KHGF59W0TM02J2F6H"` or `"asset_type": "Laptop"`.\n\n#### Allowed For\n* Admins\n\n#### Response\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job\'s completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n',
      operationId: 'ItamAssetBulkJobs',
    },
  })
  .get('/api/v2/it_asset_management/assets/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SearchItamAssetsQuery,
    response: { 200: 'ItamAssetsResponse' },
    detail: {
      tags: ['ITAM Assets'],
      summary: 'Search Assets',
      description:
        "Returns an array of assets with values in text-based fields that match the search query.\n\nIf the query includes multiple words or numbers, it's treated as a space-separated list of search terms and assets with values matching one or more of the terms are returned. For example, `query=laptop Apple 2024` is encoded as `query=laptop%20Apple%202024` and treated as three distinct search terms: `laptop`, `Apple`, and `2024`. Every asset record with a text field containing 'laptop', 'Apple', or '2024' is returned.\n\nIf you need to search by more complex logic, use the [Filtered Search API](/api-reference/it-asset-management/assets/#filtered-search-of-assets) endpoint.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n* Returns the assets sorted by relevancy with page limits. Without a `sort` parameter, only the first 10,000 assets are returned. If your request includes a `sort` parameter, all assets are returned.\n\n#### Allowed For\n\n* Agents",
      operationId: 'SearchItamAssets',
    },
  })
  .post('/api/v2/it_asset_management/assets/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.FilteredSearchItamAssetsQuery,
    body: ApiModel.FilteredSearchItamAssetsBody,
    response: { 200: 'ItamAssetsResponse' },
    detail: {
      tags: ['ITAM Assets'],
      summary: 'Filtered Search of Assets',
      description:
        'Returns an array of assets that meet the complex search and filter criteria. For simple searches limited to text fields, use the [Search Assets API](/api-reference/it-asset-management/assets/#search-assets) endpoint instead.\n\nFilters can contain either an individual [comparison object](#comparison-object) or an array of [comparison objects](#comparison-object) within logical namespaces.\n\nA filter is a JSON object that has the following properties:\n\n| Name      | Type   | Required | Description\n| --------- | ------ | -------- | -----------\n| ATTRIBUTE | object | no       | A [comparison object](#comparison-object) specifying an attribute value condition to be met for assets to match.<br/><br/>Examples are marked below.\n| $and      | array  | no       | Array of comparison objects combined using logical AND\n| $or       | array  | no       | Array of comparison objects combined using logical OR\n\n##### Examples\n\n```js\n{\n  "filter": {\n    "model": { "$eq": "MacBook Pro" } // ATTRIBUTE (standard field)\n  }\n}\n```\n\n```js\n{\n  "filter": {\n    "custom_object_fields.ip_address": { "$eq": "192.168.1.1" } // ATTRIBUTE (custom field)\n  }\n}\n```\n\n```js\n// $or\n{\n  "filter": {\n    "$or": [\n      { "model": { "$eq": "MacBook Pro" } }, // ATTRIBUTE\n      { "model": { "$eq": "ThinkPad X1" } } // ATTRIBUTE\n    ]\n  }\n}\n```\n\n#### Comparison Object\n\nA comparison object is essentially an \'if\' statement that returns all asset records that meet the specified condition. Conditions are based on attribute values.\n\nA comparison object is a JSON object that has the following properties:\n\n| Name      | Type          | Required | Description\n| --------- | ------------- | -------- | -----------\n| FIELD_KEY | string        | yes      | To filter on a custom asset field, you must prepend `custom_object_fields.` on the field key. For example: `custom_object_fields.ip_address`<br/><br/>The following standard asset fields can be used without needing to prepend a namespace: `asset_type`, `user`, `organization`, `location`, `model`, `purchase_date`, `status`\n| OPERATOR  | string        | yes      | A comparison operator, such as `$eq`\n| VALUE     | string, array | yes      | The value you\'re filtering for\n\n* Date values should be in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n* Returns the assets sorted by relevancy with page limits. Requests with a `sort` parameter return all assets; requests without a `sort` parameter return the first 10,000 assets only.\n\n#### Allowed For\n\n* Agents',
      operationId: 'FilteredSearchItamAssets',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/it_asset_management/fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListItamFieldsQuery,
    response: { 200: 'ItamAssetFieldsResponse' },
    detail: {
      tags: ['ITAM Asset Fields'],
      summary: 'List Fields',
      description:
        'Lists all asset fields.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n\n#### Allowed For\n\n* Agents',
      operationId: 'ListItamFields',
    },
  })
  .post('/api/v2/it_asset_management/fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItamAssetFieldGlobalCreateRequest',
    response: { 201: 'ItamAssetFieldResponse' },
    detail: {
      tags: ['ITAM Asset Fields'],
      summary: 'Create Field',
      description: 'Creates an asset field.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateItamField',
    },
  })
  .get('/api/v2/it_asset_management/fields/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowItamFieldParams,
    response: { 200: 'ItamAssetFieldResponse' },
    detail: {
      tags: ['ITAM Asset Fields'],
      summary: 'Show Field',
      description: 'Shows an asset field.\n\n#### Allowed For\n\n* Agents',
      operationId: 'ShowItamField',
    },
  })
  .delete('/api/v2/it_asset_management/fields/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteItamFieldParams,
    response: { 204: t.Void(), 422: ApiModel.DeleteItamFieldResponse422 },
    detail: {
      tags: ['ITAM Asset Fields'],
      summary: 'Delete Field',
      description: 'Deletes an asset field.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'DeleteItamField',
    },
  })
  .patch('/api/v2/it_asset_management/fields/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateItamFieldParams,
    body: 'ItamAssetFieldGlobalUpdateRequest',
    response: { 200: 'ItamAssetFieldResponse', 422: ApiModel.UpdateItamFieldResponse422 },
    detail: {
      tags: ['ITAM Asset Fields'],
      summary: 'Update Field',
      description: 'Updates an asset field.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateItamField',
    },
  })
  .get('/api/v2/it_asset_management/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListItamLocationsQuery,
    response: { 200: 'ItamAssetLocationsResponse', 400: ApiModel.ListItamLocationsResponse400 },
    detail: {
      tags: ['ITAM Asset Locations'],
      summary: 'List Asset Locations',
      description:
        'Lists all locations.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n\n#### Allowed For\n\n* Agents',
      operationId: 'ListItamLocations',
    },
  })
  .post('/api/v2/it_asset_management/locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItamAssetLocationCreateRequest',
    response: { 201: 'ItamAssetLocationResponse', 422: 'ItamRecordInvalidError' },
    detail: {
      tags: ['ITAM Asset Locations'],
      summary: 'Create Asset Location',
      description: 'Creates a location.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateItamLocation',
    },
  })
  .get('/api/v2/it_asset_management/locations/:location_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowItamLocationParams,
    response: { 200: 'ItamAssetLocationResponse' },
    detail: {
      tags: ['ITAM Asset Locations'],
      summary: 'Show Asset Location',
      description: 'Returns the location with the specified id.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowItamLocation',
    },
  })
  .delete('/api/v2/it_asset_management/locations/:location_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteItamLocationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ITAM Asset Locations'],
      summary: 'Delete Asset Location',
      description: 'Deletes a location with the specified id.\n\n#### Allowed For\n\n* Admins',
      operationId: 'DeleteItamLocation',
    },
  })
  .patch('/api/v2/it_asset_management/locations/:location_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateItamLocationParams,
    body: 'ItamAssetLocationUpdateRequest',
    response: { 200: 'ItamAssetLocationResponse', 422: 'ItamRecordInvalidError' },
    detail: {
      tags: ['ITAM Asset Locations'],
      summary: 'Update Asset Location',
      description: 'Updates an existing location.\n\n#### Allowed For\n\n* Admins',
      operationId: 'UpdateItamLocation',
    },
  })
  .get('/api/v2/it_asset_management/statuses', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ItamAssetStatusesResponse' },
    detail: {
      tags: ['ITAM Asset Statuses'],
      summary: 'List Asset Statuses',
      description: 'Lists all statuses.\n\n#### Allowed For\n\n* Agents',
      operationId: 'ListItamStatuses',
    },
  })
  .post('/api/v2/it_asset_management/statuses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItamAssetStatusCreateRequest',
    response: { 201: 'ItamAssetStatusResponse', 422: ApiModel.CreateItamStatusResponse422 },
    detail: {
      tags: ['ITAM Asset Statuses'],
      summary: 'Create Asset Status',
      description: 'Creates a status.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateItamStatus',
    },
  })
  .get('/api/v2/it_asset_management/statuses/:status_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowItamStatusParams,
    response: { 200: 'ItamAssetStatusResponse' },
    detail: {
      tags: ['ITAM Asset Statuses'],
      summary: 'Show Asset Status',
      description: 'Returns the status with the specified id.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowItamStatus',
    },
  })
  .delete('/api/v2/it_asset_management/statuses/:status_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteItamStatusParams,
    response: { 204: t.Void(), 422: 'ItamRecordInvalidError' },
    detail: {
      tags: ['ITAM Asset Statuses'],
      summary: 'Delete Asset Status',
      description:
        'Deletes a status with the specified id. Standard (system-defined) statuses cannot be deleted.\nStatuses assigned to assets cannot be deleted.\n\n#### Allowed For\n\n* Admins',
      operationId: 'DeleteItamStatus',
    },
  })
  .patch('/api/v2/it_asset_management/statuses/:status_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateItamStatusParams,
    body: 'ItamAssetStatusUpdateRequest',
    response: { 200: 'ItamAssetStatusResponse', 422: 'ItamRecordInvalidError' },
    detail: {
      tags: ['ITAM Asset Statuses'],
      summary: 'Update Asset Status',
      description:
        'Updates an existing status. Standard (system-defined) statuses cannot be\nmodified. `category` cannot be changed after the status is created — it\ncan only be set on create.\n\n#### Allowed For\n\n* Admins',
      operationId: 'UpdateItamStatus',
    },
  })
  .get('/api/v2/job_statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListJobStatusesQuery,
    response: { 200: 'JobStatusesResponse' },
    detail: {
      tags: ['Job Statuses'],
      summary: 'List Job Statuses',
      description:
        'Shows the statuses for background jobs. Statuses are sorted first by completion date and then by creation date in descending order.\n\n#### Allowed For:\n\n* Agents\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
      operationId: 'ListJobStatuses',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/job_statuses/:job_status_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowJobStatusParams,
    response: { 200: ApiModel.ShowJobStatusResponse200 },
    detail: {
      tags: ['Job Statuses'],
      summary: 'Show Job Status',
      description:
        'Shows the status of a background job. User-migration jobs additionally\nreturn migration preview, execution, or validation results. Existing job\nformats are unchanged. Prefer the polling URL returned when work is accepted,\nand inspect result items as well as the outer job status.\n\n#### Allowed For:\n\n* Agents\n',
      operationId: 'ShowJobStatus',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/job_statuses/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowManyJobStatusesQuery,
    response: { 200: 'JobStatusesResponse' },
    detail: {
      tags: ['Job Statuses'],
      summary: 'Show Many Job Statuses',
      description:
        'Accepts a comma-separated list of job status ids.\n\n#### Allowed For:\n\n* Agents\n',
      operationId: 'ShowManyJobStatuses',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/locales', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocalesResponse' },
    detail: {
      tags: ['Locales'],
      summary: 'List Locales',
      description:
        'Lists the translation locales available for the account.\n\n**Note**: You can alter the list by passing an updated `locale_ids` array to the [Update Account Settings](/api-reference/ticketing/account-configuration/account_settings/#update-account-settings) endpoint.\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'ListLocales',
    },
  })
  .get('/api/v2/locales/:locale_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowLocaleByIdParams,
    response: { 200: 'LocaleResponse' },
    detail: {
      tags: ['Locales'],
      summary: 'Show Locale',
      description: '#### Allowed For\n\n* Anyone\n',
      operationId: 'ShowLocaleById',
    },
  })
  .get('/api/v2/locales/agent', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocalesResponse' },
    detail: {
      tags: ['Locales'],
      summary: 'List Locales for Agent',
      description:
        'Lists the translation locales that have been localized for agents on a specific account.\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'ListLocalesForAgent',
    },
  })
  .get('/api/v2/locales/current', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocaleResponse' },
    detail: {
      tags: ['Locales'],
      summary: 'Show Current Locale',
      description:
        'This works like [Show Locale](#show-locale), but instead of taking a locale id as an argument, it renders the locale of the user performing the request.\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'ShowCurrentLocale',
    },
  })
  .get('/api/v2/locales/detect_best_locale', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocaleResponse' },
    detail: {
      tags: ['Locales'],
      summary: 'Detect Best Language for User',
      description: '#### Allowed For\n\n* Anyone\n',
      operationId: 'DetectBestLocale',
    },
  })
  .get('/api/v2/locales/public', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocalesResponse' },
    detail: {
      tags: ['Locales'],
      summary: 'List Available Public Locales',
      description:
        'Lists the translation locales that are available to all accounts.\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'ListAvailablePublicLocales',
    },
  })
  .get('/api/v2/macros', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListMacrosQuery,
    response: { 200: 'MacrosResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'List Macros',
      description:
        'Lists all shared and personal macros available to the current user. For admins, the API returns all macros for the account, including the personal macros of agents and other admins.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n* Agents\n',
      operationId: 'ListMacros',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .post('/api/v2/macros', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.CreateMacroBody,
    response: { 200: ApiModel.CreateMacroResponse200, 201: ApiModel.CreateMacroResponse201 },
    detail: {
      tags: ['Macros'],
      summary: 'Create Macro',
      description: '#### Allowed For\n* Agents\n',
      operationId: 'CreateMacro',
      security: [{ oauth2: ['macros:write'] }],
    },
  })
  .get('/api/v2/macros/:macro_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowMacroParams,
    response: { 200: 'MacroResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'Show Macro',
      description: '#### Allowed For\n* Agents\n',
      operationId: 'ShowMacro',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .put('/api/v2/macros/:macro_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateMacroParams,
    body: ApiModel.UpdateMacroBody,
    response: { 200: ApiModel.UpdateMacroResponse200 },
    detail: {
      tags: ['Macros'],
      summary: 'Update Macro',
      description: '#### Allowed For\n* Agents\n',
      operationId: 'UpdateMacro',
      security: [{ oauth2: ['macros:write'] }],
    },
  })
  .delete('/api/v2/macros/:macro_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteMacroParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Macros'],
      summary: 'Delete Macro',
      description: '#### Allowed For\n* Agents, with restrictions applying on certain actions\n',
      operationId: 'DeleteMacro',
      security: [{ oauth2: ['macros:write'] }],
    },
  })
  .get('/api/v2/macros/:macro_id/apply', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowChangesToTicketParams,
    query: ApiModel.ShowChangesToTicketQuery,
    response: { 200: 'MacroApplyTicketResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'Show Changes to Ticket',
      description:
        "Returns the changes the macro would make to a ticket. It doesn't actually\nchange a ticket. You can use the response data in a subsequent API call\nto the [Tickets](/api-reference/ticketing/tickets/tickets/) endpoint to update the ticket.\n\nThe response includes only the ticket fields that would be changed by the\nmacro. To get the full ticket object after the macro is applied,\nsee [Show Ticket After Changes](#show-ticket-after-changes).\n\n#### Allowed For\n* Agents\n",
      operationId: 'ShowChangesToTicket',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .get('/api/v2/macros/:macro_id/attachments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListMacroAttachmentsParams,
    response: { 200: 'MacroAttachmentsResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'List Macro Attachments',
      description: 'Lists the attachments associated with a macro.\n\n#### Allowed For\n* Agents\n',
      operationId: 'ListMacroAttachments',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .post('/api/v2/macros/:macro_id/attachments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateAssociatedMacroAttachmentParams,
    response: { 201: 'MacroAttachmentResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'Create Macro Attachment',
      description:
        'Allows an attachment to be uploaded and associated with a macro at the same time.\n\n**Note:** A macro can be associated with up to five attachments.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'CreateAssociatedMacroAttachment',
      security: [{ oauth2: ['macros:write'] }],
    },
  })
  .get('/api/v2/macros/actions', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.ListMacrosActionsResponse200 },
    detail: {
      tags: ['Macros'],
      summary: 'List Supported Actions for Macros',
      description: '#### Allowed For\n* Agents\n',
      operationId: 'ListMacrosActions',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .get('/api/v2/macros/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListActiveMacrosQuery,
    response: { 200: 'MacrosResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'List Active Macros',
      description:
        'Lists all active shared and personal macros available to the current user.\n\n#### Allowed For\n* Agents\n',
      operationId: 'ListActiveMacros',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .post('/api/v2/macros/attachments', () => { throw new Error('Not implemented') }, {
    response: { 201: 'MacroAttachmentResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'Create Unassociated Macro Attachment',
      description:
        'Allows an attachment to be uploaded that can be associated with a macro at a later time.\n\n**Note:** To ensure an uploaded attachment is not lost, associate it with a macro as soon as possible. From time to time, old attachments that are not not associated with any macro are purged.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'CreateMacroAttachment',
      security: [{ oauth2: ['macros:write'] }],
    },
  })
  .get('/api/v2/macros/attachments/:attachment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowMacroAttachmentParams,
    response: { 200: 'MacroAttachmentResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'Show Macro Attachment',
      description:
        'Shows the properties of the specified macro attachment.\n\n#### Allowed For\n* Agents\n',
      operationId: 'ShowMacroAttachment',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .get('/api/v2/macros/attachments/:attachment_id/content', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DownloadMacroAttachmentParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Macros'],
      summary: 'Download Macro Attachment',
      description:
        "Downloads the file content of the specified macro attachment.\n\nThe response `Content-Type` matches the attachment's content type.\n\n#### Allowed For\n* Agents\n",
      operationId: 'DownloadMacroAttachment',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .get('/api/v2/macros/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MacroCategoriesResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'List Macro Categories',
      description:
        'Lists all macro categories available to the current user.\n\n#### Allowed For\n* Agents\n',
      operationId: 'ListMacroCategories',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .get('/api/v2/macros/definitions', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.ListMacroActionDefinitionsResponse200 },
    detail: {
      tags: ['Macros'],
      summary: 'List Macro Action Definitions',
      description:
        'Returns the definitions of the actions a macro can perform. For example,\none action can set the status of a ticket. The definition of the action\nincludes a title ("Status"), a type ("list"), and possible values. For a\nlist of support actions, see [Actions reference](/documentation/ticketing/reference-guides/actions-reference).\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListMacroActionDefinitions',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .delete('/api/v2/macros/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DeleteManyMacrosQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Macros'],
      summary: 'Bulk Delete Macros',
      description:
        'Deletes the macros corresponding to the provided comma-separated list of IDs.\n\n#### Allowed For\n* Agents\n',
      operationId: 'DeleteManyMacros',
      security: [{ oauth2: ['macros:write'] }],
    },
  })
  .get('/api/v2/macros/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListMacroGroupsQuery,
    response: { 200: 'GroupsResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'List Macro Groups',
      description:
        'Lists active groups associated with at least one macro.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListMacroGroups',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .get('/api/v2/macros/most_used', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MostUsedMacrosResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'List Most Used Macros',
      description:
        'Returns up to 10 most used macros for the current user.\nWhen there are no most used macros, an empty array is returned.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListMostUsedMacros',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .get('/api/v2/macros/new', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowDerivedMacroQuery,
    response: { 200: 'MacroResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'Show Macro Replica',
      description:
        'Returns an unpersisted macro representation derived from a ticket or macro.\n\nThe endpoint takes one of the following query parameters: `macro_id` or `ticket_id`. If you include both, `macro_id` is used.\n\n#### Allowed For\n* Agents\n',
      operationId: 'ShowDerivedMacro',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .get('/api/v2/macros/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SearchMacroQuery,
    response: { 200: 'MacrosResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'Search Macros',
      description:
        '#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n* Agents\n',
      operationId: 'SearchMacro',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .put('/api/v2/macros/update_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MacroUpdateManyInput',
    response: { 200: 'MacrosResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'Update Many Macros',
      description:
        'Updates the provided macros with the specified changes.\n\n#### Allowed For\n* Agents\n',
      operationId: 'UpdateManyMacros',
      security: [{ oauth2: ['macros:write'] }],
    },
  })
  .get('/api/v2/oauth/clients', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListOAuthClientsQuery,
    response: { 200: 'OAuthClientsResponse' },
    detail: {
      tags: ['OAuth Clients'],
      summary: 'List Clients',
      description:
        '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListOAuthClients',
      security: [{ oauth2: ['read'] }],
    },
  })
  .post('/api/v2/oauth/clients', () => { throw new Error('Not implemented') }, {
    response: { 201: 'OauthClientResponse' },
    detail: {
      tags: ['OAuth Clients'],
      summary: 'Create Client',
      description:
        '#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n\n#### Allowed scopes\n\nYou can optionally set a `scope` property on the client to restrict which scopes it is\npermitted to request during the OAuth authorization flow. The value is a space-separated\nstring of scope values. When set, any token request using this client must only include\nscopes from this list. If a client requests a scope not included in its allowed scopes,\nthe request fails with a `400 Bad Request` response and an `invalid_scope` error. If\n`scope` is omitted, no scope restrictions are applied to the client.\n\nFor the full list of valid scope values, see [Scopes](/api-reference/ticketing/oauth/grant_type_tokens/#scope).\n',
      operationId: 'CreateOAuthClient',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/oauth/clients/:oauth_client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowClientParams,
    response: { 200: 'OauthClientResponse' },
    detail: {
      tags: ['OAuth Clients'],
      summary: 'Show Client',
      description:
        '#### Allowed for\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
      operationId: 'ShowClient',
      security: [{ oauth2: ['read'] }],
    },
  })
  .put('/api/v2/oauth/clients/:oauth_client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateClientParams,
    response: { 200: 'OauthClientResponse' },
    detail: {
      tags: ['OAuth Clients'],
      summary: 'Update Client',
      description:
        '#### Allowed for\n * Admins\n * Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
      operationId: 'UpdateClient',
      security: [{ oauth2: ['write'] }],
    },
  })
  .delete('/api/v2/oauth/clients/:oauth_client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteClientParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['OAuth Clients'],
      summary: 'Delete Client',
      description:
        '#### Allowed for\n * Admins\n * Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
      operationId: 'DeleteClient',
      security: [{ oauth2: ['write'] }],
    },
  })
  .put('/api/v2/oauth/clients/:oauth_client_id/generate_secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ClientGenerateSecretParams,
    response: { 200: 'OauthClientResponse' },
    detail: {
      tags: ['OAuth Clients'],
      summary: 'Generate Secret',
      description:
        '#### Allowed for\n * Admins\n * Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
      operationId: 'ClientGenerateSecret',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/oauth/global_clients', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListGlobalOAuthClientsQuery,
    response: { 200: 'GlobalClientsResponse' },
    detail: {
      tags: ['Global Clients'],
      summary: 'List Global OAuth Clients',
      description:
        'Returns all the global OAuth clients that users on your account have authorized.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
      operationId: 'ListGlobalOAuthClients',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/oauth/global_clients/:global_client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowGlobalClientParams,
    response: { 200: 'GlobalClientResponse' },
    detail: {
      tags: ['Global Clients'],
      summary: 'Show Global OAuth Client',
      description:
        'Returns the global OAuth client associated with the ID sent on the request.\n\n#### Allowed for\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
      operationId: 'ShowGlobalClient',
    },
  })
  .get('/api/v2/oauth/global_clients/token_summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GlobalOAuthClientsTokenSummaryQuery,
    response: { 200: 'GlobalClientsTokenSummaryResponse' },
    detail: {
      tags: ['Global Clients'],
      summary: 'Show Token summary for Global OAuth Clients',
      description:
        'Returns information about tokens for the global clients that your account has authorized.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
      operationId: 'GlobalOAuthClientsTokenSummary',
    },
  })
  .get('/api/v2/oauth/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListOAuthTokensQuery,
    response: { 200: 'OAuthTokensResponse' },
    detail: {
      tags: ['OAuth Tokens'],
      summary: 'List Tokens',
      description:
        'Returns the properties of the tokens for the current user. Admins can view OAuth token properties for all users using the [all](/api-reference/ticketing/oauth/oauth_tokens/#parameters) parameter. To filter the list by OAuth client, use the [client_id](/api-reference/ticketing/oauth/oauth_tokens/#parameters) parameter for a local OAuth client ID, or the [global_client_id](/api-reference/ticketing/oauth/oauth_tokens/#parameters) parameter for a global OAuth client ID. For security reasons, only the first 10 characters of each access token are included.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListOAuthTokens',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/oauth/tokens/:oauth_token_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTokenParams,
    response: { 200: 'OAuthTokenResponse' },
    detail: {
      tags: ['OAuth Tokens'],
      summary: 'Show Token',
      description:
        "Returns the properties of the specified token. For security reasons, only the first 10 characters of the access token are included.\n\nIn the first endpoint, `id` is a token id, not the full token.\n\nIn the second endpoint, include an `Authorization: Bearer` header with the full token to get its associated properties. Example:\n\n```sh\ncurl https://{subdomain}.zendesk.com/api/v2/oauth/tokens/current \\\n  -H 'Authorization: Bearer ${authToken}'\n```\n\n#### Allowed for\n\n* Admins, Agents, End Users\n",
      operationId: 'ShowToken',
      security: [{ oauth2: ['read'] }],
    },
  })
  .delete('/api/v2/oauth/tokens/:oauth_token_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RevokeOAuthTokenParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['OAuth Tokens'],
      summary: 'Revoke Token',
      description: '#### Allowed for\n * Admins, Agents, End Users\n',
      operationId: 'RevokeOAuthToken',
    },
  })
  .get('/api/v2/oauth/tokens/current', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OAuthTokenResponse' },
    detail: {
      tags: ['OAuth Tokens'],
      summary: 'Show Current Token',
      description:
        'Returns the properties of the current token. Include an `Authorization: Bearer` header with the full token to get its associated properties.\n\nFor security reasons, only the first 10 characters of the access token are included.\n\n#### Allowed for\n\n* Admins, Agents, End Users\n',
      operationId: 'ShowCurrentToken',
      security: [{ oauth2: ['read'] }],
    },
  })
  .delete('/api/v2/oauth/tokens/current', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['OAuth Tokens'],
      summary: 'Revoke Current Token',
      description:
        'Revokes the current OAuth token. Include an `Authorization: Bearer` header with the full token.\n\n#### Allowed for\n\n* Admins, Agents, End Users\n',
      operationId: 'RevokeCurrentOAuthToken',
    },
  })
  .post('/api/v2/oauth/tokens/delete_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthTokensDeleteManyRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['OAuth Tokens'],
      summary: 'Revoke Many Tokens',
      description:
        'Revokes multiple OAuth tokens in a single request. Pass the IDs of the tokens to revoke in the `token_ids` array.\n\n#### Allowed For\n\n* Admins\n* Agents with the `manage_api_credentials` permission\n',
      operationId: 'RevokeManyOAuthTokens',
    },
  })
  .get('/api/v2/organization_fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListOrganizationFieldsQuery,
    response: { 200: 'OrganizationFieldsResponse' },
    detail: {
      tags: ['Organization Fields'],
      summary: 'List Organization Fields',
      description:
        'Returns a list of custom organization fields in your account. Fields are returned in the order that you specify in your organization fields configuration in Zendesk Support. Clients should cache this resource for the duration of their API usage and map the key for each organization field to the values returned under the `organization_fields` attribute on the [organization](/api-reference/ticketing/organizations/organizations/) resource.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListOrganizationFields',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .post('/api/v2/organization_fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationFieldRequest',
    response: { 201: 'OrganizationFieldResponse' },
    detail: {
      tags: ['Organization Fields'],
      summary: 'Create Organization Field',
      description:
        'Creates any of the following custom field types:\n\n* text (default when no "type" is specified)\n* textarea\n* checkbox\n* date\n* integer\n* decimal\n* regexp\n* dropdown\n* lookup\n* multiselect\n\nSee [About custom field types](https://support.zendesk.com/hc/en-us/articles/4408838961562) in Zendesk help.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateOrganizationField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/organization_fields/:organization_field_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowOrganizationFieldParams,
    response: { 200: 'OrganizationFieldResponse' },
    detail: {
      tags: ['Organization Fields'],
      summary: 'Show Organization Field',
      description: '#### Allowed for\n\n* Agents\n',
      operationId: 'ShowOrganizationField',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .put('/api/v2/organization_fields/:organization_field_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateOrganizationFieldParams,
    body: 'OrganizationFieldUpdateRequest',
    response: { 200: 'OrganizationFieldResponse' },
    detail: {
      tags: ['Organization Fields'],
      summary: 'Update Organization Field',
      description:
        '#### Updating a Dropdown (Tagger) or Multiselect Field\n\nDropdown and multiselect fields return an array of `custom_field_options` which specify the name, value, and order of dropdown or multiselect options. When updating a dropdown or multiselect field, note the following information:\n\n- All options must be passed on update. Options that are not passed will be removed. As a result, these values will be removed from any organizations\n- To create a new option, pass a null `id` along with the `name` and `value`\n- To update an existing option, pass its `id` along with the `name` and `value`\n- To reorder an option, reposition it in the `custom_field_options` array relative to the other options\n- To remove an option, omit it from the list of options upon update\n\n#### Example Request\n\n```bash\ncurl https://{subdomain}.zendesk.com/api/v2/organization_fields/{organization_field_id} \\\n  -H "Content-Type: application/json" -X PUT \\\n  -d \'{"organization_field": {"custom_field_options": [{"id": 124, "name": "Option 2", "value": "option_2"}, {"id": 123, "name": "Option 1", "value": "option_1"}, {"id": 125, "name": "Option 3", "value": "option_3"}]}}\' \\\n  -v -H "Authorization: Bearer {access_token}"\n```\n#### Allowed for\n\n* Admins\n',
      operationId: 'UpdateOrganizationField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .delete('/api/v2/organization_fields/:organization_field_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteOrganizationFieldParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Organization Fields'],
      summary: 'Delete Organization Field',
      description: '#### Allowed for\n\n* Admins\n',
      operationId: 'DeleteOrganizationField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .put('/api/v2/organization_fields/reorder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationFieldsReorderRequest',
    response: { 200: ApiModel.ReorderOrganizationFieldResponse200 },
    detail: {
      tags: ['Organization Fields'],
      summary: 'Reorder Organization Field',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'ReorderOrganizationField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/organization_memberships', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListOrganizationMembershipsQuery,
    response: { 200: 'OrganizationMembershipsResponse' },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'List Memberships',
      description:
        'Returns a list of organization memberships for the account, user or organization in question.\n\n**Note**: When returning organization memberships for a user, organization memberships are sorted with the default organization first, and then by organization name.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n- Agents\n- End users\n',
      operationId: 'ListOrganizationMemberships',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .post('/api/v2/organization_memberships', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationMembershipRequest',
    response: { 201: 'OrganizationMembershipResponse' },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Create Membership',
      description:
        'Assigns a user to a given organization. Returns an error with status 422 if the user is already assigned to the organization.\n\n#### Allowed For\n\n* Admins\n* Agents when creating a new organization membership for an end user\n',
      operationId: 'CreateOrganizationMembership',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['organizations:write'] }],
    },
  })
  .get('/api/v2/organization_memberships/:organization_membership_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowOrganizationMembershipByIdParams,
    response: { 200: 'OrganizationMembershipResponse' },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Show Membership',
      description: '#### Allowed for\n\n* Agents\n',
      operationId: 'ShowOrganizationMembershipById',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .delete('/api/v2/organization_memberships/:organization_membership_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteOrganizationMembershipParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Delete Membership',
      description:
        'Immediately removes a user from an organization and schedules a job to unassign all working tickets currently assigned to the user and organization combination. The `organization_id` of the unassigned tickets is set to null.\n\n#### Allowed for\n\n* Admins\n* Agents when deleting an organization membership for an end user\n',
      operationId: 'DeleteOrganizationMembership',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['organizations:write'] }],
    },
  })
  .post('/api/v2/organization_memberships/create_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationMembershipCreateManyRequest',
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Create Many Memberships',
      description:
        "Accepts an array of up to 100 organization membership objects.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n* Admins\n* Agents\n",
      operationId: 'CreateManyOrganizationMemberships',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['organizations:write'] }],
    },
  })
  .delete('/api/v2/organization_memberships/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DeleteManyOrganizationMembershipsQuery,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Bulk Delete Memberships',
      description:
        "Immediately removes a user from an organization and schedules a job to unassign all working tickets currently assigned to the user and organization combination. The `organization_id` of the unassigned tickets is set to null.\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'DeleteManyOrganizationMemberships',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['organizations:write'] }],
    },
  })
  .get('/api/v2/organization_merges/:organization_merge_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowOrganizationMergeParams,
    response: { 200: 'OrganizationMergeResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Show Organization Merge',
      description:
        'Retrieves the details of a specific organization merge operation. This endpoint is useful for obtaining the status and outcome of a merge that was previously initiated. It provides information such as the winning and losing organization IDs, the status of the merge, and the associated URLs.\n\nThis endpoint can be used to determine if a merge is still in progress, has completed successfully, or has encountered an error.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ShowOrganizationMerge',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .get('/api/v2/organization_subscriptions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OrganizationSubscriptionsResponse' },
    detail: {
      tags: ['Organization Subscriptions'],
      summary: 'List Organization Subscriptions',
      description:
        '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n* End users\n\nFor end users, the response will only list the subscriptions created by the requesting end user.',
      operationId: 'ListOrganizationSubscriptions',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .post('/api/v2/organization_subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationSubscriptionCreateRequest',
    response: { 200: 'OrganizationSubscriptionResponse' },
    detail: {
      tags: ['Organization Subscriptions'],
      summary: 'Create Organization Subscription',
      description:
        "#### Allowed For:\n\n* Agents\n* End users\n\nEnd users can only subscribe to shared organizations in which they're members.",
      operationId: 'CreateOrganizationSubscription',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .get('/api/v2/organization_subscriptions/:organization_subscription_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowOrganizationSubscriptionParams,
    response: { 200: 'OrganizationSubscriptionResponse' },
    detail: {
      tags: ['Organization Subscriptions'],
      summary: 'Show Organization Subscription',
      description:
        '#### Allowed For:\n\n* Agents\n* End users\n\nFor end users, the response will only list the subscriptions created by the requesting end user.',
      operationId: 'ShowOrganizationSubscription',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .delete('/api/v2/organization_subscriptions/:organization_subscription_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteOrganizationSubscriptionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Organization Subscriptions'],
      summary: 'Delete Organization Subscription',
      description: '#### Allowed For:\n\n* Agents\n* End users',
      operationId: 'DeleteOrganizationSubscription',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .get('/api/v2/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListOrganizationsQuery,
    response: { 200: 'OrganizationsResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'List Organizations',
      description:
        '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents, with certain restrictions\n\nIf the agent has a custom agent role that restricts their access to only users in their own organization, a 403 Forbidden error is returned. See [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help.\n',
      operationId: 'ListOrganizations',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .post('/api/v2/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOrganizationRequest',
    response: { 201: 'OrganizationResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Create Organization',
      description:
        'You must provide a unique `name` for each organization. Normally\nthe system doesn\'t allow records to be created with identical names.\nHowever, a race condition can occur if you make two or more identical\nPOSTs very close to each other, causing the records to have identical\norganization names.\n\n**Note**: Leading and trailing whitespace in `name` is automatically trimmed before validation. This means that names differing only by whitespace are treated as duplicates. For example, "API Company" and "API Company " are considered the same name.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage organizations (Enterprise only)\n',
      operationId: 'CreateOrganization',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .get('/api/v2/organizations/:organization_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowOrganizationParams,
    query: ApiModel.ShowOrganizationQuery,
    response: { 200: 'OrganizationResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Show Organization',
      description: '#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ShowOrganization',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .put('/api/v2/organizations/:organization_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateOrganizationParams,
    body: 'UpdateOrganizationRequest',
    response: { 200: 'OrganizationResponse', 429: 'Errors' },
    detail: {
      tags: ['Organizations'],
      summary: 'Update Organization',
      description:
        '#### Allowed For\n\n* Admins\n* Agents\n\nAgents with no permissions restrictions can only update "notes" on organizations.\n\n**Note:** Updating an organization\'s `domain_names` property overwrites all existing `domain_names` values. To prevent this, submit a complete list of `domain_names` for the organization in your request.\n\n#### Example Request\n\n```js\n{\n  "organization": {\n    "notes": "Something interesting"\n  }\n}\n```\n',
      operationId: 'UpdateOrganization',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .delete('/api/v2/organizations/:organization_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteOrganizationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete Organization',
      description:
        '#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage organizations (Enterprise only)\n',
      operationId: 'DeleteOrganization',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .post('/api/v2/organizations/:organization_id/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateOrganizationMergeParams,
    body: 'OrganizationMergeRequest',
    response: { 200: 'OrganizationMergeResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Merge Organization With Another Organization',
      description:
        'Merges two organizations by moving all users, tickets, and domain names from the organization specified by `{organization_id}` to the organization specified by `winner_id`. After the merge:\n\n- The "losing" organization will be deleted.\n- Other organization fields and their values will not be carried over to the "winning" organization.\n- The merge operation creates an `Organization Merge` record which contains a status indicating the progress of the merge.\n\n**Note**: This operation is irreversible.\n\n#### Merge Statuses\n\n| Status | Description |\n|--------|-------------|\n| new | A job has been queued to merge the two organizations. |\n| in progress | The job to merge the two organizations has started. |\n| error | An error occurred during the merge job. The merge can be retried by repeating the API call. | \n| complete | The merge has been completed successfully. |\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateOrganizationMerge',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .get('/api/v2/organizations/:organization_id/merges', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListOrganizationMergesParams,
    response: { 200: 'OrganizationMergeListResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'List Organization Merges',
      description:
        'Retrieves a list of all organization merge operations associated with a given organization. This endpoint allows you to track the history of merge actions for an organization, including ongoing and completed merges.\n\nEach entry in the list contains details such as the ID of the merge, the winning and losing organization IDs, the current status of the merge, and a URL to access the `Organization Merge` record.\n\n#### Pagination\n\n- Cursor pagination is used for this endpoint.\n- A maximum of 100 records can be returned per page.\n\nSee [Pagination](/api-reference/introduction/pagination/) for more details.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListOrganizationMerges',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .get('/api/v2/organizations/:organization_id/organization_memberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListOrganizationMembershipsByOrganizationParams,
    response: { 200: 'OrganizationMembershipsResponse' },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'List Organization Memberships by Organization',
      description:
        'Returns a list of organization memberships for the account, user or organization in question.\n\n**Note**: When returning organization memberships for a user, organization memberships are sorted with the default organization first, and then by organization name.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n- Agents\n- End users\n',
      operationId: 'ListOrganizationMembershipsByOrganization',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .get('/api/v2/organizations/:organization_id/related', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.OrganizationRelatedParams,
    response: { 200: 'OrganizationsRelatedResponse' },
    detail: {
      tags: ['Organizations'],
      summary: "Show Organization's Related Information",
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'OrganizationRelated',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .get('/api/v2/organizations/:organization_id/requests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListOrganizationRequestsParams,
    query: ApiModel.ListOrganizationRequestsQuery,
    response: { 200: 'RequestsResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'List Organization Requests',
      description:
        'Returns a list of requests for a specific organization.\n\n#### Allowed for\n\n* End Users\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
      operationId: 'ListOrganizationRequests',
      security: [{ oauth2: ['requests:read'] }],
    },
  })
  .get('/api/v2/organizations/:organization_id/subscriptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListOrganizationSubscriptionsByOrganizationParams,
    response: { 200: 'OrganizationSubscriptionsResponse' },
    detail: {
      tags: ['Organization Subscriptions', 'Organizations'],
      summary: 'List Subscriptions By Organization',
      description:
        'Returns a list of organization subscriptions for a specific organization.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n* End users\n\nFor end users, the response will only list the subscriptions created by the requesting end user.',
      operationId: 'ListOrganizationSubscriptionsByOrganization',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .get('/api/v2/organizations/:organization_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListOrganizationTagsParams,
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'List Organization Tags',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'ListOrganizationTags',
    },
  })
  .put('/api/v2/organizations/:organization_id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AddOrganizationTagsParams,
    body: 'TagsAddRequest',
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Add Organization Tags',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'AddOrganizationTags',
    },
  })
  .post('/api/v2/organizations/:organization_id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SetOrganizationTagsParams,
    body: 'TagsRequest',
    response: { 201: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Set Organization Tags',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'SetOrganizationTags',
    },
  })
  .delete('/api/v2/organizations/:organization_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RemoveOrganizationTagsParams,
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Remove Organization Tags',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'RemoveOrganizationTags',
    },
  })
  .get('/api/v2/organizations/:organization_id/tickets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListOrganizationTicketsParams,
    response: { 200: 'TicketsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List Organization Tickets',
      description:
        'Returns a list of tickets for a specific organization.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListOrganizationTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/organizations/:organization_id/tickets/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountOrganizationTicketsParams,
    response: { 200: ApiModel.CountOrganizationTicketsResponse200 },
    detail: {
      tags: ['Tickets'],
      summary: 'Count Organization Tickets',
      description:
        'Returns an approximate count of tickets for a specific organization. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents\n',
      operationId: 'CountOrganizationTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/organizations/:organization_id/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListOrganizationUsersParams,
    query: ApiModel.ListOrganizationUsersQuery,
    response: { 200: 'UsersResponse' },
    detail: {
      tags: ['Users'],
      summary: 'List Organization Users',
      description:
        'Returns a list of users for a specific organization.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n',
      operationId: 'ListOrganizationUsers',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/organizations/:organization_id/users/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountOrganizationUsersParams,
    query: ApiModel.CountOrganizationUsersQuery,
    response: { 200: 'CountResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Count Organization Users',
      description:
        "Returns an approximate count of users for a specific organization. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe response includes a `refreshed_at` property in a `count` object that contains a timestamp indicating when the count was last updated.\n\n**Note**: When the count exceeds 100,000, the `refreshed_at` property may occasionally be null.\nThis indicates that the count is being updated in the background. The `count` object's `value` property is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n",
      operationId: 'CountOrganizationUsers',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/organizations/autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AutocompleteOrganizationsQuery,
    response: { 200: 'OrganizationsResponse', 400: 'Errors', 429: 'Errors' },
    detail: {
      tags: ['Organizations'],
      summary: 'Autocomplete Organizations',
      description:
        'Returns an array of organizations whose name starts with the\nvalue specified in the `name` parameter.\n\n#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'AutocompleteOrganizations',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .get('/api/v2/organizations/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.CountOrganizationsQuery,
    response: { 200: 'CountOrganizationResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Count Organizations',
      description:
        'Returns an approximate count of organizations. If the count exceeds\n100,000, it is updated every 24 hours.\n\nThe `refreshed_at` property of the `count` object is a timestamp that indicates\nwhen the count was last updated.\n\nWhen the count exceeds 100,000, the `refreshed_at` property may\noccasionally be null. This indicates that the count is being\nupdated in the background and the `value` property of the `count` object is limited to\n100,000 until the update is complete.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'CountOrganizations',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .post('/api/v2/organizations/create_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateManyOrganizationsRequest',
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Create Many Organizations',
      description:
        "Accepts an array of up to 100 organization objects.\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Agents, with restrictions applying on certain actions\n",
      operationId: 'CreateManyOrganizations',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .post('/api/v2/organizations/create_or_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOrUpdateOrganizationRequest',
    response: { 200: 'OrganizationResponse', 201: 'OrganizationResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Create Or Update Organization',
      description:
        "Creates an organization if it doesn't already exist, or updates\nan existing organization. Using this method means one less call\nto check if an organization exists before creating it. You need\nto specify the id or external id when updating\nan organization to avoid a duplicate error response. Name is\nnot available as a matching criteria.\n\n#### Allowed For\n\n* Agents, with restrictions on certain actions\n",
      operationId: 'CreateOrUpdateOrganization',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .delete('/api/v2/organizations/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DeleteManyOrganizationsQuery,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Bulk Delete Organizations',
      description:
        "Accepts a comma-separated list of up to 100 organization ids or external ids.\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage organizations (Enterprise only)\n",
      operationId: 'DeleteManyOrganizations',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .get('/api/v2/organizations/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SearchOrganizationsQuery,
    response: { 200: 'OrganizationsResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Search Organizations',
      description:
        "Returns an array of organizations matching the criteria. You may search by an organization's `external_id` or `name`, but not both:\n\n#### Searching by `external_id`\n\nIf you set the `external_id` value of an organization to associate it to an external record, you can use it to search for the organization.\n\nFor an organization to be returned, its `external_id` must exactly match the value provided (case insensitive).\n\n#### Searching by `name`\n\nFor an organization to be returned, its `name` must exactly match the value provided (case insensitive).\n\n#### Allowed For:\n\n* Admins\n* Agents assigned to a custom role with permissions to add or modify organizations (Enterprise only)\n\nSee [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help.\n",
      operationId: 'SearchOrganizations',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .get('/api/v2/organizations/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowManyOrganizationsQuery,
    response: { 200: 'OrganizationsResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Show Many Organizations',
      description:
        'Accepts a comma-separated list of up to 100 organization ids or external ids.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ShowManyOrganizations',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .put('/api/v2/organizations/update_many', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UpdateManyOrganizationsQuery,
    body: ApiModel.UpdateManyOrganizationsBody,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Organizations'],
      summary: 'Update Many Organizations',
      description:
        'Bulk or batch updates up to 100 organizations.\n\n#### Bulk update\n\nTo make the same change to multiple organizations, use the following endpoint and data format:\n\n`https://{subdomain}.zendesk.com/api/v2/organizations/update_many?ids=1,2,3`\n\n```js\n{\n  "organization": {\n    "notes": "Priority"\n  }\n}\n```\n\n#### Batch update\n\nTo make different changes to multiple organizations, use the following endpoint and data format:\n\n`https://{subdomain}.zendesk.com/api/v2/organizations/update_many`\n\n```js\n{\n  "organizations": [\n    { "id": 1, "notes": "Priority" },\n    { "id": 2, "notes": "Normal" }\n  ]\n}\n```\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job\'s completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Admins\n* Agents\n\nAgents with no permissions restrictions can only update "notes" on organizations.\n',
      operationId: 'UpdateManyOrganizations',
      security: [{ oauth2: ['organizations:write'] }],
    },
  })
  .get('/api/v2/problems', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTicketProblemsQuery,
    response: { 200: 'ListTicketProblemsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List Ticket Problems',
      description:
        'The response is always ordered by `updated_at` in descending order\n\n#### Allowed For\n\n* Agents\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).',
      operationId: 'ListTicketProblems',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/problems/autocomplete', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AutocompleteProblemsQuery,
    body: ApiModel.AutocompleteProblemsBody,
    response: { 200: 'ListTicketProblemsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Autocomplete Problems',
      description:
        'Returns tickets whose type is "problem" and whose subject contains the string specified in the `text` parameter.\n\nYou can specify the `text` parameter in the request body rather than the query string. Example:\n\n`{"text": "fire"}`\n\n#### Allowed For\n\n* Agents',
      operationId: 'AutocompleteProblems',
      security: [{ oauth2: ['tickets:read'] }, { oauth2: ['tickets:write'] }],
    },
  })
  .post('/api/v2/push_notification_devices/destroy_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PushNotificationDevicesRequest',
    response: { 200: ApiModel.PushNotificationDevicesResponse200 },
    detail: {
      tags: ['Push Notification Devices'],
      summary: 'Bulk Unregister Push Notification Devices',
      description:
        'Unregisters the mobile devices that are receiving push notifications. Specify the devices as an array of mobile device tokens.\n\n#### Allowed for\n\n* Admins',
      operationId: 'PushNotificationDevices',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/queues', () => { throw new Error('Not implemented') }, {
    response: { 200: 'QueuesResponse' },
    detail: {
      tags: ['Omnichannel Routing Queues'],
      summary: 'List queues',
      description: 'Returns all active queues for an account.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListQueues',
    },
  })
  .post('/api/v2/queues', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QueueRequest',
    response: { 201: 'QueueResponse' },
    detail: {
      tags: ['Omnichannel Routing Queues'],
      summary: 'Create Queue',
      description:
        'Creates a queue. Accepts a JSON queue definition as the request body.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateQueue',
    },
  })
  .get('/api/v2/queues/:queue_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowQueueByIdParams,
    response: { 200: 'QueueResponse' },
    detail: {
      tags: ['Omnichannel Routing Queues'],
      summary: 'Show Queue',
      description: 'Returns a queue for the given queue id.\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowQueueById',
    },
  })
  .put('/api/v2/queues/:queue_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateQueueParams,
    body: 'QueueUpdateRequest',
    response: { 200: 'QueueResponse' },
    detail: {
      tags: ['Omnichannel Routing Queues'],
      summary: 'Update Queue',
      description:
        'Updates the queue definition for a given queue id.\n#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateQueue',
    },
  })
  .delete('/api/v2/queues/:queue_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteQueueParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Omnichannel Routing Queues'],
      summary: 'Delete Queue',
      description: 'Deletes the queue and related records.\n#### Allowed For\n\n* Admins\n',
      operationId: 'DeleteQueue',
    },
  })
  .get('/api/v2/queues/definitions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DefinitionsResponse' },
    detail: {
      tags: ['Omnichannel Routing Queues'],
      summary: 'List Queue Definitions',
      description:
        'Returns the definitions of the queues and the\ndefinitions of the conditions under which a queue can execute. The\ndefinition of the action includes a title ("Status"), a type ("list"), and\npossible values. The definition of the condition includes the same fields\nas well as the possible operators.\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListQueueDefinitions',
      security: [{ oauth2: ['read'] }],
    },
  })
  .patch('/api/v2/queues/order', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QueuesReorderRequest',
    response: { 204: t.Void() },
    detail: {
      tags: ['Omnichannel Routing Queues'],
      summary: 'Reorder Queues',
      description:
        'Alters the evaluation order of OCR queues in the account.\nThe evaluation order is set in a `queue_ids` array in the request body.\n\nYou must include every queue id in your account to reorder the OCR queues. If not, the endpoint will return 400 Bad Request.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ReorderQueues',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/recipient_addresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListSupportAddressesQuery,
    response: { 200: 'SupportAddressesResponse' },
    detail: {
      tags: ['Support Addresses'],
      summary: 'List Support Addresses',
      description:
        'Lists all the support addresses for the account.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ListSupportAddresses',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .post('/api/v2/recipient_addresses', () => { throw new Error('Not implemented') }, {
    response: { 201: 'SupportAddressResponse' },
    detail: {
      tags: ['Support Addresses'],
      summary: 'Create Support Address',
      description:
        "Adds a Zendesk or external support address to your account.\n\nTo add a Zendesk address, use the following syntax: `{local-part}@{accountname}.zendesk.com`.\nExample: 'sales-team@example.zendesk.com'. The [local-part](https://en.wikipedia.org/wiki/Email_address#Local-part) can be anything you like.\n\nTo add an external email address such as help@omniwearshop.com, the email must already exist and you must set up forwarding on your email server. The exact steps depend on your mail server. See [Forwarding incoming email to Zendesk Support](https://support.zendesk.com/hc/en-us/articles/4408836514202). After setting up forwarding, run the [Verify Support Address Forwarding](#verify-support-address-forwarding) endpoint. The address won't work in Zendesk Support until it's been verified.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to manage channels and extensions. See the system permissions in [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help\n",
      operationId: 'CreateSupportAddress',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/recipient_addresses/:support_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowSupportAddressParams,
    response: { 200: 'SupportAddressResponse' },
    detail: {
      tags: ['Support Addresses'],
      summary: 'Show Support Address',
      description: '#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ShowSupportAddress',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .put('/api/v2/recipient_addresses/:support_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateSupportAddressParams,
    response: { 200: 'SupportAddressResponse' },
    detail: {
      tags: ['Support Addresses'],
      summary: 'Update Support Address',
      description:
        "Updates an existing support address for your account.\n\nYou can't use this endpoint to update a support address's `email` property.\nInstead, you can create a new address using the [Create Support\nAddress](#create-support-address) endpoint.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to manage channels and extensions. See the system permissions in [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help\n",
      operationId: 'UpdateSupportAddress',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .delete('/api/v2/recipient_addresses/:support_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteRecipientAddressParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Support Addresses'],
      summary: 'Delete Support Address',
      description:
        'Deletes a support address.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to manage channels and extensions. See the system permissions in [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help\n',
      operationId: 'DeleteRecipientAddress',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .put('/api/v2/recipient_addresses/:support_address_id/verify', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.VerifySupportAddressForwardingParams,
    response: { 200: ApiModel.VerifySupportAddressForwardingResponse200 },
    detail: {
      tags: ['Support Addresses'],
      summary: 'Verify Support Address Forwarding',
      description:
        'Sends a test email to the specified support address to verify that email forwarding for the address works. An external support address won\'t work in Zendesk Support until it\'s verified.\n\n**Note**: You don\'t need to verify Zendesk system support addresses.\n\nThe endpoint takes the following body: `{"type": "forwarding"}`. The value of the `type` property defaults to "forwarding" if none is specified, but the values "spf" and "dns" are also accepted.\n\nUse this endpoint after [adding](#create-support-address) an external support address to Zendesk Support and setting up forwarding on your email server. See [Forwarding incoming email to Zendesk Support](https://support.zendesk.com/hc/en-us/articles/4408836514202).\n\nThe endpoint doesn\'t return the results of the test. Instead, use the [Show Support Address](#show-support-address) endpoint to check that the `forwarding_status` property is "verified".\n\nOther verification checks can also be performed using this API. These include SPF checks and DNS checks.\n\nWhen calling the endpoint with `type` set to "spf", it will queries the DNS records to check that the SPF records for Zendesk are present for outbound emails.\n\nWhen calling the endpoint with `type` set to "dns", it runs checks on your CNAME records to make sure they are set up properly in your DNS.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to manage channels and extensions. See the system permissions in [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help\n',
      operationId: 'VerifySupportAddressForwarding',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/relationships/definitions/:target_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetRelationshipFilterDefinitionsParams,
    query: ApiModel.GetRelationshipFilterDefinitionsQuery,
    response: { 200: 'RelationshipFilterDefinitionResponse' },
    detail: {
      tags: ['Lookup Relationships'],
      summary: 'Filter Definitions',
      description:
        "Returns filter definitions based on the given target type.  Target types\ninclude users (zen:user), tickets (zen:ticket), organizations (zen:organization), or custom objects (zen:custom_object:CUSTOM_OBJECT_KEY).\nThe returned filter definitions are the options that you can use to build a custom field or ticket field's\n`relationship_filter`.\n",
      operationId: 'GetRelationshipFilterDefinitions',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/remote_authentications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListRemoteAuthenticationsQuery,
    response: { 200: 'RemoteAuthenticationsResponse' },
    detail: {
      tags: ['Remote Authentications'],
      summary: 'List Remote Authentications',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'ListRemoteAuthentications',
      security: [{ oauth2: ['security:read'] }],
    },
  })
  .get('/api/v2/requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListRequestsQuery,
    response: { 200: 'RequestsResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'List Requests',
      description:
        '#### Allowed for\n\n* End Users\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### High volume requests\n\nRequesting a large number of tickets may return intermittent "503 Service Unavailable" errors. Workarounds:\n\n- Use cursor pagination with a smaller page size. Example: GET /api/v2/requests?page[size]=100. If you continue to see timeouts, try a smaller value, such as 50 or 25. \n- Use [Search Requests](/api-reference/ticketing/tickets/ticket-requests/#search-requests) instead.  \n',
      operationId: 'ListRequests',
      security: [{ oauth2: ['requests:read'] }],
    },
  })
  .post('/api/v2/requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RequestCreateRequest',
    response: { 201: 'RequestResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'Create Request',
      description:
        "Accepts a `request` object that sets one or more properties.\n\n#### Allowed for\n\n* End users\n* Anonymous users (rate limit of 5 requests per hour for [trial accounts](/documentation/developer-tools/getting-started/getting-a-trial-or-sponsored-account-for-development/))\n\n#### Additional properties\n\nIn addition to the writable request properties in the [JSON Format table](#json-format) above, you can set the following properties when creating a request.\n\n| Name                | Type   | Mandatory | Comment\n| ----------------    | -------| --------- | -------\n| comment             | object | yes       | Describes the problem, incident, question, or task. See [Request comments](#request-comments)\n| collaborators       | array  | no        | Adds collaborators (cc's) to the request. An email notification is sent to them when the ticket is created. See [Setting collaborators](/documentation/ticketing/managing-tickets/creating-and-managing-requests#setting-collaborators)\n| requester           | object | yes*      | \\*Required for anonymous requests. Specifies the requester of the anonymous request. See [Creating anonymous requests](/documentation/ticketing/managing-tickets/creating-and-managing-requests#creating-anonymous-requests)\n\n#### Creating follow-up requests\n\nOnce a ticket is closed (as distinct from solved), it can't be reopened. However, you can create a new request that references the closed ticket. To create the follow-up request, include a `via_followup_source_id` property in the `request` object that specifies the closed ticket. The parameter only works with closed tickets. It has no effect with other tickets.\n",
      operationId: 'CreateRequest',
      security: [{ oauth2: ['requests:write'] }],
    },
  })
  .get('/api/v2/requests/:request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowRequestParams,
    response: { 200: 'RequestResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'Show Request',
      description:
        '#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| users            | The email ccs for a request by side-loading users\n\n#### Allowed For\n\n* End Users\n',
      operationId: 'ShowRequest',
      security: [{ oauth2: ['requests:read'] }],
    },
  })
  .put('/api/v2/requests/:request_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateRequestParams,
    body: 'RequestUpdateRequest',
    response: { 200: 'RequestResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'Update Request',
      description:
        'Updates a request with a comment or collaborators (cc\'s). The end user who created the request can also use it to mark the request as solved. The endpoint can\'t be used to update other request attributes.\n\n#### Writable properties\nThis endpoint can only update the following properties in the request.\n\n| Name                     | Type    | Required | Description                                          |\n| ------------------------ | ------- | -------- | ---------------------------------------------------- |\n| comment                  | object  | no       | Adds a comment to the request. See [Request comments](#request-comments) |\n| solved                   | boolean | no       | Marks the request as solved. Example: `{"request": {"solved": "true"}}`. End users can mark requests as solved only if the request\'s `can_be_solved_by_me` property is true. The property is true only when the ticket is assigned to an agent and the ticket type is not a problem but a question, task, or incident |\n| additional_collaborators | array   | no       | Adds collaborators to the request. An email notification is sent to them when the ticket is updated. See [Adding collaborators](/documentation/ticketing/managing-tickets/creating-and-managing-requests#adding-collaborators) |\n\n#### Allowed For\n\n* End users\n',
      operationId: 'UpdateRequest',
      security: [{ oauth2: ['requests:write'] }],
    },
  })
  .get('/api/v2/requests/:request_id/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListCommentsParams,
    query: ApiModel.ListCommentsQuery,
    response: { 200: 'TicketCommentsResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'Listing Comments',
      description:
        '#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Sorting\n\nBy default, comments are sorted by creation date in ascending order.\n\nWhen using cursor pagination, use the following parameter to change the sort order:\n\n| Name   | Type   | Required | Comments\n| ------ | ------ | -------- | --------\n| `sort` | string | no       | Possible values are "created_at" (ascending order) or "-created_at" (descending order)\n\nWhen using offset pagination, use the following parameters to change the sort order:\n\n| Name         | Type   | Required | Comments\n| ------------ | ------ | -------- | --------\n| `sort_by`    | string | no       | One of `created_at`, `updated_at`\n| `sort_order` | string | no       | One of `asc`, `desc`\n\n#### Allowed For\n\n* End Users\n',
      operationId: 'ListComments',
      security: [{ oauth2: ['requests:read'] }],
    },
  })
  .get('/api/v2/requests/:request_id/comments/:ticket_comment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowCommentParams,
    response: { 200: 'TicketCommentResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'Getting Comments',
      description: '#### Allowed For\n\n* End Users\n',
      operationId: 'ShowComment',
      security: [{ oauth2: ['requests:read'] }],
    },
  })
  .get('/api/v2/requests/ccd', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListCCDRequestsQuery,
    response: { 200: 'RequestsResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'List CCD Requests',
      description:
        "Lists requests where the authenticated end user is CC'd.\n\n#### Allowed for\n\n* End Users\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n",
      operationId: 'ListCCDRequests',
      security: [{ oauth2: ['requests:read'] }],
    },
  })
  .get('/api/v2/requests/open', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListOpenRequestsQuery,
    response: { 200: 'RequestsResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'List Open Requests',
      description:
        'Lists requests with the "open" status for the authenticated end user.\n\n#### Allowed for\n\n* End Users\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
      operationId: 'ListOpenRequests',
      security: [{ oauth2: ['requests:read'] }],
    },
  })
  .get('/api/v2/requests/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SearchRequestsQuery,
    response: { 200: 'RequestsResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'Search Requests',
      description:
        'Examples:\n\n* `GET /api/v2/requests/search?query=printer`\n* `GET /api/v2/requests/search?query=printer&organization_id=1`\n* `GET /api/v2/requests/search?query=printer&cc_id=true`\n* `GET /api/v2/requests/search?query=printer&status=hold,open`\n\n#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Results limit\n\nThe Search Requests endpoint returns up to 1,000 results per query, with a maximum of 100 results per page. See [Pagination](/api-reference/ticketing/introduction/#pagination). If you request a page past the limit (`page=11` at 100 results per page), a 422 Insufficient Resource Error is returned.\n\n#### Allowed For\n\n* End Users\n',
      operationId: 'SearchRequests',
      security: [{ oauth2: ['requests:read'] }],
    },
  })
  .get('/api/v2/requests/solved', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListSolvedRequestsQuery,
    response: { 200: 'RequestsResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'List Solved Requests',
      description:
        'Lists requests with the "solved" status for the authenticated end user.\n\n#### Allowed for\n\n* End Users\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
      operationId: 'ListSolvedRequests',
      security: [{ oauth2: ['requests:read'] }],
    },
  })
  .get('/api/v2/resource_collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListResourceCollectionsQuery,
    response: { 200: 'ResourceCollectionsResponse' },
    detail: {
      tags: ['Resource Collections'],
      summary: 'List Resource Collections',
      description: 'Lists resource collections for the account.\n\n#### Allowed for\n\n* Admins\n',
      operationId: 'ListResourceCollections',
      security: [{ oauth2: ['apps:read'] }],
    },
  })
  .post('/api/v2/resource_collections', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Resource Collections'],
      summary: 'Create Resource Collection',
      description:
        'Creates a resource collection from a provided `payload` object. The `payload` object is specified the same way as the content of a requirements.json file in a Zendesk app. See [Specifying Apps Requirements](/documentation/apps/app-developer-guide/apps_requirements/) in the Zendesk Apps framework docs.\n\nThe response includes a [job\nstatus](/api-reference/ticketing/ticket-management/job_statuses/) for creation of the specified resources.\n\n#### Allowed for\n\n* Admins\n',
      operationId: 'CreateResourceCollection',
      security: [{ oauth2: ['apps:write'] }],
    },
  })
  .get('/api/v2/resource_collections/:resource_collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveResourceCollectionParams,
    response: { 200: 'ResourceCollectionResponse' },
    detail: {
      tags: ['Resource Collections'],
      summary: 'Show Resource Collection',
      description:
        'Retrieves details for a specified resource collection.\n\n#### Allowed for\n\n* Admins\n',
      operationId: 'RetrieveResourceCollection',
      security: [{ oauth2: ['apps:read'] }],
    },
  })
  .put('/api/v2/resource_collections/:resource_collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateResourceCollectionParams,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Resource Collections'],
      summary: 'Update Resource Collection',
      description:
        'Updates a resource collection using a provided `payload` object. The `payload` object  is specified the same way as the content of a requirements.json file in a Zendesk app. See [Specifying Apps Requirements](/documentation/apps/app-developer-guide/apps_requirements/) in the Zendesk Apps framework docs.\n\nThe response includes a [job\nstatus](/api-reference/ticketing/ticket-management/job_statuses/) for the resource updates.\n\n#### Allowed for\n\n* Admins\n',
      operationId: 'UpdateResourceCollection',
      security: [{ oauth2: ['apps:write'] }],
    },
  })
  .delete('/api/v2/resource_collections/:resource_collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteResourceCollectionParams,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Resource Collections'],
      summary: 'Delete Resource Collection',
      description:
        "Deletes a specified resource collection.\n\nThe response includes a [job\nstatus](/api-reference/ticketing/ticket-management/job_statuses/) for deletion of the collection's resources.\n\n#### Allowed for\n\n* Admins\n",
      operationId: 'DeleteResourceCollection',
      security: [{ oauth2: ['apps:write'] }],
    },
  })
  .get('/api/v2/routing/agents/:user_id/instance_values', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListAgentAttributeValuesParams,
    response: { 200: 'SkillBasedRoutingAttributeValuesResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'List Agent Attribute Values',
      description:
        'Returns an attribute value.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
      operationId: 'ListAgentAttributeValues',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .post('/api/v2/routing/agents/:user_id/instance_values', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SetAgentAttributeValuesParams,
    body: ApiModel.SetAgentAttributeValuesBody,
    response: { 200: 'SkillBasedRoutingAttributeValuesWithoutPriorityResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'Set Agent Attribute Values',
      description:
        'Adds the specified attributes if no attributes exists, or replaces all existing attributes with the specified attributes.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
      operationId: 'SetAgentAttributeValues',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/routing/agents/instance_values', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListManyAgentsAttributeValuesQuery,
    response: {
      200: 'ManySkillBasedRoutingAttributeValuesResponse',
      400: 'SkillBasedRoutingAttributeValuesError',
    },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'List Attribute Values for Many Agents',
      description:
        "Accepts a comma-separated list of up to 100 agent ids and returns attribute values for each agent in the list.\n\n#### Allowed For\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n\n#### Pagination\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\nNote: `page[before]` and `page[after]` can't be used together in the same request.\n",
      operationId: 'ListManyAgentsAttributeValues',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .post('/api/v2/routing/agents/instance_values/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkSkillBasedRoutingAttributeValuesRequest',
    response: { 200: 'JobStatusResponse', 400: 'SkillBasedRoutingAttributeValuesError' },
    detail: {
      tags: ['Skill Based Routing', 'Job Statuses'],
      summary: 'Bulk Set Agent Attribute Values Jobs',
      description:
        'Adds, replaces or removes multiple attributes for up to 100 agents.\n\n#### Allowed For\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n\n#### Available Parameters\n\nThe request takes a data object with the following properties:\n| Name       | Type   | Required | Description                                                                                                                                                                                                                                       |\n| ---------- | ------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| action     | string | true     | The action to perform on the attribute values. One of the following: "upsert", "update", "delete"                                                                                                                                                 |\n| attributes | object | true     | The attribute values to update. See [Attribute Values](#attribute-values). `agent_skill_priority` is optional. If not provided, it keeps the current priority or defaults to `NORMAL` when adding new attribute values.                           |\n| items      | array  | true     | The list of agent ids                                                                                                                                                                                                                             |\n\nAction can be one of the following:\n  * upsert: Adds new attribute values to the agents\n  * update: Replaces all the current attribute values of the agents with the new values\n  * delete: Removes specified attribute values from the agents\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job\'s completion.\n',
      operationId: 'BulkSetAgentAttributeValuesJob',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/routing/attributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListAccountAttributesQuery,
    response: { 200: 'SkillBasedRoutingAttributesResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'List Account Attributes',
      description:
        'Returns a list of attributes for the account.\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| attribute_values | The attribute values available on the account\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
      operationId: 'ListAccountAttributes',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/routing/attributes', () => { throw new Error('Not implemented') }, {
    response: { 201: 'SkillBasedRoutingAttributeResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'Create Attribute',
      description:
        'Creates an attribute.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
      operationId: 'CreateAttribute',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/routing/attributes/:attribute_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowAttributeParams,
    response: { 200: 'SkillBasedRoutingAttributeResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'Show Attribute',
      description:
        'Returns an attribute.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
      operationId: 'ShowAttribute',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put('/api/v2/routing/attributes/:attribute_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateAttributeParams,
    response: { 200: 'SkillBasedRoutingAttributeResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'Update Attribute',
      description:
        'Updates an attribute.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
      operationId: 'UpdateAttribute',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/routing/attributes/:attribute_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteAttributeParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'Delete Attribute',
      description:
        'Deletes an attribute.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
      operationId: 'DeleteAttribute',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/routing/attributes/:attribute_id/values', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListAttributeValuesParams,
    response: { 200: 'SkillBasedRoutingAttributeValuesWithoutPriorityResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'List Attribute Values for an Attribute',
      description:
        'Returns a list of attribute values for a provided attribute.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
      operationId: 'ListAttributeValues',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/routing/attributes/:attribute_id/values', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateAttributeValueParams,
    response: { 201: 'SkillBasedRoutingAttributeValueResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'Create Attribute Value',
      description:
        'Creates an attribute value.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
      operationId: 'CreateAttributeValue',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowAttributeValueParams,
    response: { 200: 'SkillBasedRoutingAttributeValueResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'Show Attribute Value',
      description:
        'Returns an attribute value.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
      operationId: 'ShowAttributeValue',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put('/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateAttributeValuePutParams,
    response: { 200: 'SkillBasedRoutingAttributeValueResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'Update Attribute Value',
      description:
        'Updates the name and ticket conditions of a skill. When a ticket is created, the skill is applied to a ticket  if the ticket meets the specified condition or conditions. See the [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference/) for more information.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
      operationId: 'UpdateAttributeValuePut',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteAttributeValueParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Skill Based Routing'],
        summary: 'Delete Attribute Value',
        description:
          'Deletes an attribute value.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
        operationId: 'DeleteAttributeValue',
        security: [{ oauth2: ['tickets:write'] }],
      },
    },
  )
  .patch(
    '/api/v2/routing/attributes/:attribute_id/values/:attribute_value_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateAttributeValueParams,
      response: { 200: 'SkillBasedRoutingAttributeValueResponse' },
      detail: {
        tags: ['Skill Based Routing'],
        summary: 'Update Attribute Value',
        description:
          'Updates the name and ticket conditions of a skill. When a ticket is created, the skill is applied to a ticket  if the ticket meets the specified condition or conditions. See the [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference/) for more information.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
        operationId: 'UpdateAttributeValue',
        security: [{ oauth2: ['tickets:write'] }],
      },
    },
  )
  .get('/api/v2/routing/attributes/definitions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SkillBasedRoutingAttributeDefinitions' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'List Routing Attribute Definitions',
      description:
        'Returns the condition definitions that can be configured to apply attributes to a ticket.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
      operationId: 'ListRoutingAttributeDefinitions',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/routing/requirements/fulfilled', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTicketsFullfilledByUserQuery,
    response: { 200: 'SkillBasedRoutingTicketFulfilledResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'List Tickets Fulfilled by a User',
      description:
        "Returns a list of ticket ids that contain attributes matching the current user's attributes. Accepts a `ticket_ids` parameter for relevant tickets to check for matching attributes.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n",
      operationId: 'ListTicketsFullfilledByUser',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/routing/tickets/:ticket_id/instance_values', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketAttributeValuesParams,
    response: { 200: 'SkillBasedRoutingAttributeValuesResponse' },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'List Ticket Attribute Values',
      description:
        'Returns a list of attributes values for the ticket.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
      operationId: 'ListTicketAttributeValues',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/routing/tickets/:ticket_id/instance_values', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SetTicketAttributeValuesParams,
    body: 'SkillBasedRoutingAttributeValueIdsRequest',
    response: {
      200: 'SkillBasedRoutingAttributeValuesResponse',
      400: ApiModel.SetTicketAttributeValuesResponse400,
      403: ApiModel.SetTicketAttributeValuesResponse403,
      404: ApiModel.SetTicketAttributeValuesResponse404,
      422: ApiModel.SetTicketAttributeValuesResponse422,
    },
    detail: {
      tags: ['Skill Based Routing'],
      summary: 'Set Ticket Attribute Values',
      description:
        'Adds the specified attributes if no attributes exists, or replaces all existing attributes with the specified attributes.\n\nAttribute value ids that are valid UUIDs but unknown or deleted are ignored; a malformed id causes a 422 response.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n* Agents, when the account setting for editing ticket skills is enabled for all agents\n',
      operationId: 'SetTicketAttributeValues',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/satisfaction_ratings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListSatisfactionRatingsQuery,
    response: { 200: 'SatisfactionRatingsResponse' },
    detail: {
      tags: ['Satisfaction Ratings'],
      summary: 'List Satisfaction Ratings',
      description:
        'Returns all rating changes and states over the lifetime of a ticket, not just the ticket\'s final rating. For example, if a survey is offered to a user, the user rates it "bad", and later updates it to "good", the endpoint returns three separate entries for that ticket ("offered", "bad", and "good"). To filter tickets by their current, final rating, use the [Search API](/api-reference/ticketing/ticket-management/search/) instead.\n\n#### Allowed For\n* Admins\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Filters\n\n| Parameter  | Value\n| ---------- | -----\n| score      | offered, unoffered, received, received\\_with\\_comment, received\\_without\\_comment,<br/>good, good\\_with\\_comment, good\\_without\\_comment,<br/>bad, bad\\_with\\_comment, bad\\_without\\_comment\n| start_time | Time of the oldest satisfaction rating, as a [Unix epoch time](https://www.epochconverter.com/)\n| end_time   | Time of the most recent satisfaction rating, as a [Unix epoch time](https://www.epochconverter.com/)\n\nIf you specify an unqualified score such as `good`, the results include all the records with and without comments.\n\nExamples:\n\n* `/api/v2/satisfaction_ratings?score=bad`\n* `/api/v2/satisfaction_ratings?score=bad&start_time=1498151194`\n* `/api/v2/satisfaction_ratings?start_time=1340384793&end_time=1371920793`\n',
      operationId: 'ListSatisfactionRatings',
      security: [{ oauth2: ['satisfaction_ratings:read'] }],
    },
  })
  .get('/api/v2/satisfaction_ratings/:satisfaction_rating_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowSatisfactionRatingParams,
    response: { 200: 'SatisfactionRatingResponse' },
    detail: {
      tags: ['Satisfaction Ratings'],
      summary: 'Show Satisfaction Rating',
      description:
        'Returns a specific satisfaction rating. You can get the id from\nthe [List Satisfaction Ratings](#list-satisfaction-ratings) endpoint.\n\n#### Allowed For\n\n * Admins\n',
      operationId: 'ShowSatisfactionRating',
      security: [{ oauth2: ['satisfaction_ratings:read'] }],
    },
  })
  .get('/api/v2/satisfaction_ratings/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SatisfactionRatingsCountResponse' },
    detail: {
      tags: ['Satisfaction Ratings'],
      summary: 'Count Satisfaction Ratings',
      description:
        'Returns an approximate count of satisfaction ratings in the account. If the count exceeds 100,000, the count will return a cached result. This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Admins',
      operationId: 'CountSatisfactionRatings',
      security: [{ oauth2: ['satisfaction_ratings:read'] }],
    },
  })
  .get('/api/v2/satisfaction_reasons', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SatisfactionReasonsResponse' },
    detail: {
      tags: ['Satisfaction Reasons'],
      summary: 'List Reasons for Satisfaction Rating',
      description: 'List all reasons for an account\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListSatisfactionRatingReasons',
      security: [{ oauth2: ['satisfaction_ratings:read'] }],
    },
  })
  .get('/api/v2/satisfaction_reasons/:satisfaction_reason_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowSatisfactionRatingsParams,
    response: { 200: 'SatisfactionReasonResponse' },
    detail: {
      tags: ['Satisfaction Reasons'],
      summary: 'Show Reason for Satisfaction Rating',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'ShowSatisfactionRatings',
      security: [{ oauth2: ['satisfaction_ratings:read'] }],
    },
  })
  .get('/api/v2/saved_searches', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SavedSearchesResponse' },
    detail: {
      tags: ['Saved Searches'],
      summary: 'List Saved Searches',
      description:
        'Returns all saved searches for the requesting agent.\n\n#### Allowed For\n- Agents',
      operationId: 'ListSavedSearches',
    },
  })
  .post('/api/v2/saved_searches', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SavedSearchInput',
    response: {
      201: 'SavedSearchResponse',
      409: 'SavedSearchError',
      422: 'SavedSearchValidationError',
    },
    detail: {
      tags: ['Saved Searches'],
      summary: 'Create Saved Search',
      description:
        'Creates a saved search for the requesting agent. An agent can have at most 20 saved searches,\nand names must be unique per agent.\n\n#### Allowed For\n- Agents',
      operationId: 'CreateSavedSearch',
    },
  })
  .put('/api/v2/saved_searches/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateSavedSearchParams,
    body: 'SavedSearchInput',
    response: {
      200: 'SavedSearchResponse',
      404: 'SavedSearchError',
      409: 'SavedSearchError',
      422: 'SavedSearchValidationError',
    },
    detail: {
      tags: ['Saved Searches'],
      summary: 'Update Saved Search',
      description:
        'Updates the name, type, and query of the saved search with the specified id for the requesting\nagent. Names must remain unique per agent.\n\n#### Allowed For\n- Agents (own saved searches only)',
      operationId: 'UpdateSavedSearch',
    },
  })
  .delete('/api/v2/saved_searches/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteSavedSearchParams,
    response: {
      204: t.Void(),
      400: 'SavedSearchError',
      404: 'SavedSearchError',
      409: 'SavedSearchError',
    },
    detail: {
      tags: ['Saved Searches'],
      summary: 'Delete Saved Search',
      description:
        'Deletes the saved search with the specified id for the requesting agent.\n\n#### Allowed For\n- Agents (own saved searches only)',
      operationId: 'DeleteSavedSearch',
    },
  })
  .get('/api/v2/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListSearchResultsQuery,
    response: { 200: 'SearchResponse' },
    detail: {
      tags: ['Search'],
      summary: 'List Search Results',
      description:
        'Returns the search results. See [Query syntax](#query-syntax) for details on the `query` parameter.\n\nUse the ampersand character (&) to append the `sort_by` or `sort_order` parameters to the URL.\n\nFor examples, see [Searching with Zendesk API](/documentation/ticketing/using-the-zendesk-api/searching-with-the-zendesk-api).\n\nThis endpoint has its own rate limit. The rate limit counts towards the global API rate limit. See [Limits](#limits).\n\n#### Allowed For\n\n* Agents\n\n#### Pagination\n\n* Offset pagination only\n\nOffset pagination may result in duplicate results when paging. You can also use the\n[Export Search Results](/api-reference/ticketing/ticket-management/search/#export-search-results) endpoint, which\nuses cursor-based pagination and doesn\'t return duplicate results. See\n[Using cursor pagination](/api-reference/introduction/pagination/#using-cursor-pagination) for more information.\n\n\n#### Errors JSON Format\n\nErrors are represented as JSON objects which have the following keys:\n\n| Name                  | Type                 | Comment\n| --------------------- | ---------------------| --------------------\n| error                 | string               | The type of error. Examples: "unavailable", "invalid"\n| description           | string               |\n\n##### Example Error\n```js\n{\n  "error": "unavailable",\n  "description": "Sorry, we could not complete your search query. Please try again in a moment."\n}\n```\n',
      operationId: 'ListSearchResults',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/search/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.CountSearchResultsQuery,
    response: { 200: 'SearchCountResponse' },
    detail: {
      tags: ['Search'],
      summary: 'Show Results Count',
      description:
        'Returns the number of items matching the query rather than the items. The search string works the same as a regular search.\n\n#### Allowed For\n\n- Agents\n',
      operationId: 'CountSearchResults',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/search/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ExportSearchResultsQuery,
    response: { 200: 'SearchExportResponse' },
    detail: {
      tags: ['Search'],
      summary: 'Export Search Results',
      description:
        "Exports a set of results. See [Query syntax](#query-syntax) for the syntax of the `query` parameter.\n\nUse this endpoint for search queries that will return more than 1000 results. The result set is ordered only by the `created_at` attribute.\n\nThe search only returns results of a single object type. The following object types are supported: ticket, organization, user, or group.\n\nYou must specify the type in the `filter[type]` parameter. Searches with type in the query string will result in an error.\n\n#### Allowed For\n\n- Agents\n\n#### Pagination\n\n- Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 1000 records per page. The number of results shown in a page is determined by the `page[size]` parameter.\n\n**Note**: You may experience a speed reduction or a timeout if you request 1000 results per page and you have many archived tickets in the results. Try reducing the number of results per page. We recommend 100 results per page.\n\nThe cursor specified by the `after_cursor` property in a response expires after one hour.\n\nFor more information on cursor-based pagination, see the following articles:\n\n- [Comparing cursor pagination and offset pagination](/documentation/developer-tools/pagination/comparing-cursor-pagination-and-offset-pagination)\n- [Paginating through lists using cursor pagination](/documentation/developer-tools/pagination/paginating-through-lists-using-cursor-pagination)\n\n#### Export Search Results Limits\n\nThis API endpoint is rate-limited to 100 requests per minute per account. The limit also counts towards the global API rate limit.\n\n#### Response Format\n\n| Name                  | Type                 | Comment\n| --------------------- | ---------------------| --------------------\n| links[next]           | string               | URL to the next page of results\n| meta[has_more]        | string               | Boolean indicating if there are more results\n| meta[after_cursor]    | string               | Cursor object returned from the Search Service\n| results               | array                | May consist of tickets, users, groups, or organizations, as specified by the `filter[type]` parameter\n\nThe response is similar to the response of `GET /api/v2/search?`, with a few changes:\n\n* `links` - Has the following nested properties: `prev` and `next`. These replace the `next_page` and `prev_page` links. The `prev` property is always null because backward pagination is not supported. The `next` property may include an auto-generated link to the next page of results.\n* `meta` - Has the following nested properties: `has_more` and `after_cursor`. The `has_more` property indicates whether the next page has more results. The `after_cursor` property is the cursor used to paginate to the next page. It expires after one hour.\n\nThere's no `count` property.\n",
      operationId: 'ExportSearchResults',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/security_settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowSecuritySettingsQuery,
    response: { 200: 'SecuritySettingsResponse' },
    detail: {
      tags: ['Security Settings'],
      summary: 'Show Security Settings',
      description: '#### Allowed For\n* Admins\n',
      operationId: 'ShowSecuritySettings',
      security: [{ oauth2: ['security:read'] }],
    },
  })
  .get('/api/v2/sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListSessionsQuery,
    response: { 200: 'SessionsResponse' },
    detail: {
      tags: ['Sessions'],
      summary: 'List Sessions',
      description:
        "If authenticated as an admin, returns all the account's sessions. If authenticated as an agent or end user, returns only the sessions of the user making the request.\n\n#### Pagination\n\n- Cursor pagination only\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Admins, Agents, End users\n",
      operationId: 'ListSessions',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/sharing_agreements', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SharingAgreementsResponse' },
    detail: {
      tags: ['Sharing Agreements'],
      summary: 'List Sharing Agreements',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'ListSharingAgreements',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/sharing_agreements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SharingAgreementCreateRequest',
    response: { 201: 'SharingAgreementResponse' },
    detail: {
      tags: ['Sharing Agreements'],
      summary: 'Create Sharing Agreement',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'CreateSharingAgreement',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/sharing_agreements/:sharing_agreement_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowSharingAgreementParams,
    response: { 200: 'SharingAgreementResponse' },
    detail: {
      tags: ['Sharing Agreements'],
      summary: 'Show a Sharing Agreement',
      description:
        'Returns a sharing agreement for your account.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowSharingAgreement',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put('/api/v2/sharing_agreements/:sharing_agreement_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateSharingAgreementParams,
    body: 'SharingAgreementUpdateRequest',
    response: { 200: 'SharingAgreementResponse' },
    detail: {
      tags: ['Sharing Agreements'],
      summary: 'Update a Sharing Agreement',
      description:
        'Returns an updated sharing agreement. Only `status` is allowed to be updated.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateSharingAgreement',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/sharing_agreements/:sharing_agreement_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteSharingAgreementParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Sharing Agreements'],
      summary: 'Delete a Sharing Agreement',
      description: 'Deletes a sharing agreement.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'DeleteSharingAgreement',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/skips', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListSkipsQuery,
    response: { 200: 'TicketSkipsResponse' },
    detail: {
      tags: ['Ticket Skips'],
      summary: 'List All Skips',
      description:
        'Lists all skips. Archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in\nthe Support Help Center.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n* Agents with "View only" or higher reports permissions in Support.\n  These permissions are distinct from Explore permissions.\n* Agents retrieving their own skips\n',
      operationId: 'ListSkips',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/skips', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.RecordNewSkipQuery,
    body: 'TicketSkipCreateInput',
    response: { 201: 'TicketSkipCreation' },
    detail: {
      tags: ['Ticket Skips'],
      summary: 'Record a New Skip for the Current User',
      description:
        'Record a new ticket skip for the current user.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'RecordNewSkip',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/slas/policies', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SLAPoliciesResponse' },
    detail: {
      tags: ['SLA Policies'],
      summary: 'List SLA Policies',
      description:
        '#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListSLAPolicies',
      security: [{ oauth2: ['sla_policies:read'] }],
    },
  })
  .post('/api/v2/slas/policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SLAPolicyRequest',
    response: { 201: 'SLAPolicyResponse' },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Create SLA Policy',
      description:
        '#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateSLAPolicy',
      security: [{ oauth2: ['sla_policies:write'] }],
    },
  })
  .get('/api/v2/slas/policies/:sla_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowSLAPolicyParams,
    response: { 200: 'SLAPolicyResponse' },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Show SLA Policy',
      description:
        '#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ShowSLAPolicy',
      security: [{ oauth2: ['sla_policies:read'] }],
    },
  })
  .put('/api/v2/slas/policies/:sla_policy_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateSLAPolicyParams,
    body: 'SLAPolicyUpdateRequest',
    response: { 200: 'SLAPolicyResponse' },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Update SLA Policy',
      description:
        'Updates the specified policy.\n\n#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateSLAPolicy',
      security: [{ oauth2: ['sla_policies:write'] }],
    },
  })
  .delete('/api/v2/slas/policies/:sla_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteSLAPolicyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Delete SLA Policy',
      description:
        '#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'DeleteSLAPolicy',
      security: [{ oauth2: ['sla_policies:write'] }],
    },
  })
  .get('/api/v2/slas/policies/definitions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SLAPolicyFilterDefinitionResponse' },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Retrieve Supported Filter Definition Items',
      description:
        '#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'RetrieveSLAPolicyFilterDefinitionItems',
      security: [{ oauth2: ['sla_policies:read'] }],
    },
  })
  .put('/api/v2/slas/policies/reorder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SLAPoliciesReorderRequest',
    response: { 200: ApiModel.ReorderSLAPoliciesResponse200 },
    detail: {
      tags: ['SLA Policies'],
      summary: 'Reorder SLA Policies',
      description:
        'Reorders the SLA policies. The new order is set in a `sla_policy_ids` array in the JSON request body.\n\n#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ReorderSLAPolicies',
      security: [{ oauth2: ['sla_policies:write'] }],
    },
  })
  .get('/api/v2/suspended_tickets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListSuspendedTicketsQuery,
    response: { 200: 'SuspendedTicketsResponse' },
    detail: {
      tags: ['Suspended Tickets'],
      summary: 'List Suspended Tickets',
      description:
        '#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n\n#### Sorting\n\nYou can sort the tickets with the `sort_by` and `sort_order` query string parameters.\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
      operationId: 'ListSuspendedTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/suspended_tickets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowSuspendedTicketsParams,
    response: { 200: 'SuspendedTicketResponse' },
    detail: {
      tags: ['Suspended Tickets'],
      summary: 'Show Suspended Ticket',
      description:
        '#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
      operationId: 'ShowSuspendedTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .delete('/api/v2/suspended_tickets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteSuspendedTicketParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Suspended Tickets'],
      summary: 'Delete Suspended Ticket',
      description: '#### Allowed For\n\n* Unrestricted agents\n',
      operationId: 'DeleteSuspendedTicket',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .put('/api/v2/suspended_tickets/:id/recover', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RecoverSuspendedTicketParams,
    response: { 200: 'RecoverSuspendedTicketResponse', 422: t.Void() },
    detail: {
      tags: ['Suspended Tickets'],
      summary: 'Recover Suspended Ticket',
      description:
        '**Note**: During recovery, the API sets the requester to the authenticated agent who called the API, not the original requester. This prevents the ticket from being re-suspended after recovery. To preserve the original requester, use the [Recover Multiple Suspended Tickets](#recover-multiple-suspended-tickets) endpoint with the single ticket.\n\nThis endpoint does not queue an asynchronous job that can be tracked from [Job Statuses](/api-reference/ticketing/ticket-management/job_statuses/). Instead, it processes the request with a synchronous response.\n   - If the recovery is successful, it returns a 200 with the restored ticket as a `ticket` object in the response.\n   - If the recovery fails, it returns a 422 with no response body.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
      operationId: 'RecoverSuspendedTicket',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .post('/api/v2/suspended_tickets/attachments', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SuspendedTicketsAttachmentsResponse' },
    detail: {
      tags: ['Suspended Tickets'],
      summary: 'Suspended Ticket Attachments',
      description:
        'Makes copies of any attachments on a suspended ticket and returns them as [attachment tokens](/api-reference/ticketing/tickets/ticket-attachments/). If the  ticket is manually recovered, you can include the attachment tokens on the new ticket.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
      operationId: 'SuspendedTicketsAttachments',
    },
  })
  .put('/api/v2/suspended_tickets/bulk_recover', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.BulkRecoverSuspendedTicketsQuery,
    body: ApiModel.BulkRecoverSuspendedTicketsBody,
    response: { 200: 'JobStatusResponse', 422: ApiModel.BulkRecoverSuspendedTicketsResponse422 },
    detail: {
      tags: ['Suspended Tickets'],
      summary: 'Bulk Recover Suspended Tickets',
      description:
        'Enqueues a bulk job to recover multiple suspended tickets. Returns a job status that can be tracked via the Job Statuses API.\n\nUnlike the [Recover Multiple Suspended Tickets](#recover-multiple-suspended-tickets) endpoint which processes tickets synchronously, this endpoint queues an asynchronous job for processing large batches.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
      operationId: 'BulkRecoverSuspendedTickets',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/suspended_tickets/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DeleteSuspendedTicketsQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Suspended Tickets'],
      summary: 'Delete Multiple Suspended Tickets',
      description:
        'Accepts up to 100 ids (the auto-generated id, not the ticket id.)\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
      operationId: 'DeleteSuspendedTickets',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .post('/api/v2/suspended_tickets/export', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SuspendedTicketsExportResponse' },
    detail: {
      tags: ['Suspended Tickets'],
      summary: 'Export Suspended Tickets',
      description:
        'Exports a list of suspended tickets for the Zendesk Support instance. To export the list, the endpoint enqueues a job to create a CSV file with the data. When done, Zendesk sends the requester an email containing a link to the CSV file. In the CSV, tickets are sorted by the update timestamp in ascending order.\n\n #### Allowed For\n\n * Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n * Unrestricted agents on all other plans\n\n #### Rate limits\n\n Limited to one request per minute and up to one million records in return. The rate-limiting mechanism behaves identically to the one described in [Usage limits](/api-reference/ticketing/account-configuration/usage_limits/#monitoring-your-request-activity).\n We recommend using the `Retry-After` header value as described in [Catching errors caused by rate limiting](/documentation/ticketing/using-the-zendesk-api/best-practices-for-avoiding-rate-limiting#catch).\n',
      operationId: 'ExportSuspendedTickets',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .put('/api/v2/suspended_tickets/recover_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.RecoverSuspendedTicketsQuery,
    response: { 200: 'RecoverSuspendedTicketsResponse' },
    detail: {
      tags: ['Suspended Tickets'],
      summary: 'Recover Multiple Suspended Tickets',
      description:
        'Accepts up to 100 ids (the auto-generated id, not the ticket id.) Note that suspended tickets that fail to be recovered are still included in the response.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
      operationId: 'RecoverSuspendedTickets',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTagsQuery,
    response: { 200: 'TagsResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'List Tags',
      description:
        'Lists up to the 20,000 most popular tags in the last 60 days, in decreasing popularity.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListTags',
    },
  })
  .get('/api/v2/tags/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TagCountResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Count Tags',
      description:
        'Returns an approximate count of tags. If the count exceeds 100,000, it\nis updated every 24 hours.\n\nThe `refreshed_at` property of the `count` object is a timestamp that indicates when\nthe count was last updated.\n\n**Note**: When the count exceeds 100,000, the `refreshed_at` property in the `count` object may\noccasionally be null. This indicates that the count is being\nupdated in the background and the `value` property in the `count` object is limited to\n100,000 until the update is complete.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'CountTags',
    },
  })
  .get('/api/v2/target_failures', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TargetFailuresResponse' },
    detail: {
      tags: ['Target Failures'],
      summary: 'List Target Failures',
      description:
        'Returns the 25 most recent target failures, per target.\n\n#### Stability\n\n* Development\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListTargetFailures',
      security: [{ oauth2: ['targets:read'] }],
    },
  })
  .get('/api/v2/target_failures/:target_failure_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTargetFailureParams,
    response: { 200: 'TargetFailureResponse' },
    detail: {
      tags: ['Target Failures'],
      summary: 'Show Target Failure',
      description: '#### Stability\n\n* Development\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ShowTargetFailure',
      security: [{ oauth2: ['targets:read'] }],
    },
  })
  .get('/api/v2/targets', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TargetsResponse' },
    detail: {
      tags: ['Targets'],
      summary: 'List Targets',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'ListTargets',
      security: [{ oauth2: ['targets:read'] }],
    },
  })
  .post('/api/v2/targets', () => { throw new Error('Not implemented') }, {
    response: { 201: 'TargetResponse' },
    detail: {
      tags: ['Targets'],
      summary: 'Create Target',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'CreateTarget',
      security: [{ oauth2: ['targets:write'] }],
    },
  })
  .get('/api/v2/targets/:target_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTargetParams,
    response: { 200: 'TargetResponse' },
    detail: {
      tags: ['Targets'],
      summary: 'Show Target',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'ShowTarget',
      security: [{ oauth2: ['targets:read'] }],
    },
  })
  .put('/api/v2/targets/:target_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateTargetParams,
    response: { 200: 'TargetResponse' },
    detail: {
      tags: ['Targets'],
      summary: 'Update Target',
      description: '#### Allowed For\n* Admins\n',
      operationId: 'UpdateTarget',
      security: [{ oauth2: ['targets:write'] }],
    },
  })
  .delete('/api/v2/targets/:target_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTargetParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Targets'],
      summary: 'Delete Target',
      description: '#### Allowed For\n* Admins\n',
      operationId: 'DeleteTarget',
      security: [{ oauth2: ['targets:write'] }],
    },
  })
  .get('/api/v2/task_list_templates', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TaskListTemplatesResponse' },
    detail: {
      tags: ['Task List Templates'],
      summary: 'List Task List Templates',
      description:
        "Lists all task list templates. The template's tasks aren't included in the response.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'ListTaskListTemplates',
      security: [{ oauth2: ['read'] }],
    },
  })
  .post('/api/v2/task_list_templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TaskListTemplateCreateRequest',
    response: { 201: 'TaskListTemplateResponse' },
    detail: {
      tags: ['Task List Templates'],
      summary: 'Create Task List Template',
      description: 'Creates a task list template.\n\n#### Allowed For\n\n* Admins',
      operationId: 'CreateTaskListTemplate',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/task_list_templates/:task_list_template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTaskListTemplateParams,
    response: { 200: 'TaskListTemplateResponse' },
    detail: {
      tags: ['Task List Templates'],
      summary: 'Show Task List Template',
      description:
        "Returns the task list template with the specified id. The template's tasks aren't included in the response.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'ShowTaskListTemplate',
      security: [{ oauth2: ['read'] }],
    },
  })
  .put('/api/v2/task_list_templates/:task_list_template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateTaskListTemplateParams,
    body: 'TaskListTemplateUpdateRequest',
    response: { 200: 'TaskListTemplateResponse' },
    detail: {
      tags: ['Task List Templates'],
      summary: 'Update Task List Template',
      description:
        "Creates, modifies, or deletes tasks in a task list template. Only the tasks included in the `task_list_template` object in the request are updated. Tasks that aren't specified in the request are unchanged.\n\n#### Allowed For\n\n* Admins",
      operationId: 'UpdateTaskListTemplate',
      security: [{ oauth2: ['write'] }],
    },
  })
  .delete('/api/v2/task_list_templates/:task_list_template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTaskListTemplateParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Task List Templates'],
      summary: 'Delete Task List Template',
      description:
        'Deletes a task list template with the specified id.\n\n#### Allowed For\n\n* Admins',
      operationId: 'DeleteTaskListTemplate',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/task_list_templates/:task_list_template_id/tasks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetTasksByTaskListTemplateIdParams,
    response: { 200: 'TasksByTaskListTemplateIdResponse' },
    detail: {
      tags: ['Task List Templates'],
      summary: 'Get Tasks by Task List Template Id',
      description:
        'Returns the tasks for the specified task list template.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'GetTasksByTaskListTemplateId',
    },
  })
  .get('/api/v2/task_lists/:task_list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTaskListInstanceParams,
    response: { 200: 'TaskListInstanceResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'Show Task List',
      description:
        'Returns the task list with the specified id. The response includes `is_completed`, which indicates whether all task items in the list have been completed. Works for both template-based and custom task lists.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowTaskListInstance',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put('/api/v2/task_lists/:task_list_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateCustomTaskListParams,
    body: 'TaskListInstanceUpdateRequest',
    response: { 200: 'TaskListInstanceResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'Update Custom Task List',
      description:
        'Updates the name or description of a custom task list. Only custom task lists (those without a template) can be updated.\n\n#### Allowed For\n\n* Agents',
      operationId: 'UpdateCustomTaskList',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/task_lists/:task_list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTaskListParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Task Lists'],
      summary: 'Delete Task List',
      description: 'Deletes the task list with the specified id.\n\n#### Allowed For\n\n* Agents',
      operationId: 'DeleteTaskList',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/task_lists/:task_list_id/task_items', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTaskItemsParams,
    response: { 200: 'TaskItemInstancesResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'List Task Items',
      description:
        'Returns all task items for the specified task list. Works for both template-based and custom task lists. Each item includes an `is_custom` field indicating whether it was added directly to the task list or inherited from a template.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListTaskItems',
    },
  })
  .post('/api/v2/task_lists/:task_list_id/task_items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateCustomTaskItemParams,
    body: 'TaskItemCreateRequest',
    response: { 201: 'TaskItemInstanceResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'Create Custom Task Item',
      description:
        'Adds a task item to the specified custom task list. The task list must be a custom task list (not created from a template). Creating a task item increments `task_count` on the parent task list.\n\n`name` is required. `description` is optional.\n\n#### Allowed For\n\n* Agents',
      operationId: 'CreateCustomTaskItem',
    },
  })
  .get('/api/v2/task_lists/:task_list_id/task_items/:task_item_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTaskItemParams,
    response: { 200: 'TaskItemInstanceResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'Show Task Item',
      description:
        'Returns the task item with the specified id. Works for both template-based and custom task items.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowTaskItem',
    },
  })
  .put('/api/v2/task_lists/:task_list_id/task_items/:task_item_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateTaskItemParams,
    body: 'TaskItemUpdateRequest',
    response: { 200: 'TaskItemInstanceResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'Update Task Item',
      description:
        'Updates a task item. Available fields depend on the item type:\n\n**Any task item:** Use `completed` to mark the item complete (`true`) or incomplete (`false`). This is reflected as `is_completed` in the response. Completing all task items in a task list automatically marks the task list as completed.\n\n**Custom task items only:** Also supports updating `name` and `description`. Template-based task items cannot be renamed.\n\n#### Allowed For\n\n* Agents',
      operationId: 'UpdateTaskItem',
    },
  })
  .delete('/api/v2/task_lists/:task_list_id/task_items/:task_item_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteCustomTaskItemParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Task Lists'],
      summary: 'Delete Custom Task Item',
      description:
        'Deletes the specified custom task item from its task list. Only custom task items (those not inherited from a template) can be deleted. Deleting a task item decrements `task_count` on the parent task list.\n\n#### Allowed For\n\n* Agents',
      operationId: 'DeleteCustomTaskItem',
    },
  })
  .get('/api/v2/ticket_audits', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTicketAuditsQuery,
    response: { 200: 'TicketAuditsResponse' },
    detail: {
      tags: ['Ticket Audits'],
      summary: 'List All Ticket Audits',
      description:
        'Returns ticket audits. Archived tickets are not included in the response. Use the [List Audits for a Ticket](#list-audits-for-a-ticket) endpoint to\nretrieve audit records for an archived ticket. To learn more about archived tickets, see [About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050).\n\nThis endpoint should not be used for capturing change data. When continually chasing the tail of a cursor, some records will be skipped. For this use case, use the [Incremental Ticket Event Export API](/api-reference/ticketing/ticket-management/incremental_exports/#incremental-ticket-event-export).\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListTicketAudits',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/ticket_content_pins', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTicketContentPinsQuery,
    response: { 200: ApiModel.ListTicketContentPinsResponse200 },
    detail: {
      tags: ['Ticket Content Pins'],
      summary: 'List Ticket Content Pins',
      description:
        'Lists the content pins for a specific ticket. Content pins are used to pin related content such as articles to a ticket for quick access. This endpoint returns the content pins associated with the specified ticket id.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListTicketContentPins',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/ticket_content_pins', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.CreateTicketContentPinBody,
    response: {
      201: ApiModel.CreateTicketContentPinResponse201,
      400: ApiModel.CreateTicketContentPinResponse400,
      409: ApiModel.CreateTicketContentPinResponse409,
      422: ApiModel.CreateTicketContentPinResponse422,
    },
    detail: {
      tags: ['Ticket Content Pins'],
      summary: 'Create Ticket Content Pin',
      description:
        'Creates a new content pin for a specific ticket. Content pins allow you to link to articles, community posts, or external content for easy reference.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'CreateTicketContentPin',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/ticket_content_pins/:content_pin_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTicketContentPinParams,
    response: {
      200: ApiModel.DeleteTicketContentPinResponse200,
      404: ApiModel.DeleteTicketContentPinResponse404,
    },
    detail: {
      tags: ['Ticket Content Pins'],
      summary: 'Delete Content Pin from Ticket',
      description:
        'Deletes a specific content pin from a ticket.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'DeleteTicketContentPin',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/ticket_fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTicketFieldsQuery,
    response: { 200: 'TicketFieldsResponse' },
    detail: {
      tags: ['Ticket Fields'],
      summary: 'List Ticket Fields',
      description:
        'Returns a list of all system and custom ticket fields in your account.\n\nFor end users, only the ticket fields with visible_in_portal set to true are returned.\n\nCursor pagination returns a maximum of 100 records per page and fields are returned in the order specified by their id.\n\nIf the results are not paginated, every field is returned in the response and fields are returned in the order specified by the position.\n\nYou can adjust the position of ticket fields by:\n\n- Using the [Update Ticket Field](/api-reference/ticketing/tickets/ticket_fields/#update-ticket-field) endpoint\n- Using the [Reorder Ticket Fields](/api-reference/ticketing/tickets/ticket_fields/#reorder-ticket-fields) endpoint\n- Ticket Fields page in the Admin Center (**Admin Center** > **Manage** > **Ticket** > **Fields** > **Actions** > **Edit order**)\n\nThese adjustments determine the order in which fields are displayed in various locations. For accounts without access to multiple ticket forms, the order will also be used to display field values within tickets. However, for accounts with access to multiple ticket forms, the field order on the ticket page is defined within each form.\n\nConsider caching this resource to use with the [Tickets](/api-reference/ticketing/tickets/tickets/#json-format) API.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- No pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| users            | The user or users that created the ticket field\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'ListTicketFields',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .post('/api/v2/ticket_fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TicketFieldRequest',
    response: { 201: 'TicketFieldResponse' },
    detail: {
      tags: ['Ticket Fields'],
      summary: 'Create Ticket Field',
      description:
        'Creates any of the following custom field types:\n\n| Custom field type | Description                                                                                                                                                     |\n|-------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| text              | Default custom field type when `type` is not specified                                                                                                          |\n| textarea          | For multi-line text                                                                                                                                             |\n| checkbox          | To capture a boolean value. Allowed values are true or false. Optionally, you can specify a tag to be added to the ticket when the value is true.               |\n| date              | Example: 2021-04-16                                                                                                                                             |\n| integer           | String composed of numbers. May contain an optional decimal point                                                                                               |\n| decimal           | For numbers containing decimals                                                                                                                                 |\n| regexp            | Matches the Regex pattern found in the custom field settings                                                                                                    |\n| partialcreditcard | A credit card number. Only the last 4 digits are retained                                                                                                       |\n| multiselect       | Enables users to choose multiple options from a dropdown menu. It contains one or more tag values belonging to the field\'s options.                             |\n| tagger            | Single-select dropdown menu. It contains one or more tag values belonging to the field\'s options. Example: ( {"id": 21938362, "value": ["hd_3000", "hd_5555"]}) |\n| lookup            | A field to create a relationship (see [lookup relationships](/api-reference/ticketing/lookup_relationships/lookup_relationships/)) to another object such as a user, ticket, or organization |\n| multi_lookup      | A field to create a relationship to multiple records of the same object type. See [About multi-lookup relationship fields](/api-reference/ticketing/lookup_relationships/lookup_relationships/#about-multi-lookup-relationship-fields) |\n\n**Note**: Tags can\'t be re-used across custom ticket fields. For example, if you configure a tag for a checkbox field, you can\'t use that tag value for a dropdown (tagger) field option. The use of tags isn\'t validated and can prevent editing in the future.\n\nSee [About custom field types](https://support.zendesk.com/hc/en-us/articles/4408838961562) in the Zendesk Help Center.\n\n#### Allowed For\n\n* Admins\n\n#### Field limits\n\nWe recommend the following best practices for ticket fields limits. Creating more than these amounts can affect performance.\n\n* 400 ticket fields per account if your account doesn\'t have ticket forms\n* 400 ticket fields per ticket form if your account has ticket forms\n\nThe following field types have their own limits, enforced on creation:\n\n* Two `multi_lookup` fields per account. See [Creating multi-lookup relationship fields](/api-reference/ticketing/lookup_relationships/lookup_relationships/#creating-multi-lookup-relationship-fields)\n',
      operationId: 'CreateTicketField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/ticket_fields/:ticket_field_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTicketfieldParams,
    query: ApiModel.ShowTicketfieldQuery,
    response: { 200: 'TicketFieldResponse' },
    detail: {
      tags: ['Ticket Fields'],
      summary: 'Show Ticket Field',
      description:
        '#### Allowed for\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| users            | The user or users that created the ticket field\n',
      operationId: 'ShowTicketfield',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .put('/api/v2/ticket_fields/:ticket_field_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateTicketFieldParams,
    query: ApiModel.UpdateTicketFieldQuery,
    body: 'TicketFieldUpdateRequest',
    response: { 200: 'TicketFieldResponse' },
    detail: {
      tags: ['Ticket Fields'],
      summary: 'Update Ticket Field',
      description:
        '#### Updating drop-down field options\n\nYou can also use the update endpoint to add, update, or remove options in a drop-down custom field. Updating field options for multi-select fields works exactly the same as drop-down field options.\n\n**Important**: Unless you want to remove some options, you must specify all existing options in any update request. Omitting an option removes it from the drop-down field, which removes its values from any tickets or macros.\n\nUse the `custom_field_options` attribute to update the options. The attribute consists of an array of option objects, with each object consisting of a `name`, `value` and `allow_solving` property. The properties correspond to the "Title", "Tag" and "Required to solve" boxes in the admin interface. Example request body:\n\n```json\n{"ticket_field": {\n    "custom_field_options": [\n      {"name": "Apple Pie", "value": "apple", "allow_solving": true},\n      {"name": "Pecan Pie", "value": "pecan", "allow_solving": false}\n    ]\n  }\n}\n```\n\n#### Example Request\n\n```bash\ncurl https://{subdomain}.zendesk.com/api/v2/ticket_fields/{id} \\\n  -d \'{"ticket_field": {"custom_field_options": [{"name": "Apple Pie", "value": "apple", "allow_solving": true}, {"name": "Pecan Pie", "value": "pecan", "allow_solving": false}]}}\' \\\n  -H "Content-Type: application/json" -X PUT \\\n  -v -H "Authorization: Bearer {access_token}"\n```\n\n#### Example Response\n\n```http\nStatus: 200 OK\n\n{\n  "ticket_field": {\n    "id":21938362,\n    "type":"tagger",\n    "title":"Pies",\n    ...\n    "custom_field_options": [\n      {\n        "id":21029772,\n        "name":"Apple Pie",\n        "raw_name":"Apple Pie",\n        "value":"apple",\n        "default":false,\n        "allow_solving":true\n      },\n      ...\n    ]\n  }\n}\n```\n\n#### Allowed for\n\n* Admins\n',
      operationId: 'UpdateTicketField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .delete('/api/v2/ticket_fields/:ticket_field_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTicketFieldParams,
    query: ApiModel.DeleteTicketFieldQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Ticket Fields'],
      summary: 'Delete Ticket Field',
      description: '#### Allowed for\n\n* Admins\n',
      operationId: 'DeleteTicketField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/ticket_fields/:ticket_field_id/options', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketFieldOptionsParams,
    response: { 200: 'CustomFieldOptionsResponse' },
    detail: {
      tags: ['Ticket Fields'],
      summary: 'List Ticket Field Options',
      description:
        'Returns a list of custom ticket field options for the given drop-down ticket field.\n\n#### Allowed For\n\n* Agents\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
      operationId: 'ListTicketFieldOptions',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .post('/api/v2/ticket_fields/:ticket_field_id/options', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateOrUpdateTicketFieldOptionParams,
    body: ApiModel.CreateOrUpdateTicketFieldOptionBody,
    response: { 200: 'CustomFieldOptionResponse', 201: 'CustomFieldOptionResponse' },
    detail: {
      tags: ['Ticket Fields'],
      summary: 'Create or Update Ticket Field Option',
      description:
        'Creates or updates an option for the given drop-down ticket field.\n\nTo update an option, include the id of the option in the `custom_field_option` object. Example:\n\n`{"custom_field_option": {"id": 10002, "name": "Pineapples", ... }`\n\nIf an option exists for the given ID, the option will be updated. Otherwise, a new option will be created.\n\nIf the `id` is omitted, the endpoint looks up an existing option with a matching `value` and updates it (returning a 200 status), rather than creating a new option. A new option is only created if no option with the given `value` exists (returning a 201 status).\n\n#### Response\n\nReturns one of the following status codes:\n\n- 200 with `Location: /api/v2/ticket_fields/{ticket_field_id}/options` if the ticket field option already exists in the database\n- 201 with `Location: /api/v2/ticket_fields/{ticket_field_id}/options` if the ticket field option is new\n\n#### Allowed For\n\n* Admins\n\n#### Rate Limit\nYou can make 100 requests every 1 minute using this endpoint.\nThe rate limiting mechanism behaves as described in\n[Monitoring your request activity](/api-reference/ticketing/account-configuration/usage_limits/#monitoring-your-request-activity) in the API introduction.\n\n#### Field Option Limits\n\n* 2000 options per ticket field\n',
      operationId: 'CreateOrUpdateTicketFieldOption',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ShowTicketFieldOptionParams,
      response: { 200: 'CustomFieldOptionResponse' },
      detail: {
        tags: ['Ticket Fields'],
        summary: 'Show Ticket Field Option',
        description: '#### Allowed for\n* Agents\n',
        operationId: 'ShowTicketFieldOption',
        security: [{ oauth2: ['account_settings:read'] }],
      },
    },
  )
  .delete(
    '/api/v2/ticket_fields/:ticket_field_id/options/:ticket_field_option_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteTicketFieldOptionParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Ticket Fields'],
        summary: 'Delete Ticket Field Option',
        description: '#### Allowed for\n* Admins\n',
        operationId: 'DeleteTicketFieldOption',
        security: [{ oauth2: ['account_settings:write'] }],
      },
    },
  )
  .get('/api/v2/ticket_fields/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TicketFieldCountResponse' },
    detail: {
      tags: ['Ticket Fields'],
      summary: 'Count Ticket Fields',
      description:
        'Returns an approximate count of system and custom ticket fields in the account. If the count exceeds 100,000, the count will return a cached result.  This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents',
      operationId: 'CountTicketFields',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .put('/api/v2/ticket_fields/reorder', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ReorderTicketFieldsBody,
    response: { 200: ApiModel.ReorderTicketFieldsResponse200 },
    detail: {
      tags: ['Ticket Fields'],
      summary: 'Reorder Ticket Fields',
      description:
        '#### Allowed For\n* Admins\n\n#### Request Parameters\n\nYou can pass in the following parameter in the payload:\n\n| Name                | Type   | Comment\n| ------------------- | ------ | --------\n| ticket_field_ids    | array  | An array of ticket field ids. Example: "[2, 23, 46, 50]". Not all ticket_field_ids are necessary in the payload; only those provided will be assigned to the first positions. Missing IDs will be assigned incremental positions automatically.\n',
      operationId: 'ReorderTicketFields',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/ticket_fields/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowManyTicketFieldsQuery,
    response: { 200: 'TicketFieldsShowManyResponse' },
    detail: {
      tags: ['Ticket Fields'],
      summary: 'Show Many Ticket Fields',
      description:
        'Returns multiple ticket fields in a single request.\n\nProvide either:\n- `ids` — a comma-separated list of ticket field IDs, or\n- `keys` — a comma-separated list of ticket field keys\n\nUp to 100 values are accepted.\n\nThe response payload matches the List Ticket Fields [response format](/api-reference/ticketing/tickets/ticket_fields/#example-responses).\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name  | Will sideload                         |\n|-------|---------------------------------------|\n| users | The user or users that created fields |\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'ShowManyTicketFields',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .get('/api/v2/ticket_form_statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTicketFormStatusesQuery,
    response: { 200: 'TicketFormStatusesResponse' },
    detail: {
      tags: ['Ticket Form Statuses'],
      summary: 'List Ticket Form Statuses',
      description:
        'Fetches all of the ticket form statuses for the account.\n\nSupports filtering by ticket form ID and other criteria using query parameters.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ListTicketFormStatuses',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/ticket_form_statuses/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowManyTicketFormStatusesQuery,
    response: { 200: 'TicketFormStatusesResponse' },
    detail: {
      tags: ['Ticket Form Statuses'],
      summary: 'Show Many Ticket Form Statuses',
      description:
        'Fetches all of the ticket form statuses specified by a comma separated list of ids.\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'ShowManyTicketFormStatuses',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/ticket_forms', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTicketFormsQuery,
    response: { 200: 'TicketFormsResponse' },
    detail: {
      tags: ['Ticket Forms'],
      summary: 'List Ticket Forms',
      description:
        'Returns a list of all ticket forms for your account if accessed as an admin or agent. End users only see ticket forms that have `end_user_visible` set to true.\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'ListTicketForms',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/ticket_forms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TicketFormRequest',
    response: { 201: 'TicketFormResponse' },
    detail: {
      tags: ['Ticket Forms'],
      summary: 'Create Ticket Form',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'CreateTicketForm',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/ticket_forms/:ticket_form_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTicketFormParams,
    response: { 200: 'TicketFormResponse' },
    detail: {
      tags: ['Ticket Forms'],
      summary: 'Show Ticket Form',
      description: '#### Allowed For\n\n* Admins, Agents, and End Users\n',
      operationId: 'ShowTicketForm',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put('/api/v2/ticket_forms/:ticket_form_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateTicketFormParams,
    body: 'TicketFormUpdateRequest',
    response: { 200: 'TicketFormResponse' },
    detail: {
      tags: ['Ticket Forms'],
      summary: 'Update Ticket Form',
      description: '#### Allowed For\n* Admins\n',
      operationId: 'UpdateTicketForm',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/ticket_forms/:ticket_form_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTicketFormParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Ticket Forms'],
      summary: 'Delete Ticket Form',
      description: '#### Allowed For\n* Admins\n',
      operationId: 'DeleteTicketForm',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .post('/api/v2/ticket_forms/:ticket_form_id/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CloneTicketFormParams,
    body: 'CloneTicketFormRequest',
    response: { 200: 'TicketFormResponse' },
    detail: {
      tags: ['Ticket Forms'],
      summary: 'Clone an Already Existing Ticket Form',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'CloneTicketForm',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TicketFormTicketFormStatusesParams,
    response: { 200: 'TicketFormStatusesResponse' },
    detail: {
      tags: ['Ticket Forms', 'Ticket Form Statuses'],
      summary: 'List Ticket Form Statuses of a Ticket Form',
      description:
        'Fetches all of the associated ticket form statuses of a ticket form.\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'TicketFormTicketFormStatuses',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put('/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: 'UpdateTicketFormStatusesParams',
    body: 'UpdateTicketFormStatusesParams',
    response: { 200: 'TicketFormStatusesResponse' },
    detail: {
      tags: ['Ticket Forms', 'Ticket Form Statuses'],
      summary: 'Bulk Update Ticket Form Statuses of a Ticket Form',
      description:
        'Updates or deletes ticket form status associations. This is a bulk operation that can both add and remove ticket form status associations for a form in one call.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'UpdateTicketFormStatuses',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .post('/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateTicketFormStatusesParams,
    body: 'TicketFormStatusesParams',
    response: { 200: 'TicketFormStatusesResponse' },
    detail: {
      tags: ['Ticket Forms', 'Ticket Form Statuses'],
      summary: 'Create Ticket Form Statuses',
      description:
        'Creates one or many ticket form status associations\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateTicketFormStatuses',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTicketFormStatusesParams,
    body: ApiModel.DeleteTicketFormStatusesBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Ticket Form Statuses'],
      summary: 'Delete Ticket Form Statuses',
      description:
        'Deletes all of of the ticket form statuses by id.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'DeleteTicketFormStatuses',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .put(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UpdateTicketFormStatusByIdParams,
      body: ApiModel.UpdateTicketFormStatusByIdBody,
      response: { 200: 'TicketFormStatusesResponse' },
      detail: {
        tags: ['Ticket Forms', 'Ticket Form Statuses'],
        summary: 'Update Ticket Form Status By Id',
        description:
          'Updates or deletes ticket form status association by id.\n\n#### Allowed For\n\n* Admins\n',
        operationId: 'UpdateTicketFormStatusById',
      },
    },
  )
  .delete(
    '/api/v2/ticket_forms/:ticket_form_id/ticket_form_statuses/:ticket_form_status_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteTicketFormStatusByIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Ticket Form Statuses'],
        summary: 'Delete Ticket Form Status By Id',
        description: 'Deletes a ticket form status by id.\n\n#### Allowed For\n\n* Admins\n',
        operationId: 'DeleteTicketFormStatusById',
        security: [{ oauth2: ['tickets:write'] }],
      },
    },
  )
  .put('/api/v2/ticket_forms/reorder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReorderTicketFormsRequest',
    response: { 200: 'TicketFormsResponse' },
    detail: {
      tags: ['Ticket Forms'],
      summary: 'Reorder Ticket Forms',
      description:
        '#### Allowed For\n* Admins\n\n#### Request Parameters\n\nYou can pass in the following parameter in the payload:\n\n| Name                | Type   | Comment\n| ------------------- | ------ | --------\n| ticket_form_ids     | array  | An array of ticket form ids. Example: "[2, 23, 46, 50]"\n',
      operationId: 'ReorderTicketForms',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/ticket_forms/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowManyTicketFormsQuery,
    response: { 200: 'TicketFormsResponse' },
    detail: {
      tags: ['Ticket Forms'],
      summary: 'Show Many Ticket Forms',
      description:
        'Takes an `ids` query parameter that accepts a comma-separated list of up to 100 ticket form ids. This endpoint is used primarily by the [mobile SDK](/documentation/classic-web-widget-sdks/) and the [Web Widget](/api-reference/widget/introduction/).\n\n#### Allowed For\n\n* Anyone\n',
      operationId: 'ShowManyTicketForms',
    },
  })
  .get('/api/v2/ticket_metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTicketMetricsQuery,
    response: { 200: 'TicketMetricsResponse' },
    detail: {
      tags: ['Ticket Metrics'],
      summary: 'List Ticket Metrics',
      description:
        'Returns a list of tickets with their metrics.\n\nTickets are ordered chronologically by created date, from newest to oldest.\nThe last ticket listed may not be the absolute oldest ticket in your account\ndue to ticket archiving.\n\nArchived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in\nZendesk help.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListTicketMetrics',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/ticket_metrics/:ticket_metric_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTicketMetricsParams,
    response: { 200: 'TicketMetricsByTicketMetricIdResponse' },
    detail: {
      tags: ['Ticket Metrics'],
      summary: 'Show Ticket Metrics',
      description:
        'Returns a specific metric, or the metrics of a specific ticket.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowTicketMetrics',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTicketsQuery,
    response: { 200: 'TicketsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List Tickets',
      operationId: 'ListTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/tickets', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.CreateTicketQuery,
    body: 'TicketCreateRequest',
    response: { 201: 'TicketResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Create Ticket',
      operationId: 'CreateTicket',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTicketParams,
    query: ApiModel.ShowTicketQuery,
    response: { 200: 'TicketResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Show Ticket',
      description:
        "Returns a number of ticket properties, but doesn't include the full comment thread. The initial comment is available in the ticket's [description property](/api-reference/ticketing/tickets/tickets/#json-format). To retrieve all the ticket's comments, use [List Comments](/api-reference/ticketing/tickets/ticket_comments/#list-comments).\n\n#### Allowed For\n* Agents",
      operationId: 'ShowTicket',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put('/api/v2/tickets/:ticket_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateTicketParams,
    body: 'TicketUpdateRequest',
    response: { 200: 'TicketUpdateResponse', 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Tickets'],
      summary: 'Update Ticket',
      operationId: 'UpdateTicket',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/tickets/:ticket_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTicketParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Tickets'],
      summary: 'Delete Ticket',
      description:
        '#### Allowed For\n\n* Admins\n* Agents with permission to delete tickets\n\nAgent delete permissions are set in Support. See\n[Deleting tickets](https://support.zendesk.com/hc/en-us/articles/4408883872538)\nin the Support Help Center.\n\n#### Ticket deletion rate limit\n\nYou can delete 400 tickets every 1 minute using this endpoint.\nThe rate limiting mechanism behaves as described in\n[Rate limits](/api-reference/introduction/rate-limits/) in the API introduction.\nZendesk recommends that you obey the Retry-After header values.\nTo delete many tickets, you may use [Bulk Delete Tickets](/api-reference/ticketing/tickets/tickets/#bulk-delete-tickets).',
      operationId: 'DeleteTicket',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/audits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListAuditsForTicketParams,
    query: ApiModel.ListAuditsForTicketQuery,
    response: { 200: 'TicketAuditsResponseNoneCursor' },
    detail: {
      tags: ['Ticket Audits'],
      summary: 'List Audits for a Ticket',
      description:
        'Lists the audits for a specified ticket.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n**Note**: Audits for [Archived Tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) do not support pagination for this endpoint.\n\n#### Allowed for\n\n* Agents\n',
      operationId: 'ListAuditsForTicket',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/audits/:ticket_audit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTicketAuditParams,
    response: { 200: 'TicketAuditResponse' },
    detail: {
      tags: ['Ticket Audits'],
      summary: 'Show Audit',
      description: '#### Allowed for\n\n* Agents\n',
      operationId: 'ShowTicketAudit',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put('/api/v2/tickets/:ticket_id/audits/:ticket_audit_id/make_private', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MakeTicketCommentPrivateFromAuditsParams,
    response: { 200: ApiModel.MakeTicketCommentPrivateFromAuditsResponse200 },
    detail: {
      tags: ['Ticket Audits'],
      summary: 'Change a Comment From Public To Private',
      description: '#### Allowed for\n\n* Agents\n',
      operationId: 'MakeTicketCommentPrivateFromAudits',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/audits/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountAuditsForTicketParams,
    response: { 200: 'TicketAuditsCountResponse' },
    detail: {
      tags: ['Ticket Audits'],
      summary: 'Count Audits for a Ticket',
      description:
        'Returns an approximate count of audits for a specified ticket. If the count exceeds 100,000, the count will return a cached result.  This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: If the total number of audits for a ticket exceeds 100,000, this endpoint returns a count of 100,000 with a `count[refreshed_at]` value of null. This value is cached for 24 hours, during which any requests returns the same count and timestamp. After 24 hours, the endpoint temporarily shows the same count again before providing an updated total.\n\n#### Allowed for\n\n* Agents\n',
      operationId: 'CountAuditsForTicket',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/collaborators', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketCollaboratorsParams,
    response: { 200: 'ListTicketCollaboratorsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List Collaborators for a Ticket',
      description: '#### Allowed For\n\n* Agents',
      operationId: 'ListTicketCollaborators',
    },
  })
  .get('/api/v2/tickets/:ticket_id/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketCommentsParams,
    query: ApiModel.ListTicketCommentsQuery,
    response: { 200: 'TicketCommentsResponse' },
    detail: {
      tags: ['Ticket Comments'],
      summary: 'List Comments',
      description:
        'Returns the comments added to the ticket.\n\nEach comment may include a `content_url` for an attachment or a `recording_url` for a voice comment that points to a file that may be hosted externally. For security reasons, take care not to inadvertently send Zendesk authentication credentials to third parties when attempting to access these files. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/).\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Sorting\n\nBy default, comments are sorted by creation date in ascending order.\n\nWhen using cursor pagination, use the following parameter to change the sort order:\n\n| Name   | Type   | Required | Comments\n| ------ | ------ | -------- | --------\n| `sort` | string | no       | Possible values are "created_at" (ascending order) or "-created_at" (descending order)\n\nWhen using offset pagination, use the following parameters to change the sort order:\n\n| Name         | Type   | Required | Comments\n| ------------ | ------ | -------- | --------\n| `sort_order` | string | no       | One of `asc`, `desc`. Defaults to `asc`\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListTicketComments',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put(
    '/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/attachments/:attachment_id/redact',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RedactCommentAttachmentParams,
      response: { 200: 'AttachmentResponse' },
      detail: {
        tags: ['Attachments'],
        summary: 'Redact Comment Attachment',
        description:
          'Redaction allows you to permanently remove attachments from an existing comment on a ticket. Once removed from a comment, the attachment is replaced with an empty "redacted.txt" file.\n\nThe redaction is permanent. It is not possible to undo redaction or see what was removed. Once a ticket is closed, redacting its attachments is no longer possible.\n\nAlso, if you want to redact an inline attachment, you can use the `include_inline_images` parameter in the [List Comments](/api-reference/ticketing/tickets/ticket_comments/#list-comments) operation to obtain the inline attachment ID, and use it in the request URL.\n\n#### Allowed For\n\n* Admins\n* Agents when [deleting tickets is enabled for agents on professional accounts](https://support.zendesk.com/hc/en-us/articles/4408832689818)\n* Agents assigned to a custom role with permissions to redact ticket content (Enterprise only)\n',
        operationId: 'RedactCommentAttachment',
        security: [{ oauth2: ['ticket_attachments:write'] }],
      },
    },
  )
  .put('/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/make_private', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MakeTicketCommentPrivateParams,
    response: { 200: ApiModel.MakeTicketCommentPrivateResponse200 },
    detail: {
      tags: ['Ticket Comments'],
      summary: 'Make Comment Private',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'MakeTicketCommentPrivate',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .put('/api/v2/tickets/:ticket_id/comments/:ticket_comment_id/redact', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RedactStringInCommentParams,
    body: ApiModel.RedactStringInCommentBody,
    response: { 200: 'TicketCommentResponse' },
    detail: {
      tags: ['Ticket Comments'],
      summary: 'Redact String in Comment',
      description:
        'Permanently removes words or strings from a ticket comment. Specify the string to redact in an object with a `text` property. Example: `\'{"text": "987-65-4320"}\'`. The characters of the word or string are replaced by the ▇ symbol.\n\nIf the comment was made by email, the endpoint also attempts to redact the string from the original email retained by Zendesk for audit purposes.\n\n**Note**: If you use the rich text editor, support for redacting formatted text (bold, italics, hyperlinks) is limited.\n\nRedaction is permanent. You can\'t undo the redaction or see *what* was removed. Once a ticket is closed, you can no longer redact strings from its comments.\n\nTo use this endpoint, the "Agents can delete tickets" option must be enabled in the Zendesk Support admin interface at **Admin** > **Settings** > **Agents**.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'RedactStringInComment',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/comments/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountTicketCommentsParams,
    response: { 200: 'TicketCommentsCountResponse' },
    detail: {
      tags: ['Ticket Comments'],
      summary: 'Count Ticket Comments',
      description:
        'Returns an approximate count of the comments added to the ticket. If the count exceeds 100,000, the count will return a cached result.  This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents',
      operationId: 'CountTicketComments',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/conversation_log', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListConversationLogForTicketParams,
    query: ApiModel.ListConversationLogForTicketQuery,
    response: { 200: 'ConversationLogResponse' },
    detail: {
      tags: ['Conversation Log'],
      summary: 'List Conversation log for Ticket',
      description:
        'Lists the conversation log events for a specified ticket.\n\n#### Pagination\n\n- Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed for\n\n* Agents\n',
      operationId: 'ListConversationLogForTicket',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/email_ccs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketEmailCCsParams,
    response: { 200: 'ListTicketEmailCCsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List Email CCs for a Ticket',
      description:
        "Returns any users cc'd on the ticket.\n\n#### Availability\n\nThe [CCs and Followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) feature must be enabled in Zendesk Support.\n\nIf the feature is not enabled, the default CC functionality is used. In that case, use [List Collaborators](/api-reference/ticketing/tickets/tickets/#list-collaborators-for-a-ticket) to list the users cc'ed on the ticket.\n\n#### Allowed For\n\n* Agents",
      operationId: 'ListTicketEmailCCs',
    },
  })
  .get('/api/v2/tickets/:ticket_id/followers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketFollowersParams,
    response: { 200: 'ListTicketFollowersResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List Followers for a Ticket',
      description:
        'Returns any users who follow the ticket.\n\n#### Availability\n\nThe [CCs and Followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) feature must be enabled in Zendesk Support.\n\n#### Allowed For\n\n* Agents',
      operationId: 'ListTicketFollowers',
    },
  })
  .get('/api/v2/tickets/:ticket_id/group_slas/policy_metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketGroupSlaPolicyMetricsParams,
    response: { 200: ApiModel.ListTicketGroupSlaPolicyMetricsResponse200 },
    detail: {
      tags: ['Group SLA Policies', 'Tickets'],
      summary: 'List Ticket Group SLA Policy Metrics',
      description:
        'Returns the Group SLA (OLA) policy metrics for a specific ticket.\n\n#### Availability\n\n* Accounts on the Enterprise plan\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListTicketGroupSlaPolicyMetrics',
      security: [{ oauth2: ['sla_policies:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/incidents', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketIncidentsParams,
    response: { 200: 'ListTicketIncidentsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List Ticket Incidents',
      description:
        '#### Allowed For\n\n* Agents\n\n#### Pagination\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).',
      operationId: 'ListTicketIncidents',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/macros/:macro_id/apply', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTicketAfterChangesParams,
    query: ApiModel.ShowTicketAfterChangesQuery,
    response: { 200: 'MacroApplyTicketResponse' },
    detail: {
      tags: ['Macros'],
      summary: 'Show Ticket After Changes',
      description:
        "Returns the full ticket object as it would be after applying the macro to the ticket.\nIt doesn't actually change the ticket.\n\nTo get only the ticket fields that would be changed by the macro,\nsee [Show Changes to Ticket](#show-changes-to-ticket).\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'ShowTicketAfterChanges',
      security: [{ oauth2: ['macros:read'] }],
    },
  })
  .put('/api/v2/tickets/:ticket_id/mark_as_spam', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MarkTicketAsSpamAndSuspendRequesterParams,
    response: { 200: ApiModel.MarkTicketAsSpamAndSuspendRequesterResponse200 },
    detail: {
      tags: ['Tickets'],
      summary: 'Mark Ticket as Spam and Suspend Requester',
      description: '#### Allowed For\n\n* Agents',
      operationId: 'MarkTicketAsSpamAndSuspendRequester',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .post('/api/v2/tickets/:ticket_id/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MergeTicketsIntoTargetTicketParams,
    body: 'TicketMergeInput',
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Merge Tickets into Target Ticket',
      description:
        "Merges one or more tickets into the ticket with the specified id.\n\nSee [Merging tickets](https://support.zendesk.com/hc/en-us/articles/4408882445594)\nin the Support Help Center for ticket merging rules.\n\nAny attachment to the source ticket is copied to the target ticket.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Agents\n\nAgents in the Enterprise account must have merge permissions.\nSee [Creating custom roles and assigning agents](https://support.zendesk.com/hc/en-us/articles/4408882153882) in Zendesk help.\n\n#### Available parameters\n\nThe request takes a data object with the following properties:\n\n| Name                     | Type    | Required | Comments                                                |\n| ------------------------ | ------- | -------- | ------------------------------------------------------- |\n| ids                      | array   | yes      | Ids of tickets to merge into the target ticket          |\n| target_comment           | string  | no       | Private comment to add to the target ticket. This comment is optional but strongly recommended |\n| source_comment           | string  | no       | Private comment to add to the source ticket. This comment is optional but strongly recommended |\n| target_comment_is_public | boolean | no       | Whether comments in the target ticket are public or private   |\n| source_comment_is_public | boolean | no       | Whether comments in the source tickets are public or private |\n\n`target_comment` and `source_comment` can be used to provide a reason for the merge for recordkeeping purposes. If the source ticket has attachments, they are included in `target_comment`.\n\nComments are private and can't be modified in the following cases:\n\n  * Any of the sources or target tickets are private\n  * Any of the sources or target tickets were created through X (formerly Twitter), Facebook or the Channel framework\n\nIn any other case, comments default to private but can be modified with the comment privacy parameters.",
      operationId: 'MergeTicketsIntoTargetTicket',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/metric_events', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketMetricEventsByTicketParams,
    response: { 200: ApiModel.ListTicketMetricEventsByTicketResponse200 },
    detail: {
      tags: ['Ticket Metric Events', 'Tickets'],
      summary: 'List Ticket Metric Events by Ticket',
      description:
        'Lists the ticket metric events for a specific ticket. Returns a sorted list by\nmetric instance, grouped by metric name.\n\n#### Allowed For\n\n* Admins, Agents\n',
      operationId: 'ListTicketMetricEventsByTicket',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTicketMetricsByTicketParams,
    response: { 200: 'TicketMetricsByTicketMetricIdResponse' },
    detail: {
      tags: ['Ticket Metrics', 'Tickets'],
      summary: 'Show Ticket Metrics By Ticket',
      description: 'Returns the metrics for a specific ticket.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowTicketMetricsByTicket',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/parent_ticket_tasks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListParentTicketReferencesParams,
    response: { 200: 'ParentTicketTasksResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'List Parent Ticket References',
      description:
        'Returns parent tickets and task items that link to the specified subticket. If the ticket has no parent task links, `parent_ticket_tasks` is empty.\n\n#### Allowed For\n\n* Agents',
      operationId: 'ListParentTicketReferences',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/related', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TicketRelatedInformationParams,
    response: { 200: 'TicketRelatedInformation' },
    detail: {
      tags: ['Tickets'],
      summary: 'Ticket Related Information',
      description:
        'The request returns a data object with the following properties:\n\n| Name                | Type    | Comment\n| ------------------- | ------- | -------\n| topic_id            | string  | Related topic in the Web portal (deprecated feature)\n| jira_issue_ids      | array   | Array of associated jira issues\n| followup_source_ids | array   | Sources to follow up\n| from_archive        | boolean | Is true if the current ticket is archived\n| incidents           | integer | A count of related incident occurrences\n\n#### Allowed For\n\n* Agents',
      operationId: 'TicketRelatedInformation',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/tickets/:ticket_id/satisfaction_rating', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateTicketSatisfactionRatingParams,
    body: 'SatisfactionRatingRequest',
    response: { 200: 'SatisfactionRatingResponse' },
    detail: {
      tags: ['Satisfaction Ratings'],
      summary: 'Create a Satisfaction Rating',
      description:
        'Creates a CSAT rating for a solved ticket, or for a ticket that was previously\nsolved and then reopened.\n\nOnly the end user listed as the ticket requester can create a satisfaction rating for the ticket.\n\nOnly "good" and "bad" are valid values for the score when creating a rating. Other states, like "offered", are not valid and will result in a 422 error.\n\n#### Allowed For\n\n* End user who requested the ticket\n\nThe end user must be a verified user.\n',
      operationId: 'CreateTicketSatisfactionRating',
      security: [{ oauth2: ['satisfaction_ratings:write'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/skips', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketSkipsByTicketParams,
    query: ApiModel.ListTicketSkipsByTicketQuery,
    response: { 200: 'TicketSkipsResponse' },
    detail: {
      tags: ['Ticket Skips', 'Tickets'],
      summary: 'List Ticket Skips By Ticket',
      description:
        'Returns the skips for a specific ticket.\n\nArchived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in\nthe Support Help Center.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n* Agents with "View only" or higher reports permissions in Support.\n  These permissions are distinct from Explore permissions.\n* Agents retrieving their own skips\n',
      operationId: 'ListTicketSkipsByTicket',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/slas/policy_metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketSlaPolicyMetricsParams,
    response: { 200: ApiModel.ListTicketSlaPolicyMetricsResponse200 },
    detail: {
      tags: ['SLA Policies', 'Tickets'],
      summary: 'List Ticket SLA Policy Metrics',
      description:
        'Returns the SLA policy metrics for a specific ticket.\n\n#### Availability\n\n* Accounts on the Enterprise plan\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ListTicketSlaPolicyMetrics',
      security: [{ oauth2: ['sla_policies:read'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListResourceTagsParams,
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'List Resource Tags',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'ListResourceTags',
    },
  })
  .put('/api/v2/tickets/:ticket_id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PutTagsTicketParams,
    body: 'TagsAddRequest',
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Add Tags',
      description:
        'You can also add tags to multiple tickets with the [Update Many\nTickets](/api-reference/ticketing/tickets/tickets/#update-many-tickets) endpoint.\n\n#### Safe Update\n\nIf the same ticket is updated by multiple API requests at\nthe same time, some tags could be lost because of ticket\nupdate collisions. Include `updated_stamp` and `safe_update`\nproperties in the request body to make a safe update.\n\nFor `updated_stamp`, retrieve and specify the ticket\'s\nlatest `updated_at` timestamp. The tag update only occurs\nif the `updated_stamp` timestamp matches the ticket\'s\nactual `updated_at` timestamp at the time of the request.\nIf the timestamps don\'t match (in other words, if the\nticket was updated since you retrieved the ticket\'s\nlast `updated_at` timestamp), the request returns a\n409 Conflict error.\n\n#### Example\n\n```js\n{\n  "tags": ["customer"],\n  "updated_stamp":"2019-09-12T21:45:16Z",\n  "safe_update":"true"\n}\n```\n\nFor details, see [Protecting against ticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions).\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'PutTagsTicket',
    },
  })
  .post('/api/v2/tickets/:ticket_id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SetTagsTicketParams,
    body: 'TagsRequest',
    response: { 201: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Set Tags',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'SetTagsTicket',
    },
  })
  .delete('/api/v2/tickets/:ticket_id/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTagsTicketParams,
    query: ApiModel.DeleteTagsTicketQuery,
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Remove Tags',
      description:
        'You can also delete tags from multiple tickets with the\n[Update Many Tickets](/api-reference/ticketing/tickets/tickets/#update-many-tickets) endpoint.\n\nThis endpoint supports safe updates. See [Safe Update](/api-reference/ticketing/ticket-management/tags/#safe-update).\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'DeleteTagsTicket',
    },
  })
  .post('/api/v2/tickets/:ticket_id/task_items/:task_item_id/subticket', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateSubticketParams,
    body: 'SubticketCreateRequest',
    response: { 201: 'SubticketCreateResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'Create Subticket',
      description:
        'Creates a ticket and links it to the specified task item as a subticket. The parent ticket must not already be a subticket.\n\n`subject` and `comment.body` are required. `comment.body` can contain up to 1,000 characters.\n\n#### Allowed For\n\n* Agents',
      operationId: 'CreateSubticket',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListLinkedTicketsForTaskItemParams,
    response: { 200: 'TaskObjectLinksResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'List Linked Tickets',
      description:
        'Returns tickets linked to the specified task item.\n\n#### Allowed For\n\n* Agents',
      operationId: 'ListLinkedTicketsForTaskItem',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.LinkExistingTicketParams,
      body: 'TaskObjectLinkCreateRequest',
      response: { 201: 'TaskObjectLinkResponse' },
      detail: {
        tags: ['Task Lists'],
        summary: 'Link Existing Ticket',
        description:
          'Links an existing ticket to the specified task item. A task item can have one linked ticket.\n\n#### Allowed For\n\n* Agents',
        operationId: 'LinkExistingTicket',
        security: [{ oauth2: ['tickets:write'] }],
      },
    },
  )
  .delete(
    '/api/v2/tickets/:ticket_id/task_items/:task_item_id/task_links/:task_object_link_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UnlinkTicketParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Task Lists'],
        summary: 'Unlink Ticket',
        description:
          'Deletes the link between the specified task item and ticket. This does not delete the ticket or the task item.\n\n#### Allowed For\n\n* Agents',
        operationId: 'UnlinkTicket',
        security: [{ oauth2: ['tickets:write'] }],
      },
    },
  )
  .get('/api/v2/tickets/:ticket_id/task_lists', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTaskListsForTicketParams,
    response: { 200: 'TaskListByTicketIdResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'Show Task Lists for Ticket',
      description:
        "Returns the task lists attached to the specified ticket. A ticket can have zero, one, or many task lists, so `task_lists` is an array of 0 to N task lists. It's empty when the ticket has no task lists attached.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'ShowTaskListsForTicket',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/tickets/:ticket_id/task_lists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateTaskListParams,
    body: 'TaskListCreateRequest',
    response: { 201: 'TaskListCreateResponse', 422: 'TaskListValidationErrorResponse' },
    detail: {
      tags: ['Task Lists'],
      summary: 'Create Task List',
      description:
        "Adds a task list to the specified ticket. There are two ways to create a task list:\n\n**Create from a template:** Include `task_list_template_id` in the request body. The new task list will inherit the template's name, description, and task items.\n\n**Create a custom task list:** Include `name` (and optionally `description`) instead of `task_list_template_id`. Custom task lists have no template and allow you to add, update, and delete task items individually.\n\nA ticket can hold more than one task list, up to the account's task list limit. Requests beyond that limit return a 422 error.\n\n#### Allowed For\n\n* Agents",
      operationId: 'CreateTaskList',
      security: [{ oauth2: ['write'] }],
    },
  })
  .get('/api/v2/tickets/autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AutocompleteTicketsQuery,
    response: { 200: 'TicketsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Autocomplete Tickets',
      description:
        'Returns tickets whose subject matches the value specified in the `name`\nparameter.\n\n#### Allowed For\n\n* Agents',
      operationId: 'AutocompleteTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/count', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.CountTicketsResponse200 },
    detail: {
      tags: ['Tickets'],
      summary: 'Count Tickets',
      description:
        "Returns an approximate count of tickets in the account. If the count exceeds 100,000, it is updated every 24 hours.\n\n`ccd` lists tickets that the specified user is cc'd on.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents",
      operationId: 'CountTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .post('/api/v2/tickets/create_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TicketsCreateRequest',
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Create Many Tickets',
      description:
        "Accepts an array of up to 100 ticket objects. **Note**: Every ticket created with this endpoint may be affected by your business rules, which can include sending email notifications to your end users. If you are importing historical tickets or creating more than 1000 tickets, consider using the [Ticket Bulk Import](/api-reference/ticketing/tickets/ticket_import/#ticket-bulk-import) endpoint.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n* Agents",
      operationId: 'TicketsCreateMany',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .delete('/api/v2/tickets/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.BulkDeleteTicketsQuery,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Bulk Delete Tickets',
      description:
        "Accepts a comma-separated list of up to 100 ticket ids.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to delete tickets\n\nAgent delete permissions are set in Support. See\n[Deleting tickets](https://support.zendesk.com/hc/en-us/articles/4408883872538)\nin the Support Help Center.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.",
      operationId: 'BulkDeleteTickets',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .put('/api/v2/tickets/mark_many_as_spam', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.MarkManyTicketsAsSpamQuery,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Bulk Mark Tickets as Spam',
      description:
        "Accepts a comma-separated list of up to 100 ticket ids.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Agents",
      operationId: 'MarkManyTicketsAsSpam',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/tickets/messaging/conversations/:conversation_id/ticket', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTicketByMessagingConversationIdParams,
    response: { 200: 'TicketResponse', 404: t.Void() },
    detail: {
      tags: ['Tickets'],
      summary: 'Show Ticket by Messaging Conversation ID',
      description:
        "Returns the active ticket associated with the given Sunshine Conversations conversation id.\n\nA ticket is considered active when it's open and the messaging session is still in progress.\nA ticket becomes inactive when any of the following occur:\n\n* The ticket is closed\n* An agent ends the messaging session\n* A trigger ends the messaging session\n\n#### Allowed For\n* Agents with the `view_private_content` permission",
      operationId: 'ShowTicketByMessagingConversationId',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/recent', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TicketsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List Recent Tickets',
      description:
        'Lists up to five tickets that the requesting agent recently viewed or created in the agent interface.\n\n#### Allowed For\n* Agents',
      operationId: 'ListRecentTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/tickets/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.TicketsShowManyQuery,
    response: { 200: 'TicketsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Show Multiple Tickets',
      description:
        'Accepts a comma-separated list of ticket ids to return.\n\nThis endpoint will return up to 100 tickets records.\n\n#### Allowed For\n* Agents',
      operationId: 'TicketsShowMany',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .put('/api/v2/tickets/update_many', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.TicketsUpdateManyQuery,
    body: 'TicketsUpdateRequest',
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'Update Many Tickets',
      description:
        'Accepts an array of up to 100 ticket objects, or a comma-separated list of up to 100 ticket ids.',
      operationId: 'TicketsUpdateMany',
      security: [{ oauth2: ['tickets:write'] }],
    },
  })
  .get('/api/v2/trigger_categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTriggerCategoriesQuery,
    response: { 200: ApiModel.ListTriggerCategoriesResponse200, 400: 'Errors', 403: 'Errors' },
    detail: {
      tags: ['Trigger Categories'],
      summary: 'List Ticket Trigger Categories',
      description:
        'Returns all the ticket trigger categories in the account.\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
      operationId: 'ListTriggerCategories',
      security: [{ oauth2: ['triggers:read'] }, { basicAuth: [] }],
    },
  })
  .post('/api/v2/trigger_categories', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.CreateTriggerCategoryBody,
    response: { 200: 'TriggerCategoryResponse', 400: 'Errors', 403: 'Errors' },
    detail: {
      tags: ['Trigger Categories'],
      summary: 'Create Ticket Trigger Category',
      description: 'Creates a ticket trigger category.',
      operationId: 'CreateTriggerCategory',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/trigger_categories/:trigger_category_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowTriggerCategoryByIdParams,
    response: { 200: 'TriggerCategoryResponse', 404: 'Errors' },
    detail: {
      tags: ['Trigger Categories'],
      summary: 'Show Ticket Trigger Category',
      description: 'Returns the ticket trigger category with the specified ID.',
      operationId: 'ShowTriggerCategoryById',
      security: [{ oauth2: ['triggers:read'] }, { basicAuth: [] }],
    },
  })
  .delete('/api/v2/trigger_categories/:trigger_category_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTriggerCategoryParams,
    response: { 204: t.Void(), 400: 'Errors', 404: 'Errors' },
    detail: {
      tags: ['Trigger Categories'],
      summary: 'Delete Ticket Trigger Category',
      description: 'Deletes the ticket trigger category with the specified ID.',
      operationId: 'DeleteTriggerCategory',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .patch('/api/v2/trigger_categories/:trigger_category_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateTriggerCategoryParams,
    body: ApiModel.UpdateTriggerCategoryBody,
    response: { 200: 'TriggerCategoryResponse', 400: 'Errors', 404: 'Errors' },
    detail: {
      tags: ['Trigger Categories'],
      summary: 'Update Ticket Trigger Category',
      description: 'Updates the ticket trigger category with the specified ID.',
      operationId: 'UpdateTriggerCategory',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .post('/api/v2/trigger_categories/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchJobRequest',
    response: { 200: 'BatchJobResponse', 400: 'BatchJobResponse' },
    detail: {
      tags: ['Trigger Categories'],
      summary: 'Create Batch Job for Ticket Trigger Categories',
      description:
        'Creates a job that performs a batch operation for the given ticket trigger categories.',
      operationId: 'BatchOperateTriggerCategories',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/triggers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListTriggersQuery,
    response: { 200: 'TriggersResponse' },
    detail: {
      tags: ['Triggers'],
      summary: 'List Ticket Triggers',
      description:
        'Lists all ticket triggers for the current account.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported. The usage sideloads are only supported on the Support Professional or Suite Growth plan or above.\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each trigger, if present\n| permissions      | The permissions for each trigger\n| usage_1h         | The number of times each trigger has been used in the past hour\n| usage_24h        | The number of times each trigger has been used in the past day\n| usage_7d         | The number of times each trigger has been used in the past week\n| usage_30d        | The number of times each trigger has been used in the past thirty days\n',
      operationId: 'ListTriggers',
      security: [{ oauth2: ['triggers:read'] }, { basicAuth: [] }],
    },
  })
  .post('/api/v2/triggers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TriggerWithCategoryRequest',
    response: { 201: 'TriggerResponse' },
    detail: {
      tags: ['Triggers'],
      summary: 'Create Trigger',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'CreateTrigger',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/triggers/:trigger_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetTriggerParams,
    response: { 200: 'TriggerResponse' },
    detail: {
      tags: ['Triggers'],
      summary: 'Show Ticket Trigger',
      description:
        '#### Allowed For\n\n* Agents\n\nThe Via Type value is a number instead of a text string. See [Via types reference](/documentation/ticketing/reference-guides/via-types/) for the keys.\n',
      operationId: 'GetTrigger',
      security: [{ oauth2: ['triggers:read'] }, { basicAuth: [] }],
    },
  })
  .put('/api/v2/triggers/:trigger_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateTriggerParams,
    body: 'TriggerUpdateRequest',
    response: { 200: 'TriggerResponse' },
    detail: {
      tags: ['Triggers'],
      summary: 'Update Ticket Trigger',
      description:
        '#### Allowed For\n\n* Agents\n\n#### Note\n\nUpdating a condition or action updates both the conditions and actions arrays,\nclearing all existing values of both arrays. Include all your conditions\nand actions when updating any condition or action.\n',
      operationId: 'UpdateTrigger',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .delete('/api/v2/triggers/:trigger_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteTriggerParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Triggers'],
      summary: 'Delete Ticket Trigger',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'DeleteTrigger',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/triggers/:trigger_id/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTriggerRevisionsParams,
    query: ApiModel.ListTriggerRevisionsQuery,
    response: {
      200: 'TriggerRevisionsResponse',
      401: 'TriggerRevisionErrorResponse',
      403: 'TriggerRevisionErrorResponse',
      404: 'TriggerRevisionErrorResponse',
    },
    detail: {
      tags: ['Triggers'],
      summary: 'List Ticket Trigger Revisions',
      description:
        'List the revisions associated with a ticket trigger. Ticket trigger revision history is only available on Enterprise plans.\n\n#### Allowed For\n\n * Agents\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name  | Will sideload\n| ----- | -------------\n| users | The user that authored each revision\n\n#### Pagination\n\nThis endpoint uses cursor-based pagination. The records are ordered in\ndescending order by the `created_at` timestamp, then by `id` on duplicate\n`created_at` values.\n\nThe `cursor` parameter is a non-human-readable argument you can use to move\nforward or backward in time.\n\nEach JSON response will contain the following attributes to help you get\nmore results:\n\n- `after_url` requests more recent results\n- `before_url` requests older results\n- `after_cursor` is the cursor to build the request yourself\n- `before_cursor` is the cursor to build the request yourself\n\nThe properties are null if no more records are available.\n\nYou can request a maximum of 1000 records using the `limit` parameter. If\nno `limit` parameter is supplied, it will default to 1,000.\n',
      operationId: 'ListTriggerRevisions',
      security: [{ oauth2: ['triggers:read'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/triggers/:trigger_id/revisions/:trigger_revision_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TriggerRevisionParams,
    query: ApiModel.TriggerRevisionQuery,
    response: {
      200: 'TriggerRevisionResponse',
      401: 'TriggerRevisionErrorResponse',
      403: 'TriggerRevisionErrorResponse',
      404: 'TriggerRevisionErrorResponse',
    },
    detail: {
      tags: ['Triggers'],
      summary: 'Show Ticket Trigger Revision',
      description:
        'Fetches a revision associated with a ticket trigger. Ticket trigger revision history is only available on Enterprise plans.\n\n#### Allowed For\n\n * Agents\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name  | Will sideload\n| ----- | -------------\n| users | The user that authored each revision\n',
      operationId: 'TriggerRevision',
      security: [{ oauth2: ['triggers:read'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/triggers/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListActiveTriggersQuery,
    response: { 200: 'TriggersResponse' },
    detail: {
      tags: ['Triggers'],
      summary: 'List Active Ticket Triggers',
      description:
        'Lists all active ticket triggers.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each ticket trigger, if present\n| permissions      | The permissions for each trigger\n| usage_1h         | The number of times each ticket trigger has been used in the past hour\n| usage_24h        | The number of times each ticket trigger has been used in the past day\n| usage_7d         | The number of times each ticket trigger has been used in the past week\n| usage_30d        | The number of times each ticket trigger has been used in the past thirty days\n',
      operationId: 'ListActiveTriggers',
      security: [{ oauth2: ['triggers:read'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/triggers/definitions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TriggerDefinitionResponse' },
    detail: {
      tags: ['Triggers'],
      summary: 'List Ticket Trigger Action and Condition Definitions',
      description:
        'Returns the definitions of the actions a ticket trigger can perform and the\ndefinitions of the conditions under which a ticket trigger can execute. The\ndefinition of the action includes a title ("Status"), a type ("list"), and\npossible values. The definition of the condition includes the same fields\nas well as the possible operators.\n\nFor a list of supported actions, see the [Actions reference](/documentation/ticketing/reference-guides/actions-reference)\nFor a list of supported conditions, see the [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListTriggerActionConditionDefinitions',
      security: [{ oauth2: ['triggers:read'] }, { basicAuth: [] }],
    },
  })
  .delete('/api/v2/triggers/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DeleteManyTriggersQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Triggers'],
      summary: 'Bulk Delete Ticket Triggers',
      description:
        'Deletes the ticket triggers corresponding to the provided comma-separated list of IDs.\n\n#### Allowed For\n\n* Agents\n\n#### Request Parameters\n\nThe DELETE request takes one parameter, an `ids` object that lists the\nticket triggers to delete.\n\n| Name | Description\n| ---- | -----------\n| ids  | The IDs of the triggers to delete\n\n#### Example request\n\n```js\n{\n  "ids": "25,23,27,22"\n}\n```\n',
      operationId: 'DeleteManyTriggers',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/triggers/limits', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TriggerLimitsResponse' },
    detail: {
      tags: ['Triggers'],
      summary: 'Show Ticket Trigger Limits',
      description:
        "Returns the number of active ticket triggers on the account and the maximum number of active ticket triggers allowed on the account's plan.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'ShowTriggerLimits',
      security: [{ oauth2: ['triggers:read'] }, { basicAuth: [] }],
    },
  })
  .put('/api/v2/triggers/reorder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TriggerReorderRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Triggers'],
      summary: 'Reorder Ticket Triggers',
      description:
        'Alters the firing order of ticket triggers in the account. See\n[Reordering and sorting triggers](https://support.zendesk.com/hc/en-us/articles/10356973691546)\nin the Zendesk Help Center. The firing order is set in a `trigger_ids` array in the request body.\n\nYou must include the id of every **active** ticket trigger in the account to reorder the ticket triggers — inactive triggers are excluded by the endpoint and must not be sent. If not, the endpoint will return a `400 Bad Request` (`Invalid attribute`) error and nothing is reordered.\n\nReordering ticket triggers via the API is not permitted if you have more than one ticket trigger category. If there is more than one\nticket trigger category, the endpoint will return a `LimitOneCategory` error.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ReorderTriggers',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .get('/api/v2/triggers/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SearchTriggersQuery,
    response: { 200: 'TriggersResponse' },
    detail: {
      tags: ['Triggers'],
      summary: 'Search Ticket Triggers',
      description:
        '#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported. For more information, see [Side-loading](/documentation/ticketing/using-the-zendesk-api/side_loading/).\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each ticket trigger, if present\n| permissions      | The permissions for each ticket trigger\n| usage_1h         | The number of times each ticket trigger has been used in the past hour\n| usage_24h        | The number of times each ticket trigger has been used in the past day\n| usage_7d         | The number of times each ticket trigger has been used in the past week\n| usage_30d        | The number of times each ticket trigger has been used in the past thirty days\n\n#### Filter\n\nUse the `filter` query parameter to filter a ticket trigger search by one or more attributes. For example, the following `filter` argument filters ticket triggers by the `description` attribute:\n\n```json\n{\n  "json": {\n    "description": "Close a ticket"\n  }\n}\n```\n',
      operationId: 'SearchTriggers',
      security: [{ oauth2: ['triggers:read'] }, { basicAuth: [] }],
    },
  })
  .put('/api/v2/triggers/update_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TriggerBulkUpdateRequest',
    response: { 200: 'TriggersResponse' },
    detail: {
      tags: ['Triggers'],
      summary: 'Update Many Ticket Triggers',
      description:
        'Updates the position or the active status of multiple ticket triggers. Any additional properties are ignored.\n\n#### Allowed For\n\n* Agents\n\n#### Request Parameters\n\nThe PUT request expects a `triggers` object that lists the ticket triggers to update.\n\nA maximum of 100 ticket triggers can be updated per request.\n\nEach ticket trigger may have the following properties:\n\n| Name        | Mandatory | Description\n| --------    | --------- | -----------\n| id          | yes       | The ID of the ticket trigger to update\n| position    | no        | The new position of the ticket trigger\n| active      | no        | The active status of the ticket trigger (true or false)\n| category_id | no        | The ID of the new category the ticket trigger is to be moved to\n\n#### Example Request\n\n```js\n{\n  "triggers": [\n    {"id": 25, "position": 3},\n    {"id": 23, "position": 5},\n    {"id": 27, "position": 9},\n    {"id": 22, "position": 7}\n  ]\n}\n```\n',
      operationId: 'UpdateManyTriggers',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .post('/api/v2/triggers/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ValidateTriggerBody,
    response: { 200: 'TriggerValidationResponse' },
    detail: {
      tags: ['Triggers'],
      summary: 'Validate Ticket Trigger',
      description:
        'Validates a ticket trigger definition without creating or updating a trigger record. Useful for checking whether trigger conditions and actions are valid before submitting a create or update request.\n\nThis endpoint applies create-time validation, so the body must include the required fields (`title` and `actions`); partial update bodies (which omit them) are not accepted here even though `UpdateTrigger` accepts them.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ValidateTrigger',
      security: [{ oauth2: ['triggers:write'] }, { basicAuth: [] }],
    },
  })
  .post('/api/v2/uploads', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UploadFilesQuery,
    response: { 201: 'AttachmentUploadResponse' },
    detail: {
      tags: ['Attachments'],
      summary: 'Upload Files',
      description:
        "Uploads a file that can be attached to a ticket comment. It doesn't attach the file to the comment. For details and examples, see [Attaching ticket comments with the API](/documentation/ticketing/managing-tickets/adding-ticket-attachments-with-the-api/).\n\nThe endpoint has a required `filename` query parameter. The parameter specifies what the file will be named when attached to the ticket comment (to give the agent more context about the file). The parameter does not specify the file on the local system to be uploaded. While the two names can be different, their file extensions must be the same. If they don't match, the agent's browser or file reader could give an error when attempting to open the attachment.\n\nThe `Content-Type` header must contain a recognized MIME type that correctly describes the type of the uploaded file. Failing to send a recognized, correct type may cause undesired behavior. For example, in-browser audio playback may be interrupted by the browser's security mechanisms for MP3s uploaded with an incorrect type.\n\nAdding multiple files to the same upload is handled by splitting requests and passing the API token received from the first request to each subsequent request. The token is valid for 60 minutes.\n\n**Note**: Even if [private attachments](https://support.zendesk.com/hc/en-us/articles/8435939957914) are enabled in the Zendesk Support instance, uploaded files are visible to any authenticated user at the `content_URL` specified in the [JSON response](#json-format) until the upload token is consumed. Once a file is associated with a ticket or post, visibility is restricted to users with access to the ticket or post with the attachment.\n\n#### Allowed For\n\n* End users\n",
      operationId: 'UploadFiles',
      security: [{ oauth2: ['tickets:write'] }, { oauth2: ['ticket_attachments:write'] }],
    },
  })
  .delete('/api/v2/uploads/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteUploadParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Attachments'],
      summary: 'Delete Upload',
      description: '#### Allowed for\n\n* End Users\n',
      operationId: 'DeleteUpload',
      security: [{ oauth2: ['tickets:write'] }, { oauth2: ['ticket_attachments:write'] }],
    },
  })
  .get('/api/v2/user_fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListUserFieldsQuery,
    response: { 200: 'UserFieldsResponse' },
    detail: {
      tags: ['User Fields'],
      summary: 'List User Fields',
      description:
        'Returns a list of custom user fields in your account. Fields are returned in the order that you specify in your user fields configuration in Zendesk Support. Clients should cache this resource for the duration of their API usage and map the key for each User Field to the values returned under the `user_fields` attribute on the [User](/api-reference/ticketing/users/users/) resource.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListUserFields',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .post('/api/v2/user_fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserFieldRequest',
    response: { 201: 'UserFieldResponse' },
    detail: {
      tags: ['User Fields'],
      summary: 'Create User Field',
      description:
        'Creates any of the following custom field types:\n\n* text (default when no "type" is specified)\n* textarea\n* checkbox\n* date\n* integer\n* decimal\n* regexp\n* dropdown\n* tagger\n* lookup\n* multiselect\n\nSee [About custom field types](https://support.zendesk.com/hc/en-us/articles/4408838961562) in Zendesk help.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateUserField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/user_fields/:user_field_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowUserFieldParams,
    response: { 200: 'UserFieldResponse' },
    detail: {
      tags: ['User Fields'],
      summary: 'Show User Field',
      description: '#### Allowed for\n\n* Agents\n',
      operationId: 'ShowUserField',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .put('/api/v2/user_fields/:user_field_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateUserFieldParams,
    body: 'UserFieldUpdateRequest',
    response: { 200: 'UserFieldResponse' },
    detail: {
      tags: ['User Fields'],
      summary: 'Update User Field',
      description:
        '#### Updating a Dropdown (Tagger) or Multiselect Field\n\nDropdown and multiselect fields return an array of `custom_field_options` which specify the name, value, and order of the list of dropdown or multiselect options.\nUnderstand the following behavior when updating a dropdown or multiselect field:\n\n- All options must be passed on update. Options that are not passed will be removed. As a result, these values will be removed from any organizations.\n- To create a new option, pass a null `id` along with `name` and `value`.\n- To update an existing option, pass its `id` along with `name` and `value`.\n- To re-order an option, reposition it in the `custom_field_options` array relative to the other options.\n- To remove an option, omit it from the list of options upon update.\n\n#### Example Request\n\n```bash\ncurl https://{subdomain}.zendesk.com/api/v2/user_fields/{user_field_id} \\\n  -H "Content-Type: application/json" -X PUT \\\n  -d \'{"user_field": {"custom_field_options": [{"id": 124, "name": "Option 2", "value": "option_2"}, {"id": 123, "name": "Option 1", "value": "option_1"}, {"id": 125, "name": "Option 2", "value": "option_3"}]}}\' \\\n  -v -H "Authorization: Bearer {access_token}"\n```\n#### Allowed for\n\n* Admins\n',
      operationId: 'UpdateUserField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .delete('/api/v2/user_fields/:user_field_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteUserFieldParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['User Fields'],
      summary: 'Delete User Field',
      description: '#### Allowed for\n\n* Admins\n',
      operationId: 'DeleteUserField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/user_fields/:user_field_id/options', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserFieldOptionsParams,
    response: { 200: 'CustomFieldOptionsResponse' },
    detail: {
      tags: ['User Fields'],
      summary: 'List User Field Options',
      description:
        'Returns a list of custom user field options for the given dropdown user field.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListUserFieldOptions',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .post('/api/v2/user_fields/:user_field_id/options', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateOrUpdateUserFieldOptionParams,
    body: 'UserFieldOptionRequest',
    response: { 200: 'CustomFieldOptionResponse', 201: 'CustomFieldOptionResponse' },
    detail: {
      tags: ['User Fields'],
      summary: 'Create or Update a User Field Option',
      description:
        'Creates a new option or updates an existing option for the given drop-down user field.\n\nTo update an option, include the id of the option in the `custom_field_option` object. Example: `{"custom_field_option": {"id": 10002, "name": "Pineapples", ... }`. If an option exists for the given ID, the option will be updated. Otherwise, a new option will be created.\n\n#### Response\n\nReturns one of the following status codes:\n\n- 200 with `Location: /api/v2/user_fields/{user_field_id}/options` if the user field option already exists in the database\n- 201 with `Location: /api/v2/user_fields/{user_field_id}/options` if the user field option is new\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'CreateOrUpdateUserFieldOption',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/user_fields/:user_field_id/options/:user_field_option_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowUserFieldOptionParams,
    response: { 200: 'CustomFieldOptionResponse' },
    detail: {
      tags: ['User Fields'],
      summary: 'Show a User Field Option',
      description: '#### Allowed for\n* Agents\n',
      operationId: 'ShowUserFieldOption',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .delete('/api/v2/user_fields/:user_field_id/options/:user_field_option_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteUserFieldOptionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['User Fields'],
      summary: 'Delete User Field Option',
      description: '#### Allowed for\n* Admins\n',
      operationId: 'DeleteUserFieldOption',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .put('/api/v2/user_fields/reorder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserFieldsReorderRequest',
    response: { 200: ApiModel.ReorderUserFieldResponse200 },
    detail: {
      tags: ['User Fields'],
      summary: 'Reorder User Field',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'ReorderUserField',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/user_fields/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowManyUserFieldsQuery,
    response: { 200: 'UserFieldsResponse' },
    detail: {
      tags: ['User Fields'],
      summary: 'Show Many User Fields',
      description: 'Returns multiple user fields by their keys.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowManyUserFields',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .get('/api/v2/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListUsersQuery,
    response: { 200: 'UsersResponse' },
    detail: {
      tags: ['Users'],
      summary: 'List Users',
      description:
        '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n',
      operationId: 'ListUsers',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .post('/api/v2/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRequest',
    response: { 201: 'UserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Create User',
      operationId: 'CreateUser',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/:user_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowUserParams,
    query: ApiModel.ShowUserQuery,
    response: { 200: 'UserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Show User',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'ShowUser',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .put('/api/v2/users/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateUserParams,
    body: 'UserUpdateWithSeparationRequest',
    response: { 200: 'UserResponse', 422: 'BrandUserMigrationErrorResponse', 429: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Update User',
      description: 'Updates a user.\n',
      operationId: 'UpdateUser',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['write'] }],
    },
  })
  .delete('/api/v2/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteUserParams,
    response: { 200: 'UserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Delete User',
      description:
        'Deletes the user and associated records from the account.\n\n**Warning**:\n\n* Deleted users are not recoverable.\n* Both agents and administrators can soft delete users in the agent interface in Zendesk Support. Agents with permission can delete end users, while administrators can delete all users except the account owner.\n\nTo comply with GDPR, a further step is needed. See [Permanently Delete User](/api-reference/ticketing/users/users/#permanently-delete-user).\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n',
      operationId: 'DeleteUser',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/:user_id/brand_agents', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserBrandAgentsParams,
    response: { 200: 'BrandAgentsResponse' },
    detail: {
      tags: ['Brand Agents', 'Users'],
      summary: 'List Brand Agent Memberships By User',
      description:
        'Returns a list of all brand agent memberships for a specific user.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Admins\n',
      operationId: 'ListUserBrandAgents',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['brands:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/brand_agents/:brand_agent_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowUserBrandAgentByIdParams,
    response: { 200: 'BrandAgentResponse' },
    detail: {
      tags: ['Brand Agents', 'Users'],
      summary: 'Show Brand Agent Membership By User',
      description:
        'Returns a specific brand agent membership for a user.\n\n#### Allowed For\n\n* Admins\n',
      operationId: 'ShowUserBrandAgentById',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['brands:read'] }],
    },
  })
  .post('/api/v2/users/:user_id/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CloneUserParams,
    body: 'UserCloneRequest',
    response: {
      200: 'AdHocUserMigrationResponse',
      409: 'BrandUserMigrationErrorResponse',
      422: 'BrandUserMigrationErrorResponse',
      429: 'BrandUserMigrationErrorResponse',
    },
    detail: {
      tags: ['Users', 'Brand User Migrations'],
      summary: 'Clone User into a Separated Brand',
      description:
        "Creates a user in the brand selected by `user.separation` and moves that\nbrand's ticket references from the source to the new user. The source stays\nin its original scope; references for other brands remain with it.\n\nThe source must be an active end user in account scope or another brand's\nscope. The destination must be an active brand currently accepting users\ninto its separated scope. Cloning into account scope or the source's own\nscope is not supported. Ticket-sharing users cannot be cloned. Matching\nidentities or external IDs already owned in the destination scope cause\nrejection; use Merge or Move References to reuse an existing user.\n\nNo brand interactions are required. This explicitly chosen action can\ntherefore preserve a source that the brand-run migration would update or\nignore. No brand migration run or `migration_id` is required.\n\nReturns HTTP 200 with a `brand_user_migration`, a null `migration_id`, and\nnested `job_status`. Work runs asynchronously. Poll the returned URL with\nthe global OAuth `read` scope. The completed job's `results` is a single\nobject, not an array; inspect `success` and `status`. A successful result's\n`migrated_user_id` identifies the new user. Submission is not completion:\neligibility and ticket-volume checks can still reject the background work.\n`source_user` uses the standard [User JSON format](/api-reference/ticketing/users/users/#json-format).\nResponse examples below show selected user fields, not the complete user object.\n\n#### Allowed For\n\n* Admins and agents permitted to edit the source user and the user in the destination scope\n\n#### Availability\n\nRequires full brand user separation and customer-directed migrations enabled\nfor the account. Returns 404 when this feature is unavailable; authorization\nor parameter checks can fail before the feature check.\n",
      operationId: 'CloneUser',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['write'] }],
    },
  })
  .get('/api/v2/users/:user_id/compliance_deletion_statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowUserComplianceDeletionStatusesParams,
    query: ApiModel.ShowUserComplianceDeletionStatusesQuery,
    response: { 200: 'ComplianceDeletionStatusesResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Show Compliance Deletion Statuses',
      description:
        'Returns the GDPR status for each user per area of compliance. A Zendesk area of compliance is typically a product like "support/explore" but can be more fine-grained for areas within the product lines.\n\nIf the user is not in the account, the request returns a 404 status.\n\n```http\nStatus: 404\n{\n  "error":"RecordNotFound",\n  "description":"Not found"\n}\n```\n\n#### Allowed For\n\n* Agents, with restrictions\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
      operationId: 'ShowUserComplianceDeletionStatuses',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/entitlements/full', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetUserEntitlementsFullParams,
    response: {
      200: 'UserEntitlementsFullResponse',
      404: ApiModel.GetUserEntitlementsFullResponse404,
      503: ApiModel.GetUserEntitlementsFullResponse503,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get Full User Entitlements',
      description:
        'Returns the full entitlements for all Zendesk products (Explore, Voice, Knowledge, Live Chat) for the specified user. This includes the role name and active status for each product.\n\n An entitlement is only considered active if both of the following conditions apply: the user has access and the product is active on the account.\n\n#### Allowed For\n\n* Agents\n\n#### OAuth Scopes\n\nRequires one of the following OAuth scopes: `users:read` or `read`\n',
      operationId: 'GetUserEntitlementsFull',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/group_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserGroupMembershipsParams,
    query: ApiModel.ListUserGroupMembershipsQuery,
    response: { 200: 'GroupMembershipsResponse' },
    detail: {
      tags: ['Group Memberships'],
      summary: 'List Group Memberships by User',
      description:
        '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n',
      operationId: 'ListUserGroupMemberships',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['groups:read'] }],
    },
  })
  .post('/api/v2/users/:user_id/group_memberships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateUserGroupMembershipParams,
    body: 'CreateUserGroupMembershipRequest',
    response: { 201: 'GroupMembershipResponse' },
    detail: {
      tags: ['Group Memberships', 'Users'],
      summary: 'Create Group Membership for User',
      description:
        'Assigns an agent to a given group.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n',
      operationId: 'CreateUserGroupMembership',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['groups:write'] }],
    },
  })
  .get('/api/v2/users/:user_id/group_memberships/:group_membership_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowUserGroupMembershipByIdParams,
    response: { 200: 'GroupMembershipResponse' },
    detail: {
      tags: ['Group Memberships', 'Users'],
      summary: "Show User's Group Membership",
      description:
        'Returns a specific group membership for a user.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowUserGroupMembershipById',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['groups:read'] }],
    },
  })
  .delete('/api/v2/users/:user_id/group_memberships/:group_membership_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteUserGroupMembershipParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Group Memberships', 'Users'],
      summary: "Delete User's Group Membership",
      description:
        'Immediately removes a user from a group and schedules a job to unassign all working tickets that are assigned to the given user and group combination.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n',
      operationId: 'DeleteUserGroupMembership',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['groups:write'] }],
    },
  })
  .put(
    '/api/v2/users/:user_id/group_memberships/:group_membership_id/make_default',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GroupMembershipSetDefaultParams,
      response: { 200: 'GroupMembershipsResponse' },
      detail: {
        tags: ['Group Memberships'],
        summary: 'Set Membership as Default',
        description: '#### Allowed For:\n\n* Agents\n',
        operationId: 'GroupMembershipSetDefault',
        security: [{ oauth2: ['users:write'] }, { oauth2: ['groups:write'] }],
      },
    },
  )
  .get('/api/v2/users/:user_id/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserGroupsParams,
    query: ApiModel.ListUserGroupsQuery,
    response: { 200: 'GroupsResponse' },
    detail: {
      tags: ['Groups'],
      summary: 'List User Groups',
      description:
        'Returns a list of groups for the specified user.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'ListUserGroups',
      security: [{ oauth2: ['groups:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/groups/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountUserGroupsParams,
    response: { 200: 'GroupsCountObject' },
    detail: {
      tags: ['Groups'],
      summary: 'Count User Groups',
      description:
        'Returns an approximate count of groups for the specified user. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe `refreshed_at` property of the `count` object is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `refreshed_at` may occasionally be null. This indicates that the count is being updated in the background, and the `value` property of the `count` object is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
      operationId: 'CountUserGroups',
      security: [{ oauth2: ['groups:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/identities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserIdentitiesParams,
    query: ApiModel.ListUserIdentitiesQuery,
    response: { 200: 'UserIdentitiesResponse' },
    detail: {
      tags: ['User Identities'],
      summary: 'List Identities',
      description:
        'Returns a list of identities for the given user.\n\nUse the first endpoint if authenticating as an agent. Use the second if authenticating as an end user. End users can only list email and phone number identities.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page for cursor pagination.\n\n#### Allowed For\n\n* Agents\n* Verified end users\n',
      operationId: 'ListUserIdentities',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .post('/api/v2/users/:user_id/identities', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateUserIdentityParams,
    query: ApiModel.CreateUserIdentityQuery,
    body: 'UserIdentityCreateRequest',
    response: { 201: 'UserIdentityResponse' },
    detail: {
      tags: ['User Identities'],
      summary: 'Create Identity',
      description:
        'Adds an identity to a user\'s profile. An agent can add an identity to any user profile.\n\nSupported identity types:\n\n| Type             | Example |\n| ---------------- | ------- |\n| email            | `{ "type" : "email", "value" : "someone@example.com" }` |\n| twitter          | `{ "type" : "twitter", "value" : "screen_name" }` |\n| facebook         | `{ "type" : "facebook", "value" : "855769377321" }` |\n| google           | `{ "type" : "google", "value" : "example@gmail.com" }` |\n| agent_forwarding | `{ "type" : "agent_forwarding", "value" : "+1 555-123-4567" }` |\n| phone_number     | `{ "type" : "phone_number", "value" : "+1 555-123-4567" }` |\n\nTo create an identity without sending out a verification email, include a `"skip_verify_email": true` property. The `"skip_verify_email": true` property does not apply when updating your own agent profile. A welcome or verification email will be sent regardless of this setting.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'CreateUserIdentity',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/:user_id/identities/:user_identity_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowUserIdentityParams,
    response: { 200: 'UserIdentityResponse' },
    detail: {
      tags: ['User Identities'],
      summary: 'Show Identity',
      description:
        'Shows the identity with the given id for a given user.\n\nUse the first endpoint if authenticating as an agent. Use the second if authenticating as an end user. End users can only view email or phone number identity.\n\n#### Allowed For\n\n* Agents\n* Verified end users\n',
      operationId: 'ShowUserIdentity',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .put('/api/v2/users/:user_id/identities/:user_identity_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateUserIdentityParams,
    body: 'UserIdentityUpdateRequest',
    response: { 200: 'UserIdentityResponse' },
    detail: {
      tags: ['User Identities'],
      summary: 'Update Identity',
      description:
        'This endpoint allows you to:\n\n* Set the specified identity as verified (by setting `verified` to "true" or `verification_method` to "low")\n* Unverify a verified identity (by setting `verified` to "false" or `verification_method` to "none")\n* Update the `value` property of the specified identity\n\nYou can\'t change an identity\'s `primary` attribute with this endpoint. You must use the [Make Identity Primary](#make-identity-primary) endpoint instead.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'UpdateUserIdentity',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .delete('/api/v2/users/:user_id/identities/:user_identity_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteUserIdentityParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['User Identities'],
      summary: 'Delete Identity',
      description:
        'Deletes the identity for a given user.\nIn certain cases, a phone number associated with an identity is still visible on the user profile after the identity has been deleted via API. You can remove the phone number from the user profile by updating the `phone` attribute of the user to an empty string. See [Update User via API](/api-reference/ticketing/users/users/#update-user) for details and examples.\n\nDeleting identities with type `messaging` could break messaging functionality. For example, an agent may stop being able to send messages via the messaging channel.\n\n#### Allowed For\n* Agents\n',
      operationId: 'DeleteUserIdentity',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .put('/api/v2/users/:user_id/identities/:user_identity_id/make_primary', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MakeUserIdentityPrimaryParams,
    response: { 200: 'UserIdentitiesResponse' },
    detail: {
      tags: ['User Identities'],
      summary: 'Make Identity Primary',
      description:
        'Sets the specified identity as primary. To change other attributes, use the [Update  Identity](#update-identity) endpoint. This is a collection-level operation and the correct behavior for an API client is to subsequently reload the entire collection.\n\nThe first endpoint is the preferred option if authenticating as an agent. If authenticating as an end user, you can only use the second endpoint. In addition, an end user can only make an email identity primary if the email is verified.\n\n#### Allowed For\n\n* Agents\n* Verified end users\n',
      operationId: 'MakeUserIdentityPrimary',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .put(
    '/api/v2/users/:user_id/identities/:user_identity_id/request_verification',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RequestUserVerificationParams,
      query: ApiModel.RequestUserVerificationQuery,
      response: { 200: ApiModel.RequestUserVerificationResponse200 },
      detail: {
        tags: ['User Identities'],
        summary: 'Request User Verification',
        description:
          'Sends the user a verification email with a link to verify ownership of the email address.\n\n#### Allowed For\n\n* Agents\n',
        operationId: 'RequestUserVerification',
        security: [{ oauth2: ['users:write'] }],
      },
    },
  )
  .put('/api/v2/users/:user_id/identities/:user_identity_id/verify', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.VerifyUserIdentityParams,
    response: { 200: 'UserIdentityResponse' },
    detail: {
      tags: ['User Identities'],
      summary: 'Verify Identity',
      description:
        "Sets the specified identity as verified.\n\nFor security reasons, you can't use this endpoint to update the email identity of the account owner. To verify the person's identity, send a verification email. See [Verifying the account owner's email address](https://support.zendesk.com/hc/en-us/articles/4408828975130) in Zendesk help.\n\nIf [automatic mapping of users to organizations using the email domain](https://support.zendesk.com/hc/en-us/articles/4408882246298-Creating-organizations#topic_nxl_vdt_bc) is enabled and the user is not already a member of an organization, they will be automatically added to the organization associated with the email domain once the email identity is verified.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'VerifyUserIdentity',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .put('/api/v2/users/:user_id/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MergeEndUsersParams,
    body: ApiModel.MergeEndUsersBody,
    response: {
      200: 'UserResponse',
      422: ApiModel.MergeEndUsersResponse422,
      429: 'BrandUserMigrationErrorResponse',
    },
    detail: {
      tags: ['Users'],
      summary: 'Merge End Users',
      description:
        "Merges the end user specified in the path parameter into the existing end user specified in the request body.\n\nWithin the same separation scope, the normal merge rules apply. End users\ncreated by sharing agreements cannot be merged.\n\nTo be eligible for merging, the user in the path parameter must be a requester on 10,000 or fewer tickets. Otherwise, the merge will be blocked.\n\nAgents, admins, and users with more than 10,000 requested tickets cannot be merged.\n\n#### Merging across separation scopes\n\nWith full brand user separation and customer-directed migrations enabled,\nthe source and selected destination can belong to different scopes. Both\nmust be active end users in the authenticated account. If the destination\nis brand-scoped, the source must have no confirmed interactions outside\nthat brand. If the destination is account-scoped, the source must have no\nconfirmed brand interactions. Comment interactions can also prevent a merge.\nMatching identities and external IDs in the destination scope must belong\nto the selected destination, not additional users. The ordinary merge\nrestrictions, ticket-volume limit, and configured identity limit also apply.\n\nCross-scope merges run asynchronously, but HTTP 200 still returns the\nselected destination `user`, not a migration resource, job ID, or polling\nURL. It acknowledges submission and does not confirm that the background\nmerge finished. No brand migration run or `migration_id` is required.\nA source already held by another migration returns 422, not 409, on this\nendpoint. Repeating the request is not a job-status query.\n\nOAuth accepts `users:write`, global `write`, or global `read` for this\nendpoint. A token scope does not grant the caller permission to merge users.\n\nFor more information about how user data is merged, see [Merging a user's duplicate account](https://support.zendesk.com/hc/en-us/articles/4408887695898) in Zendesk help.\n\n#### Allowed For\n\n* Admins or agents with permission to edit end users\n",
      operationId: 'MergeEndUsers',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['write'] }, { oauth2: ['read'] }],
    },
  })
  .post('/api/v2/users/:user_id/move_references', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MoveUserReferencesParams,
    body: 'UserMoveReferencesRequest',
    response: {
      200: 'UserMoveReferencesResponse',
      409: 'BrandUserMigrationErrorResponse',
      422: 'BrandUserMigrationErrorResponse',
      429: 'BrandUserMigrationErrorResponse',
    },
    detail: {
      tags: ['Users', 'Brand User Migrations'],
      summary: 'Move User References Across Scopes',
      description:
        "Moves one brand's ticket references from the source user in the path to\nthe existing destination user selected by `user.id`. Both users remain in\ntheir original scopes, their identities are not merged, and references for\nother brands remain with the source. The destination is explicit, not\nselected by email or external-ID matching.\n\nBoth users must be active end users in different separation scopes and\nbelong to the authenticated account. `brand.id` selects an active brand\nin that account. If the destination is brand-scoped, it must be that same\nbrand. If the destination is account-scoped, an explicitly selected brand\ncan differ from the source user's brand. If `brand.id` is omitted, the API\ndefaults to the source brand for brand-to-account moves, otherwise the\ndestination brand. Supplying it explicitly is recommended.\n\nNo brand migration run or `migration_id` is required. HTTP 200 returns a\n`brand_user_migration` with a null `migration_id` and nested `job_status`.\nWork runs asynchronously. Poll the job URL with the global OAuth `read`\nscope. The completed job's `results` is a single object with `success`,\n`status`, and, when successful, `migrated_user_id` identifying the selected\ndestination. Submission is not completion: eligibility and ticket-volume\nchecks can still reject the background work.\n`source_user` uses the standard [User JSON format](/api-reference/ticketing/users/users/#json-format).\nResponse examples below show selected user fields, not the complete user object.\n\n#### Allowed For\n\n* Admins and agents permitted to edit both source and destination users\n\n#### Availability\n\nRequires full brand user separation and customer-directed migrations enabled\nfor the account. Returns 404 when this feature is unavailable; authorization\nor parameter checks can fail before the feature check.\n",
      operationId: 'MoveUserReferences',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['write'] }],
    },
  })
  .get('/api/v2/users/:user_id/organization_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserOrganizationMembershipsParams,
    query: ApiModel.ListUserOrganizationMembershipsQuery,
    response: { 200: 'OrganizationMembershipsResponse' },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'List Organization Memberships by User',
      description:
        'Returns a list of organization memberships for the account, user or organization in question.\n\n**Note**: When returning organization memberships for a user, organization memberships are sorted with the default organization first, and then by organization name.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n- Agents\n- End users\n',
      operationId: 'ListUserOrganizationMemberships',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .post('/api/v2/users/:user_id/organization_memberships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateUserOrganizationMembershipParams,
    body: 'UserOrganizationMembershipRequest',
    response: { 201: 'OrganizationMembershipResponse' },
    detail: {
      tags: ['Organization Memberships', 'Users'],
      summary: 'Create Organization Membership for User',
      description:
        'Assigns a user to a given organization. Returns an error with status 422 if the user is already assigned to the organization.\n\n#### Allowed For\n\n* Admins\n* Agents when creating a new organization membership for an end user\n',
      operationId: 'CreateUserOrganizationMembership',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['organizations:write'] }],
    },
  })
  .get(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ShowOrganizationMembershipByUserIdParams,
      response: { 200: 'OrganizationMembershipResponse' },
      detail: {
        tags: ['Organization Memberships'],
        summary: 'Show Organization Membership by User',
        description: '#### Allowed for\n\n* Agents\n',
        operationId: 'ShowOrganizationMembershipByUserId',
        security: [{ oauth2: ['organizations:read'] }],
      },
    },
  )
  .delete(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteUserOrganizationMembershipParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Organization Memberships', 'Users'],
        summary: 'Delete Organization Membership for User',
        description:
          'Immediately removes a user from an organization and schedules a job to unassign all working tickets currently assigned to the user and organization combination. The `organization_id` of the unassigned tickets is set to null.\n\n#### Allowed for\n\n* Admins\n* Agents when deleting an organization membership for an end user\n',
        operationId: 'DeleteUserOrganizationMembership',
        security: [{ oauth2: ['users:write'] }, { oauth2: ['organizations:write'] }],
      },
    },
  )
  .put(
    '/api/v2/users/:user_id/organization_memberships/:organization_membership_id/make_default',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SetOrganizationMembershipAsDefaultParams,
      response: { 200: 'OrganizationMembershipsResponse' },
      detail: {
        tags: ['Organization Memberships'],
        summary: 'Set Membership as Default',
        description:
          'Sets the default organization membership of a given user.\n\n#### Allowed for\n\n* Admins\n* Agents when setting the default organization membership for an end user\n',
        operationId: 'SetOrganizationMembershipAsDefault',
        security: [{ oauth2: ['users:write'] }, { oauth2: ['organizations:write'] }],
      },
    },
  )
  .get('/api/v2/users/:user_id/organization_subscriptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserOrganizationSubscriptionsParams,
    response: { 200: 'OrganizationSubscriptionsResponse' },
    detail: {
      tags: ['Organization Subscriptions', 'Users'],
      summary: "List User's Organization Subscriptions",
      description:
        'Returns a list of organization subscriptions for a specific user.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n* End users\n\nFor end users, the response will only list the subscriptions created by the requesting end user.',
      operationId: 'ListUserOrganizationSubscriptions',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/organizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserOrganizationsParams,
    query: ApiModel.ListUserOrganizationsQuery,
    response: {
      200: 'OrganizationsResponse',
      403: ApiModel.ListUserOrganizationsResponse403,
      404: ApiModel.ListUserOrganizationsResponse404,
    },
    detail: {
      tags: ['Organizations'],
      summary: 'List User Organizations',
      description:
        'Returns a list of organizations associated with the specified user.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents, with certain restrictions\n\nIf the agent has a custom agent role that restricts their access to only users in their own organization, a 403 Forbidden error is returned. See [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help.\n',
      operationId: 'ListUserOrganizations',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .delete('/api/v2/users/:user_id/organizations/:organization_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UnassignOrganizationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Unassign Organization',
      description:
        'Immediately removes a user from an organization and schedules a job to unassign all working tickets currently assigned to the user and organization combination. The `organization_id` of the unassigned tickets is set to null.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'UnassignOrganization',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['organizations:write'] }],
    },
  })
  .put('/api/v2/users/:user_id/organizations/:organization_id/make_default', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SetOrganizationAsDefaultParams,
    response: { 200: 'OrganizationMembershipResponse' },
    detail: {
      tags: ['Organization Memberships'],
      summary: 'Set Organization as Default',
      description:
        'Sets the default organization membership of a given user.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'SetOrganizationAsDefault',
      security: [{ oauth2: ['users:write'] }, { oauth2: ['organizations:write'] }],
    },
  })
  .get('/api/v2/users/:user_id/organizations/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountUserOrganizationsParams,
    response: { 200: 'CountOrganizationResponse' },
    detail: {
      tags: ['Organizations', 'Users'],
      summary: "Count User's Organizations",
      description:
        'Returns an approximate count of organizations for a specific user. If the count exceeds\n100,000, it is updated every 24 hours.\n\nThe `refreshed_at` property of the `count` object is a timestamp that indicates\nwhen the count was last updated.\n\nWhen the count exceeds 100,000, the `refreshed_at` property may\noccasionally be null. This indicates that the count is being\nupdated in the background and the `value` property of the `count` object is limited to\n100,000 until the update is complete.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'CountUserOrganizations',
      security: [{ oauth2: ['organizations:read'] }],
    },
  })
  .put('/api/v2/users/:user_id/password', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ChangeOwnPasswordParams,
    query: ApiModel.ChangeOwnPasswordQuery,
    response: { 200: ApiModel.ChangeOwnPasswordResponse200 },
    detail: {
      tags: ['User Passwords'],
      summary: 'Change Your Password',
      description:
        "You can only change your own password. Nobody can change the password of another user because it requires knowing the user's existing password. However, an admin can set a new password for another user without knowing the existing password. See [Set a User's Password](#set-a-users-password) above.\n\n#### Allowed For\n\n* Agents\n* End Users\n",
      operationId: 'ChangeOwnPassword',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .post('/api/v2/users/:user_id/password', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SetUserPasswordParams,
    response: { 200: ApiModel.SetUserPasswordResponse200 },
    detail: {
      tags: ['User Passwords'],
      summary: "Set a User's Password",
      description:
        "An admin can set a user's password only if the setting is enabled in Zendesk Support under **Settings** > **Security** > **Global**. The setting is off by default. Only the account owner can access and change this setting.\n\n#### Allowed For\n\n* Admins\n",
      operationId: 'SetUserPassword',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/:user_id/password/requirements', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetUserPasswordRequirementsParams,
    response: { 200: 'UserPasswordRequirementsResponse' },
    detail: {
      tags: ['User Passwords'],
      summary: 'List password requirements',
      description: '#### Allowed For\n\n* Agents\n* End Users\n',
      operationId: 'GetUserPasswordRequirements',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/related', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowUserRelatedParams,
    response: { 200: 'UserRelatedResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Show User Related Information',
      operationId: 'ShowUserRelated',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/requests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserRequestsParams,
    query: ApiModel.ListUserRequestsQuery,
    response: { 200: 'RequestsResponse' },
    detail: {
      tags: ['Requests'],
      summary: 'List User Requests',
      description: 'Lists requests for the specified user.\n\n#### Allowed for\n\n* End Users\n',
      operationId: 'ListUserRequests',
      security: [{ oauth2: ['requests:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserSessionsParams,
    response: { 200: 'SessionsResponse' },
    detail: {
      tags: ['Sessions', 'Users'],
      summary: 'List Sessions for User',
      description:
        'Lists all sessions for a specific user.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Admins, Agents, End users\n',
      operationId: 'ListUserSessions',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .delete('/api/v2/users/:user_id/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.BulkDeleteSessionsByUserIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Sessions'],
      summary: 'Bulk Delete Sessions',
      description:
        'Deletes all the sessions for a user.\n\n#### Allowed For\n\n* Admins, Agents, End users\n',
      operationId: 'BulkDeleteSessionsByUserId',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/:user_id/sessions/:session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowSessionParams,
    response: { 200: 'SessionResponse' },
    detail: {
      tags: ['Sessions'],
      summary: 'Show Session',
      description: '#### Allowed For\n\n* Admins, Agents, End users\n',
      operationId: 'ShowSession',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .delete('/api/v2/users/:user_id/sessions/:session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteSessionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Sessions'],
      summary: 'Delete Session',
      description: '#### Allowed For\n\n* Admins, Agents, End users\n',
      operationId: 'DeleteSession',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/:user_id/skips', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketSkipsParams,
    query: ApiModel.ListTicketSkipsQuery,
    response: { 200: 'TicketSkipsResponse' },
    detail: {
      tags: ['Ticket Skips'],
      summary: 'List Ticket Skips',
      description:
        'Archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in\nthe Support Help Center.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n* Agents with "View only" or higher reports permissions in Support.\n  These permissions are distinct from Explore permissions.\n* Agents retrieving their own skips\n',
      operationId: 'ListTicketSkips',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/suspension', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowUserSuspensionParams,
    response: { 200: 'SuspensionResponse', 404: ApiModel.ShowUserSuspensionResponse404 },
    detail: {
      tags: ['Users'],
      summary: "Show a User's Suspension",
      description:
        'Shows the suspension details for a user.\n\n#### Allowed For\n\n* Agents\n\n#### OAuth Scopes\n\nRequires one of the following OAuth scopes: `users:read` or `read`\n',
      operationId: 'ShowUserSuspension',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .put('/api/v2/users/:user_id/suspension', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateUserSuspensionParams,
    body: 'SuspensionUpdateRequest',
    response: {
      200: 'SuspensionResponse',
      400: ApiModel.UpdateUserSuspensionResponse400,
      404: ApiModel.UpdateUserSuspensionResponse404,
      422: ApiModel.UpdateUserSuspensionResponse422,
    },
    detail: {
      tags: ['Users'],
      summary: "Update a User's Suspension",
      description:
        'Updates the suspension details for a user. `suspended_channels` can be updated when [the messaging channel suspension feature](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only) is enabled on the account.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n\n#### OAuth Scopes\n\nRequires one of the following OAuth scopes: `users:write` or `write`\n',
      operationId: 'UpdateUserSuspension',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .post('/api/v2/users/:user_id/suspension', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateUserSuspensionParams,
    body: 'SuspensionCreateRequest',
    response: {
      201: 'SuspensionResponse',
      400: ApiModel.CreateUserSuspensionResponse400,
      404: ApiModel.CreateUserSuspensionResponse404,
      422: ApiModel.CreateUserSuspensionResponse422,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create a User Suspension',
      description:
        'Creates a suspension record for a user. A user can be suspended on specific channels via `suspended_channels`, when [the messaging channel suspension feature](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only) is enabled on the account.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n\n#### OAuth Scopes\n\nRequires one of the following OAuth scopes: `users:write` or `write`\n',
      operationId: 'CreateUserSuspension',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .delete('/api/v2/users/:user_id/suspension', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteUserSuspensionParams,
    response: {
      204: t.Void(),
      400: ApiModel.DeleteUserSuspensionResponse400,
      404: ApiModel.DeleteUserSuspensionResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete the User Suspension',
      description:
        'Unsuspends the user by deleting their suspension record.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n\n#### OAuth Scopes\n\nRequires one of the following OAuth scopes: `users:write` or `write`\n',
      operationId: 'DeleteUserSuspension',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/:user_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserTagsParams,
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'List User Tags',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'ListUserTags',
    },
  })
  .put('/api/v2/users/:user_id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PutUserTagsParams,
    body: 'TagsAddRequest',
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Add User Tags',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'PutUserTags',
    },
  })
  .post('/api/v2/users/:user_id/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SetUserTagsParams,
    body: 'TagsRequest',
    response: { 201: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Set User Tags',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'SetUserTags',
    },
  })
  .delete('/api/v2/users/:user_id/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteUserTagsParams,
    response: { 200: 'TagsByObjectIdResponse' },
    detail: {
      tags: ['Tags'],
      summary: 'Remove User Tags',
      description: '#### Allowed For\n\n* Agents\n',
      operationId: 'DeleteUserTags',
    },
  })
  .get('/api/v2/users/:user_id/tickets/assigned', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserAssignedTicketsParams,
    response: { 200: 'TicketsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List User Assigned Tickets',
      description: 'Lists tickets assigned to the specified user.',
      operationId: 'ListUserAssignedTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/tickets/assigned/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountUserAssignedTicketsParams,
    response: { 200: ApiModel.CountUserAssignedTicketsResponse200 },
    detail: {
      tags: ['Tickets'],
      summary: 'Count User Assigned Tickets',
      description:
        'Returns an approximate count of tickets assigned to the specified user. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents',
      operationId: 'CountUserAssignedTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/tickets/ccd', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserCCDTicketsParams,
    response: { 200: 'TicketsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List User CCD Tickets',
      description: "Lists tickets where the specified user is CC'd.",
      operationId: 'ListUserCCDTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/tickets/ccd/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CountUserCCDTicketsParams,
    response: { 200: ApiModel.CountUserCCDTicketsResponse200 },
    detail: {
      tags: ['Tickets'],
      summary: 'Count User CCD Tickets',
      description:
        "Returns an approximate count of tickets where the specified user is CC'd. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents",
      operationId: 'CountUserCCDTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/tickets/followed', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserFollowedTicketsParams,
    query: ApiModel.ListUserFollowedTicketsQuery,
    response: { 200: 'TicketsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List User Followed Tickets',
      description: 'Lists tickets the specified user is following.',
      operationId: 'ListUserFollowedTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/users/:user_id/tickets/requested', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListUserRequestedTicketsParams,
    query: ApiModel.ListUserRequestedTicketsQuery,
    response: { 200: 'TicketsResponse' },
    detail: {
      tags: ['Tickets'],
      summary: 'List User Requested Tickets',
      operationId: 'ListUserRequestedTickets',
      security: [{ oauth2: ['tickets:read'] }],
    },
  })
  .get('/api/v2/users/autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AutocompleteUsersQuery,
    response: { 200: 'UsersResponse', 400: ApiModel.AutocompleteUsersResponse400 },
    detail: {
      tags: ['Users'],
      summary: 'Autocomplete Users',
      description:
        'Returns an array of users whose name starts with the value specified in the `name` parameter.\nIt only returns users with no foreign identities.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'AutocompleteUsers',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .post('/api/v2/users/autocomplete', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AutocompleteUsersPostQuery,
    body: ApiModel.AutocompleteUsersPostBody,
    response: {
      200: 'UsersResponse',
      400: ApiModel.AutocompleteUsersPostResponse400,
      500: ApiModel.AutocompleteUsersPostResponse500,
    },
    detail: {
      tags: ['Users'],
      summary: 'Autocomplete Users by Request Body',
      description:
        'Returns an array of users whose name starts with the value specified in the `name` property in the request body.\nIt only returns users with no foreign identities.\n\nThis endpoint accepts the same parameters as the [GET method](#autocomplete-users-by-query-string) but they are specified in the request body instead of the query string.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'AutocompleteUsersPost',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/users/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.CountUsersQuery,
    response: { 200: 'CountResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Count Users',
      description:
        "Returns an approximate count of users. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe response includes a `refreshed_at` property in a `count` object that contains a timestamp indicating when the count was last updated.\n\n**Note**: When the count exceeds 100,000, the `refreshed_at` property may occasionally be null.\nThis indicates that the count is being updated in the background. The `count` object's `value` property is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n",
      operationId: 'CountUsers',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .post('/api/v2/users/create_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsersRequest',
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Create Many Users',
      description:
        "Accepts an array of up to 100 user objects.\n\n**Note**: To protect the data in your Zendesk account, bulk user imports are not enabled by default in Zendesk accounts. The account owner or an admin must contact [Zendesk Customer Support](https://support.zendesk.com/hc/en-us/articles/4408843597850) to enable the imports. A 403 Forbidden\nerror is returned if data imports are not enabled.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n\n#### Specifying an organization\n\nYou can assign a user to an existing organization by setting an\n`organization_id` property in the user object.\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n",
      operationId: 'CreateManyUsers',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .post('/api/v2/users/create_or_update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRequest',
    response: { 200: 'UserResponse', 201: 'UserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Create Or Update User',
      description:
        'Creates a user if the user does not already exist, or updates an existing user\nidentified by e-mail address or external ID.\n\nIf you don\'t specify a role parameter, the new user is assigned the role of end user.\n\nIf you need to create users without sending out a verification email, include a `"skip_verify_email": true` property in the body.\n\n#### External ID Case Sensitivity\n\nWhen providing an external id to identify an existing user to update, the search for the user record is not case sensitive.\n\nHowever, if an existing user is found, the system will update the user\'s external id to match the case of the external id used to find the user.\n\n#### Response Status Code\n\n- If the user already exists in Zendesk, a successful request returns a 200 OK status code.\n- If the user does not exist in Zendesk and is created, the request returns a 201 Created status code.\n- In both cases, the API responds with a JSON body containing the full user object, which includes the user\'s id and the fully-resolved URL to the user resource.\n\nExample response:\n```json\n{\n  "user": {\n    "id": 8929981612030,\n    "url": "https://{subdomain}.zendesk.com/api/v2/users/8929981612030",\n  ...\n  }\n}\n```\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n',
      operationId: 'CreateOrUpdateUser',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .post('/api/v2/users/create_or_update_many', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsersRequest',
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Create Or Update Many Users',
      description:
        "Accepts an array of up to 100 user objects. For each user, the user is created if it does not\nalready exist, or the existing user is updated.\n\n**Note**: To protect the data in your Zendesk account, bulk user imports are not enabled by default in Zendesk accounts. The account owner or an admin must contact [Zendesk Customer Support](https://support.zendesk.com/hc/en-us/articles/4408843597850) to enable the imports. A 403 Forbidden\nerror is returned if data imports are not enabled.\n\nEach individual user object can identify an existing user by `email` or by `external_id`.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n",
      operationId: 'CreateOrUpdateManyUsers',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .delete('/api/v2/users/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DestroyManyUsersQuery,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Bulk Delete Users',
      description:
        "Accepts a comma-separated list of up to 100 user ids.\n\nThe request takes an `ids` or an `external_ids` query parameter.\n\n#### Allowed for\n\n* Admins\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n",
      operationId: 'DestroyManyUsers',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .post('/api/v2/users/logout_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.LogoutManyUsersQuery,
    response: { 202: ApiModel.LogoutManyUsersResponse202 },
    detail: {
      tags: ['Users'],
      summary: 'Logout many users',
      description:
        'Accepts a comma-separated list of up to 100 user ids.\n\n#### Allowed For:\n\n* Admins\n',
      operationId: 'LogoutManyUsers',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowCurrentUserQuery,
    response: { 200: 'CurrentUserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Show Self',
      description:
        'The endpoint returns [user information](/api-reference/ticketing/users/users/) and an `authenticity_token`.\n\n#### Allowed For\n\n* Anonymous users\n\n#### Authenticity Token\n\nZendesk API calls made by end users from a Zendesk help center must include `authenticity_token` in the `X-CSRF-Token` HTTP header. This helps prevent [cross-site request forgery (CSRF)](https://en.wikipedia.org/wiki/Cross-site_request_forgery) attacks.\n\nFor an example using an authenticity token, see the AJAX request in the [Upgrading from Templating API v1](https://developer.zendesk.com/documentation/help_center/help-center-templates/v1#jquery) documentation.\n',
      operationId: 'ShowCurrentUser',
    },
  })
  .delete('/api/v2/users/me/logout', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Sessions'],
      summary: 'Delete the Authenticated Session',
      description:
        "Deletes the current session. In practice, this only works when using session auth for requests, such as client-side requests\nmade from a Zendesk app. When using OAuth or basic authentication, you don't have a current session so this endpoint has no effect.\n\n#### Allowed For\n\n* Admins, Agents, End users\n",
      operationId: 'DeleteAuthenticatedSession',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/me/oauth/clients', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OAuthClientsResponse' },
    detail: {
      tags: ['OAuth Clients'],
      summary: "List Current User's Clients",
      description:
        'Returns the OAuth clients owned by the current user.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
      operationId: 'ListCurrentUserOAuthClients',
      security: [{ oauth2: ['read'] }],
    },
  })
  .get('/api/v2/users/me/session', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SessionResponse' },
    detail: {
      tags: ['Sessions'],
      summary: 'Show the Currently Authenticated Session',
      description: '#### Allowed For\n\n* Admins, Agents, End users\n',
      operationId: 'ShowCurrentlyAuthenticatedSession',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/users/me/session/renew', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RenewSessionResponse' },
    detail: {
      tags: ['Sessions'],
      summary: 'Renew the current session',
      description: '#### Allowed For\n\n* Admins, Agents, End users\n',
      operationId: 'RenewCurrentSession',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .get('/api/v2/users/me/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserSettingsResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Show Current User Settings',
      description:
        'Returns the settings for the currently authenticated user. This includes UI preferences for onboarding, tooltips, keyboard shortcuts, theme preferences, and other feature toggles.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowCurrentUserSettings',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .put('/api/v2/users/me/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserSettingsUpdateRequest',
    response: {
      200: 'UserSettingsResponse',
      400: ApiModel.UpdateCurrentUserSettingsResponse400,
      401: ApiModel.UpdateCurrentUserSettingsResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Update Current User Settings',
      description:
        'Updates the settings for the currently authenticated user. This includes UI preferences for onboarding, tooltips, keyboard shortcuts, theme preferences, and other feature toggles.\n\nSettings are grouped into:\n- **Support**: Support UI preferences (onboarding, tooltips, shortcuts, theme)\n- **admin_center**: Admin Center UI preferences (navigation, onboarding)\n- **shared_views_order**: Optional array of view IDs for custom ordering\n- **agent_home_pinned_views**: Optional ordered array of view IDs pinned in the Agent Home sidebar (max 8)\n\nOnly the specified settings will be updated. Other settings will remain unchanged.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'UpdateCurrentUserSettings',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .post('/api/v2/users/request_create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRequest',
    response: { 200: ApiModel.RequestUserCreateResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Request User Create',
      description:
        'Sends the owner a reminder email to update their subscription so more agents can be created.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'RequestUserCreate',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SearchUsersQuery,
    response: { 200: 'UsersResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Search Users',
      description:
        'Returns an array of users who meet the search criteria.\n\nReturns up to 100 records per page to a maximum of 10,000 records per query. See [Using offset pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'SearchUsers',
      security: [{ oauth2: ['users:read'] }, { oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/users/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ShowManyUsersQuery,
    response: { 200: 'UsersResponse', 400: ApiModel.ShowManyUsersResponse400 },
    detail: {
      tags: ['Users'],
      summary: 'Show Many Users',
      description:
        'Accepts a comma-separated list of up to 100 user ids or external ids.\n\n#### Allowed For:\n\n* Agents\n',
      operationId: 'ShowManyUsers',
      security: [{ oauth2: ['users:read'] }],
    },
  })
  .put('/api/v2/users/update_many', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UpdateManyUsersQuery,
    body: ApiModel.UpdateManyUsersBody,
    response: { 200: 'JobStatusResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Update Many Users',
      operationId: 'UpdateManyUsers',
      security: [{ oauth2: ['users:write'] }],
    },
  })
  .get('/api/v2/views', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListViewsQuery,
    response: { 200: 'ViewsResponse' },
    detail: {
      tags: ['Views'],
      summary: 'List Views',
      description:
        'Lists shared and personal views available to the current user.\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each view, if present\n| permissions      | The permissions for each view\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListViews',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .post('/api/v2/views', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ViewRequest',
    response: { 200: 'ViewResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Create View',
      description:
        '#### Allowed For\n\n* Agents\n\n#### JSON Format\n\nThe JSON format consists of one property, a `view` object that lists the values to set when the view is created.\n\n**Note**: The request must include at least one condition in the `all` array that checks one of the following fields: `status`, `type`, `group_id`, `assignee_id`, or `requester_id`.\n\n| Name        | Description\n| ----------- | -----------\n| title       | Required. The title of the view\n| all         | Required. An array of one or more conditions. A ticket must meet all of them to be included in the view. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\n| any         | An array of one or more conditions. A ticket must meet any of them to be included in the view. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\n| description | The description of the view\n| active      | Allowed values are true or false. Determines if the view is displayed or not\n| output      | An object that specifies the columns to display. Example: `"output": {"columns": ["status", "description", "priority"]}`. See [View columns](#view-columns)\n| restriction | An object that describes who can access the view. To give all agents access to the view, omit this property\n\nThe `restriction` object has the following properties.\n\n| Name | Comment\n| ---- | -------\n| type | Allowed values are "Group" or "User"\n| id   | The numeric ID of a single group or user\n| ids  | The numeric IDs of a single or more groups. Recommended for "Group" `type`\n\nIf `type` is "Group", the `ids` property is the preferred method of specifying the group id or ids.\n\n#### Example Request Body\n\n```js\n{\n  "view": {\n    "title": "Kelly\'s tickets",\n    "raw_title": "{{dc.tickets_assigned_to_kelly}}",\n    "description": "Tickets that are assigned to Kelly",\n    "active": true,\n    "restriction": {\n      "type": "User",\n      "id": "213977756"\n    },\n    "all": [\n      {\n        "field": "status",\n        "operator": "less_than",\n        "value": "solved"\n      },\n      {\n        "field": "group_id",\n        "operator": "is",\n        "value": "24000932"\n      },\n      {\n        "field": "custom_fields_360011872073",\n        "operator": "is",\n        "value": "Canada"\n      },\n      ...\n    ],\n    "output": {\n      "columns": ["status", "requester", "assignee"],\n      "group_by": "assignee",\n      "group_order": "desc",\n      "sort_by": "status",\n      "sort_order": "desc"\n    }\n  }\n}\n```\n\n#### View columns\n\nThe `output` request parameter lets you specify what columns to include in the view in the agent interface. Example: `"output": {"columns": ["status", "description", "priority"]}`. The following table lists possible columns for views in the agent UI and the corresponding values in the `columns` array.\n\nFor custom fields, specify the id of the custom field in the `columns` array.\n\nYou can specify a total of 10 columns to a view.\n\n| View column title in UI     | Value                |\n|---------------------------- | -------------------- |\n| Assigned                    | `assigned`           |\n| Assignee                    | `assignee`           |\n| Due Date                    | `due_date`           |\n| Group                       | `group`              |\n| ID                          | `nice_id`            |\n| Updated                     | `updated`            |\n| Assignee updated            | `updated_assignee`   |\n| Requester updated           | `updated_requester`  |\n| Updater                     | `updated_by_type`    |\n| Organization                | `organization`       |\n| Priority                    | `priority`           |\n| Requested                   | `created`            |\n| Requester                   | `requester`          |\n| Requester language          | `locale_id`          |\n| Satisfaction                | `satisfaction_score` |\n| Solved                      | `solved`             |\n| Status category             | `status`             |\n| Subject                     | `description`        |\n| Submitter                   | `submitter`          |\n| Ticket form                 | `ticket_form`        |\n| Type                        | `type`               |\n| Brand                       | `brand`              |\n| Ticket status               | `custom_status_id`   |\n\n#### View sorting\n\nYou can group and sort items in the view by adding items to the `output` parameter:\n\n| Attribute                   | Description\n|-----------------------------| -----------\n| `group_by`, `sort_by`       | Sort or group the tickets by a column in the [View columns](#view-columns) table. The `description`, `submitter` and `custom_status_id` columns are not supported\n| `group_order`, `sort_order` | Either "asc" or "desc"\n',
      operationId: 'CreateView',
      security: [{ oauth2: ['ticket_views:write'] }],
    },
  })
  .get('/api/v2/views/:view_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowViewParams,
    query: ApiModel.ShowViewQuery,
    response: { 200: 'ViewResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Show View',
      description:
        'In addition to numeric IDs, the `view_id` path parameter accepts the string\naliases `"incoming"`, `"my"`, and `"my_groups"` to retrieve the\ncorresponding built-in views.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ShowView',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .put('/api/v2/views/:view_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateViewParams,
    body: 'ViewUpdateRequest',
    response: { 200: 'ViewResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Update View',
      description:
        '#### Allowed For\n\n* Agents\n\n#### JSON Format\n\n The PUT request takes one property, a `view` object that lists the values to update. All properties are optional.\n\n**Note**: Updating a condition updates the containing array, clearing the other conditions. Include all your conditions when updating any condition.\n\n| Name        | Description\n| ----------- | -----------\n| title       | The title of the view\n| all         | An array of one or more conditions. A ticket must meet all the conditions to be included in the view. The PUT request replaces all existing conditions. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\n| any         | An array of one or more conditions. A ticket must meet any of them to be included in the view. At least one `all` condition must be defined with the `any` conditions. The PUT request replaces all existing `any` conditions. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\n| active      | Allowed values are true or false. Determines if the view is displayed or not\n| output      | An object that specifies the columns to display. Example: `"output": {"columns": ["status", "description," "priority"]}`. See [View columns](#view-columns)\n| restriction | An object that describes who can access the view. To give all agents access to the view, omit this property\n\nThe `restriction` object has the following properties.\n\n| Name | Comment\n| ---- | -------\n| type | Allowed values are "Group" or "User"\n| id   | The numeric ID of a single group or user\n| ids  | The numeric IDs of a single or more groups. Recommended for "Group" `type`\n\nIf `type` is "Group", the `ids` property is the preferred method of specifying the group id or ids.\n\nYou can also update how items are sorted and grouped. See [View sorting](#view-sorting) in Create View.\n\n#### Example Request Body\n\n```js\n{\n  "view": {\n    "title": "Code red tickets",\n    "restriction": {\n      "type": "Group",\n      "ids": [10052, 10057, 10062, 10002]\n    },\n    "all": [\n      {\n        "field": "priority",\n        "operator": "is",\n        "value": "urgent"\n      }\n    ],\n    "output": {\n      "columns": ["status", "requester", "assignee", "updated"]\n    }\n  }\n}\n```\n',
      operationId: 'UpdateView',
      security: [{ oauth2: ['ticket_views:write'] }],
    },
  })
  .delete('/api/v2/views/:view_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteViewParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Views'],
      summary: 'Delete View',
      description: '#### Allowed For\n* Agents\n',
      operationId: 'DeleteView',
      security: [{ oauth2: ['ticket_views:write'] }],
    },
  })
  .get('/api/v2/views/:view_id/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetViewCountParams,
    response: { 200: 'ViewCountResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Count Tickets in View',
      description:
        'Returns the ticket count for a single view.\n\nThis endpoint is rate limited to 5 requests per minute, per view, per agent.\n\n#### View Counts\n\nThe view count endpoints, Count Tickets in View (this endpoint) and [Count Tickets in Views](#count-tickets-in-views), let you estimate how many tickets remain in a view without having to retrieve the entire view. They\'re designed to help estimate view size. From a business perspective, accuracy becomes less relevant as view size increases.\n\nTo ensure quality of service, these counts are cached more heavily as the number of tickets in a view grows. For a view with thousands of tickets, you can expect the count to be cached for 60-90 minutes. As a result, the count may not reflect the actual number of tickets in your view.\n\nView counts are represented as JSON objects with the following attributes:\n\n| Name            | Type        | Comment\n| --------------- | ------------| -------\n| view_id         | integer     | The id of the view\n| url             | string      | The API url of the count\n| value           | integer     | The cached number of tickets in the view. Can also be null if the system is loading and caching new data. Not to be confused with 0 tickets\n| pretty          | string      | A pretty-printed text approximation of the view count\n| fresh           | boolean     | false if the cached data is stale and the system is still loading and caching new data\n| active          | boolean     | Only active views if true, inactive views if false, all views if null.\n\n#### Example\n```js\n{\n  "view_count": {\n    "view_id": 25,\n    "url":     "https://company.zendesk.com/api/v2/views/25/count",\n    "value":   719,\n    "pretty":  "~700",\n    "fresh":   true\n  }\n}\n```\n',
      operationId: 'GetViewCount',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .get('/api/v2/views/:view_id/execute', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ExecuteViewParams,
    query: ApiModel.ExecuteViewQuery,
    response: { 200: 'ViewResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Execute View',
      description:
        "Returns the column titles and the rows of the specified view.\n\nThe `columns` array lists the view's column titles and includes only views parameters.\n\nThe `rows` array lists the values of each column for each ticket and includes parameters from both views and tickets. Though not displayed in the view, a partial ticket object is included with each row object.\n\n**Note**: To get the full ticket objects for a specified view, use [List Tickets from a View](#list-tickets-from-a-view).\n\nThis endpoint is rate limited to 5 requests per minute, per view, per agent. This rate limit includes activity in Zendesk Support. An API script is more likely to encounter rate limit errors if the authenticating agent or admin is concurrently active in Zendesk Support.\n\nThe view execution system is designed for periodic rather than high-frequency API usage. In particular, views called very frequently may be cached by Zendesk. This means that the API client will still receive a result, but that result may have been computed at any time within the last 10 minutes.\n\nZendesk recommends using the Incremental Ticket Export endpoint to get the latest changes. You can call it more often, and it returns all the tickets that changed since the last poll. For details and rate limits, see [Incremental Exports](/api-reference/ticketing/ticket-management/incremental_exports/).\n\nView output sorting can be controlled by passing the `sort_by` and `sort_order` parameters in the format described in the table in [Preview Views](#preview-views).\n\n#### Allowed For\n\n* Agents\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n",
      operationId: 'ExecuteView',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .get('/api/v2/views/:view_id/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ExportViewParams,
    response: { 200: 'ViewExportResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Export View',
      description:
        'Returns the csv attachment of the specified view if possible. Enqueues a job to produce the csv if necessary.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ExportView',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .get('/api/v2/views/:view_id/tickets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ListTicketsFromViewParams,
    query: ApiModel.ListTicketsFromViewQuery,
    response: { 200: 'TicketsResponse' },
    detail: {
      tags: ['Views'],
      summary: 'List Tickets From a View',
      description:
        '#### Allowed For\n\n* Agents\n\n#### Pagination\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
      operationId: 'ListTicketsFromView',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .get('/api/v2/views/active', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListActiveViewsQuery,
    response: { 200: 'ViewsResponse' },
    detail: {
      tags: ['Views'],
      summary: 'List Active Views',
      description:
        'Lists active shared and personal views available to the current user.\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each view, if present\n| permissions      | The permissions for each view\n\n#### Pagination\n\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListActiveViews',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .get('/api/v2/views/compact', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ViewsResponse' },
    detail: {
      tags: ['Views'],
      summary: 'List Views - Compact',
      description:
        'A compacted list of shared and personal views available to the current user. This endpoint never returns more than 32 records and does not respect the "per_page" option.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListCompactViews',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .get('/api/v2/views/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ViewsCountResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Count Views',
      description:
        'Returns an approximate count of shared and personal views available to the current user. If the count exceeds 100,000, the count will return a cached result.  This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents',
      operationId: 'CountViews',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .get('/api/v2/views/count_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.GetViewCountsQuery,
    response: { 200: 'ViewCountsResponse', 429: 'Errors' },
    detail: {
      tags: ['Views'],
      summary: 'Count Tickets in Views',
      description:
        "Returns the ticket count of each view in a list of views. Accepts up to 20 view ids per request. For the ticket count of a single view, see [Count Tickets in View](#count-tickets-in-view).\n\nOnly returns values for personal and shared views accessible to the user performing the request.\n\n***Note:***\nDue to the asynchronous operation of computing the counts for the requested views, some of the views' counts could be null. This means that the system is still computing the count for that view.\nPeriodically issue another request until all of the views' counts in the response are integers greater than zero. \n\n#### Rate limiting\n\nThis endpoint is rate limited to 6 requests every 1 minute.\n\n#### Allowed For\n\n* Agents\n",
      operationId: 'GetViewCounts',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .get('/api/v2/views/definitions', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.ListViewDefinitionsResponse200 },
    detail: {
      tags: ['Views'],
      summary: 'List View Filter Definitions',
      description:
        'Returns the definitions of the conditions and actions a view can perform.\nThe definitions include conditions, output columns, groupable fields, and\nsortable fields.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'ListViewDefinitions',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .delete('/api/v2/views/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.BulkDeleteViewsQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Views'],
      summary: 'Bulk Delete Views',
      description:
        'Deletes the views corresponding to the provided list of IDs.\n\n#### Allowed For\n* Agents\n',
      operationId: 'BulkDeleteViews',
      security: [{ oauth2: ['ticket_views:write'] }],
    },
  })
  .post('/api/v2/views/preview', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.PreviewViewsQuery,
    body: 'ViewPreviewRequest',
    response: { 200: 'ViewResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Preview Views',
      description:
        'You can preview views by constructing the conditions in the proper format and nesting them under the `view` property. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference/). The output can also be controlled by passing in any of the following parameters and nesting them under the `output` property.\n\n| Name            | Type    | Comment\n| --------------- | ------- | -------\n| columns         | Array   | The ticket fields to display. System fields are looked up by name, custom fields by title or id. See the [View columns](#view-columns) table\n| group_by        | String  | When present, the field by which the tickets are grouped\n| group_order     | String  | The direction the tickets are grouped. May be one of "asc" or "desc"\n| sort_order      | String  | The direction the tickets are sorted. May be one of "asc" or "desc"\n| sort_by         | String  | The ticket field used for sorting. This will either be a title or a custom field id.\n\nThis endpoint is rate limited to 5 requests per minute, per view, per agent.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'PreviewViews',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .post('/api/v2/views/preview/count', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ViewPreviewCountRequest',
    response: { 200: 'ViewCountResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Preview Ticket Count',
      description:
        'Returns the ticket count for a single preview.\n\n#### Allowed For\n\n* Agents\n',
      operationId: 'PreviewCount',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .get('/api/v2/views/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SearchViewsQuery,
    response: { 200: 'ViewsResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Search Views',
      description:
        '#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported. For more information, see [Side-loading](/documentation/ticketing/using-the-zendesk-api/side_loading/).\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each view, if present\n| permissions      | The permissions for each view\n',
      operationId: 'SearchViews',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .get('/api/v2/views/show_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ListViewsByIdQuery,
    response: { 200: 'ViewsResponse' },
    detail: {
      tags: ['Views'],
      summary: 'List Views By ID',
      description:
        '#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each view, if present\n| permissions      | The permissions for each view\n',
      operationId: 'ListViewsById',
      security: [{ oauth2: ['ticket_views:read'] }],
    },
  })
  .put('/api/v2/views/update_many', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ViewsResponse' },
    detail: {
      tags: ['Views'],
      summary: 'Update Many Views',
      description:
        '#### Allowed For\n\n* Agents\n\n#### Request Parameters\n\nThe PUT request expects a `views` object that lists the views to update.\n\nEach view may have the following properties:\n\n| Name     | Mandatory | Description\n| -------- | --------- | -----------\n| id       | yes       | The ID of the view to update\n| position | no        | The new position of the view\n| active   | no        | The active status of the view (true or false)\n\n#### Example Request Body\n\n```js\n{\n  "views": [\n    {"id": 25, "position": 3},\n    {"id": 23, "position": 5},\n    {"id": 27, "position": 9},\n    {"id": 22, "position": 7}\n  ]\n}\n```\n',
      operationId: 'UpdateManyViews',
      security: [{ oauth2: ['ticket_views:write'] }],
    },
  })
  .get('/api/v2/workspaces', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WorkspaceResponse' },
    detail: {
      tags: ['Workspaces'],
      summary: 'List Workspaces',
      description: '#### Allowed For\n\n* Admins, Agents\n',
      operationId: 'ListWorkspaces',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .post('/api/v2/workspaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.CreateWorkspaceBody,
    response: { 201: ApiModel.CreateWorkspaceResponse201 },
    detail: {
      tags: ['Workspaces'],
      summary: 'Create Workspace',
      description: '#### Allowed For\n\n* Admins\n',
      operationId: 'CreateWorkspace',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .get('/api/v2/workspaces/:workspace_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ShowWorkspaceParams,
    response: { 200: ApiModel.ShowWorkspaceResponse200 },
    detail: {
      tags: ['Workspaces'],
      summary: 'Show Workspace',
      description: '#### Allowed For\n* Admins\n',
      operationId: 'ShowWorkspace',
      security: [{ oauth2: ['account_settings:read'] }],
    },
  })
  .put('/api/v2/workspaces/:workspace_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateWorkspaceParams,
    body: ApiModel.UpdateWorkspaceBody,
    response: { 200: ApiModel.UpdateWorkspaceResponse200 },
    detail: {
      tags: ['Workspaces'],
      summary: 'Update Workspace',
      description: '#### Allowed For\n* Admins',
      operationId: 'UpdateWorkspace',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .delete('/api/v2/workspaces/:workspace_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.DeleteWorkspaceParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Workspaces'],
      summary: 'Delete Workspace',
      description: '#### Allowed For\n* Admins\n',
      operationId: 'DeleteWorkspace',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .delete('/api/v2/workspaces/destroy_many', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.DestroyManyWorkspacesQuery,
    response: { 200: ApiModel.DestroyManyWorkspacesResponse200 },
    detail: {
      tags: ['Workspaces'],
      summary: 'Bulk Delete Workspaces',
      description: '#### Allowed For\n* Admins\n',
      operationId: 'DestroyManyWorkspaces',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
  .put('/api/v2/workspaces/reorder', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.ReorderWorkspacesBody,
    response: { 200: ApiModel.ReorderWorkspacesResponse200 },
    detail: {
      tags: ['Workspaces'],
      summary: 'Reorder Workspaces',
      description: '#### Allowed For\n* Admins\n',
      operationId: 'ReorderWorkspaces',
      security: [{ oauth2: ['account_settings:write'] }],
    },
  })
