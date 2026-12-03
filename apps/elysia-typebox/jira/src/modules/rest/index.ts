import { Elysia, t } from 'elysia'
import {
  ActorInputBeanSchema,
  ActorsMapSchema,
  AddAtlassianTeamRequestSchema,
  AddFieldBeanSchema,
  AddGroupBeanSchema,
  AddIssueTypesToContextSchema,
  AddNotificationsDetailsSchema,
  AddSecuritySchemeLevelsRequestBeanSchema,
  AnnouncementBannerConfigurationSchema,
  AnnouncementBannerConfigurationUpdateSchema,
  AppWorkflowTransitionRuleSchema,
  ApplicationSchema,
  ApplicationPropertySchema,
  ApplicationRoleSchema,
  ApprovalConfigurationSchema,
  ApprovalConfigurationPreviewSchema,
  ArchiveIssueAsyncRequestSchema,
  ArchivedIssuesFilterRequestSchema,
  AssociateFieldConfigurationsWithIssueTypesRequestSchema,
  AssociateSecuritySchemeWithProjectDetailsSchema,
  AssociatedItemBeanSchema,
  AssociationContextObjectSchema,
  AttachmentSchema,
  AttachmentArchiveEntrySchema,
  AttachmentArchiveImplSchema,
  AttachmentArchiveItemReadableSchema,
  AttachmentArchiveMetadataReadableSchema,
  AttachmentMetadataSchema,
  AttachmentSettingsSchema,
  AuditEntrySchema,
  AuditPageSchema,
  AuditRecordBeanSchema,
  AuditRecordsSchema,
  AuditUserSchema,
  AuditUserAvatarUrlsSchema,
  AutoCompleteSuggestionSchema,
  AutoCompleteSuggestionsSchema,
  AvailableDashboardGadgetSchema,
  AvailableDashboardGadgetsResponseSchema,
  AvailableWorkflowConnectRuleSchema,
  AvailableWorkflowForgeRuleSchema,
  AvailableWorkflowSystemRuleSchema,
  AvailableWorkflowTriggerTypesSchema,
  AvailableWorkflowTriggersSchema,
  AvatarSchema,
  AvatarUrlsBeanSchema,
  AvatarsSchema,
  BoardColumnPayloadSchema,
  BoardFeaturePayloadSchema,
  BoardFeaturesPayloadSchema,
  BoardPayloadSchema,
  BoardsPayloadSchema,
  BulkAgentSessionInvocationSchema,
  BulkAgentSessionItemErrorSchema,
  BulkAgentSessionOutcomeSchema,
  BulkAgentSessionsResponseSchema,
  BulkChangeOwnerDetailsSchema,
  BulkChangelogRequestBeanSchema,
  BulkChangelogResponseBeanSchema,
  BulkContextualConfigurationSchema,
  BulkCustomFieldOptionCreateRequestSchema,
  BulkCustomFieldOptionUpdateRequestSchema,
  BulkEditActionErrorSchema,
  BulkEditGetFieldsSchema,
  BulkEditShareableEntityRequestSchema,
  BulkEditShareableEntityResponseSchema,
  BulkFetchIssueRequestBeanSchema,
  BulkIssueIsWatchingSchema,
  BulkIssuePropertyUpdateRequestSchema,
  BulkIssueResultsSchema,
  BulkOperationErrorResponseSchema,
  BulkOperationErrorResultSchema,
  BulkOperationProgressSchema,
  BulkPermissionGrantsSchema,
  BulkPermissionsRequestBeanSchema,
  BulkPolicyOperationResponseSchema,
  BulkProjectPermissionGrantsSchema,
  BulkProjectPermissionsSchema,
  BulkProjectPolicyRequestSchema,
  BulkRedactionRequestSchema,
  BulkRedactionResponseSchema,
  BulkStartAgentSessionsBatchRequestSchema,
  BulkStartUniformAgentSessionsRequestSchema,
  BulkTransitionGetAvailableTransitionsSchema,
  BulkTransitionSubmitInputSchema,
  BulkWorklogKeyRequestBeanSchema,
  BulkWorklogKeyResponseBeanSchema,
  CardLayoutSchema,
  CardLayoutFieldSchema,
  ChangeDetailsSchema,
  ChangeFilterOwnerSchema,
  ChangedValueBeanSchema,
  ChangedWorklogSchema,
  ChangedWorklogsSchema,
  ChangelogSchema,
  ColumnItemSchema,
  ColumnRequestBodySchema,
  CommentSchema,
  ComponentIssuesCountSchema,
  ComponentJsonBeanSchema,
  ComponentWithIssueCountSchema,
  CompoundClauseSchema,
  ConditionGroupConfigurationSchema,
  ConditionGroupPayloadSchema,
  ConditionGroupUpdateSchema,
  ConfigurationSchema,
  ConfigurationsListParametersSchema,
  ConnectCustomFieldValueSchema,
  ConnectCustomFieldValuesSchema,
  ConnectModuleSchema,
  ConnectModulesSchema,
  ContainerForProjectFeaturesSchema,
  ContainerForRegisteredWebhooksSchema,
  ContainerForWebhookIDsSchema,
  ContainerOfWorkflowSchemeAssociationsSchema,
  ContentItemSchema,
  ContextSchema,
  ContextDefaultValueUpdateSchema,
  ContextDefaultValuesSchema,
  ContextForProjectAndIssueTypeSchema,
  ContextualConfigurationSchema,
  ConvertedJQLQueriesSchema,
  CreateCrossProjectReleaseRequestSchema,
  CreateCustomFieldContextSchema,
  CreateCustomFieldRequestSchema,
  CreateDateFieldRequestSchema,
  CreateExclusionRulesRequestSchema,
  CreateFieldAssociationSchemeLinksBeanSchema,
  CreateFieldAssociationSchemeRequestSchema,
  CreateFieldAssociationSchemeResponseSchema,
  CreateIssueSecuritySchemeDetailsSchema,
  CreateIssueSourceRequestSchema,
  CreateNotificationSchemeDetailsSchema,
  CreatePermissionHolderRequestSchema,
  CreatePermissionRequestSchema,
  CreatePlanOnlyTeamRequestSchema,
  CreatePlanRequestSchema,
  CreatePriorityDetailsSchema,
  CreatePrioritySchemeDetailsSchema,
  CreateProjectDetailsSchema,
  CreateResolutionDetailsSchema,
  CreateSchedulingRequestSchema,
  CreateUiModificationDetailsSchema,
  CreateUpdateRoleRequestBeanSchema,
  CreatedIssueSchema,
  CreatedIssuesSchema,
  CustomContextVariableSchema,
  CustomFieldConfigurationsSchema,
  CustomFieldContextSchema,
  CustomFieldContextDefaultValueSchema,
  CustomFieldContextDefaultValueCascadingOptionSchema,
  CustomFieldContextDefaultValueDateSchema,
  CustomFieldContextDefaultValueDateTimeSchema,
  CustomFieldContextDefaultValueFloatSchema,
  CustomFieldContextDefaultValueForgeDateTimeFieldSchema,
  CustomFieldContextDefaultValueForgeGroupFieldSchema,
  CustomFieldContextDefaultValueForgeMultiGroupFieldSchema,
  CustomFieldContextDefaultValueForgeMultiStringFieldSchema,
  CustomFieldContextDefaultValueForgeMultiUserFieldSchema,
  CustomFieldContextDefaultValueForgeNumberFieldSchema,
  CustomFieldContextDefaultValueForgeObjectFieldSchema,
  CustomFieldContextDefaultValueForgeStringFieldSchema,
  CustomFieldContextDefaultValueForgeUserFieldSchema,
  CustomFieldContextDefaultValueLabelsSchema,
  CustomFieldContextDefaultValueLongTextSchema,
  CustomFieldContextDefaultValueMultiUserPickerSchema,
  CustomFieldContextDefaultValueMultipleGroupPickerSchema,
  CustomFieldContextDefaultValueMultipleOptionSchema,
  CustomFieldContextDefaultValueMultipleVersionPickerSchema,
  CustomFieldContextDefaultValueProjectSchema,
  CustomFieldContextDefaultValueReadOnlySchema,
  CustomFieldContextDefaultValueSingleGroupPickerSchema,
  CustomFieldContextDefaultValueSingleOptionSchema,
  CustomFieldContextDefaultValueSingleVersionPickerSchema,
  CustomFieldContextDefaultValueTextAreaSchema,
  CustomFieldContextDefaultValueTextFieldSchema,
  CustomFieldContextDefaultValueURLSchema,
  CustomFieldContextDefaultValueUpdateSchema,
  CustomFieldContextDefaultValuesUpdateSchema,
  CustomFieldContextOptionSchema,
  CustomFieldContextProjectMappingSchema,
  CustomFieldContextSingleUserPickerDefaultsSchema,
  CustomFieldContextUpdateDetailsSchema,
  CustomFieldCreatedContextOptionsListSchema,
  CustomFieldDefinitionJsonBeanSchema,
  CustomFieldOptionSchema,
  CustomFieldOptionCreateSchema,
  CustomFieldOptionUpdateSchema,
  CustomFieldPayloadSchema,
  CustomFieldReplacementSchema,
  CustomFieldUpdatedContextOptionsListSchema,
  CustomFieldValueUpdateSchema,
  CustomFieldValueUpdateDetailsSchema,
  CustomTemplateOptionsSchema,
  CustomTemplateRequestDTOSchema,
  CustomTemplatesProjectDetailsSchema,
  DashboardSchema,
  DashboardDetailsSchema,
  DashboardGadgetSchema,
  DashboardGadgetPositionSchema,
  DashboardGadgetResponseSchema,
  DashboardGadgetSettingsSchema,
  DashboardGadgetUpdateRequestSchema,
  DataClassificationLevelsBeanSchema,
  DataClassificationTagBeanSchema,
  DateRangeFilterRequestSchema,
  DefaultLevelValueSchema,
  DefaultShareScopeSchema,
  DefaultWorkflowSchema,
  DefaultWorkflowEditorResponseSchema,
  DeleteAndReplaceVersionBeanSchema,
  DeleteFieldAssociationSchemeResponseSchema,
  DetailedErrorCollectionSchema,
  DocumentVersionSchema,
  DuplicatePlanRequestSchema,
  EditTemplateRequestSchema,
  EntityPropertySchema,
  EntityPropertyDetailsSchema,
  ErrorSchema,
  ErrorCollectionSchema,
  ErrorCollectionsSchema,
  ErrorMessageSchema,
  ErrorResponseSchema,
  ErrorsSchema,
  EventNotificationSchema,
  ExpandPrioritySchemePageSchema,
  ExportArchivedIssuesTaskProgressResponseSchema,
  FailedWebhookSchema,
  FailedWebhooksSchema,
  FieldSchema,
  FieldAssociationItemPayloadSchema,
  FieldAssociationParametersSchema,
  FieldAssociationSchemeFieldSearchResultSchema,
  FieldAssociationSchemeLinksSchema,
  FieldAssociationSchemeLinksBeanSchema,
  FieldAssociationSchemeMatchedFiltersSchema,
  FieldAssociationSchemeProjectSearchResultSchema,
  FieldAssociationsRequestSchema,
  FieldCapabilityPayloadSchema,
  FieldChangedClauseSchema,
  FieldConfigurationSchema,
  FieldConfigurationDetailsSchema,
  FieldConfigurationIssueTypeItemSchema,
  FieldConfigurationItemSchema,
  FieldConfigurationItemsDetailsSchema,
  FieldConfigurationSchemeSchema,
  FieldConfigurationSchemeProjectAssociationSchema,
  FieldConfigurationSchemeProjectsSchema,
  FieldConfigurationToIssueTypeMappingSchema,
  FieldCreateMetadataSchema,
  FieldDetailsSchema,
  FieldIdentifierObjectSchema,
  FieldLastUsedSchema,
  FieldLayoutConfigurationSchema,
  FieldLayoutPayloadSchema,
  FieldLayoutSchemePayloadSchema,
  FieldMetadataSchema,
  FieldProjectAssociationSchema,
  FieldReferenceDataSchema,
  FieldSchemePayloadSchema,
  FieldSchemeToFieldsPartialFailureSchema,
  FieldSchemeToFieldsResponseSchema,
  FieldSchemeToProjectsPartialFailureSchema,
  FieldSchemeToProjectsRequestSchema,
  FieldSchemeToProjectsResponseSchema,
  FieldUpdateOperationSchema,
  FieldValueClauseSchema,
  FieldWasClauseSchema,
  FieldsSchema,
  Fields2Schema,
  FieldsSchemeItemParameterSchema,
  FieldsSchemeItemWorkTypeParameterSchema,
  FilterSchema,
  FilterDetailsSchema,
  FilterSubscriptionSchema,
  FilterSubscriptionsListSchema,
  ForgePanelProjectPinAsyncResponseSchema,
  ForgePanelProjectPinRequestSchema,
  ForgePanelProjectPinStatusSchema,
  ForgePanelProjectPinStatusRequestSchema,
  ForgePanelProjectPinStatusResponseSchema,
  FoundGroupSchema,
  FoundGroupsSchema,
  FoundUsersSchema,
  FoundUsersAndGroupsSchema,
  FromLayoutPayloadSchema,
  FunctionOperandSchema,
  FunctionReferenceDataSchema,
  GetAtlassianTeamResponseSchema,
  GetCrossProjectReleaseResponseSchema,
  GetCustomFieldResponseSchema,
  GetDateFieldResponseSchema,
  GetExclusionRulesResponseSchema,
  GetFieldAssociationParametersResponseSchema,
  GetFieldAssociationSchemeByIdResponseSchema,
  GetFieldAssociationSchemeResponseSchema,
  GetIssueSourceResponseSchema,
  GetPermissionHolderResponseSchema,
  GetPermissionResponseSchema,
  GetPlanOnlyTeamResponseSchema,
  GetPlanResponseSchema,
  GetPlanResponseForPageSchema,
  GetProjectsWithFieldSchemesResponseSchema,
  GetSchedulingResponseSchema,
  GetTeamResponseForPageSchema,
  GlobalScopeBeanSchema,
  GroupSchema,
  GroupDetailsSchema,
  GroupLabelSchema,
  GroupNameSchema,
  HealthCheckResultSchema,
  HierarchySchema,
  HistoryMetadataSchema,
  HistoryMetadataParticipantSchema,
  IconSchema,
  IdBeanSchema,
  IdOrKeyBeanSchema,
  IncludedFieldsSchema,
  IssueArchivalSyncRequestSchema,
  IssueArchivalSyncResponseSchema,
  IssueBeanSchema,
  IssueBulkDeletePayloadSchema,
  IssueBulkEditFieldSchema,
  IssueBulkEditPayloadSchema,
  IssueBulkMovePayloadSchema,
  IssueBulkOperationsFieldOptionSchema,
  IssueBulkTransitionForWorkflowSchema,
  IssueBulkTransitionPayloadSchema,
  IssueBulkWatchOrUnwatchPayloadSchema,
  IssueChangeLogSchema,
  IssueChangelogIdsSchema,
  IssueCommentListRequestBeanSchema,
  IssueContextVariableSchema,
  IssueCreateMetadataSchema,
  IssueEntityPropertiesSchema,
  IssueEntityPropertiesForMultiUpdateSchema,
  IssueErrorSchema,
  IssueEventSchema,
  IssueFieldOptionSchema,
  IssueFieldOptionConfigurationSchema,
  IssueFieldOptionCreateBeanSchema,
  IssueFieldOptionScopeBeanSchema,
  IssueFilterForBulkPropertyDeleteSchema,
  IssueFilterForBulkPropertySetSchema,
  IssueLayoutItemPayloadSchema,
  IssueLayoutPayloadSchema,
  IssueLimitReportResponseBeanSchema,
  IssueLinkSchema,
  IssueLinkTypeSchema,
  IssueLinkTypesSchema,
  IssueListSchema,
  IssueMatchesSchema,
  IssueMatchesForJQLSchema,
  IssuePickerSuggestionsSchema,
  IssuePickerSuggestionsIssueTypeSchema,
  IssueSecurityLevelMemberSchema,
  IssueSecuritySchemeToProjectMappingSchema,
  IssueTransitionSchema,
  IssueTransitionStatusSchema,
  IssueTypeCreateBeanSchema,
  IssueTypeDefaultValueSchema,
  IssueTypeDefaultValueUpdateSchema,
  IssueTypeDetailsSchema,
  IssueTypeHierarchyPayloadSchema,
  IssueTypeIdsSchema,
  IssueTypeIdsToRemoveSchema,
  IssueTypeInfoSchema,
  IssueTypeIssueCreateMetadataSchema,
  IssueTypePayloadSchema,
  IssueTypeProjectCreatePayloadSchema,
  IssueTypeSchemeSchema,
  IssueTypeSchemeDetailsSchema,
  IssueTypeSchemeIDSchema,
  IssueTypeSchemeMappingSchema,
  IssueTypeSchemePayloadSchema,
  IssueTypeSchemeProjectAssociationSchema,
  IssueTypeSchemeProjectsSchema,
  IssueTypeSchemeUpdateDetailsSchema,
  IssueTypeScreenSchemeSchema,
  IssueTypeScreenSchemeDetailsSchema,
  IssueTypeScreenSchemeIdSchema,
  IssueTypeScreenSchemeItemSchema,
  IssueTypeScreenSchemeMappingSchema,
  IssueTypeScreenSchemeMappingDetailsSchema,
  IssueTypeScreenSchemePayloadSchema,
  IssueTypeScreenSchemeProjectAssociationSchema,
  IssueTypeScreenSchemeUpdateDetailsSchema,
  IssueTypeScreenSchemesProjectsSchema,
  IssueTypeToContextMappingSchema,
  IssueTypeUpdateBeanSchema,
  IssueTypeWithStatusSchema,
  IssueTypeWorkflowMappingSchema,
  IssueTypesWorkflowMappingSchema,
  IssueUpdateDetailsSchema,
  IssueUpdateMetadataSchema,
  IssuesAndJQLQueriesSchema,
  IssuesJqlMetaDataBeanSchema,
  IssuesMetaBeanSchema,
  IssuesUpdateBeanSchema,
  JExpEvaluateIssuesJqlMetaDataBeanSchema,
  JExpEvaluateIssuesMetaBeanSchema,
  JExpEvaluateJiraExpressionResultBeanSchema,
  JExpEvaluateMetaDataBeanSchema,
  JQLCountRequestBeanSchema,
  JQLCountResultsBeanSchema,
  JQLPersonalDataMigrationRequestSchema,
  JQLQueryWithUnknownUsersSchema,
  JQLReferenceDataSchema,
  JexpEvaluateCtxIssuesSchema,
  JexpEvaluateCtxJqlIssuesSchema,
  JexpIssuesSchema,
  JexpJqlIssuesSchema,
  JiraCascadingSelectFieldSchema,
  JiraColorFieldSchema,
  JiraColorInputSchema,
  JiraComponentFieldSchema,
  JiraDateFieldSchema,
  JiraDateInputSchema,
  JiraDateTimeFieldSchema,
  JiraDateTimeInputSchema,
  JiraDurationFieldSchema,
  JiraExpressionAnalysisSchema,
  JiraExpressionComplexitySchema,
  JiraExpressionEvalContextBeanSchema,
  JiraExpressionEvalRequestBeanSchema,
  JiraExpressionEvaluateContextBeanSchema,
  JiraExpressionEvaluateRequestBeanSchema,
  JiraExpressionEvaluationMetaDataBeanSchema,
  JiraExpressionForAnalysisSchema,
  JiraExpressionResultSchema,
  JiraExpressionValidationErrorSchema,
  JiraExpressionsAnalysisSchema,
  JiraExpressionsComplexityBeanSchema,
  JiraExpressionsComplexityValueBeanSchema,
  JiraGroupInputSchema,
  JiraIssueFieldsSchema,
  JiraIssueTypeFieldSchema,
  JiraLabelPropertiesInputJackson1Schema,
  JiraLabelsFieldSchema,
  JiraLabelsInputSchema,
  JiraMultiSelectComponentFieldSchema,
  JiraMultipleGroupPickerFieldSchema,
  JiraMultipleSelectFieldSchema,
  JiraMultipleSelectUserPickerFieldSchema,
  JiraMultipleVersionPickerFieldSchema,
  JiraNumberFieldSchema,
  JiraPriorityFieldSchema,
  JiraRichTextFieldSchema,
  JiraRichTextInputSchema,
  JiraSelectedOptionFieldSchema,
  JiraSingleGroupPickerFieldSchema,
  JiraSingleLineTextFieldSchema,
  JiraSingleSelectFieldSchema,
  JiraSingleSelectUserPickerFieldSchema,
  JiraSingleVersionPickerFieldSchema,
  JiraStatusSchema,
  JiraStatusInputSchema,
  JiraTimeTrackingFieldSchema,
  JiraUrlFieldSchema,
  JiraUserFieldSchema,
  JiraVersionFieldSchema,
  JiraWorkflowSchema,
  JiraWorkflowPreviewStatusSchema,
  JiraWorkflowStatusSchema,
  JqlFunctionPrecomputationBeanSchema,
  JqlFunctionPrecomputationGetByIdRequestSchema,
  JqlFunctionPrecomputationGetByIdResponseSchema,
  JqlFunctionPrecomputationUpdateBeanSchema,
  JqlFunctionPrecomputationUpdateErrorResponseSchema,
  JqlFunctionPrecomputationUpdateRequestBeanSchema,
  JqlFunctionPrecomputationUpdateResponseSchema,
  JqlQueriesToParseSchema,
  JqlQueriesToSanitizeSchema,
  JqlQuerySchema,
  JqlQueryClauseSchema,
  JqlQueryClauseOperandSchema,
  JqlQueryClauseTimePredicateSchema,
  JqlQueryFieldSchema,
  JqlQueryFieldEntityPropertySchema,
  JqlQueryOrderByClauseSchema,
  JqlQueryOrderByClauseElementSchema,
  JqlQueryToSanitizeSchema,
  JqlQueryUnitaryOperandSchema,
  JsonContextVariableSchema,
  JsonNodeSchema,
  JsonTypeBeanSchema,
  KeywordOperandSchema,
  LicenseSchema,
  LicenseMetricSchema,
  LicensedApplicationSchema,
  LimitExceededResponseBeanSchema,
  LinkGroupSchema,
  LinkIssueRequestJsonBeanSchema,
  LinkedIssueSchema,
  ListOperandSchema,
  ListWrapperCallbackApplicationRoleSchema,
  ListWrapperCallbackGroupNameSchema,
  LocaleSchema,
  MandatoryFieldValueSchema,
  MandatoryFieldValueForADFSchema,
  MappingsByIssueTypeOverrideSchema,
  MappingsByWorkflowSchema,
  MinimalFieldSchemeToFieldsPartialFailureSchema,
  MinimalFieldSchemeToFieldsResponseSchema,
  MoveFieldBeanSchema,
  MultiIssueEntityPropertiesSchema,
  MultipartFileSchema,
  MultipleCustomFieldValuesUpdateSchema,
  MultipleCustomFieldValuesUpdateDetailsSchema,
  NestedResponseSchema,
  NewUserDetailsSchema,
  NonWorkingDaySchema,
  NotificationSchema,
  NotificationEventSchema,
  NotificationRecipientsSchema,
  NotificationRecipientsRestrictionsSchema,
  NotificationSchemeSchema,
  NotificationSchemeAndProjectMappingJsonBeanSchema,
  NotificationSchemeEventSchema,
  NotificationSchemeEventDetailsSchema,
  NotificationSchemeEventIDPayloadSchema,
  NotificationSchemeEventPayloadSchema,
  NotificationSchemeEventTypeIdSchema,
  NotificationSchemeIdSchema,
  NotificationSchemeNotificationDetailsSchema,
  NotificationSchemeNotificationDetailsPayloadSchema,
  NotificationSchemePayloadSchema,
  OldToNewSecurityLevelMappingsBeanSchema,
  OperationMessageSchema,
  OperationsSchema,
  OrderOfCustomFieldOptionsSchema,
  OrderOfIssueTypesSchema,
  PageBean2ComponentJsonBeanSchema,
  PageBean2FieldAssociationSchemeFieldSearchResultSchema,
  PageBean2FieldAssociationSchemeProjectSearchResultSchema,
  PageBean2GetFieldAssociationSchemeResponseSchema,
  PageBean2GetProjectsWithFieldSchemesResponseSchema,
  PageBean2JqlFunctionPrecomputationBeanSchema,
  PageBean2ProjectFieldBeanSchema,
  PageBeanBulkContextualConfigurationSchema,
  PageBeanChangelogSchema,
  PageBeanCommentSchema,
  PageBeanComponentWithIssueCountSchema,
  PageBeanContextSchema,
  PageBeanContextDefaultValuesSchema,
  PageBeanContextForProjectAndIssueTypeSchema,
  PageBeanContextualConfigurationSchema,
  PageBeanCustomFieldContextSchema,
  PageBeanCustomFieldContextDefaultValueSchema,
  PageBeanCustomFieldContextOptionSchema,
  PageBeanCustomFieldContextProjectMappingSchema,
  PageBeanDashboardSchema,
  PageBeanFieldSchema,
  PageBeanFieldConfigurationDetailsSchema,
  PageBeanFieldConfigurationIssueTypeItemSchema,
  PageBeanFieldConfigurationItemSchema,
  PageBeanFieldConfigurationSchemeSchema,
  PageBeanFieldConfigurationSchemeProjectsSchema,
  PageBeanFieldProjectAssociationSchema,
  PageBeanFilterDetailsSchema,
  PageBeanGroupDetailsSchema,
  PageBeanIssueFieldOptionSchema,
  PageBeanIssueSecurityLevelMemberSchema,
  PageBeanIssueSecuritySchemeToProjectMappingSchema,
  PageBeanIssueTypeSchemeSchema,
  PageBeanIssueTypeSchemeMappingSchema,
  PageBeanIssueTypeSchemeProjectsSchema,
  PageBeanIssueTypeScreenSchemeSchema,
  PageBeanIssueTypeScreenSchemeItemSchema,
  PageBeanIssueTypeScreenSchemesProjectsSchema,
  PageBeanIssueTypeToContextMappingSchema,
  PageBeanNotificationSchemeSchema,
  PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema,
  PageBeanPrioritySchema,
  PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema,
  PageBeanPriorityWithSequenceSchema,
  PageBeanProjectSchema,
  PageBeanProjectDetailsSchema,
  PageBeanResolutionJsonBeanSchema,
  PageBeanScreenSchema,
  PageBeanScreenSchemeSchema,
  PageBeanScreenWithTabSchema,
  PageBeanSecurityLevelSchema,
  PageBeanSecurityLevelMemberSchema,
  PageBeanSecuritySchemeWithProjectsSchema,
  PageBeanStringSchema,
  PageBeanUiModificationDetailsSchema,
  PageBeanUserSchema,
  PageBeanUserDetailsSchema,
  PageBeanUserKeySchema,
  PageBeanVersionSchema,
  PageBeanWebhookSchema,
  PageBeanWorkflowSchema,
  PageBeanWorkflowSchemeSchema,
  PageBeanWorkflowTransitionRulesSchema,
  PageOfChangelogsSchema,
  PageOfCommentsSchema,
  PageOfCreateMetaIssueTypeWithFieldSchema,
  PageOfCreateMetaIssueTypesSchema,
  PageOfDashboardsSchema,
  PageOfStatusesSchema,
  PageOfWorklogsSchema,
  PageWithCursorGetPlanResponseForPageSchema,
  PageWithCursorGetTeamResponseForPageSchema,
  PagedListUserDetailsApplicationUserSchema,
  ParameterRemovalDetailsSchema,
  ParsedJqlQueriesSchema,
  ParsedJqlQuerySchema,
  PermissionDetailsSchema,
  PermissionGrantSchema,
  PermissionGrantDTOSchema,
  PermissionGrantsSchema,
  PermissionHolderSchema,
  PermissionPayloadDTOSchema,
  PermissionSchemeSchema,
  PermissionSchemesSchema,
  PermissionsSchema,
  PermissionsKeysBeanSchema,
  PermittedProjectsSchema,
  PolicyApplicationViolationSchema,
  PolicySummarySchema,
  PolicySummaryResponseSchema,
  PreviewConditionGroupConfigurationSchema,
  PreviewRuleConfigurationSchema,
  PreviewTriggerSchema,
  PrioritySchema,
  PriorityIdSchema,
  PriorityMappingSchema,
  PrioritySchemeChangesWithoutMappingsSchema,
  PrioritySchemeIdSchema,
  PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema,
  PriorityWithSequenceSchema,
  ProjectSchema,
  ProjectAndIssueTypePairSchema,
  ProjectArchetypeSchema,
  ProjectAvatarsSchema,
  ProjectCategorySchema,
  ProjectComponentSchema,
  ProjectCreateResourceIdentifierSchema,
  ProjectCustomTemplateCreateRequestDTOSchema,
  ProjectDataPoliciesSchema,
  ProjectDataPolicySchema,
  ProjectDetailsSchema,
  ProjectEmailAddressSchema,
  ProjectFeatureSchema,
  ProjectFeatureStateSchema,
  ProjectFieldBeanSchema,
  ProjectIdSchema,
  ProjectIdentifierBeanSchema,
  ProjectIdentifiersSchema,
  ProjectIdsSchema,
  ProjectInsightSchema,
  ProjectIssueCreateMetadataSchema,
  ProjectIssueSecurityLevelsSchema,
  ProjectIssueTypeHierarchySchema,
  ProjectIssueTypeMappingSchema,
  ProjectIssueTypeMappingsSchema,
  ProjectIssueTypeQueryContextSchema,
  ProjectIssueTypesHierarchyLevelSchema,
  ProjectLandingPageInfoSchema,
  ProjectPayloadSchema,
  ProjectPermissionsSchema,
  ProjectPinActionSchema,
  ProjectResultSchema,
  ProjectRoleSchema,
  ProjectRoleActorsUpdateBeanSchema,
  ProjectRoleDetailsSchema,
  ProjectRoleGroupSchema,
  ProjectRoleUserSchema,
  ProjectScopeBeanSchema,
  ProjectTemplateKeySchema,
  ProjectTemplateModelSchema,
  ProjectTypeSchema,
  ProjectUsageSchema,
  ProjectUsagePageSchema,
  ProjectWithDataPolicySchema,
  PropertyKeySchema,
  PropertyKeysSchema,
  PublishDraftWorkflowSchemeSchema,
  PublishedWorkflowIdSchema,
  QuickFilterPayloadSchema,
  RedactionJobStatusResponseSchema,
  RedactionPositionSchema,
  RegisteredWebhookSchema,
  RemoteIssueLinkSchema,
  RemoteIssueLinkIdentifiesSchema,
  RemoteIssueLinkRequestSchema,
  RemoteObjectSchema,
  RemoveFieldAssociationsRequestItemSchema,
  RemoveFieldParametersResultSchema,
  RemoveFieldParametersResultErrorSchema,
  RemoveOptionFromIssuesResultSchema,
  ReorderIssuePrioritiesSchema,
  ReorderIssueResolutionsRequestSchema,
  RequiredMappingByIssueTypeSchema,
  RequiredMappingByWorkflowsSchema,
  ResolutionSchema,
  ResolutionIdSchema,
  ResolutionJsonBeanSchema,
  ResourceSchema,
  RestrictedPermissionSchema,
  RoleActorSchema,
  RolePayloadSchema,
  RolesCapabilityPayloadSchema,
  RuleConfigurationSchema,
  RulePayloadSchema,
  SanitizedJqlQueriesSchema,
  SanitizedJqlQuerySchema,
  SaveProjectTemplateRequestSchema,
  SaveTemplateRequestSchema,
  SaveTemplateResponseSchema,
  ScopeSchema,
  ScopePayloadSchema,
  ScreenSchema,
  ScreenDetailsSchema,
  ScreenPayloadSchema,
  ScreenSchemeSchema,
  ScreenSchemeDetailsSchema,
  ScreenSchemeIdSchema,
  ScreenSchemePayloadSchema,
  ScreenTypesSchema,
  ScreenWithTabSchema,
  ScreenableFieldSchema,
  ScreenableTabSchema,
  SearchAndReconcileRequestBeanSchema,
  SearchAndReconcileResultsSchema,
  SearchAutoCompleteFilterSchema,
  SearchRequestBeanSchema,
  SearchResultFieldParametersSchema,
  SearchResultWorkTypeParametersSchema,
  SearchResultsSchema,
  SearchWarningSchema,
  SearchWarningLimitDetailsSchema,
  SecurityLevelSchema,
  SecurityLevelMemberSchema,
  SecurityLevelMemberPayloadSchema,
  SecurityLevelPayloadSchema,
  SecuritySchemeSchema,
  SecuritySchemeIdSchema,
  SecuritySchemeLevelBeanSchema,
  SecuritySchemeLevelMemberBeanSchema,
  SecuritySchemeMembersRequestSchema,
  SecuritySchemePayloadSchema,
  SecuritySchemeWithProjectsSchema,
  SecuritySchemesSchema,
  ServerInformationSchema,
  ServiceRegistrySchema,
  ServiceRegistryTierSchema,
  SetDefaultLevelsRequestSchema,
  SetDefaultPriorityRequestSchema,
  SetDefaultResolutionRequestSchema,
  SetProjectPoliciesRequestSchema,
  SharePermissionSchema,
  SharePermissionInputBeanSchema,
  SimpleApplicationPropertyBeanSchema,
  SimpleErrorCollectionSchema,
  SimpleLinkSchema,
  SimpleListWrapperApplicationRoleSchema,
  SimpleListWrapperGroupNameSchema,
  SimplifiedHierarchyLevelSchema,
  SimplifiedIssueTransitionSchema,
  SingleRedactionRequestSchema,
  SingleRedactionResponseSchema,
  StatePolicyDocumentSchema,
  StatePolicyRuleSchema,
  StatusSchema,
  StatusCategorySchema,
  StatusCreateSchema,
  StatusCreateRequestSchema,
  StatusDetailsSchema,
  StatusLayoutUpdateSchema,
  StatusMappingSchema,
  StatusMappingDTOSchema,
  StatusMetadataSchema,
  StatusMigrationSchema,
  StatusPayloadSchema,
  StatusProjectIssueTypeUsageSchema,
  StatusProjectIssueTypeUsageDTOSchema,
  StatusProjectIssueTypeUsagePageSchema,
  StatusProjectUsageSchema,
  StatusProjectUsageDTOSchema,
  StatusProjectUsagePageSchema,
  StatusScopeSchema,
  StatusUpdateSchema,
  StatusUpdateRequestSchema,
  StatusWorkflowUsageDTOSchema,
  StatusWorkflowUsagePageSchema,
  StatusWorkflowUsageWorkflowSchema,
  StatusesPerWorkflowSchema,
  StreamingResponseBodySchema,
  StringListSchema,
  SubmittedBulkOperationSchema,
  SuccessOrErrorResultsSchema,
  SuggestedIssueSchema,
  SuggestedMappingsForPrioritiesRequestBeanSchema,
  SuggestedMappingsForProjectsRequestBeanSchema,
  SuggestedMappingsRequestBeanSchema,
  SwimlanePayloadSchema,
  SwimlanesPayloadSchema,
  SystemAvatarsSchema,
  TabPayloadSchema,
  TaskProgressSchema,
  TaskProgressBeanJsonNodeSchema,
  TaskProgressBeanObjectSchema,
  TaskProgressBeanRemoveOptionFromIssuesResultSchema,
  TimeTrackingConfigurationSchema,
  TimeTrackingDetailsSchema,
  TimeTrackingProviderSchema,
  ToLayoutPayloadSchema,
  TransitionSchema,
  TransitionLinkSchema,
  TransitionPayloadSchema,
  TransitionPreviewSchema,
  TransitionScreenDetailsSchema,
  TransitionUpdateDTOSchema,
  TransitionsSchema,
  UiModificationContextDetailsSchema,
  UiModificationDetailsSchema,
  UiModificationIdentifiersSchema,
  UnrestrictedUserEmailSchema,
  UpdateCustomFieldDetailsSchema,
  UpdateDefaultProjectClassificationBeanSchema,
  UpdateDefaultScreenSchemeSchema,
  UpdateFieldAssociationSchemeLinksBeanSchema,
  UpdateFieldAssociationSchemeRequestSchema,
  UpdateFieldAssociationSchemeResponseSchema,
  UpdateFieldAssociationsRequestItemSchema,
  UpdateFieldConfigurationSchemeDetailsSchema,
  UpdateFieldSchemeParametersPartialFailureSchema,
  UpdateFieldSchemeParametersRequestSchema,
  UpdateFieldSchemeParametersResponseSchema,
  UpdateIssueSecurityLevelDetailsSchema,
  UpdateIssueSecuritySchemeRequestBeanSchema,
  UpdateNotificationSchemeDetailsSchema,
  UpdatePrioritiesInSchemeRequestBeanSchema,
  UpdatePriorityDetailsSchema,
  UpdatePrioritySchemeRequestBeanSchema,
  UpdatePrioritySchemeResponseBeanSchema,
  UpdateProjectDetailsSchema,
  UpdateProjectsInSchemeRequestBeanSchema,
  UpdateResolutionDetailsSchema,
  UpdateScreenDetailsSchema,
  UpdateScreenSchemeDetailsSchema,
  UpdateScreenTypesSchema,
  UpdateUiModificationDetailsSchema,
  UpdateUserToGroupBeanSchema,
  UpdatedProjectCategorySchema,
  UserSchema,
  UserBeanSchema,
  UserBeanAvatarUrlsSchema,
  UserContextVariableSchema,
  UserDetailsSchema,
  UserFilterSchema,
  UserKeySchema,
  UserListSchema,
  UserMigrationBeanSchema,
  UserPermissionSchema,
  UserPickerUserSchema,
  ValidatePolicyRequestSchema,
  ValidationOptionsForCreateSchema,
  ValidationOptionsForUpdateSchema,
  ValueOperandSchema,
  VersionSchema,
  VersionApproverSchema,
  VersionIssueCountsSchema,
  VersionIssuesStatusSchema,
  VersionMoveBeanSchema,
  VersionRelatedWorkSchema,
  VersionUnresolvedIssuesCountSchema,
  VersionUsageInCustomFieldSchema,
  VisibilitySchema,
  VotesSchema,
  WarningCollectionSchema,
  WatchersSchema,
  WebhookSchema,
  WebhookDetailsSchema,
  WebhookRegistrationDetailsSchema,
  WebhooksExpirationDateSchema,
  WorkTypeParametersSchema,
  WorkflowSchema,
  WorkflowAssociationStatusMappingSchema,
  WorkflowCapabilitiesSchema,
  WorkflowCapabilityPayloadSchema,
  WorkflowCompoundConditionSchema,
  WorkflowConditionSchema,
  WorkflowCopyRequestSchema,
  WorkflowCreateSchema,
  WorkflowCreateRequestSchema,
  WorkflowCreateResponseSchema,
  WorkflowCreateValidateRequestSchema,
  WorkflowDocumentDTOSchema,
  WorkflowDocumentStatusDTOSchema,
  WorkflowDocumentVersionBeanSchema,
  WorkflowElementReferenceSchema,
  WorkflowHistoryItemDTOSchema,
  WorkflowHistoryListRequestSchema,
  WorkflowHistoryListResponseDTOSchema,
  WorkflowHistoryReadRequestSchema,
  WorkflowHistoryReadResponseDTOSchema,
  WorkflowIdSchema,
  WorkflowLayoutSchema,
  WorkflowMetadataAndIssueTypeRestModelSchema,
  WorkflowMetadataRestModelSchema,
  WorkflowOperationsSchema,
  WorkflowPayloadSchema,
  WorkflowPreviewSchema,
  WorkflowPreviewLayoutSchema,
  WorkflowPreviewRequestSchema,
  WorkflowPreviewResponseSchema,
  WorkflowPreviewScopeSchema,
  WorkflowPreviewStatusSchema,
  WorkflowProjectIdScopeSchema,
  WorkflowProjectIssueTypeUsageSchema,
  WorkflowProjectIssueTypeUsageDTOSchema,
  WorkflowProjectIssueTypeUsagePageSchema,
  WorkflowProjectUsageDTOSchema,
  WorkflowReadRequestSchema,
  WorkflowReadResponseSchema,
  WorkflowReferenceStatusSchema,
  WorkflowRuleConfigurationSchema,
  WorkflowRulesSchema,
  WorkflowRulesSearchSchema,
  WorkflowRulesSearchDetailsSchema,
  WorkflowSchemeSchema,
  WorkflowSchemeAssociationSchema,
  WorkflowSchemeAssociationsSchema,
  WorkflowSchemeIdNameSchema,
  WorkflowSchemePayloadSchema,
  WorkflowSchemeProjectAssociationSchema,
  WorkflowSchemeProjectSwitchBeanSchema,
  WorkflowSchemeProjectUsageDTOSchema,
  WorkflowSchemeReadRequestSchema,
  WorkflowSchemeReadResponseSchema,
  WorkflowSchemeUpdateRequestSchema,
  WorkflowSchemeUpdateRequiredMappingsRequestSchema,
  WorkflowSchemeUpdateRequiredMappingsResponseSchema,
  WorkflowSchemeUsageSchema,
  WorkflowSchemeUsageDTOSchema,
  WorkflowSchemeUsagePageSchema,
  WorkflowScopeSchema,
  WorkflowSearchResponseSchema,
  WorkflowSimpleConditionSchema,
  WorkflowStatusSchema,
  WorkflowStatusLayoutSchema,
  WorkflowStatusLayoutPayloadSchema,
  WorkflowStatusPayloadSchema,
  WorkflowStatusUpdateSchema,
  WorkflowTransitionSchema,
  WorkflowTransitionLinksSchema,
  WorkflowTransitionRuleSchema,
  WorkflowTransitionRulesSchema,
  WorkflowTransitionRulesDetailsSchema,
  WorkflowTransitionRulesUpdateSchema,
  WorkflowTransitionRulesUpdateErrorDetailsSchema,
  WorkflowTransitionRulesUpdateErrorsSchema,
  WorkflowTransitionsSchema,
  WorkflowTriggerSchema,
  WorkflowUpdateSchema,
  WorkflowUpdateRequestSchema,
  WorkflowUpdateResponseSchema,
  WorkflowUpdateValidateRequestBeanSchema,
  WorkflowValidationErrorSchema,
  WorkflowValidationErrorListSchema,
  WorkflowsWithTransitionRulesDetailsSchema,
  WorkingDaysConfigSchema,
  WorklogSchema,
  WorklogCompositeKeySchema,
  WorklogIdsRequestBeanSchema,
  WorklogKeyResultSchema,
  WorklogsMoveRequestBeanSchema,
  WorkspaceDataPolicySchema,
  TargetClassificationSchema,
  TargetMandatoryFieldsSchema,
  TargetStatusSchema,
  TargetToSourcesMappingSchema,
} from '../../components/schemas'
import { RestModel } from './model'

export const rest = new Elysia()
  .model({
    ActorInputBean: ActorInputBeanSchema,
    ActorsMap: ActorsMapSchema,
    AddAtlassianTeamRequest: AddAtlassianTeamRequestSchema,
    AddFieldBean: AddFieldBeanSchema,
    AddGroupBean: AddGroupBeanSchema,
    AddIssueTypesToContext: AddIssueTypesToContextSchema,
    AddNotificationsDetails: AddNotificationsDetailsSchema,
    AddSecuritySchemeLevelsRequestBean: AddSecuritySchemeLevelsRequestBeanSchema,
    AnnouncementBannerConfiguration: AnnouncementBannerConfigurationSchema,
    AnnouncementBannerConfigurationUpdate: AnnouncementBannerConfigurationUpdateSchema,
    AppWorkflowTransitionRule: AppWorkflowTransitionRuleSchema,
    Application: ApplicationSchema,
    ApplicationProperty: ApplicationPropertySchema,
    ApplicationRole: ApplicationRoleSchema,
    ApprovalConfiguration: ApprovalConfigurationSchema,
    ApprovalConfigurationPreview: ApprovalConfigurationPreviewSchema,
    ArchiveIssueAsyncRequest: ArchiveIssueAsyncRequestSchema,
    ArchivedIssuesFilterRequest: ArchivedIssuesFilterRequestSchema,
    AssociateFieldConfigurationsWithIssueTypesRequest:
      AssociateFieldConfigurationsWithIssueTypesRequestSchema,
    AssociateSecuritySchemeWithProjectDetails: AssociateSecuritySchemeWithProjectDetailsSchema,
    AssociatedItemBean: AssociatedItemBeanSchema,
    AssociationContextObject: AssociationContextObjectSchema,
    Attachment: AttachmentSchema,
    AttachmentArchiveEntry: AttachmentArchiveEntrySchema,
    AttachmentArchiveImpl: AttachmentArchiveImplSchema,
    AttachmentArchiveItemReadable: AttachmentArchiveItemReadableSchema,
    AttachmentArchiveMetadataReadable: AttachmentArchiveMetadataReadableSchema,
    AttachmentMetadata: AttachmentMetadataSchema,
    AttachmentSettings: AttachmentSettingsSchema,
    AuditEntry: AuditEntrySchema,
    AuditPage: AuditPageSchema,
    AuditRecordBean: AuditRecordBeanSchema,
    AuditRecords: AuditRecordsSchema,
    AuditUser: AuditUserSchema,
    AuditUserAvatarUrls: AuditUserAvatarUrlsSchema,
    AutoCompleteSuggestion: AutoCompleteSuggestionSchema,
    AutoCompleteSuggestions: AutoCompleteSuggestionsSchema,
    AvailableDashboardGadget: AvailableDashboardGadgetSchema,
    AvailableDashboardGadgetsResponse: AvailableDashboardGadgetsResponseSchema,
    AvailableWorkflowConnectRule: AvailableWorkflowConnectRuleSchema,
    AvailableWorkflowForgeRule: AvailableWorkflowForgeRuleSchema,
    AvailableWorkflowSystemRule: AvailableWorkflowSystemRuleSchema,
    AvailableWorkflowTriggerTypes: AvailableWorkflowTriggerTypesSchema,
    AvailableWorkflowTriggers: AvailableWorkflowTriggersSchema,
    Avatar: AvatarSchema,
    AvatarUrlsBean: AvatarUrlsBeanSchema,
    Avatars: AvatarsSchema,
    BoardColumnPayload: BoardColumnPayloadSchema,
    BoardFeaturePayload: BoardFeaturePayloadSchema,
    BoardFeaturesPayload: BoardFeaturesPayloadSchema,
    BoardPayload: BoardPayloadSchema,
    BoardsPayload: BoardsPayloadSchema,
    BulkAgentSessionInvocation: BulkAgentSessionInvocationSchema,
    BulkAgentSessionItemError: BulkAgentSessionItemErrorSchema,
    BulkAgentSessionOutcome: BulkAgentSessionOutcomeSchema,
    BulkAgentSessionsResponse: BulkAgentSessionsResponseSchema,
    BulkChangeOwnerDetails: BulkChangeOwnerDetailsSchema,
    BulkChangelogRequestBean: BulkChangelogRequestBeanSchema,
    BulkChangelogResponseBean: BulkChangelogResponseBeanSchema,
    BulkContextualConfiguration: BulkContextualConfigurationSchema,
    BulkCustomFieldOptionCreateRequest: BulkCustomFieldOptionCreateRequestSchema,
    BulkCustomFieldOptionUpdateRequest: BulkCustomFieldOptionUpdateRequestSchema,
    BulkEditActionError: BulkEditActionErrorSchema,
    BulkEditGetFields: BulkEditGetFieldsSchema,
    BulkEditShareableEntityRequest: BulkEditShareableEntityRequestSchema,
    BulkEditShareableEntityResponse: BulkEditShareableEntityResponseSchema,
    BulkFetchIssueRequestBean: BulkFetchIssueRequestBeanSchema,
    BulkIssueIsWatching: BulkIssueIsWatchingSchema,
    BulkIssuePropertyUpdateRequest: BulkIssuePropertyUpdateRequestSchema,
    BulkIssueResults: BulkIssueResultsSchema,
    BulkOperationErrorResponse: BulkOperationErrorResponseSchema,
    BulkOperationErrorResult: BulkOperationErrorResultSchema,
    BulkOperationProgress: BulkOperationProgressSchema,
    BulkPermissionGrants: BulkPermissionGrantsSchema,
    BulkPermissionsRequestBean: BulkPermissionsRequestBeanSchema,
    BulkPolicyOperationResponse: BulkPolicyOperationResponseSchema,
    BulkProjectPermissionGrants: BulkProjectPermissionGrantsSchema,
    BulkProjectPermissions: BulkProjectPermissionsSchema,
    BulkProjectPolicyRequest: BulkProjectPolicyRequestSchema,
    BulkRedactionRequest: BulkRedactionRequestSchema,
    BulkRedactionResponse: BulkRedactionResponseSchema,
    BulkStartAgentSessionsBatchRequest: BulkStartAgentSessionsBatchRequestSchema,
    BulkStartUniformAgentSessionsRequest: BulkStartUniformAgentSessionsRequestSchema,
    BulkTransitionGetAvailableTransitions: BulkTransitionGetAvailableTransitionsSchema,
    BulkTransitionSubmitInput: BulkTransitionSubmitInputSchema,
    BulkWorklogKeyRequestBean: BulkWorklogKeyRequestBeanSchema,
    BulkWorklogKeyResponseBean: BulkWorklogKeyResponseBeanSchema,
    CardLayout: CardLayoutSchema,
    CardLayoutField: CardLayoutFieldSchema,
    ChangeDetails: ChangeDetailsSchema,
    ChangeFilterOwner: ChangeFilterOwnerSchema,
    ChangedValueBean: ChangedValueBeanSchema,
    ChangedWorklog: ChangedWorklogSchema,
    ChangedWorklogs: ChangedWorklogsSchema,
    Changelog: ChangelogSchema,
    ColumnItem: ColumnItemSchema,
    ColumnRequestBody: ColumnRequestBodySchema,
    Comment: CommentSchema,
    ComponentIssuesCount: ComponentIssuesCountSchema,
    ComponentJsonBean: ComponentJsonBeanSchema,
    ComponentWithIssueCount: ComponentWithIssueCountSchema,
    CompoundClause: CompoundClauseSchema,
    ConditionGroupConfiguration: ConditionGroupConfigurationSchema,
    ConditionGroupPayload: ConditionGroupPayloadSchema,
    ConditionGroupUpdate: ConditionGroupUpdateSchema,
    Configuration: ConfigurationSchema,
    ConfigurationsListParameters: ConfigurationsListParametersSchema,
    ConnectCustomFieldValue: ConnectCustomFieldValueSchema,
    ConnectCustomFieldValues: ConnectCustomFieldValuesSchema,
    ConnectModule: ConnectModuleSchema,
    ConnectModules: ConnectModulesSchema,
    ContainerForProjectFeatures: ContainerForProjectFeaturesSchema,
    ContainerForRegisteredWebhooks: ContainerForRegisteredWebhooksSchema,
    ContainerForWebhookIDs: ContainerForWebhookIDsSchema,
    ContainerOfWorkflowSchemeAssociations: ContainerOfWorkflowSchemeAssociationsSchema,
    ContentItem: ContentItemSchema,
    Context: ContextSchema,
    ContextDefaultValueUpdate: ContextDefaultValueUpdateSchema,
    ContextDefaultValues: ContextDefaultValuesSchema,
    ContextForProjectAndIssueType: ContextForProjectAndIssueTypeSchema,
    ContextualConfiguration: ContextualConfigurationSchema,
    ConvertedJQLQueries: ConvertedJQLQueriesSchema,
    CreateCrossProjectReleaseRequest: CreateCrossProjectReleaseRequestSchema,
    CreateCustomFieldContext: CreateCustomFieldContextSchema,
    CreateCustomFieldRequest: CreateCustomFieldRequestSchema,
    CreateDateFieldRequest: CreateDateFieldRequestSchema,
    CreateExclusionRulesRequest: CreateExclusionRulesRequestSchema,
    CreateFieldAssociationSchemeLinksBean: CreateFieldAssociationSchemeLinksBeanSchema,
    CreateFieldAssociationSchemeRequest: CreateFieldAssociationSchemeRequestSchema,
    CreateFieldAssociationSchemeResponse: CreateFieldAssociationSchemeResponseSchema,
    CreateIssueSecuritySchemeDetails: CreateIssueSecuritySchemeDetailsSchema,
    CreateIssueSourceRequest: CreateIssueSourceRequestSchema,
    CreateNotificationSchemeDetails: CreateNotificationSchemeDetailsSchema,
    CreatePermissionHolderRequest: CreatePermissionHolderRequestSchema,
    CreatePermissionRequest: CreatePermissionRequestSchema,
    CreatePlanOnlyTeamRequest: CreatePlanOnlyTeamRequestSchema,
    CreatePlanRequest: CreatePlanRequestSchema,
    CreatePriorityDetails: CreatePriorityDetailsSchema,
    CreatePrioritySchemeDetails: CreatePrioritySchemeDetailsSchema,
    CreateProjectDetails: CreateProjectDetailsSchema,
    CreateResolutionDetails: CreateResolutionDetailsSchema,
    CreateSchedulingRequest: CreateSchedulingRequestSchema,
    CreateUiModificationDetails: CreateUiModificationDetailsSchema,
    CreateUpdateRoleRequestBean: CreateUpdateRoleRequestBeanSchema,
    CreatedIssue: CreatedIssueSchema,
    CreatedIssues: CreatedIssuesSchema,
    CustomContextVariable: CustomContextVariableSchema,
    CustomFieldConfigurations: CustomFieldConfigurationsSchema,
    CustomFieldContext: CustomFieldContextSchema,
    CustomFieldContextDefaultValue: CustomFieldContextDefaultValueSchema,
    CustomFieldContextDefaultValueCascadingOption:
      CustomFieldContextDefaultValueCascadingOptionSchema,
    CustomFieldContextDefaultValueDate: CustomFieldContextDefaultValueDateSchema,
    CustomFieldContextDefaultValueDateTime: CustomFieldContextDefaultValueDateTimeSchema,
    CustomFieldContextDefaultValueFloat: CustomFieldContextDefaultValueFloatSchema,
    CustomFieldContextDefaultValueForgeDateTimeField:
      CustomFieldContextDefaultValueForgeDateTimeFieldSchema,
    CustomFieldContextDefaultValueForgeGroupField:
      CustomFieldContextDefaultValueForgeGroupFieldSchema,
    CustomFieldContextDefaultValueForgeMultiGroupField:
      CustomFieldContextDefaultValueForgeMultiGroupFieldSchema,
    CustomFieldContextDefaultValueForgeMultiStringField:
      CustomFieldContextDefaultValueForgeMultiStringFieldSchema,
    CustomFieldContextDefaultValueForgeMultiUserField:
      CustomFieldContextDefaultValueForgeMultiUserFieldSchema,
    CustomFieldContextDefaultValueForgeNumberField:
      CustomFieldContextDefaultValueForgeNumberFieldSchema,
    CustomFieldContextDefaultValueForgeObjectField:
      CustomFieldContextDefaultValueForgeObjectFieldSchema,
    CustomFieldContextDefaultValueForgeStringField:
      CustomFieldContextDefaultValueForgeStringFieldSchema,
    CustomFieldContextDefaultValueForgeUserField:
      CustomFieldContextDefaultValueForgeUserFieldSchema,
    CustomFieldContextDefaultValueLabels: CustomFieldContextDefaultValueLabelsSchema,
    CustomFieldContextDefaultValueLongText: CustomFieldContextDefaultValueLongTextSchema,
    CustomFieldContextDefaultValueMultiUserPicker:
      CustomFieldContextDefaultValueMultiUserPickerSchema,
    CustomFieldContextDefaultValueMultipleGroupPicker:
      CustomFieldContextDefaultValueMultipleGroupPickerSchema,
    CustomFieldContextDefaultValueMultipleOption:
      CustomFieldContextDefaultValueMultipleOptionSchema,
    CustomFieldContextDefaultValueMultipleVersionPicker:
      CustomFieldContextDefaultValueMultipleVersionPickerSchema,
    CustomFieldContextDefaultValueProject: CustomFieldContextDefaultValueProjectSchema,
    CustomFieldContextDefaultValueReadOnly: CustomFieldContextDefaultValueReadOnlySchema,
    CustomFieldContextDefaultValueSingleGroupPicker:
      CustomFieldContextDefaultValueSingleGroupPickerSchema,
    CustomFieldContextDefaultValueSingleOption: CustomFieldContextDefaultValueSingleOptionSchema,
    CustomFieldContextDefaultValueSingleVersionPicker:
      CustomFieldContextDefaultValueSingleVersionPickerSchema,
    CustomFieldContextDefaultValueTextArea: CustomFieldContextDefaultValueTextAreaSchema,
    CustomFieldContextDefaultValueTextField: CustomFieldContextDefaultValueTextFieldSchema,
    CustomFieldContextDefaultValueURL: CustomFieldContextDefaultValueURLSchema,
    CustomFieldContextDefaultValueUpdate: CustomFieldContextDefaultValueUpdateSchema,
    CustomFieldContextDefaultValuesUpdate: CustomFieldContextDefaultValuesUpdateSchema,
    CustomFieldContextOption: CustomFieldContextOptionSchema,
    CustomFieldContextProjectMapping: CustomFieldContextProjectMappingSchema,
    CustomFieldContextSingleUserPickerDefaults: CustomFieldContextSingleUserPickerDefaultsSchema,
    CustomFieldContextUpdateDetails: CustomFieldContextUpdateDetailsSchema,
    CustomFieldCreatedContextOptionsList: CustomFieldCreatedContextOptionsListSchema,
    CustomFieldDefinitionJsonBean: CustomFieldDefinitionJsonBeanSchema,
    CustomFieldOption: CustomFieldOptionSchema,
    CustomFieldOptionCreate: CustomFieldOptionCreateSchema,
    CustomFieldOptionUpdate: CustomFieldOptionUpdateSchema,
    CustomFieldPayload: CustomFieldPayloadSchema,
    CustomFieldReplacement: CustomFieldReplacementSchema,
    CustomFieldUpdatedContextOptionsList: CustomFieldUpdatedContextOptionsListSchema,
    CustomFieldValueUpdate: CustomFieldValueUpdateSchema,
    CustomFieldValueUpdateDetails: CustomFieldValueUpdateDetailsSchema,
    CustomTemplateOptions: CustomTemplateOptionsSchema,
    CustomTemplateRequestDTO: CustomTemplateRequestDTOSchema,
    CustomTemplatesProjectDetails: CustomTemplatesProjectDetailsSchema,
    Dashboard: DashboardSchema,
    DashboardDetails: DashboardDetailsSchema,
    DashboardGadget: DashboardGadgetSchema,
    DashboardGadgetPosition: DashboardGadgetPositionSchema,
    DashboardGadgetResponse: DashboardGadgetResponseSchema,
    DashboardGadgetSettings: DashboardGadgetSettingsSchema,
    DashboardGadgetUpdateRequest: DashboardGadgetUpdateRequestSchema,
    DataClassificationLevelsBean: DataClassificationLevelsBeanSchema,
    DataClassificationTagBean: DataClassificationTagBeanSchema,
    DateRangeFilterRequest: DateRangeFilterRequestSchema,
    DefaultLevelValue: DefaultLevelValueSchema,
    DefaultShareScope: DefaultShareScopeSchema,
    DefaultWorkflow: DefaultWorkflowSchema,
    DefaultWorkflowEditorResponse: DefaultWorkflowEditorResponseSchema,
    DeleteAndReplaceVersionBean: DeleteAndReplaceVersionBeanSchema,
    DeleteFieldAssociationSchemeResponse: DeleteFieldAssociationSchemeResponseSchema,
    DetailedErrorCollection: DetailedErrorCollectionSchema,
    DocumentVersion: DocumentVersionSchema,
    DuplicatePlanRequest: DuplicatePlanRequestSchema,
    EditTemplateRequest: EditTemplateRequestSchema,
    EntityProperty: EntityPropertySchema,
    EntityPropertyDetails: EntityPropertyDetailsSchema,
    Error: ErrorSchema,
    ErrorCollection: ErrorCollectionSchema,
    ErrorCollections: ErrorCollectionsSchema,
    ErrorMessage: ErrorMessageSchema,
    ErrorResponse: ErrorResponseSchema,
    Errors: ErrorsSchema,
    EventNotification: EventNotificationSchema,
    ExpandPrioritySchemePage: ExpandPrioritySchemePageSchema,
    ExportArchivedIssuesTaskProgressResponse: ExportArchivedIssuesTaskProgressResponseSchema,
    FailedWebhook: FailedWebhookSchema,
    FailedWebhooks: FailedWebhooksSchema,
    Field: FieldSchema,
    FieldAssociationItemPayload: FieldAssociationItemPayloadSchema,
    FieldAssociationParameters: FieldAssociationParametersSchema,
    FieldAssociationSchemeFieldSearchResult: FieldAssociationSchemeFieldSearchResultSchema,
    FieldAssociationSchemeLinks: FieldAssociationSchemeLinksSchema,
    FieldAssociationSchemeLinksBean: FieldAssociationSchemeLinksBeanSchema,
    FieldAssociationSchemeMatchedFilters: FieldAssociationSchemeMatchedFiltersSchema,
    FieldAssociationSchemeProjectSearchResult: FieldAssociationSchemeProjectSearchResultSchema,
    FieldAssociationsRequest: FieldAssociationsRequestSchema,
    FieldCapabilityPayload: FieldCapabilityPayloadSchema,
    FieldChangedClause: FieldChangedClauseSchema,
    FieldConfiguration: FieldConfigurationSchema,
    FieldConfigurationDetails: FieldConfigurationDetailsSchema,
    FieldConfigurationIssueTypeItem: FieldConfigurationIssueTypeItemSchema,
    FieldConfigurationItem: FieldConfigurationItemSchema,
    FieldConfigurationItemsDetails: FieldConfigurationItemsDetailsSchema,
    FieldConfigurationScheme: FieldConfigurationSchemeSchema,
    FieldConfigurationSchemeProjectAssociation: FieldConfigurationSchemeProjectAssociationSchema,
    FieldConfigurationSchemeProjects: FieldConfigurationSchemeProjectsSchema,
    FieldConfigurationToIssueTypeMapping: FieldConfigurationToIssueTypeMappingSchema,
    FieldCreateMetadata: FieldCreateMetadataSchema,
    FieldDetails: FieldDetailsSchema,
    FieldIdentifierObject: FieldIdentifierObjectSchema,
    FieldLastUsed: FieldLastUsedSchema,
    FieldLayoutConfiguration: FieldLayoutConfigurationSchema,
    FieldLayoutPayload: FieldLayoutPayloadSchema,
    FieldLayoutSchemePayload: FieldLayoutSchemePayloadSchema,
    FieldMetadata: FieldMetadataSchema,
    FieldProjectAssociation: FieldProjectAssociationSchema,
    FieldReferenceData: FieldReferenceDataSchema,
    FieldSchemePayload: FieldSchemePayloadSchema,
    FieldSchemeToFieldsPartialFailure: FieldSchemeToFieldsPartialFailureSchema,
    FieldSchemeToFieldsResponse: FieldSchemeToFieldsResponseSchema,
    FieldSchemeToProjectsPartialFailure: FieldSchemeToProjectsPartialFailureSchema,
    FieldSchemeToProjectsRequest: FieldSchemeToProjectsRequestSchema,
    FieldSchemeToProjectsResponse: FieldSchemeToProjectsResponseSchema,
    FieldUpdateOperation: FieldUpdateOperationSchema,
    FieldValueClause: FieldValueClauseSchema,
    FieldWasClause: FieldWasClauseSchema,
    Fields: FieldsSchema,
    Fields2: Fields2Schema,
    FieldsSchemeItemParameter: FieldsSchemeItemParameterSchema,
    FieldsSchemeItemWorkTypeParameter: FieldsSchemeItemWorkTypeParameterSchema,
    Filter: FilterSchema,
    FilterDetails: FilterDetailsSchema,
    FilterSubscription: FilterSubscriptionSchema,
    FilterSubscriptionsList: FilterSubscriptionsListSchema,
    ForgePanelProjectPinAsyncResponse: ForgePanelProjectPinAsyncResponseSchema,
    ForgePanelProjectPinRequest: ForgePanelProjectPinRequestSchema,
    ForgePanelProjectPinStatus: ForgePanelProjectPinStatusSchema,
    ForgePanelProjectPinStatusRequest: ForgePanelProjectPinStatusRequestSchema,
    ForgePanelProjectPinStatusResponse: ForgePanelProjectPinStatusResponseSchema,
    FoundGroup: FoundGroupSchema,
    FoundGroups: FoundGroupsSchema,
    FoundUsers: FoundUsersSchema,
    FoundUsersAndGroups: FoundUsersAndGroupsSchema,
    FromLayoutPayload: FromLayoutPayloadSchema,
    FunctionOperand: FunctionOperandSchema,
    FunctionReferenceData: FunctionReferenceDataSchema,
    GetAtlassianTeamResponse: GetAtlassianTeamResponseSchema,
    GetCrossProjectReleaseResponse: GetCrossProjectReleaseResponseSchema,
    GetCustomFieldResponse: GetCustomFieldResponseSchema,
    GetDateFieldResponse: GetDateFieldResponseSchema,
    GetExclusionRulesResponse: GetExclusionRulesResponseSchema,
    GetFieldAssociationParametersResponse: GetFieldAssociationParametersResponseSchema,
    GetFieldAssociationSchemeByIdResponse: GetFieldAssociationSchemeByIdResponseSchema,
    GetFieldAssociationSchemeResponse: GetFieldAssociationSchemeResponseSchema,
    GetIssueSourceResponse: GetIssueSourceResponseSchema,
    GetPermissionHolderResponse: GetPermissionHolderResponseSchema,
    GetPermissionResponse: GetPermissionResponseSchema,
    GetPlanOnlyTeamResponse: GetPlanOnlyTeamResponseSchema,
    GetPlanResponse: GetPlanResponseSchema,
    GetPlanResponseForPage: GetPlanResponseForPageSchema,
    GetProjectsWithFieldSchemesResponse: GetProjectsWithFieldSchemesResponseSchema,
    GetSchedulingResponse: GetSchedulingResponseSchema,
    GetTeamResponseForPage: GetTeamResponseForPageSchema,
    GlobalScopeBean: GlobalScopeBeanSchema,
    Group: GroupSchema,
    GroupDetails: GroupDetailsSchema,
    GroupLabel: GroupLabelSchema,
    GroupName: GroupNameSchema,
    HealthCheckResult: HealthCheckResultSchema,
    Hierarchy: HierarchySchema,
    HistoryMetadata: HistoryMetadataSchema,
    HistoryMetadataParticipant: HistoryMetadataParticipantSchema,
    Icon: IconSchema,
    IdBean: IdBeanSchema,
    IdOrKeyBean: IdOrKeyBeanSchema,
    IncludedFields: IncludedFieldsSchema,
    IssueArchivalSyncRequest: IssueArchivalSyncRequestSchema,
    IssueArchivalSyncResponse: IssueArchivalSyncResponseSchema,
    IssueBean: IssueBeanSchema,
    IssueBulkDeletePayload: IssueBulkDeletePayloadSchema,
    IssueBulkEditField: IssueBulkEditFieldSchema,
    IssueBulkEditPayload: IssueBulkEditPayloadSchema,
    IssueBulkMovePayload: IssueBulkMovePayloadSchema,
    IssueBulkOperationsFieldOption: IssueBulkOperationsFieldOptionSchema,
    IssueBulkTransitionForWorkflow: IssueBulkTransitionForWorkflowSchema,
    IssueBulkTransitionPayload: IssueBulkTransitionPayloadSchema,
    IssueBulkWatchOrUnwatchPayload: IssueBulkWatchOrUnwatchPayloadSchema,
    IssueChangeLog: IssueChangeLogSchema,
    IssueChangelogIds: IssueChangelogIdsSchema,
    IssueCommentListRequestBean: IssueCommentListRequestBeanSchema,
    IssueContextVariable: IssueContextVariableSchema,
    IssueCreateMetadata: IssueCreateMetadataSchema,
    IssueEntityProperties: IssueEntityPropertiesSchema,
    IssueEntityPropertiesForMultiUpdate: IssueEntityPropertiesForMultiUpdateSchema,
    IssueError: IssueErrorSchema,
    IssueEvent: IssueEventSchema,
    IssueFieldOption: IssueFieldOptionSchema,
    IssueFieldOptionConfiguration: IssueFieldOptionConfigurationSchema,
    IssueFieldOptionCreateBean: IssueFieldOptionCreateBeanSchema,
    IssueFieldOptionScopeBean: IssueFieldOptionScopeBeanSchema,
    IssueFilterForBulkPropertyDelete: IssueFilterForBulkPropertyDeleteSchema,
    IssueFilterForBulkPropertySet: IssueFilterForBulkPropertySetSchema,
    IssueLayoutItemPayload: IssueLayoutItemPayloadSchema,
    IssueLayoutPayload: IssueLayoutPayloadSchema,
    IssueLimitReportResponseBean: IssueLimitReportResponseBeanSchema,
    IssueLink: IssueLinkSchema,
    IssueLinkType: IssueLinkTypeSchema,
    IssueLinkTypes: IssueLinkTypesSchema,
    IssueList: IssueListSchema,
    IssueMatches: IssueMatchesSchema,
    IssueMatchesForJQL: IssueMatchesForJQLSchema,
    IssuePickerSuggestions: IssuePickerSuggestionsSchema,
    IssuePickerSuggestionsIssueType: IssuePickerSuggestionsIssueTypeSchema,
    IssueSecurityLevelMember: IssueSecurityLevelMemberSchema,
    IssueSecuritySchemeToProjectMapping: IssueSecuritySchemeToProjectMappingSchema,
    IssueTransition: IssueTransitionSchema,
    IssueTransitionStatus: IssueTransitionStatusSchema,
    IssueTypeCreateBean: IssueTypeCreateBeanSchema,
    IssueTypeDefaultValue: IssueTypeDefaultValueSchema,
    IssueTypeDefaultValueUpdate: IssueTypeDefaultValueUpdateSchema,
    IssueTypeDetails: IssueTypeDetailsSchema,
    IssueTypeHierarchyPayload: IssueTypeHierarchyPayloadSchema,
    IssueTypeIds: IssueTypeIdsSchema,
    IssueTypeIdsToRemove: IssueTypeIdsToRemoveSchema,
    IssueTypeInfo: IssueTypeInfoSchema,
    IssueTypeIssueCreateMetadata: IssueTypeIssueCreateMetadataSchema,
    IssueTypePayload: IssueTypePayloadSchema,
    IssueTypeProjectCreatePayload: IssueTypeProjectCreatePayloadSchema,
    IssueTypeScheme: IssueTypeSchemeSchema,
    IssueTypeSchemeDetails: IssueTypeSchemeDetailsSchema,
    IssueTypeSchemeID: IssueTypeSchemeIDSchema,
    IssueTypeSchemeMapping: IssueTypeSchemeMappingSchema,
    IssueTypeSchemePayload: IssueTypeSchemePayloadSchema,
    IssueTypeSchemeProjectAssociation: IssueTypeSchemeProjectAssociationSchema,
    IssueTypeSchemeProjects: IssueTypeSchemeProjectsSchema,
    IssueTypeSchemeUpdateDetails: IssueTypeSchemeUpdateDetailsSchema,
    IssueTypeScreenScheme: IssueTypeScreenSchemeSchema,
    IssueTypeScreenSchemeDetails: IssueTypeScreenSchemeDetailsSchema,
    IssueTypeScreenSchemeId: IssueTypeScreenSchemeIdSchema,
    IssueTypeScreenSchemeItem: IssueTypeScreenSchemeItemSchema,
    IssueTypeScreenSchemeMapping: IssueTypeScreenSchemeMappingSchema,
    IssueTypeScreenSchemeMappingDetails: IssueTypeScreenSchemeMappingDetailsSchema,
    IssueTypeScreenSchemePayload: IssueTypeScreenSchemePayloadSchema,
    IssueTypeScreenSchemeProjectAssociation: IssueTypeScreenSchemeProjectAssociationSchema,
    IssueTypeScreenSchemeUpdateDetails: IssueTypeScreenSchemeUpdateDetailsSchema,
    IssueTypeScreenSchemesProjects: IssueTypeScreenSchemesProjectsSchema,
    IssueTypeToContextMapping: IssueTypeToContextMappingSchema,
    IssueTypeUpdateBean: IssueTypeUpdateBeanSchema,
    IssueTypeWithStatus: IssueTypeWithStatusSchema,
    IssueTypeWorkflowMapping: IssueTypeWorkflowMappingSchema,
    IssueTypesWorkflowMapping: IssueTypesWorkflowMappingSchema,
    IssueUpdateDetails: IssueUpdateDetailsSchema,
    IssueUpdateMetadata: IssueUpdateMetadataSchema,
    IssuesAndJQLQueries: IssuesAndJQLQueriesSchema,
    IssuesJqlMetaDataBean: IssuesJqlMetaDataBeanSchema,
    IssuesMetaBean: IssuesMetaBeanSchema,
    IssuesUpdateBean: IssuesUpdateBeanSchema,
    JExpEvaluateIssuesJqlMetaDataBean: JExpEvaluateIssuesJqlMetaDataBeanSchema,
    JExpEvaluateIssuesMetaBean: JExpEvaluateIssuesMetaBeanSchema,
    JExpEvaluateJiraExpressionResultBean: JExpEvaluateJiraExpressionResultBeanSchema,
    JExpEvaluateMetaDataBean: JExpEvaluateMetaDataBeanSchema,
    JQLCountRequestBean: JQLCountRequestBeanSchema,
    JQLCountResultsBean: JQLCountResultsBeanSchema,
    JQLPersonalDataMigrationRequest: JQLPersonalDataMigrationRequestSchema,
    JQLQueryWithUnknownUsers: JQLQueryWithUnknownUsersSchema,
    JQLReferenceData: JQLReferenceDataSchema,
    JexpEvaluateCtxIssues: JexpEvaluateCtxIssuesSchema,
    JexpEvaluateCtxJqlIssues: JexpEvaluateCtxJqlIssuesSchema,
    JexpIssues: JexpIssuesSchema,
    JexpJqlIssues: JexpJqlIssuesSchema,
    JiraCascadingSelectField: JiraCascadingSelectFieldSchema,
    JiraColorField: JiraColorFieldSchema,
    JiraColorInput: JiraColorInputSchema,
    JiraComponentField: JiraComponentFieldSchema,
    JiraDateField: JiraDateFieldSchema,
    JiraDateInput: JiraDateInputSchema,
    JiraDateTimeField: JiraDateTimeFieldSchema,
    JiraDateTimeInput: JiraDateTimeInputSchema,
    JiraDurationField: JiraDurationFieldSchema,
    JiraExpressionAnalysis: JiraExpressionAnalysisSchema,
    JiraExpressionComplexity: JiraExpressionComplexitySchema,
    JiraExpressionEvalContextBean: JiraExpressionEvalContextBeanSchema,
    JiraExpressionEvalRequestBean: JiraExpressionEvalRequestBeanSchema,
    JiraExpressionEvaluateContextBean: JiraExpressionEvaluateContextBeanSchema,
    JiraExpressionEvaluateRequestBean: JiraExpressionEvaluateRequestBeanSchema,
    JiraExpressionEvaluationMetaDataBean: JiraExpressionEvaluationMetaDataBeanSchema,
    JiraExpressionForAnalysis: JiraExpressionForAnalysisSchema,
    JiraExpressionResult: JiraExpressionResultSchema,
    JiraExpressionValidationError: JiraExpressionValidationErrorSchema,
    JiraExpressionsAnalysis: JiraExpressionsAnalysisSchema,
    JiraExpressionsComplexityBean: JiraExpressionsComplexityBeanSchema,
    JiraExpressionsComplexityValueBean: JiraExpressionsComplexityValueBeanSchema,
    JiraGroupInput: JiraGroupInputSchema,
    JiraIssueFields: JiraIssueFieldsSchema,
    JiraIssueTypeField: JiraIssueTypeFieldSchema,
    JiraLabelPropertiesInputJackson1: JiraLabelPropertiesInputJackson1Schema,
    JiraLabelsField: JiraLabelsFieldSchema,
    JiraLabelsInput: JiraLabelsInputSchema,
    JiraMultiSelectComponentField: JiraMultiSelectComponentFieldSchema,
    JiraMultipleGroupPickerField: JiraMultipleGroupPickerFieldSchema,
    JiraMultipleSelectField: JiraMultipleSelectFieldSchema,
    JiraMultipleSelectUserPickerField: JiraMultipleSelectUserPickerFieldSchema,
    JiraMultipleVersionPickerField: JiraMultipleVersionPickerFieldSchema,
    JiraNumberField: JiraNumberFieldSchema,
    JiraPriorityField: JiraPriorityFieldSchema,
    JiraRichTextField: JiraRichTextFieldSchema,
    JiraRichTextInput: JiraRichTextInputSchema,
    JiraSelectedOptionField: JiraSelectedOptionFieldSchema,
    JiraSingleGroupPickerField: JiraSingleGroupPickerFieldSchema,
    JiraSingleLineTextField: JiraSingleLineTextFieldSchema,
    JiraSingleSelectField: JiraSingleSelectFieldSchema,
    JiraSingleSelectUserPickerField: JiraSingleSelectUserPickerFieldSchema,
    JiraSingleVersionPickerField: JiraSingleVersionPickerFieldSchema,
    JiraStatus: JiraStatusSchema,
    JiraStatusInput: JiraStatusInputSchema,
    JiraTimeTrackingField: JiraTimeTrackingFieldSchema,
    JiraUrlField: JiraUrlFieldSchema,
    JiraUserField: JiraUserFieldSchema,
    JiraVersionField: JiraVersionFieldSchema,
    JiraWorkflow: JiraWorkflowSchema,
    JiraWorkflowPreviewStatus: JiraWorkflowPreviewStatusSchema,
    JiraWorkflowStatus: JiraWorkflowStatusSchema,
    JqlFunctionPrecomputationBean: JqlFunctionPrecomputationBeanSchema,
    JqlFunctionPrecomputationGetByIdRequest: JqlFunctionPrecomputationGetByIdRequestSchema,
    JqlFunctionPrecomputationGetByIdResponse: JqlFunctionPrecomputationGetByIdResponseSchema,
    JqlFunctionPrecomputationUpdateBean: JqlFunctionPrecomputationUpdateBeanSchema,
    JqlFunctionPrecomputationUpdateErrorResponse:
      JqlFunctionPrecomputationUpdateErrorResponseSchema,
    JqlFunctionPrecomputationUpdateRequestBean: JqlFunctionPrecomputationUpdateRequestBeanSchema,
    JqlFunctionPrecomputationUpdateResponse: JqlFunctionPrecomputationUpdateResponseSchema,
    JqlQueriesToParse: JqlQueriesToParseSchema,
    JqlQueriesToSanitize: JqlQueriesToSanitizeSchema,
    JqlQuery: JqlQuerySchema,
    JqlQueryClause: JqlQueryClauseSchema,
    JqlQueryClauseOperand: JqlQueryClauseOperandSchema,
    JqlQueryClauseTimePredicate: JqlQueryClauseTimePredicateSchema,
    JqlQueryField: JqlQueryFieldSchema,
    JqlQueryFieldEntityProperty: JqlQueryFieldEntityPropertySchema,
    JqlQueryOrderByClause: JqlQueryOrderByClauseSchema,
    JqlQueryOrderByClauseElement: JqlQueryOrderByClauseElementSchema,
    JqlQueryToSanitize: JqlQueryToSanitizeSchema,
    JqlQueryUnitaryOperand: JqlQueryUnitaryOperandSchema,
    JsonContextVariable: JsonContextVariableSchema,
    JsonNode: JsonNodeSchema,
    JsonTypeBean: JsonTypeBeanSchema,
    KeywordOperand: KeywordOperandSchema,
    License: LicenseSchema,
    LicenseMetric: LicenseMetricSchema,
    LicensedApplication: LicensedApplicationSchema,
    LimitExceededResponseBean: LimitExceededResponseBeanSchema,
    LinkGroup: LinkGroupSchema,
    LinkIssueRequestJsonBean: LinkIssueRequestJsonBeanSchema,
    LinkedIssue: LinkedIssueSchema,
    ListOperand: ListOperandSchema,
    ListWrapperCallbackApplicationRole: ListWrapperCallbackApplicationRoleSchema,
    ListWrapperCallbackGroupName: ListWrapperCallbackGroupNameSchema,
    Locale: LocaleSchema,
    MandatoryFieldValue: MandatoryFieldValueSchema,
    MandatoryFieldValueForADF: MandatoryFieldValueForADFSchema,
    MappingsByIssueTypeOverride: MappingsByIssueTypeOverrideSchema,
    MappingsByWorkflow: MappingsByWorkflowSchema,
    MinimalFieldSchemeToFieldsPartialFailure: MinimalFieldSchemeToFieldsPartialFailureSchema,
    MinimalFieldSchemeToFieldsResponse: MinimalFieldSchemeToFieldsResponseSchema,
    MoveFieldBean: MoveFieldBeanSchema,
    MultiIssueEntityProperties: MultiIssueEntityPropertiesSchema,
    MultipartFile: MultipartFileSchema,
    MultipleCustomFieldValuesUpdate: MultipleCustomFieldValuesUpdateSchema,
    MultipleCustomFieldValuesUpdateDetails: MultipleCustomFieldValuesUpdateDetailsSchema,
    NestedResponse: NestedResponseSchema,
    NewUserDetails: NewUserDetailsSchema,
    NonWorkingDay: NonWorkingDaySchema,
    Notification: NotificationSchema,
    NotificationEvent: NotificationEventSchema,
    NotificationRecipients: NotificationRecipientsSchema,
    NotificationRecipientsRestrictions: NotificationRecipientsRestrictionsSchema,
    NotificationScheme: NotificationSchemeSchema,
    NotificationSchemeAndProjectMappingJsonBean: NotificationSchemeAndProjectMappingJsonBeanSchema,
    NotificationSchemeEvent: NotificationSchemeEventSchema,
    NotificationSchemeEventDetails: NotificationSchemeEventDetailsSchema,
    NotificationSchemeEventIDPayload: NotificationSchemeEventIDPayloadSchema,
    NotificationSchemeEventPayload: NotificationSchemeEventPayloadSchema,
    NotificationSchemeEventTypeId: NotificationSchemeEventTypeIdSchema,
    NotificationSchemeId: NotificationSchemeIdSchema,
    NotificationSchemeNotificationDetails: NotificationSchemeNotificationDetailsSchema,
    NotificationSchemeNotificationDetailsPayload:
      NotificationSchemeNotificationDetailsPayloadSchema,
    NotificationSchemePayload: NotificationSchemePayloadSchema,
    OldToNewSecurityLevelMappingsBean: OldToNewSecurityLevelMappingsBeanSchema,
    OperationMessage: OperationMessageSchema,
    Operations: OperationsSchema,
    OrderOfCustomFieldOptions: OrderOfCustomFieldOptionsSchema,
    OrderOfIssueTypes: OrderOfIssueTypesSchema,
    PageBean2ComponentJsonBean: PageBean2ComponentJsonBeanSchema,
    PageBean2FieldAssociationSchemeFieldSearchResult:
      PageBean2FieldAssociationSchemeFieldSearchResultSchema,
    PageBean2FieldAssociationSchemeProjectSearchResult:
      PageBean2FieldAssociationSchemeProjectSearchResultSchema,
    PageBean2GetFieldAssociationSchemeResponse: PageBean2GetFieldAssociationSchemeResponseSchema,
    PageBean2GetProjectsWithFieldSchemesResponse:
      PageBean2GetProjectsWithFieldSchemesResponseSchema,
    PageBean2JqlFunctionPrecomputationBean: PageBean2JqlFunctionPrecomputationBeanSchema,
    PageBean2ProjectFieldBean: PageBean2ProjectFieldBeanSchema,
    PageBeanBulkContextualConfiguration: PageBeanBulkContextualConfigurationSchema,
    PageBeanChangelog: PageBeanChangelogSchema,
    PageBeanComment: PageBeanCommentSchema,
    PageBeanComponentWithIssueCount: PageBeanComponentWithIssueCountSchema,
    PageBeanContext: PageBeanContextSchema,
    PageBeanContextDefaultValues: PageBeanContextDefaultValuesSchema,
    PageBeanContextForProjectAndIssueType: PageBeanContextForProjectAndIssueTypeSchema,
    PageBeanContextualConfiguration: PageBeanContextualConfigurationSchema,
    PageBeanCustomFieldContext: PageBeanCustomFieldContextSchema,
    PageBeanCustomFieldContextDefaultValue: PageBeanCustomFieldContextDefaultValueSchema,
    PageBeanCustomFieldContextOption: PageBeanCustomFieldContextOptionSchema,
    PageBeanCustomFieldContextProjectMapping: PageBeanCustomFieldContextProjectMappingSchema,
    PageBeanDashboard: PageBeanDashboardSchema,
    PageBeanField: PageBeanFieldSchema,
    PageBeanFieldConfigurationDetails: PageBeanFieldConfigurationDetailsSchema,
    PageBeanFieldConfigurationIssueTypeItem: PageBeanFieldConfigurationIssueTypeItemSchema,
    PageBeanFieldConfigurationItem: PageBeanFieldConfigurationItemSchema,
    PageBeanFieldConfigurationScheme: PageBeanFieldConfigurationSchemeSchema,
    PageBeanFieldConfigurationSchemeProjects: PageBeanFieldConfigurationSchemeProjectsSchema,
    PageBeanFieldProjectAssociation: PageBeanFieldProjectAssociationSchema,
    PageBeanFilterDetails: PageBeanFilterDetailsSchema,
    PageBeanGroupDetails: PageBeanGroupDetailsSchema,
    PageBeanIssueFieldOption: PageBeanIssueFieldOptionSchema,
    PageBeanIssueSecurityLevelMember: PageBeanIssueSecurityLevelMemberSchema,
    PageBeanIssueSecuritySchemeToProjectMapping: PageBeanIssueSecuritySchemeToProjectMappingSchema,
    PageBeanIssueTypeScheme: PageBeanIssueTypeSchemeSchema,
    PageBeanIssueTypeSchemeMapping: PageBeanIssueTypeSchemeMappingSchema,
    PageBeanIssueTypeSchemeProjects: PageBeanIssueTypeSchemeProjectsSchema,
    PageBeanIssueTypeScreenScheme: PageBeanIssueTypeScreenSchemeSchema,
    PageBeanIssueTypeScreenSchemeItem: PageBeanIssueTypeScreenSchemeItemSchema,
    PageBeanIssueTypeScreenSchemesProjects: PageBeanIssueTypeScreenSchemesProjectsSchema,
    PageBeanIssueTypeToContextMapping: PageBeanIssueTypeToContextMappingSchema,
    PageBeanNotificationScheme: PageBeanNotificationSchemeSchema,
    PageBeanNotificationSchemeAndProjectMappingJsonBean:
      PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema,
    PageBeanPriority: PageBeanPrioritySchema,
    PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjects:
      PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema,
    PageBeanPriorityWithSequence: PageBeanPriorityWithSequenceSchema,
    PageBeanProject: PageBeanProjectSchema,
    PageBeanProjectDetails: PageBeanProjectDetailsSchema,
    PageBeanResolutionJsonBean: PageBeanResolutionJsonBeanSchema,
    PageBeanScreen: PageBeanScreenSchema,
    PageBeanScreenScheme: PageBeanScreenSchemeSchema,
    PageBeanScreenWithTab: PageBeanScreenWithTabSchema,
    PageBeanSecurityLevel: PageBeanSecurityLevelSchema,
    PageBeanSecurityLevelMember: PageBeanSecurityLevelMemberSchema,
    PageBeanSecuritySchemeWithProjects: PageBeanSecuritySchemeWithProjectsSchema,
    PageBeanString: PageBeanStringSchema,
    PageBeanUiModificationDetails: PageBeanUiModificationDetailsSchema,
    PageBeanUser: PageBeanUserSchema,
    PageBeanUserDetails: PageBeanUserDetailsSchema,
    PageBeanUserKey: PageBeanUserKeySchema,
    PageBeanVersion: PageBeanVersionSchema,
    PageBeanWebhook: PageBeanWebhookSchema,
    PageBeanWorkflow: PageBeanWorkflowSchema,
    PageBeanWorkflowScheme: PageBeanWorkflowSchemeSchema,
    PageBeanWorkflowTransitionRules: PageBeanWorkflowTransitionRulesSchema,
    PageOfChangelogs: PageOfChangelogsSchema,
    PageOfComments: PageOfCommentsSchema,
    PageOfCreateMetaIssueTypeWithField: PageOfCreateMetaIssueTypeWithFieldSchema,
    PageOfCreateMetaIssueTypes: PageOfCreateMetaIssueTypesSchema,
    PageOfDashboards: PageOfDashboardsSchema,
    PageOfStatuses: PageOfStatusesSchema,
    PageOfWorklogs: PageOfWorklogsSchema,
    PageWithCursorGetPlanResponseForPage: PageWithCursorGetPlanResponseForPageSchema,
    PageWithCursorGetTeamResponseForPage: PageWithCursorGetTeamResponseForPageSchema,
    PagedListUserDetailsApplicationUser: PagedListUserDetailsApplicationUserSchema,
    ParameterRemovalDetails: ParameterRemovalDetailsSchema,
    ParsedJqlQueries: ParsedJqlQueriesSchema,
    ParsedJqlQuery: ParsedJqlQuerySchema,
    PermissionDetails: PermissionDetailsSchema,
    PermissionGrant: PermissionGrantSchema,
    PermissionGrantDTO: PermissionGrantDTOSchema,
    PermissionGrants: PermissionGrantsSchema,
    PermissionHolder: PermissionHolderSchema,
    PermissionPayloadDTO: PermissionPayloadDTOSchema,
    PermissionScheme: PermissionSchemeSchema,
    PermissionSchemes: PermissionSchemesSchema,
    Permissions: PermissionsSchema,
    PermissionsKeysBean: PermissionsKeysBeanSchema,
    PermittedProjects: PermittedProjectsSchema,
    PolicyApplicationViolation: PolicyApplicationViolationSchema,
    PolicySummary: PolicySummarySchema,
    PolicySummaryResponse: PolicySummaryResponseSchema,
    PreviewConditionGroupConfiguration: PreviewConditionGroupConfigurationSchema,
    PreviewRuleConfiguration: PreviewRuleConfigurationSchema,
    PreviewTrigger: PreviewTriggerSchema,
    Priority: PrioritySchema,
    PriorityId: PriorityIdSchema,
    PriorityMapping: PriorityMappingSchema,
    PrioritySchemeChangesWithoutMappings: PrioritySchemeChangesWithoutMappingsSchema,
    PrioritySchemeId: PrioritySchemeIdSchema,
    PrioritySchemeWithPaginatedPrioritiesAndProjects:
      PrioritySchemeWithPaginatedPrioritiesAndProjectsSchema,
    PriorityWithSequence: PriorityWithSequenceSchema,
    Project: ProjectSchema,
    ProjectAndIssueTypePair: ProjectAndIssueTypePairSchema,
    ProjectArchetype: ProjectArchetypeSchema,
    ProjectAvatars: ProjectAvatarsSchema,
    ProjectCategory: ProjectCategorySchema,
    ProjectComponent: ProjectComponentSchema,
    ProjectCreateResourceIdentifier: ProjectCreateResourceIdentifierSchema,
    ProjectCustomTemplateCreateRequestDTO: ProjectCustomTemplateCreateRequestDTOSchema,
    ProjectDataPolicies: ProjectDataPoliciesSchema,
    ProjectDataPolicy: ProjectDataPolicySchema,
    ProjectDetails: ProjectDetailsSchema,
    ProjectEmailAddress: ProjectEmailAddressSchema,
    ProjectFeature: ProjectFeatureSchema,
    ProjectFeatureState: ProjectFeatureStateSchema,
    ProjectFieldBean: ProjectFieldBeanSchema,
    ProjectId: ProjectIdSchema,
    ProjectIdentifierBean: ProjectIdentifierBeanSchema,
    ProjectIdentifiers: ProjectIdentifiersSchema,
    ProjectIds: ProjectIdsSchema,
    ProjectInsight: ProjectInsightSchema,
    ProjectIssueCreateMetadata: ProjectIssueCreateMetadataSchema,
    ProjectIssueSecurityLevels: ProjectIssueSecurityLevelsSchema,
    ProjectIssueTypeHierarchy: ProjectIssueTypeHierarchySchema,
    ProjectIssueTypeMapping: ProjectIssueTypeMappingSchema,
    ProjectIssueTypeMappings: ProjectIssueTypeMappingsSchema,
    ProjectIssueTypeQueryContext: ProjectIssueTypeQueryContextSchema,
    ProjectIssueTypesHierarchyLevel: ProjectIssueTypesHierarchyLevelSchema,
    ProjectLandingPageInfo: ProjectLandingPageInfoSchema,
    ProjectPayload: ProjectPayloadSchema,
    ProjectPermissions: ProjectPermissionsSchema,
    ProjectPinAction: ProjectPinActionSchema,
    ProjectResult: ProjectResultSchema,
    ProjectRole: ProjectRoleSchema,
    ProjectRoleActorsUpdateBean: ProjectRoleActorsUpdateBeanSchema,
    ProjectRoleDetails: ProjectRoleDetailsSchema,
    ProjectRoleGroup: ProjectRoleGroupSchema,
    ProjectRoleUser: ProjectRoleUserSchema,
    ProjectScopeBean: ProjectScopeBeanSchema,
    ProjectTemplateKey: ProjectTemplateKeySchema,
    ProjectTemplateModel: ProjectTemplateModelSchema,
    ProjectType: ProjectTypeSchema,
    ProjectUsage: ProjectUsageSchema,
    ProjectUsagePage: ProjectUsagePageSchema,
    ProjectWithDataPolicy: ProjectWithDataPolicySchema,
    PropertyKey: PropertyKeySchema,
    PropertyKeys: PropertyKeysSchema,
    PublishDraftWorkflowScheme: PublishDraftWorkflowSchemeSchema,
    PublishedWorkflowId: PublishedWorkflowIdSchema,
    QuickFilterPayload: QuickFilterPayloadSchema,
    RedactionJobStatusResponse: RedactionJobStatusResponseSchema,
    RedactionPosition: RedactionPositionSchema,
    RegisteredWebhook: RegisteredWebhookSchema,
    RemoteIssueLink: RemoteIssueLinkSchema,
    RemoteIssueLinkIdentifies: RemoteIssueLinkIdentifiesSchema,
    RemoteIssueLinkRequest: RemoteIssueLinkRequestSchema,
    RemoteObject: RemoteObjectSchema,
    RemoveFieldAssociationsRequestItem: RemoveFieldAssociationsRequestItemSchema,
    RemoveFieldParametersResult: RemoveFieldParametersResultSchema,
    RemoveFieldParametersResultError: RemoveFieldParametersResultErrorSchema,
    RemoveOptionFromIssuesResult: RemoveOptionFromIssuesResultSchema,
    ReorderIssuePriorities: ReorderIssuePrioritiesSchema,
    ReorderIssueResolutionsRequest: ReorderIssueResolutionsRequestSchema,
    RequiredMappingByIssueType: RequiredMappingByIssueTypeSchema,
    RequiredMappingByWorkflows: RequiredMappingByWorkflowsSchema,
    Resolution: ResolutionSchema,
    ResolutionId: ResolutionIdSchema,
    ResolutionJsonBean: ResolutionJsonBeanSchema,
    Resource: ResourceSchema,
    RestrictedPermission: RestrictedPermissionSchema,
    RoleActor: RoleActorSchema,
    RolePayload: RolePayloadSchema,
    RolesCapabilityPayload: RolesCapabilityPayloadSchema,
    RuleConfiguration: RuleConfigurationSchema,
    RulePayload: RulePayloadSchema,
    SanitizedJqlQueries: SanitizedJqlQueriesSchema,
    SanitizedJqlQuery: SanitizedJqlQuerySchema,
    SaveProjectTemplateRequest: SaveProjectTemplateRequestSchema,
    SaveTemplateRequest: SaveTemplateRequestSchema,
    SaveTemplateResponse: SaveTemplateResponseSchema,
    Scope: ScopeSchema,
    ScopePayload: ScopePayloadSchema,
    Screen: ScreenSchema,
    ScreenDetails: ScreenDetailsSchema,
    ScreenPayload: ScreenPayloadSchema,
    ScreenScheme: ScreenSchemeSchema,
    ScreenSchemeDetails: ScreenSchemeDetailsSchema,
    ScreenSchemeId: ScreenSchemeIdSchema,
    ScreenSchemePayload: ScreenSchemePayloadSchema,
    ScreenTypes: ScreenTypesSchema,
    ScreenWithTab: ScreenWithTabSchema,
    ScreenableField: ScreenableFieldSchema,
    ScreenableTab: ScreenableTabSchema,
    SearchAndReconcileRequestBean: SearchAndReconcileRequestBeanSchema,
    SearchAndReconcileResults: SearchAndReconcileResultsSchema,
    SearchAutoCompleteFilter: SearchAutoCompleteFilterSchema,
    SearchRequestBean: SearchRequestBeanSchema,
    SearchResultFieldParameters: SearchResultFieldParametersSchema,
    SearchResultWorkTypeParameters: SearchResultWorkTypeParametersSchema,
    SearchResults: SearchResultsSchema,
    SearchWarning: SearchWarningSchema,
    SearchWarningLimitDetails: SearchWarningLimitDetailsSchema,
    SecurityLevel: SecurityLevelSchema,
    SecurityLevelMember: SecurityLevelMemberSchema,
    SecurityLevelMemberPayload: SecurityLevelMemberPayloadSchema,
    SecurityLevelPayload: SecurityLevelPayloadSchema,
    SecurityScheme: SecuritySchemeSchema,
    SecuritySchemeId: SecuritySchemeIdSchema,
    SecuritySchemeLevelBean: SecuritySchemeLevelBeanSchema,
    SecuritySchemeLevelMemberBean: SecuritySchemeLevelMemberBeanSchema,
    SecuritySchemeMembersRequest: SecuritySchemeMembersRequestSchema,
    SecuritySchemePayload: SecuritySchemePayloadSchema,
    SecuritySchemeWithProjects: SecuritySchemeWithProjectsSchema,
    SecuritySchemes: SecuritySchemesSchema,
    ServerInformation: ServerInformationSchema,
    ServiceRegistry: ServiceRegistrySchema,
    ServiceRegistryTier: ServiceRegistryTierSchema,
    SetDefaultLevelsRequest: SetDefaultLevelsRequestSchema,
    SetDefaultPriorityRequest: SetDefaultPriorityRequestSchema,
    SetDefaultResolutionRequest: SetDefaultResolutionRequestSchema,
    SetProjectPoliciesRequest: SetProjectPoliciesRequestSchema,
    SharePermission: SharePermissionSchema,
    SharePermissionInputBean: SharePermissionInputBeanSchema,
    SimpleApplicationPropertyBean: SimpleApplicationPropertyBeanSchema,
    SimpleErrorCollection: SimpleErrorCollectionSchema,
    SimpleLink: SimpleLinkSchema,
    SimpleListWrapperApplicationRole: SimpleListWrapperApplicationRoleSchema,
    SimpleListWrapperGroupName: SimpleListWrapperGroupNameSchema,
    SimplifiedHierarchyLevel: SimplifiedHierarchyLevelSchema,
    SimplifiedIssueTransition: SimplifiedIssueTransitionSchema,
    SingleRedactionRequest: SingleRedactionRequestSchema,
    SingleRedactionResponse: SingleRedactionResponseSchema,
    StatePolicyDocument: StatePolicyDocumentSchema,
    StatePolicyRule: StatePolicyRuleSchema,
    Status: StatusSchema,
    StatusCategory: StatusCategorySchema,
    StatusCreate: StatusCreateSchema,
    StatusCreateRequest: StatusCreateRequestSchema,
    StatusDetails: StatusDetailsSchema,
    StatusLayoutUpdate: StatusLayoutUpdateSchema,
    StatusMapping: StatusMappingSchema,
    StatusMappingDTO: StatusMappingDTOSchema,
    StatusMetadata: StatusMetadataSchema,
    StatusMigration: StatusMigrationSchema,
    StatusPayload: StatusPayloadSchema,
    StatusProjectIssueTypeUsage: StatusProjectIssueTypeUsageSchema,
    StatusProjectIssueTypeUsageDTO: StatusProjectIssueTypeUsageDTOSchema,
    StatusProjectIssueTypeUsagePage: StatusProjectIssueTypeUsagePageSchema,
    StatusProjectUsage: StatusProjectUsageSchema,
    StatusProjectUsageDTO: StatusProjectUsageDTOSchema,
    StatusProjectUsagePage: StatusProjectUsagePageSchema,
    StatusScope: StatusScopeSchema,
    StatusUpdate: StatusUpdateSchema,
    StatusUpdateRequest: StatusUpdateRequestSchema,
    StatusWorkflowUsageDTO: StatusWorkflowUsageDTOSchema,
    StatusWorkflowUsagePage: StatusWorkflowUsagePageSchema,
    StatusWorkflowUsageWorkflow: StatusWorkflowUsageWorkflowSchema,
    StatusesPerWorkflow: StatusesPerWorkflowSchema,
    StreamingResponseBody: StreamingResponseBodySchema,
    StringList: StringListSchema,
    SubmittedBulkOperation: SubmittedBulkOperationSchema,
    SuccessOrErrorResults: SuccessOrErrorResultsSchema,
    SuggestedIssue: SuggestedIssueSchema,
    SuggestedMappingsForPrioritiesRequestBean: SuggestedMappingsForPrioritiesRequestBeanSchema,
    SuggestedMappingsForProjectsRequestBean: SuggestedMappingsForProjectsRequestBeanSchema,
    SuggestedMappingsRequestBean: SuggestedMappingsRequestBeanSchema,
    SwimlanePayload: SwimlanePayloadSchema,
    SwimlanesPayload: SwimlanesPayloadSchema,
    SystemAvatars: SystemAvatarsSchema,
    TabPayload: TabPayloadSchema,
    TaskProgress: TaskProgressSchema,
    TaskProgressBeanJsonNode: TaskProgressBeanJsonNodeSchema,
    TaskProgressBeanObject: TaskProgressBeanObjectSchema,
    TaskProgressBeanRemoveOptionFromIssuesResult:
      TaskProgressBeanRemoveOptionFromIssuesResultSchema,
    TimeTrackingConfiguration: TimeTrackingConfigurationSchema,
    TimeTrackingDetails: TimeTrackingDetailsSchema,
    TimeTrackingProvider: TimeTrackingProviderSchema,
    ToLayoutPayload: ToLayoutPayloadSchema,
    Transition: TransitionSchema,
    TransitionLink: TransitionLinkSchema,
    TransitionPayload: TransitionPayloadSchema,
    TransitionPreview: TransitionPreviewSchema,
    TransitionScreenDetails: TransitionScreenDetailsSchema,
    TransitionUpdateDTO: TransitionUpdateDTOSchema,
    Transitions: TransitionsSchema,
    UiModificationContextDetails: UiModificationContextDetailsSchema,
    UiModificationDetails: UiModificationDetailsSchema,
    UiModificationIdentifiers: UiModificationIdentifiersSchema,
    UnrestrictedUserEmail: UnrestrictedUserEmailSchema,
    UpdateCustomFieldDetails: UpdateCustomFieldDetailsSchema,
    UpdateDefaultProjectClassificationBean: UpdateDefaultProjectClassificationBeanSchema,
    UpdateDefaultScreenScheme: UpdateDefaultScreenSchemeSchema,
    UpdateFieldAssociationSchemeLinksBean: UpdateFieldAssociationSchemeLinksBeanSchema,
    UpdateFieldAssociationSchemeRequest: UpdateFieldAssociationSchemeRequestSchema,
    UpdateFieldAssociationSchemeResponse: UpdateFieldAssociationSchemeResponseSchema,
    UpdateFieldAssociationsRequestItem: UpdateFieldAssociationsRequestItemSchema,
    UpdateFieldConfigurationSchemeDetails: UpdateFieldConfigurationSchemeDetailsSchema,
    UpdateFieldSchemeParametersPartialFailure: UpdateFieldSchemeParametersPartialFailureSchema,
    UpdateFieldSchemeParametersRequest: UpdateFieldSchemeParametersRequestSchema,
    UpdateFieldSchemeParametersResponse: UpdateFieldSchemeParametersResponseSchema,
    UpdateIssueSecurityLevelDetails: UpdateIssueSecurityLevelDetailsSchema,
    UpdateIssueSecuritySchemeRequestBean: UpdateIssueSecuritySchemeRequestBeanSchema,
    UpdateNotificationSchemeDetails: UpdateNotificationSchemeDetailsSchema,
    UpdatePrioritiesInSchemeRequestBean: UpdatePrioritiesInSchemeRequestBeanSchema,
    UpdatePriorityDetails: UpdatePriorityDetailsSchema,
    UpdatePrioritySchemeRequestBean: UpdatePrioritySchemeRequestBeanSchema,
    UpdatePrioritySchemeResponseBean: UpdatePrioritySchemeResponseBeanSchema,
    UpdateProjectDetails: UpdateProjectDetailsSchema,
    UpdateProjectsInSchemeRequestBean: UpdateProjectsInSchemeRequestBeanSchema,
    UpdateResolutionDetails: UpdateResolutionDetailsSchema,
    UpdateScreenDetails: UpdateScreenDetailsSchema,
    UpdateScreenSchemeDetails: UpdateScreenSchemeDetailsSchema,
    UpdateScreenTypes: UpdateScreenTypesSchema,
    UpdateUiModificationDetails: UpdateUiModificationDetailsSchema,
    UpdateUserToGroupBean: UpdateUserToGroupBeanSchema,
    UpdatedProjectCategory: UpdatedProjectCategorySchema,
    User: UserSchema,
    UserBean: UserBeanSchema,
    UserBeanAvatarUrls: UserBeanAvatarUrlsSchema,
    UserContextVariable: UserContextVariableSchema,
    UserDetails: UserDetailsSchema,
    UserFilter: UserFilterSchema,
    UserKey: UserKeySchema,
    UserList: UserListSchema,
    UserMigrationBean: UserMigrationBeanSchema,
    UserPermission: UserPermissionSchema,
    UserPickerUser: UserPickerUserSchema,
    ValidatePolicyRequest: ValidatePolicyRequestSchema,
    ValidationOptionsForCreate: ValidationOptionsForCreateSchema,
    ValidationOptionsForUpdate: ValidationOptionsForUpdateSchema,
    ValueOperand: ValueOperandSchema,
    Version: VersionSchema,
    VersionApprover: VersionApproverSchema,
    VersionIssueCounts: VersionIssueCountsSchema,
    VersionIssuesStatus: VersionIssuesStatusSchema,
    VersionMoveBean: VersionMoveBeanSchema,
    VersionRelatedWork: VersionRelatedWorkSchema,
    VersionUnresolvedIssuesCount: VersionUnresolvedIssuesCountSchema,
    VersionUsageInCustomField: VersionUsageInCustomFieldSchema,
    Visibility: VisibilitySchema,
    Votes: VotesSchema,
    WarningCollection: WarningCollectionSchema,
    Watchers: WatchersSchema,
    Webhook: WebhookSchema,
    WebhookDetails: WebhookDetailsSchema,
    WebhookRegistrationDetails: WebhookRegistrationDetailsSchema,
    WebhooksExpirationDate: WebhooksExpirationDateSchema,
    WorkTypeParameters: WorkTypeParametersSchema,
    Workflow: WorkflowSchema,
    WorkflowAssociationStatusMapping: WorkflowAssociationStatusMappingSchema,
    WorkflowCapabilities: WorkflowCapabilitiesSchema,
    WorkflowCapabilityPayload: WorkflowCapabilityPayloadSchema,
    WorkflowCompoundCondition: WorkflowCompoundConditionSchema,
    WorkflowCondition: WorkflowConditionSchema,
    WorkflowCopyRequest: WorkflowCopyRequestSchema,
    WorkflowCreate: WorkflowCreateSchema,
    WorkflowCreateRequest: WorkflowCreateRequestSchema,
    WorkflowCreateResponse: WorkflowCreateResponseSchema,
    WorkflowCreateValidateRequest: WorkflowCreateValidateRequestSchema,
    WorkflowDocumentDTO: WorkflowDocumentDTOSchema,
    WorkflowDocumentStatusDTO: WorkflowDocumentStatusDTOSchema,
    WorkflowDocumentVersionBean: WorkflowDocumentVersionBeanSchema,
    WorkflowElementReference: WorkflowElementReferenceSchema,
    WorkflowHistoryItemDTO: WorkflowHistoryItemDTOSchema,
    WorkflowHistoryListRequest: WorkflowHistoryListRequestSchema,
    WorkflowHistoryListResponseDTO: WorkflowHistoryListResponseDTOSchema,
    WorkflowHistoryReadRequest: WorkflowHistoryReadRequestSchema,
    WorkflowHistoryReadResponseDTO: WorkflowHistoryReadResponseDTOSchema,
    WorkflowId: WorkflowIdSchema,
    WorkflowLayout: WorkflowLayoutSchema,
    WorkflowMetadataAndIssueTypeRestModel: WorkflowMetadataAndIssueTypeRestModelSchema,
    WorkflowMetadataRestModel: WorkflowMetadataRestModelSchema,
    WorkflowOperations: WorkflowOperationsSchema,
    WorkflowPayload: WorkflowPayloadSchema,
    WorkflowPreview: WorkflowPreviewSchema,
    WorkflowPreviewLayout: WorkflowPreviewLayoutSchema,
    WorkflowPreviewRequest: WorkflowPreviewRequestSchema,
    WorkflowPreviewResponse: WorkflowPreviewResponseSchema,
    WorkflowPreviewScope: WorkflowPreviewScopeSchema,
    WorkflowPreviewStatus: WorkflowPreviewStatusSchema,
    WorkflowProjectIdScope: WorkflowProjectIdScopeSchema,
    WorkflowProjectIssueTypeUsage: WorkflowProjectIssueTypeUsageSchema,
    WorkflowProjectIssueTypeUsageDTO: WorkflowProjectIssueTypeUsageDTOSchema,
    WorkflowProjectIssueTypeUsagePage: WorkflowProjectIssueTypeUsagePageSchema,
    WorkflowProjectUsageDTO: WorkflowProjectUsageDTOSchema,
    WorkflowReadRequest: WorkflowReadRequestSchema,
    WorkflowReadResponse: WorkflowReadResponseSchema,
    WorkflowReferenceStatus: WorkflowReferenceStatusSchema,
    WorkflowRuleConfiguration: WorkflowRuleConfigurationSchema,
    WorkflowRules: WorkflowRulesSchema,
    WorkflowRulesSearch: WorkflowRulesSearchSchema,
    WorkflowRulesSearchDetails: WorkflowRulesSearchDetailsSchema,
    WorkflowScheme: WorkflowSchemeSchema,
    WorkflowSchemeAssociation: WorkflowSchemeAssociationSchema,
    WorkflowSchemeAssociations: WorkflowSchemeAssociationsSchema,
    WorkflowSchemeIdName: WorkflowSchemeIdNameSchema,
    WorkflowSchemePayload: WorkflowSchemePayloadSchema,
    WorkflowSchemeProjectAssociation: WorkflowSchemeProjectAssociationSchema,
    WorkflowSchemeProjectSwitchBean: WorkflowSchemeProjectSwitchBeanSchema,
    WorkflowSchemeProjectUsageDTO: WorkflowSchemeProjectUsageDTOSchema,
    WorkflowSchemeReadRequest: WorkflowSchemeReadRequestSchema,
    WorkflowSchemeReadResponse: WorkflowSchemeReadResponseSchema,
    WorkflowSchemeUpdateRequest: WorkflowSchemeUpdateRequestSchema,
    WorkflowSchemeUpdateRequiredMappingsRequest: WorkflowSchemeUpdateRequiredMappingsRequestSchema,
    WorkflowSchemeUpdateRequiredMappingsResponse:
      WorkflowSchemeUpdateRequiredMappingsResponseSchema,
    WorkflowSchemeUsage: WorkflowSchemeUsageSchema,
    WorkflowSchemeUsageDTO: WorkflowSchemeUsageDTOSchema,
    WorkflowSchemeUsagePage: WorkflowSchemeUsagePageSchema,
    WorkflowScope: WorkflowScopeSchema,
    WorkflowSearchResponse: WorkflowSearchResponseSchema,
    WorkflowSimpleCondition: WorkflowSimpleConditionSchema,
    WorkflowStatus: WorkflowStatusSchema,
    WorkflowStatusLayout: WorkflowStatusLayoutSchema,
    WorkflowStatusLayoutPayload: WorkflowStatusLayoutPayloadSchema,
    WorkflowStatusPayload: WorkflowStatusPayloadSchema,
    WorkflowStatusUpdate: WorkflowStatusUpdateSchema,
    WorkflowTransition: WorkflowTransitionSchema,
    WorkflowTransitionLinks: WorkflowTransitionLinksSchema,
    WorkflowTransitionRule: WorkflowTransitionRuleSchema,
    WorkflowTransitionRules: WorkflowTransitionRulesSchema,
    WorkflowTransitionRulesDetails: WorkflowTransitionRulesDetailsSchema,
    WorkflowTransitionRulesUpdate: WorkflowTransitionRulesUpdateSchema,
    WorkflowTransitionRulesUpdateErrorDetails: WorkflowTransitionRulesUpdateErrorDetailsSchema,
    WorkflowTransitionRulesUpdateErrors: WorkflowTransitionRulesUpdateErrorsSchema,
    WorkflowTransitions: WorkflowTransitionsSchema,
    WorkflowTrigger: WorkflowTriggerSchema,
    WorkflowUpdate: WorkflowUpdateSchema,
    WorkflowUpdateRequest: WorkflowUpdateRequestSchema,
    WorkflowUpdateResponse: WorkflowUpdateResponseSchema,
    WorkflowUpdateValidateRequestBean: WorkflowUpdateValidateRequestBeanSchema,
    WorkflowValidationError: WorkflowValidationErrorSchema,
    WorkflowValidationErrorList: WorkflowValidationErrorListSchema,
    WorkflowsWithTransitionRulesDetails: WorkflowsWithTransitionRulesDetailsSchema,
    WorkingDaysConfig: WorkingDaysConfigSchema,
    Worklog: WorklogSchema,
    WorklogCompositeKey: WorklogCompositeKeySchema,
    WorklogIdsRequestBean: WorklogIdsRequestBeanSchema,
    WorklogKeyResult: WorklogKeyResultSchema,
    WorklogsMoveRequestBean: WorklogsMoveRequestBeanSchema,
    WorkspaceDataPolicy: WorkspaceDataPolicySchema,
    TargetClassification: TargetClassificationSchema,
    TargetMandatoryFields: TargetMandatoryFieldsSchema,
    TargetStatus: TargetStatusSchema,
    TargetToSourcesMapping: TargetToSourcesMappingSchema,
  })
  .post('/rest/api/3/agents/bulk/invoke/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkStartAgentSessionsBatchRequest',
    response: {
      200: 'BulkAgentSessionsResponse',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      429: 'ErrorCollection',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Bulk start agent sessions (batch)',
      description:
        "Starts agent sessions for a batch of issues, with an agent and optional prompt specified per invocation. You can submit between 1 and 50 invocations in one request, including multiple invocations for the same issue. Supply numeric issue-ID strings and Rovo agent IDs. Session-start outcomes are returned inline; the agent's work continues asynchronously.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'startBatch',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .post('/rest/api/3/agents/bulk/invoke/uniform', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkStartUniformAgentSessionsRequest',
    response: {
      200: 'BulkAgentSessionsResponse',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      429: 'ErrorCollection',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Bulk start agent sessions (uniform)',
      description:
        "Starts the same agent on between 1 and 50 issues, with an optional prompt shared by every invocation. Supply numeric issue-ID strings, and a Rovo agent ID. Session-start outcomes are returned inline; the agent's work continues asynchronously.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'startUniform',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/announcementBanner', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AnnouncementBannerConfiguration',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Announcement banner'],
      summary: 'Get announcement banner configuration',
      description:
        'Returns the current announcement banner configuration.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getBanner',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/announcementBanner', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnouncementBannerConfigurationUpdate',
    response: {
      204: RestModel.setBannerResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Announcement banner'],
      summary: 'Update announcement banner configuration',
      description:
        'Updates the announcement banner configuration.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setBanner',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/app/field/context/configuration/list', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.getCustomFieldsConfigurationsQuery,
    body: 'ConfigurationsListParameters',
    response: {
      200: 'PageBeanBulkContextualConfiguration',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field configuration (apps)'],
      summary: 'Bulk get custom field configurations',
      description:
        'Returns a [paginated](#pagination) list of configurations for list of custom fields of a [type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) created by a [Forge app](https://developer.atlassian.com/platform/forge/).\n\nThe result can be filtered by one of these criteria:\n\n *  `id`.\n *  `fieldContextId`.\n *  `issueId`.\n *  `projectKeyOrId` and `issueTypeId`.\n\nOtherwise, all configurations for the provided list of custom fields are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the Forge app that provided the custom field type.',
      operationId: 'getCustomFieldsConfigurations',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/app/field/value', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.updateMultipleCustomFieldValuesQuery,
    body: 'MultipleCustomFieldValuesUpdateDetails',
    response: {
      204: RestModel.updateMultipleCustomFieldValuesResponse204,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field values (apps)'],
      summary: 'Update custom fields',
      description:
        "Updates the value of one or more custom fields on one or more issues. Combinations of custom field and issue should be unique within the request.\n\nApps can only perform this operation on [custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/) and [custom field types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) declared in their own manifests.\n\n**[Permissions](#permissions) required:** Only the app that owns the custom field or custom field type can update its values with this operation.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'updateMultipleCustomFieldValues',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .get('/rest/api/3/app/field/:fieldIdOrKey/context/configuration', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCustomFieldConfigurationParams,
    query: RestModel.getCustomFieldConfigurationQuery,
    response: {
      200: 'PageBeanContextualConfiguration',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field configuration (apps)'],
      summary: 'Get custom field configurations',
      description:
        'Returns a [paginated](#pagination) list of configurations for a custom field of a [type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) created by a [Forge app](https://developer.atlassian.com/platform/forge/).\n\nThe result can be filtered by one of these criteria:\n\n *  `id`.\n *  `fieldContextId`.\n *  `issueId`.\n *  `projectKeyOrId` and `issueTypeId`.\n\nOtherwise, all configurations are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the Forge app that provided the custom field type.',
      operationId: 'getCustomFieldConfiguration',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/app/field/:fieldIdOrKey/context/configuration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateCustomFieldConfigurationParams,
    body: 'CustomFieldConfigurations',
    response: {
      200: RestModel.updateCustomFieldConfigurationResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field configuration (apps)'],
      summary: 'Update custom field configurations',
      description:
        'Update the configuration for contexts of a custom field of a [type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) created by a [Forge app](https://developer.atlassian.com/platform/forge/).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the Forge app that created the custom field type.',
      operationId: 'updateCustomFieldConfiguration',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/app/field/:fieldIdOrKey/value', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateCustomFieldValueParams,
    query: RestModel.updateCustomFieldValueQuery,
    body: 'CustomFieldValueUpdateDetails',
    response: {
      204: RestModel.updateCustomFieldValueResponse204,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field values (apps)'],
      summary: 'Update custom field value',
      description:
        "Updates the value of a custom field on one or more issues.\n\nApps can only perform this operation on [custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/) and [custom field types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) declared in their own manifests.\n\n**[Permissions](#permissions) required:** Only the app that owns the custom field or custom field type can update its values with this operation.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'updateCustomFieldValue',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .get('/rest/api/3/application-properties', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getApplicationPropertyQuery,
    response: {
      200: RestModel.getApplicationPropertyResponse200,
      401: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Jira settings'],
      summary: 'Get application property',
      description:
        'Returns all application properties or an application property.\n\nIf you specify a value for the `key` parameter, then an application property is returned as an object (not in an array). Otherwise, an array of all editable application properties is returned. See [Set application property](#api-rest-api-3-application-properties-id-put) for descriptions of editable properties.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getApplicationProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/application-properties/advanced-settings', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getAdvancedSettingsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Jira settings'],
      summary: 'Get advanced settings',
      description:
        'Returns the application properties that are accessible on the *Advanced Settings* page. To navigate to the *Advanced Settings* page in Jira, choose the Jira icon > **Jira settings** > **System**, **General Configuration** and then click **Advanced Settings** (in the upper right).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAdvancedSettings',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/application-properties/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setApplicationPropertyParams,
    body: 'SimpleApplicationPropertyBean',
    response: {
      200: 'ApplicationProperty',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Jira settings'],
      summary: 'Set application property',
      description:
        'Changes the value of an application property. For example, you can change the value of the `jira.clone.prefix` from its default value of *CLONE -* to *Clone -* if you prefer sentence case capitalization. Editable properties are described below along with their default values.\n\n#### Advanced settings ####\n\nThe advanced settings below are also accessible in [Jira](https://confluence.atlassian.com/x/vYXKM).\n\n| Key | Description | Default value |  \n| -- | -- | -- |  \n| `jira.clone.prefix` | The string of text prefixed to the title of a cloned issue. | `CLONE -` |  \n| `jira.date.picker.java.format` | The date format for the Java (server-side) generated dates. This must be the same as the `jira.date.picker.javascript.format` format setting. | `d/MMM/yy` |  \n| `jira.date.picker.javascript.format` | The date format for the JavaScript (client-side) generated dates. This must be the same as the `jira.date.picker.java.format` format setting. | `%e/%b/%y` |  \n| `jira.date.time.picker.java.format` | The date format for the Java (server-side) generated date times. This must be the same as the `jira.date.time.picker.javascript.format` format setting. | `dd/MMM/yy h:mm a` |  \n| `jira.date.time.picker.javascript.format` | The date format for the JavaScript (client-side) generated date times. This must be the same as the `jira.date.time.picker.java.format` format setting. | `%e/%b/%y %I:%M %p` |  \n| `jira.issue.actions.order` | The default order of actions (such as *Comments* or *Change history*) displayed on the issue view. | `asc` |  \n| `jira.view.issue.links.sort.order` | The sort order of the list of issue links on the issue view. | `type, status, priority` |  \n| `jira.comment.collapsing.minimum.hidden` | The minimum number of comments required for comment collapsing to occur. A value of `0` disables comment collapsing. | `4` |  \n| `jira.newsletter.tip.delay.days` | The number of days before a prompt to sign up to the Jira Insiders newsletter is shown. A value of `-1` disables this feature. | `7` |  \n\n\n#### Look and feel ####\n\nThe settings listed below adjust the [look and feel](https://confluence.atlassian.com/x/VwCLLg).\n\n| Key | Description | Default value |  \n| -- | -- | -- |  \n| `jira.lf.date.time` | The [ time format](https://docs.oracle.com/javase/6/docs/api/index.html?java/text/SimpleDateFormat.html). | `h:mm a` |  \n| `jira.lf.date.day` | The [ day format](https://docs.oracle.com/javase/6/docs/api/index.html?java/text/SimpleDateFormat.html). | `EEEE h:mm a` |  \n| `jira.lf.date.complete` | The [ date and time format](https://docs.oracle.com/javase/6/docs/api/index.html?java/text/SimpleDateFormat.html). | `dd/MMM/yy h:mm a` |  \n| `jira.lf.date.dmy` | The [ date format](https://docs.oracle.com/javase/6/docs/api/index.html?java/text/SimpleDateFormat.html). | `dd/MMM/yy` |  \n| `jira.date.time.picker.use.iso8061` | When enabled, sets Monday as the first day of the week in the date picker, as specified by the ISO8601 standard. | `false` |  \n| `jira.lf.logo.url` | The URL of the logo image file. | `/images/icon-jira-logo.png` |  \n| `jira.lf.logo.show.application.title` | Controls the visibility of the application title on the sidebar. | `false` |  \n| `jira.lf.favicon.url` | The URL of the favicon. | `/favicon.ico` |  \n| `jira.lf.favicon.hires.url` | The URL of the high-resolution favicon. | `/images/64jira.png` |  \n| `jira.lf.navigation.bgcolour` | The background color of the sidebar. | `#0747A6` |  \n| `jira.lf.navigation.highlightcolour` | The color of the text and logo of the sidebar. | `#DEEBFF` |  \n| `jira.lf.hero.button.base.bg.colour` | The background color of the hero button. | `#3b7fc4` |  \n| `jira.title` | The text for the application title. The application title can also be set in *General settings*. | `Jira` |  \n| `jira.option.globalsharing` | Whether filters and dashboards can be shared with anyone signed into Jira. | `true` |  \n| `xflow.product.suggestions.enabled` | Whether to expose product suggestions for other Atlassian products within Jira. | `true` |  \n\n\n#### Other settings ####\n\n| Key | Description | Default value |  \n| -- | -- | -- |  \n| `jira.issuenav.criteria.autoupdate` | Whether instant updates to search criteria is active. | `true` |  \n\n\n*Note: Be careful when changing [application properties and advanced settings](https://confluence.atlassian.com/x/vYXKM).*\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setApplicationProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/applicationrole', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getAllApplicationRolesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Application roles'],
      summary: 'Get all application roles',
      description:
        'Returns all application roles. In Jira, application roles are managed using the [Application access configuration](https://confluence.atlassian.com/x/3YxjL) page.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAllApplicationRoles',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/applicationrole/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getApplicationRoleParams,
    response: { 200: 'ApplicationRole', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Application roles'],
      summary: 'Get application role',
      description:
        'Returns an application role.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getApplicationRole',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/attachment/content/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAttachmentContentParams,
    query: RestModel.getAttachmentContentQuery,
    response: {
      200: t.Void(),
      206: t.Void(),
      303: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      416: t.Void(),
    },
    detail: {
      tags: ['Issue attachments'],
      summary: 'Get attachment content',
      description:
        'Returns the contents of an attachment. A `Range` header can be set to define a range of bytes within the attachment to download. See the [HTTP Range header standard](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Range) for details.\n\nTo return a thumbnail of the attachment, use [Get attachment thumbnail](#api-rest-api-3-attachment-thumbnail-id-get).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If attachments are added in private comments, the comment-level restriction will be applied.',
      operationId: 'getAttachmentContent',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/attachment/meta', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AttachmentSettings', 401: t.Void() },
    detail: {
      tags: ['Issue attachments'],
      summary: 'Get Jira attachment settings',
      description:
        'Returns the attachment settings, that is, whether attachments are enabled and the maximum attachment size allowed.\n\nNote that there are also [project permissions](https://confluence.atlassian.com/x/yodKLg) that restrict whether users can create and delete attachments.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAttachmentMeta',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/attachment/thumbnail/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAttachmentThumbnailParams,
    query: RestModel.getAttachmentThumbnailQuery,
    response: {
      200: t.Void(),
      303: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue attachments'],
      summary: 'Get attachment thumbnail',
      description:
        'Returns the thumbnail of an attachment.\n\nTo return the attachment contents, use [Get attachment content](#api-rest-api-3-attachment-content-id-get).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If attachments are added in private comments, the comment-level restriction will be applied.',
      operationId: 'getAttachmentThumbnail',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/attachment/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAttachmentParams,
    response: { 200: 'AttachmentMetadata', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue attachments'],
      summary: 'Get attachment metadata',
      description:
        'Returns the metadata for an attachment. Note that the attachment itself is not returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If attachments are added in private comments, the comment-level restriction will be applied.',
      operationId: 'getAttachment',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/attachment/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeAttachmentParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue attachments'],
      summary: 'Delete attachment',
      description:
        'Deletes an attachment from an issue.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the project holding the issue containing the attachment:\n\n *  *Delete own attachments* [project permission](https://confluence.atlassian.com/x/yodKLg) to delete an attachment created by the calling user.\n *  *Delete all attachments* [project permission](https://confluence.atlassian.com/x/yodKLg) to delete an attachment created by any user.',
      operationId: 'removeAttachment',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/attachment/:id/expand/human', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.expandAttachmentForHumansParams,
    response: {
      200: 'AttachmentArchiveMetadataReadable',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Issue attachments'],
      summary: 'Get all metadata for an expanded attachment',
      description:
        "Returns the metadata for the contents of an attachment, if it is an archive, and metadata for the attachment itself. For example, if the attachment is a ZIP archive, then information about the files in the archive is returned and metadata for the ZIP archive. Currently, only the ZIP archive format is supported.\n\nUse this operation to retrieve data that is presented to the user, as this operation returns the metadata for the attachment itself, such as the attachment's ID and name. Otherwise, use [ Get contents metadata for an expanded attachment](#api-rest-api-3-attachment-id-expand-raw-get), which only returns the metadata for the attachment's contents.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If attachments are added in private comments, the comment-level restriction will be applied.",
      operationId: 'expandAttachmentForHumans',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/attachment/:id/expand/raw', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.expandAttachmentForMachinesParams,
    response: {
      200: 'AttachmentArchiveImpl',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Issue attachments'],
      summary: 'Get contents metadata for an expanded attachment',
      description:
        "Returns the metadata for the contents of an attachment, if it is an archive. For example, if the attachment is a ZIP archive, then information about the files in the archive is returned. Currently, only the ZIP archive format is supported.\n\nUse this operation if you are processing the data without presenting it to the user, as this operation only returns the metadata for the contents of the attachment. Otherwise, to retrieve data to present to the user, use [ Get all metadata for an expanded attachment](#api-rest-api-3-attachment-id-expand-human-get) which also returns the metadata for the attachment itself, such as the attachment's ID and name.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If attachments are added in private comments, the comment-level restriction will be applied.",
      operationId: 'expandAttachmentForMachines',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/auditing/record', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAuditRecordsQuery,
    response: { 200: 'AuditRecords', 401: 'ErrorCollection', 403: 'ErrorCollection' },
    detail: {
      tags: ['Audit records'],
      summary: 'Get audit records',
      description:
        'Returns a list of audit records. The list can be filtered to include items:\n\n *  where each item in `filter` has at least one match in any of these fields:\n    \n     *  `summary`\n     *  `category`\n     *  `eventSource`\n     *  `objectItem.name` If the object is a user, account ID is available to filter.\n     *  `objectItem.parentName`\n     *  `objectItem.typeName`\n     *  `changedValues.changedFrom`\n     *  `changedValues.changedTo`\n     *  `remoteAddress`\n    \n    For example, if `filter` contains *man ed*, an audit record containing `summary": "User added to group"` and `"category": "group management"` is returned.\n *  created on or after a date and time.\n *  created or or before a date and time.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAuditRecords',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/avatar/:type/system', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAllSystemAvatarsParams,
    response: { 200: 'SystemAvatars', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Avatars'],
      summary: 'Get system avatars by type',
      description:
        'Returns a list of system avatar details by owner type, where the owner types are issue type, project, user or priority.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAllSystemAvatars',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .post('/rest/api/3/bulk/issues/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueBulkDeletePayload',
    response: {
      201: 'SubmittedBulkOperation',
      400: 'BulkOperationErrorResponse',
      401: 'BulkOperationErrorResponse',
      403: 'BulkOperationErrorResponse',
    },
    detail: {
      tags: ['Issue bulk operations'],
      summary: 'Bulk delete issues',
      description:
        'Use this API to submit a bulk delete request. You can delete up to 1,000 issues in a single operation.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Delete [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Delete-issues/) in all projects that contain the selected issues.\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'submitBulkDelete',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/bulk/issues/fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getBulkEditableFieldsQuery,
    response: {
      200: 'BulkEditGetFields',
      400: 'BulkOperationErrorResponse',
      401: 'BulkOperationErrorResponse',
      403: 'BulkOperationErrorResponse',
      404: 'BulkOperationErrorResponse',
    },
    detail: {
      tags: ['Issue bulk operations'],
      summary: 'Get bulk editable fields',
      description:
        'Use this API to get a list of fields visible to the user to perform bulk edit operations. You can pass single or multiple issues in the query to get eligible editable fields. This API uses pagination to return responses, delivering 50 fields at a time.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  Depending on the field, any field-specific permissions required to edit it.',
      operationId: 'getBulkEditableFields',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/bulk/issues/fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueBulkEditPayload',
    response: {
      201: 'SubmittedBulkOperation',
      400: 'BulkOperationErrorResponse',
      401: 'BulkOperationErrorResponse',
    },
    detail: {
      tags: ['Issue bulk operations'],
      summary: 'Bulk edit issues',
      description:
        'Use this API to submit a bulk edit request and simultaneously edit multiple issues. There are limits applied to the number of issues and fields that can be edited. A single request can accommodate a maximum of 1000 issues (including subtasks) and 200 fields.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  Edit [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'submitBulkEdit',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .post('/rest/api/3/bulk/issues/move', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueBulkMovePayload',
    response: {
      201: 'SubmittedBulkOperation',
      400: 'BulkOperationErrorResponse',
      401: 'BulkOperationErrorResponse',
    },
    detail: {
      tags: ['Issue bulk operations'],
      summary: 'Bulk move issues',
      description:
        "Use this API to submit a bulk issue move request. You can move multiple issues from multiple projects in a single request, but they must all be moved to a single project, issue type, and parent. You can't move more than 1000 issues (including subtasks) at once.\n\n#### Scenarios: ####\n\nThis is an early version of the API and it doesn't have full feature parity with the Bulk Move UI experience.\n\n *  Moving issue of type A to issue of type B in the same project or a different project: `SUPPORTED`\n *  Moving multiple issues of type A in one or more projects to multiple issues of type B in one of the source projects or a different project: `SUPPORTED`\n *  Moving issues of multiple issue types in one or more projects to issues of a single issue type in one of the source project or a different project: **`SUPPORTED`**  \n    E.g. Moving issues of story and task issue types in project 1 and project 2 to issues of task issue type in project 3\n *  Moving a standard parent issue of type A with its multiple subtask issue types in one project to standard issue of type B and multiple subtask issue types in the same project or a different project: `SUPPORTED`\n *  Moving standard issues with their subtasks to a parent issue in the same project or a different project without losing their relation: `SUPPORTED`\n *  Moving an epic issue with its child issues to a different project without losing their relation: `SUPPORTED`  \n    This usecase is **supported using multiple requests**. Move the epic in one request and then move the children in a separate request with target parent set to the epic issue id  \n      \n    (Alternatively, move them individually and stitch the relationship back with the Bulk Edit API)\n\n#### Limits applied to bulk issue moves: ####\n\nWhen using the bulk move, keep in mind that there are limits on the number of issues and fields you can include.\n\n *  You can move up to 1,000 issues in a single operation, including any subtasks.\n *  The total combined number of fields across all issues must not exceed 1,500,000. For example, if each issue includes 15,000 fields, then the maximum number of issues that can be moved is 100.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Move [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in source projects.\n *  Create [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in destination projects.\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in destination projects, if moving subtasks only.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'submitBulkMove',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/bulk/issues/transition', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAvailableTransitionsQuery,
    response: {
      200: 'BulkTransitionGetAvailableTransitions',
      400: 'BulkOperationErrorResponse',
      401: 'BulkOperationErrorResponse',
      403: 'BulkOperationErrorResponse',
    },
    detail: {
      tags: ['Issue bulk operations'],
      summary: 'Get available transitions',
      description:
        'Use this API to retrieve a list of transitions available for the specified issues that can be used or bulk transition operations. You can submit either single or multiple issues in the query to obtain the available transitions.\n\nThe response will provide the available transitions for issues, organized by their respective workflows. **Only the transitions that are common among the issues within that workflow and do not involve any additional field updates will be included.** For bulk transitions that require additional field updates, please utilise the Jira Cloud UI.\n\nYou can request available transitions for up to 1,000 issues in a single operation. This API uses pagination to return responses, delivering 50 workflows at a time.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Transition [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Transition-issues/) in all projects that contain the selected issues.\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'getAvailableTransitions',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/bulk/issues/transition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueBulkTransitionPayload',
    response: {
      201: 'SubmittedBulkOperation',
      400: 'BulkOperationErrorResponse',
      401: 'BulkOperationErrorResponse',
      403: 'BulkOperationErrorResponse',
    },
    detail: {
      tags: ['Issue bulk operations'],
      summary: 'Bulk transition issue statuses',
      description:
        'Use this API to submit a bulk issue status transition request. You can transition multiple issues, alongside with their valid transition Ids. You can transition up to 1,000 issues in a single operation.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Transition [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Transition-issues/) in all projects that contain the selected issues.\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'submitBulkTransition',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .post('/rest/api/3/bulk/issues/unwatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueBulkWatchOrUnwatchPayload',
    response: {
      201: 'SubmittedBulkOperation',
      400: 'BulkOperationErrorResponse',
      401: 'BulkOperationErrorResponse',
      403: 'BulkOperationErrorResponse',
    },
    detail: {
      tags: ['Issue bulk operations'],
      summary: 'Bulk unwatch issues',
      description:
        'Use this API to submit a bulk unwatch request. You can unwatch up to 1,000 issues in a single operation.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'submitBulkUnwatch',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .post('/rest/api/3/bulk/issues/watch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueBulkWatchOrUnwatchPayload',
    response: {
      201: 'SubmittedBulkOperation',
      400: 'BulkOperationErrorResponse',
      401: 'BulkOperationErrorResponse',
      403: 'BulkOperationErrorResponse',
    },
    detail: {
      tags: ['Issue bulk operations'],
      summary: 'Bulk watch issues',
      description:
        'Use this API to submit a bulk watch request. You can watch up to 1,000 issues in a single operation.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'submitBulkWatch',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/bulk/queue/:taskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getBulkOperationProgressParams,
    response: {
      200: 'BulkOperationProgress',
      400: 'BulkOperationErrorResponse',
      401: 'BulkOperationErrorResponse',
    },
    detail: {
      tags: ['Issue bulk operations'],
      summary: 'Get bulk issue operation progress',
      description:
        'Use this to get the progress state for the specified bulk operation `taskId`.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n\nIf the task is running, this resource will return:\n\n    {"taskId":"10779","status":"RUNNING","progressPercent":65,"submittedBy":{"accountId":"5b10a2844c20165700ede21g"},"created":1690180055963,"started":1690180056206,"updated":169018005829}\n\nIf the task has completed, then this resource will return:\n\n    {"processedAccessibleIssues":[10001,10002],"created":1709189449954,"progressPercent":100,"started":1709189450154,"status":"COMPLETE","submittedBy":{"accountId":"5b10a2844c20165700ede21g"},"invalidOrInaccessibleIssueCount":0,"taskId":"10000","totalIssueCount":2,"updated":1709189450354}\n\n**Note:** You can view task progress for up to 14 days from creation.',
      operationId: 'getBulkOperationProgress',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/changelog/bulkfetch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkChangelogRequestBean',
    response: { 200: 'BulkChangelogResponseBean', 400: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Bulk fetch changelogs',
      description:
        'Bulk fetch changelogs for multiple issues and filter by fields\n\nReturns a paginated list of all changelogs for given issues sorted by changelog date and issue IDs, starting from the oldest changelog and smallest issue ID.\n\nIssues are identified by their ID or key, and optionally changelogs can be filtered by their field IDs. You can request the changelogs of up to 1000 issues and can filter them by up to 10 field IDs.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the projects that the issues are in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issues.',
      operationId: 'getBulkChangelogs',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/classification-levels', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllUserDataClassificationLevelsQuery,
    response: { 200: 'DataClassificationLevelsBean', 401: t.Void() },
    detail: {
      tags: ['Classification levels'],
      summary: 'Get all classification levels',
      description:
        'Returns all classification levels.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAllUserDataClassificationLevels',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/comment/list', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.getCommentsByIdsQuery,
    body: 'IssueCommentListRequestBean',
    response: { 200: 'PageBeanComment', 400: t.Void() },
    detail: {
      tags: ['Issue comments'],
      summary: 'Get comments by IDs',
      description:
        'Returns a [paginated](#pagination) list of comments specified by a list of comment IDs.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Comments are returned where the user:\n\n *  has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the comment.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      operationId: 'getCommentsByIds',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/comment/:commentId/properties', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCommentPropertyKeysParams,
    response: { 200: 'PropertyKeys', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue comment properties'],
      summary: 'Get comment property keys',
      description:
        'Returns the keys of all the properties of a comment.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      operationId: 'getCommentPropertyKeys',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/comment/:commentId/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCommentPropertyParams,
    response: { 200: 'EntityProperty', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue comment properties'],
      summary: 'Get comment property',
      description:
        'Returns the value of a comment property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      operationId: 'getCommentProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/comment/:commentId/properties/:propertyKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setCommentPropertyParams,
    body: RestModel.setCommentPropertyBody,
    response: {
      200: RestModel.setCommentPropertyResponse200,
      201: RestModel.setCommentPropertyResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue comment properties'],
      summary: 'Set comment property',
      description:
        'Creates or updates the value of a property for a comment. Use this resource to store custom data against a comment.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Edit All Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to create or update the value of a property on any comment.\n *  *Edit Own Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to create or update the value of a property on a comment created by the user.',
      operationId: 'setCommentProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/comment/:commentId/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteCommentPropertyParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue comment properties'],
      summary: 'Delete comment property',
      description:
        'Deletes a comment property.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Edit All Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to delete a property from any comment.\n *  *Edit Own Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to delete a property from a comment created by the user.',
      operationId: 'deleteCommentProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/component', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findComponentsForProjectsQuery,
    response: { 200: 'PageBean2ComponentJsonBean', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project components'],
      summary: 'Find components for projects',
      description:
        'Returns a [paginated](#pagination) list of all components in a project, including global (Compass) components when applicable.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'findComponentsForProjects',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/component', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectComponent',
    response: {
      201: 'ProjectComponent',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Project components'],
      summary: 'Create component',
      description:
        'Creates a component. Use components to provide containers for issues within a project. Use components to provide containers for issues within a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project in which the component is created or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createComponent',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/component/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getComponentParams,
    response: { 200: 'ProjectComponent', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project components'],
      summary: 'Get component',
      description:
        'Returns a component.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for project containing the component.',
      operationId: 'getComponent',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/component/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateComponentParams,
    body: 'ProjectComponent',
    response: {
      200: 'ProjectComponent',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project components'],
      summary: 'Update component',
      description:
        'Updates a component. Any fields included in the request are overwritten. If `leadAccountId` is an empty string ("") the component lead is removed.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the component or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateComponent',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .delete('/rest/api/3/component/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteComponentParams,
    query: RestModel.deleteComponentQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project components'],
      summary: 'Delete component',
      description:
        'Deletes a component.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the component or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteComponent',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/component/:id/relatedIssueCounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getComponentRelatedIssuesParams,
    response: { 200: 'ComponentIssuesCount', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project components'],
      summary: 'Get component issues count',
      description:
        'Returns the counts of issues assigned to the component.\n\nThis operation can be accessed anonymously.\n\n**Deprecation notice:** The required OAuth 2.0 scopes will be updated on June 15, 2024.\n\n *  **Classic**: `read:jira-work`\n *  **Granular**: `read:field:jira`, `read:project.component:jira`\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getComponentRelatedIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/config/fieldschemes', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getFieldAssociationSchemesQuery,
    response: {
      200: 'PageBean2GetFieldAssociationSchemeResponse',
      400: 'ErrorCollections',
      401: RestModel.getFieldAssociationSchemesResponse401,
      403: RestModel.getFieldAssociationSchemesResponse403,
      404: RestModel.getFieldAssociationSchemesResponse404,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Get field schemes',
      description:
        'REST endpoint for retrieving a paginated list of field association schemes with optional filtering.\n\nThis endpoint allows clients to fetch field association schemes with optional filtering by project IDs and text queries. The response includes scheme details with navigation links and filter metadata when applicable.\n\nFiltering Behavior:\n\n *  When projectId or query parameters are provided, the response includes matchedFilters metadata showing which filters were applied.\n *  When no filters are applied, matchedFilters is omitted from individual scheme objects\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getFieldAssociationSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/config/fieldschemes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateFieldAssociationSchemeRequest',
    response: {
      200: 'CreateFieldAssociationSchemeResponse',
      400: 'ErrorCollections',
      401: RestModel.createFieldAssociationSchemeResponse401,
      403: RestModel.createFieldAssociationSchemeResponse403,
      404: RestModel.createFieldAssociationSchemeResponse404,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Create field scheme',
      description:
        "Endpoint for creating a new field association scheme.\n\nA new scheme is **not** copied from, or based on, any existing field association scheme. Instead, it is initialised with a minimal default set of critical fields sourced from the instance's own *system* and *product* fields (the fields returned by the product's field API), rather than from a scheme you specify.\n\nTo create a scheme that is based on an existing one, use the *Clone field scheme* endpoint instead.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'createFieldAssociationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/config/fieldschemes/fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: RestModel.updateFieldsAssociatedWithSchemesBody,
    response: {
      200: 'FieldSchemeToFieldsResponse',
      204: RestModel.updateFieldsAssociatedWithSchemesResponse204,
      207: 'FieldSchemeToFieldsResponse',
      400: 'FieldSchemeToFieldsResponse',
      401: RestModel.updateFieldsAssociatedWithSchemesResponse401,
      403: RestModel.updateFieldsAssociatedWithSchemesResponse403,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Update fields associated with field schemes',
      description:
        'Update fields associated with field association schemes.\n\n**Request body limits:** a single request can update associations for at most **100 fields** (the top-level field ID keys of the request body), and each field association item may reference at most 50 field schemes. Exceeding a limit returns a 400 response with an error such as "The fieldIds must contain no more than 100 items."\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateFieldsAssociatedWithSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/config/fieldschemes/fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: RestModel.removeFieldsAssociatedWithSchemesBody,
    response: {
      200: 'MinimalFieldSchemeToFieldsResponse',
      204: RestModel.removeFieldsAssociatedWithSchemesResponse204,
      207: 'MinimalFieldSchemeToFieldsResponse',
      400: 'MinimalFieldSchemeToFieldsResponse',
      401: RestModel.removeFieldsAssociatedWithSchemesResponse401,
      403: RestModel.removeFieldsAssociatedWithSchemesResponse403,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Remove fields associated with field schemes',
      description:
        'Remove fields associated with field association schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'removeFieldsAssociatedWithSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/config/fieldschemes/fields/parameters', ({ body }) => { throw new Error('Not implemented') }, {
    body: RestModel.updateFieldAssociationSchemeItemParametersBody,
    response: {
      200: 'UpdateFieldSchemeParametersResponse',
      204: RestModel.updateFieldAssociationSchemeItemParametersResponse204,
      207: 'UpdateFieldSchemeParametersResponse',
      400: 'UpdateFieldSchemeParametersResponse',
      401: RestModel.updateFieldAssociationSchemeItemParametersResponse401,
      403: RestModel.updateFieldAssociationSchemeItemParametersResponse403,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Update field parameters',
      description:
        'Update field association item parameters in field association schemes.\n\n**Request body limits:** a single request can update parameters for at most **100 fields** (the top-level field ID keys of the request body). In addition, each field may include at most 50 update items, and each update item may reference at most 50 field schemes. Exceeding any of these limits returns a 400 response with an error such as "The fieldIds must contain no more than 100 items."\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateFieldAssociationSchemeItemParameters',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/config/fieldschemes/fields/parameters', ({ body }) => { throw new Error('Not implemented') }, {
    body: RestModel.removeFieldAssociationSchemeItemParametersBody,
    response: {
      200: t.Void(),
      204: RestModel.removeFieldAssociationSchemeItemParametersResponse204,
      207: 'RemoveFieldParametersResult',
      400: 'ErrorCollections',
      401: RestModel.removeFieldAssociationSchemeItemParametersResponse401,
      403: RestModel.removeFieldAssociationSchemeItemParametersResponse403,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Remove field parameters',
      description:
        'Remove field association parameters overrides for work types.\n\n**Request body limits:** a single request can remove at most **100 parameters**. The number of removals is counted as the sum, across every removal entry, of the number of work types multiplied by the number of parameter names in that entry. Exceeding this limit returns a 400 response with the error "Request exceeds maximum number of parameters that can be removed 100".\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'removeFieldAssociationSchemeItemParameters',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/config/fieldschemes/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getProjectsWithFieldSchemesQuery,
    response: {
      200: 'PageBean2GetProjectsWithFieldSchemesResponse',
      400: 'ErrorCollections',
      401: RestModel.getProjectsWithFieldSchemesResponse401,
      403: RestModel.getProjectsWithFieldSchemesResponse403,
      404: RestModel.getProjectsWithFieldSchemesResponse404,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Get projects with field schemes',
      description:
        'Get projects with field association schemes. This will be a temporary API but useful when transitioning from the legacy field configuration APIs to the new ones.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getProjectsWithFieldSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/config/fieldschemes/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: RestModel.associateProjectsToFieldAssociationSchemesBody,
    response: {
      200: 'FieldSchemeToProjectsResponse',
      204: RestModel.associateProjectsToFieldAssociationSchemesResponse204,
      207: 'FieldSchemeToProjectsResponse',
      400: 'FieldSchemeToProjectsResponse',
      401: RestModel.associateProjectsToFieldAssociationSchemesResponse401,
      403: RestModel.associateProjectsToFieldAssociationSchemesResponse403,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Associate projects to field schemes',
      description:
        'Associate projects to field association schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'associateProjectsToFieldAssociationSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/config/fieldschemes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getFieldAssociationSchemeByIdParams,
    response: {
      200: 'GetFieldAssociationSchemeByIdResponse',
      403: RestModel.getFieldAssociationSchemeByIdResponse403,
      404: RestModel.getFieldAssociationSchemeByIdResponse404,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Get field scheme',
      description:
        'Endpoint for fetching a field association scheme by its ID\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getFieldAssociationSchemeById',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/config/fieldschemes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateFieldAssociationSchemeParams,
    body: 'UpdateFieldAssociationSchemeRequest',
    response: {
      200: 'UpdateFieldAssociationSchemeResponse',
      400: 'ErrorCollections',
      401: RestModel.updateFieldAssociationSchemeResponse401,
      403: RestModel.updateFieldAssociationSchemeResponse403,
      404: RestModel.updateFieldAssociationSchemeResponse404,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Update field scheme',
      description:
        'Endpoint for updating an existing field association scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateFieldAssociationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/config/fieldschemes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteFieldAssociationSchemeParams,
    response: {
      200: 'DeleteFieldAssociationSchemeResponse',
      400: RestModel.deleteFieldAssociationSchemeResponse400,
      401: RestModel.deleteFieldAssociationSchemeResponse401,
      403: RestModel.deleteFieldAssociationSchemeResponse403,
      404: RestModel.deleteFieldAssociationSchemeResponse404,
      409: RestModel.deleteFieldAssociationSchemeResponse409,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Delete a field scheme',
      description:
        'Delete a specified field association scheme\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteFieldAssociationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/config/fieldschemes/:id/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.cloneFieldAssociationSchemeParams,
    body: 'CreateFieldAssociationSchemeRequest',
    response: {
      200: 'CreateFieldAssociationSchemeResponse',
      400: 'ErrorCollections',
      401: RestModel.cloneFieldAssociationSchemeResponse401,
      403: RestModel.cloneFieldAssociationSchemeResponse403,
      404: RestModel.cloneFieldAssociationSchemeResponse404,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Clone field scheme',
      description:
        'Endpoint for cloning an existing field association scheme into a new one.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'cloneFieldAssociationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/config/fieldschemes/:id/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.searchFieldAssociationSchemeFieldsParams,
    query: RestModel.searchFieldAssociationSchemeFieldsQuery,
    response: {
      200: 'PageBean2FieldAssociationSchemeFieldSearchResult',
      400: RestModel.searchFieldAssociationSchemeFieldsResponse400,
      401: RestModel.searchFieldAssociationSchemeFieldsResponse401,
      403: RestModel.searchFieldAssociationSchemeFieldsResponse403,
      404: RestModel.searchFieldAssociationSchemeFieldsResponse404,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Search field scheme fields',
      description:
        'Search for fields belonging to a given field association scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'searchFieldAssociationSchemeFields',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/config/fieldschemes/:id/fields/:fieldId/parameters', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getFieldAssociationSchemeItemParametersParams,
    response: {
      200: 'GetFieldAssociationParametersResponse',
      400: 'ErrorCollections',
      401: RestModel.getFieldAssociationSchemeItemParametersResponse401,
      403: RestModel.getFieldAssociationSchemeItemParametersResponse403,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Get field parameters',
      description:
        'Retrieve field association parameters on a field association scheme\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getFieldAssociationSchemeItemParameters',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/config/fieldschemes/:id/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.searchFieldAssociationSchemeProjectsParams,
    query: RestModel.searchFieldAssociationSchemeProjectsQuery,
    response: {
      200: 'PageBean2FieldAssociationSchemeProjectSearchResult',
      400: RestModel.searchFieldAssociationSchemeProjectsResponse400,
      401: RestModel.searchFieldAssociationSchemeProjectsResponse401,
      403: RestModel.searchFieldAssociationSchemeProjectsResponse403,
      404: RestModel.searchFieldAssociationSchemeProjectsResponse404,
    },
    detail: {
      tags: ['Field schemes'],
      summary: 'Search field scheme projects',
      description:
        'REST Endpoint for searching for projects belonging to a given field association scheme\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'searchFieldAssociationSchemeProjects',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Configuration', 401: t.Void() },
    detail: {
      tags: ['Jira settings'],
      summary: 'Get global settings',
      description:
        'Returns the [global settings](https://confluence.atlassian.com/x/qYXKM) in Jira. These settings determine whether optional features (for example, subtasks, time tracking, and others) are enabled. If time tracking is enabled, this operation also returns the time tracking configuration.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getConfiguration',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .get('/rest/api/3/configuration/timetracking', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'TimeTrackingProvider',
      204: RestModel.getSelectedTimeTrackingImplementationResponse204,
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Time tracking'],
      summary: 'Get selected time tracking provider',
      description:
        'Returns the time tracking provider that is currently selected. Note that if time tracking is disabled, then a successful but empty response is returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getSelectedTimeTrackingImplementation',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/configuration/timetracking', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TimeTrackingProvider',
    response: {
      204: RestModel.selectTimeTrackingImplementationResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Time tracking'],
      summary: 'Select time tracking provider',
      description:
        'Selects a time tracking provider.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'selectTimeTrackingImplementation',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/configuration/timetracking/list', () => { throw new Error('Not implemented') }, {
    response: {
      200: RestModel.getAvailableTimeTrackingImplementationsResponse200,
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Time tracking'],
      summary: 'Get all time tracking providers',
      description:
        'Returns all time tracking providers. By default, Jira only has one time tracking provider: *JIRA provided time tracking*. However, you can install other time tracking providers via apps from the Atlassian Marketplace. For more information on time tracking providers, see the documentation for the [ Time Tracking Provider](https://developer.atlassian.com/cloud/jira/platform/modules/time-tracking-provider/) module.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAvailableTimeTrackingImplementations',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/configuration/timetracking/options', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TimeTrackingConfiguration', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Time tracking'],
      summary: 'Get time tracking settings',
      description:
        'Returns the time tracking settings. This includes settings such as the time format, default time unit, and others. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getSharedTimeTrackingConfiguration',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/configuration/timetracking/options', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TimeTrackingConfiguration',
    response: { 200: 'TimeTrackingConfiguration', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Time tracking'],
      summary: 'Set time tracking settings',
      description:
        'Sets the time tracking settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setSharedTimeTrackingConfiguration',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/customFieldOption/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCustomFieldOptionParams,
    response: { 200: 'CustomFieldOption', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue custom field options'],
      summary: 'Get custom field option',
      description:
        'Returns a custom field option. For example, an option in a select list.\n\nNote that this operation **only works for issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource**, it cannot be used with issue field select list options created by Connect apps.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The custom field option is returned as follows:\n\n *  if the user has the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  if the user has the *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the custom field is used in, and the field is visible in at least one layout the user has permission to view.',
      operationId: 'getCustomFieldOption',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/dashboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllDashboardsQuery,
    response: { 200: 'PageOfDashboards', 400: 'ErrorCollection', 401: 'ErrorCollection' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get all dashboards',
      description:
        'Returns a list of dashboards owned by or shared with the user. The list may be filtered to include only favorite or owned dashboards.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAllDashboards',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/dashboard', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.createDashboardQuery,
    body: 'DashboardDetails',
    response: { 200: 'Dashboard', 400: 'ErrorCollection', 401: 'ErrorCollection' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Create dashboard',
      description: 'Creates a dashboard.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'createDashboard',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/dashboard/bulk/edit', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkEditShareableEntityRequest',
    response: {
      200: 'BulkEditShareableEntityResponse',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Bulk edit dashboards',
      description:
        'Bulk edit dashboards. Maximum number of dashboards to be edited at the same time is 100.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboards to be updated must be owned by the user, or the user must be an administrator.',
      operationId: 'bulkEditDashboards',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/dashboard/gadgets', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AvailableDashboardGadgetsResponse',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get available gadgets',
      description:
        'Gets a list of all available gadgets that can be added to all dashboards.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAllAvailableDashboardGadgets',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/dashboard/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getDashboardsPaginatedQuery,
    response: { 200: 'PageBeanDashboard', 400: 'ErrorCollection', 401: 'ErrorCollection' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Search for dashboards',
      description:
        'Returns a [paginated](#pagination) list of dashboards. This operation is similar to [Get dashboards](#api-rest-api-3-dashboard-get) except that the results can be refined to include dashboards that have specific attributes. For example, dashboards with a particular name. When multiple attributes are specified only filters matching all attributes are returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The following dashboards that match the query parameters are returned:\n\n *  Dashboards owned by the user. Not returned for anonymous users.\n *  Dashboards shared with a group that the user is a member of. Not returned for anonymous users.\n *  Dashboards shared with a private project that the user can browse. Not returned for anonymous users.\n *  Dashboards shared with a public project.\n *  Dashboards shared with the public.',
      operationId: 'getDashboardsPaginated',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/dashboard/:dashboardId/gadget', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAllGadgetsParams,
    query: RestModel.getAllGadgetsQuery,
    response: { 200: 'DashboardGadgetResponse', 401: t.Void(), 404: 'ErrorCollection' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get gadgets',
      description:
        'Returns a list of dashboard gadgets on a dashboard.\n\nThis operation returns:\n\n *  Gadgets from a list of IDs, when `id` is set.\n *  Gadgets with a module key, when `moduleKey` is set.\n *  Gadgets from a list of URIs, when `uri` is set.\n *  All gadgets, when no other parameters are set.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAllGadgets',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/dashboard/:dashboardId/gadget', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addGadgetParams,
    body: 'DashboardGadgetSettings',
    response: {
      200: 'DashboardGadget',
      400: 'ErrorCollection',
      401: t.Void(),
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Add gadget to dashboard',
      description:
        'Adds a gadget to a dashboard.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'addGadget',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work', 'read:jira-work'] }],
    },
  })
  .put('/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateGadgetParams,
    body: 'DashboardGadgetUpdateRequest',
    response: {
      204: RestModel.updateGadgetResponse204,
      400: 'ErrorCollection',
      401: t.Void(),
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Update gadget on dashboard',
      description:
        'Changes the title, position, and color of the gadget on a dashboard.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'updateGadget',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .delete('/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeGadgetParams,
    response: { 204: RestModel.removeGadgetResponse204, 401: t.Void(), 404: 'ErrorCollection' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Remove gadget from dashboard',
      description:
        'Removes a dashboard gadget from a dashboard.\n\nWhen a gadget is removed from a dashboard, other gadgets in the same column are moved up to fill the emptied position.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'removeGadget',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/dashboard/:dashboardId/items/:itemId/properties', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getDashboardItemPropertyKeysParams,
    response: { 200: 'PropertyKeys', 401: 'ErrorCollection', 404: 'ErrorCollection' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get dashboard item property keys',
      description:
        'Returns the keys of all properties for a dashboard item.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must have read permission of the dashboard or have the dashboard shared with them.',
      operationId: 'getDashboardItemPropertyKeys',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getDashboardItemPropertyParams,
      response: { 200: 'EntityProperty', 401: 'ErrorCollection', 404: 'ErrorCollection' },
      detail: {
        tags: ['Dashboards'],
        summary: 'Get dashboard item property',
        description:
          "Returns the key and value of a dashboard item property.\n\nA dashboard item enables an app to add user-specific information to a user dashboard. Dashboard items are exposed to users as gadgets that users can add to their dashboards. For more information on how users do this, see [Adding and customizing gadgets](https://confluence.atlassian.com/x/7AeiLQ).\n\nWhen an app creates a dashboard item it registers a callback to receive the dashboard item ID. The callback fires whenever the item is rendered or, where the item is configurable, the user edits the item. The app then uses this resource to store the item's content or configuration details. For more information on working with dashboard items, see [ Building a dashboard item for a JIRA Connect add-on](https://developer.atlassian.com/server/jira/platform/guide-building-a-dashboard-item-for-a-jira-connect-add-on-33746254/) and the [Dashboard Item](https://developer.atlassian.com/cloud/jira/platform/modules/dashboard-item/) documentation.\n\nThere is no resource to set or get dashboard items.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must have read permission of the dashboard or have the dashboard shared with them.",
        operationId: 'getDashboardItemProperty',
        security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
      },
    },
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.setDashboardItemPropertyParams,
      body: RestModel.setDashboardItemPropertyBody,
      response: {
        200: RestModel.setDashboardItemPropertyResponse200,
        201: RestModel.setDashboardItemPropertyResponse201,
        400: 'ErrorCollection',
        401: 'ErrorCollection',
        403: 'ErrorCollection',
        404: 'ErrorCollection',
      },
      detail: {
        tags: ['Dashboards'],
        summary: 'Set dashboard item property',
        description:
          "Sets the value of a dashboard item property. Use this resource in apps to store custom data against a dashboard item.\n\nA dashboard item enables an app to add user-specific information to a user dashboard. Dashboard items are exposed to users as gadgets that users can add to their dashboards. For more information on how users do this, see [Adding and customizing gadgets](https://confluence.atlassian.com/x/7AeiLQ).\n\nWhen an app creates a dashboard item it registers a callback to receive the dashboard item ID. The callback fires whenever the item is rendered or, where the item is configurable, the user edits the item. The app then uses this resource to store the item's content or configuration details. For more information on working with dashboard items, see [ Building a dashboard item for a JIRA Connect add-on](https://developer.atlassian.com/server/jira/platform/guide-building-a-dashboard-item-for-a-jira-connect-add-on-33746254/) and the [Dashboard Item](https://developer.atlassian.com/cloud/jira/platform/modules/dashboard-item/) documentation.\n\nThere is no resource to set or get dashboard items.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must have edit permisson of the dashboard.",
        operationId: 'setDashboardItemProperty',
        security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
      },
    },
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.deleteDashboardItemPropertyParams,
      response: {
        204: RestModel.deleteDashboardItemPropertyResponse204,
        400: 'ErrorCollection',
        401: 'ErrorCollection',
        403: 'ErrorCollection',
        404: 'ErrorCollection',
      },
      detail: {
        tags: ['Dashboards'],
        summary: 'Delete dashboard item property',
        description:
          'Deletes a dashboard item property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must have edit permission of the dashboard.',
        operationId: 'deleteDashboardItemProperty',
        security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
      },
    },
  )
  .get('/rest/api/3/dashboard/:dashboardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getDashboardParams,
    response: { 200: 'Dashboard', 400: 'ErrorCollection', 401: 'ErrorCollection', 404: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get dashboard',
      description:
        'Returns a dashboard.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.\n\nHowever, to get a dashboard, the dashboard must be shared with the user or the user must own it. Note, users with the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System dashboard. The System dashboard is considered to be shared with all other users.',
      operationId: 'getDashboard',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/dashboard/:dashboardId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateDashboardParams,
    query: RestModel.updateDashboardQuery,
    body: 'DashboardDetails',
    response: {
      200: 'Dashboard',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Update dashboard',
      description:
        'Updates a dashboard, replacing all the dashboard details with those provided.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboard to be updated must be owned by the user.',
      operationId: 'updateDashboard',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/dashboard/:dashboardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteDashboardParams,
    response: { 204: t.Void(), 400: 'ErrorCollection', 401: 'ErrorCollection' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Delete dashboard',
      description:
        'Deletes a dashboard.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboard to be deleted must be owned by the user.',
      operationId: 'deleteDashboard',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/dashboard/:dashboardId/copy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.copyDashboardParams,
    query: RestModel.copyDashboardQuery,
    body: 'DashboardDetails',
    response: {
      200: 'Dashboard',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Copy dashboard',
      description:
        'Copies a dashboard. Any values provided in the `dashboard` parameter replace those in the copied dashboard.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboard to be copied must be owned by or shared with the user.',
      operationId: 'copyDashboard',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/data-policy', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WorkspaceDataPolicy', 401: 'ErrorCollection', 403: 'ErrorCollection' },
    detail: {
      tags: ['App data policies'],
      summary: 'Get data policy for the workspace',
      description: 'Returns data policy for the workspace.',
      operationId: 'getPolicy',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/data-policy/project', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getPoliciesQuery,
    response: {
      200: 'ProjectDataPolicies',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['App data policies'],
      summary: 'Get data policy for projects',
      description: 'Returns data policies for the projects specified in the request.',
      operationId: 'getPolicies',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/events', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getEventsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Get events',
      description:
        'Returns all issue events.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getEvents',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/expression/analyse', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.analyseExpressionQuery,
    body: 'JiraExpressionForAnalysis',
    response: {
      200: 'JiraExpressionsAnalysis',
      400: 'ErrorCollection',
      401: t.Void(),
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Jira expressions'],
      summary: 'Analyse Jira expression',
      description:
        'Analyses and validates Jira expressions.\n\nAs an experimental feature, this operation can also attempt to type-check the expressions.\n\nLearn more about Jira expressions in the [documentation](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/).\n\n**[Permissions](#permissions) required**: None.',
      operationId: 'analyseExpression',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work', 'read:jira-user'] }, {}],
    },
  })
  .post('/rest/api/3/expression/eval', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.evaluateJiraExpressionQuery,
    body: 'JiraExpressionEvalRequestBean',
    response: {
      200: 'JiraExpressionResult',
      400: 'ErrorCollection',
      401: t.Void(),
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Jira expressions'],
      summary: 'Currently being removed. Evaluate Jira expression',
      description:
        'Endpoint is currently being removed. [More details](https://developer.atlassian.com/changelog/#CHANGE-2046)\n\nEvaluates a Jira expression and returns its value.\n\nThis resource can be used to test Jira expressions that you plan to use elsewhere, or to fetch data in a flexible way. Consult the [Jira expressions documentation](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/) for more details.\n\n#### Context variables ####\n\nThe following context variables are available to Jira expressions evaluated by this resource. Their presence depends on various factors; usually you need to manually request them in the context object sent in the payload, but some of them are added automatically under certain conditions.\n\n *  `user` ([User](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user)): The current user. Always available and equal to `null` if the request is anonymous.\n *  `app` ([App](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#app)): The [Connect app](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) that made the request. Available only for authenticated requests made by Connect Apps (read more here: [Authentication for Connect apps](https://developer.atlassian.com/cloud/jira/platform/security-for-connect-apps/)).\n *  `issue` ([Issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)): The current issue. Available only when the issue is provided in the request context object.\n *  `issues` ([List](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#list) of [Issues](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)): A collection of issues matching a JQL query. Available only when JQL is provided in the request context object.\n *  `project` ([Project](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#project)): The current project. Available only when the project is provided in the request context object.\n *  `sprint` ([Sprint](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#sprint)): The current sprint. Available only when the sprint is provided in the request context object.\n *  `board` ([Board](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#board)): The current board. Available only when the board is provided in the request context object.\n *  `serviceDesk` ([ServiceDesk](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#servicedesk)): The current service desk. Available only when the service desk is provided in the request context object.\n *  `customerRequest` ([CustomerRequest](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#customerrequest)): The current customer request. Available only when the customer request is provided in the request context object.\n\nAlso, custom context variables can be passed in the request with their types. Those variables can be accessed by key in the Jira expression. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required**: None. However, an expression may return different results for different users depending on their permissions. For example, different users may see different comments on the same issue.  \nPermission to access Jira Software is required to access Jira Software context variables (`board` and `sprint`) or fields (for example, `issue.sprint`).',
      operationId: 'evaluateJiraExpression',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work', 'read:jira-user'] }, {}],
    },
  })
  .post('/rest/api/3/expression/evaluate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.evaluateJSISJiraExpressionQuery,
    body: 'JiraExpressionEvaluateRequestBean',
    response: {
      200: 'JExpEvaluateJiraExpressionResultBean',
      400: 'ErrorCollection',
      401: t.Void(),
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Jira expressions'],
      summary: 'Evaluate Jira expression using enhanced search API',
      description:
        "Evaluates a Jira expression and returns its value. The difference between this and `eval` is that this endpoint uses the enhanced search API when evaluating JQL queries. This API is eventually consistent, unlike the strongly consistent `eval` API. This allows for better performance and scalability. In addition, this API's response for JQL evaluation is based on a scrolling view (backed by a `nextPageToken`) instead of a paginated view (backed by `startAt` and `totalCount`).\n\nThis resource can be used to test Jira expressions that you plan to use elsewhere, or to fetch data in a flexible way. Consult the [Jira expressions documentation](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/) for more details.\n\n#### Context variables ####\n\nThe following context variables are available to Jira expressions evaluated by this resource. Their presence depends on various factors; usually you need to manually request them in the context object sent in the payload, but some of them are added automatically under certain conditions.\n\n *  `user` ([User](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user)): The current user. Always available and equal to `null` if the request is anonymous.\n *  `app` ([App](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#app)): The [Connect app](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) that made the request. Available only for authenticated requests made by Connect apps (read more here: [Authentication for Connect apps](https://developer.atlassian.com/cloud/jira/platform/security-for-connect-apps/)).\n *  `issue` ([Issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)): The current issue. Available only when the issue is provided in the request context object.\n *  `issues` ([List](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#list) of [Issues](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)): A collection of issues matching a JQL query. Available only when JQL is provided in the request context object.\n *  `project` ([Project](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#project)): The current project. Available only when the project is provided in the request context object.\n *  `sprint` ([Sprint](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#sprint)): The current sprint. Available only when the sprint is provided in the request context object.\n *  `board` ([Board](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#board)): The current board. Available only when the board is provided in the request context object.\n *  `serviceDesk` ([ServiceDesk](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#servicedesk)): The current service desk. Available only when the service desk is provided in the request context object.\n *  `customerRequest` ([CustomerRequest](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#customerrequest)): The current customer request. Available only when the customer request is provided in the request context object.\n\nIn addition, you can pass custom context variables along with their types. You can then access them from the Jira expression by key. You can use the following variables in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required**: None. However, an expression may return different results for different users depending on their permissions. For example, different users may see different comments on the same issue.  \nPermission to access Jira Software is required to access Jira Software context variables (`board` and `sprint`) or fields (for example, `issue.sprint`).",
      operationId: 'evaluateJSISJiraExpression',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work', 'read:jira-user'] }, {}],
    },
  })
  .get('/rest/api/3/field', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getFieldsResponse200, 401: t.Void() },
    detail: {
      tags: ['Issue fields'],
      summary: 'Get fields',
      description:
        'Returns system and custom issue fields according to the following rules:\n\n *  Fields that cannot be added to the issue navigator are always returned.\n *  Fields that cannot be placed on an issue screen are always returned.\n *  Fields that depend on global Jira settings are only returned if the setting is enabled. That is, timetracking fields, subtasks, votes, and watches.\n *  Fields that are not associated to any used field configurations or screens are not returned.\n *  For all other fields, this operation only returns the fields that the user has permission to view (that is, the field is used in at least one project that the user has *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.)\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getFields',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/field', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomFieldDefinitionJsonBean',
    response: { 201: 'FieldDetails', 400: t.Void() },
    detail: {
      tags: ['Issue fields'],
      summary: 'Create custom field',
      description:
        'Creates a custom field.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createCustomField',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .put('/rest/api/3/field/association', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FieldAssociationsRequest',
    response: {
      204: RestModel.createAssociationsResponse204,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field associations'],
      summary: 'Create associations',
      description:
        "Associates fields with projects.\n\nFields will be associated with each issue type on the requested projects.\n\nFields will be associated with all projects that share the same field configuration which the provided projects are using. This means that while the field will be associated with the requested projects, it will also be associated with any other projects that share the same field configuration.\n\nIf a success response is returned it means that the field association has been created in any applicable contexts where it wasn't already present.\n\nUp to 50 fields and up to 100 projects can be associated in a single request. If more fields or projects are provided a 400 response will be returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'createAssociations',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/field/association', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FieldAssociationsRequest',
    response: {
      204: RestModel.removeAssociationsResponse204,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field associations'],
      summary: 'Remove associations',
      description:
        'Unassociates a set of fields with a project and issue type context.\n\nFields will be unassociated with all projects/issue types that share the same field configuration which the provided project and issue types are using. This means that while the field will be unassociated with the provided project and issue types, it will also be unassociated with any other projects and issue types that share the same field configuration.\n\nIf a success response is returned it means that the field association has been removed in any applicable contexts where it was present.\n\nUp to 50 fields and up to 100 projects and issue types can be unassociated in a single request. If more fields or projects are provided a 400 response will be returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'removeAssociations',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/field/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getFieldsPaginatedQuery,
    response: {
      200: 'PageBeanField',
      400: 'ErrorCollection',
      401: t.Void(),
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue fields'],
      summary: 'Get fields paginated',
      description:
        'Returns a [paginated](#pagination) list of fields for Classic Jira projects. The list can include:\n\n *  all fields\n *  specific fields, by defining `id`\n *  fields that contain a string in the field name or description, by defining `query`\n *  specific fields that contain a string in the field name or description, by defining `id` and `query`\n\nUse `type` must be set to `custom` to show custom fields only.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getFieldsPaginated',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/field/search/trashed', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getTrashedFieldsPaginatedQuery,
    response: {
      200: 'PageBeanField',
      400: 'ErrorCollection',
      401: t.Void(),
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue fields'],
      summary: 'Get fields in trash paginated',
      description:
        'Returns a [paginated](#pagination) list of fields in the trash. The list may be restricted to fields whose field name or description partially match a string.\n\nOnly custom fields can be queried, `type` must be set to `custom`.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getTrashedFieldsPaginated',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .put('/rest/api/3/field/:fieldKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateCustomFieldParams,
    body: 'UpdateCustomFieldDetails',
    response: {
      204: RestModel.updateCustomFieldResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue fields'],
      summary: 'Update custom field',
      description:
        'Updates a custom field.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateCustomField',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/field/:fieldKey/association/project', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getFieldProjectAssociationsParams,
    query: RestModel.getFieldProjectAssociationsQuery,
    response: {
      200: 'PageBeanFieldProjectAssociation',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Issue fields'],
      summary: 'Get field project associations',
      description:
        'Returns a [paginated](#pagination) list of project associations for the given custom field. Each association contains the ID of a project the field is associated with.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getFieldProjectAssociations',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/field/:fieldKey/context', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getContextsForFieldParams,
    query: RestModel.getContextsForFieldQuery,
    response: { 200: 'PageBeanCustomFieldContext', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Get custom field contexts',
      description:
        'Returns a [paginated](#pagination) list of [ contexts](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html) for a custom field. Contexts can be returned as follows:\n\n *  With no other parameters set, all contexts.\n *  By defining `id` only, all contexts from the list of IDs.\n *  By defining `isAnyIssueType`, limit the list of contexts returned to either those that apply to all issue types (true) or those that apply to only a subset of issue types (false)\n *  By defining `isGlobalContext`, limit the list of contexts return to either those that apply to all projects (global contexts) (true) or those that apply to only a subset of projects (false).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). *Edit Workflow* [edit workflow permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Edit-Workflows)',
      operationId: 'getContextsForField',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/field/:fieldKey/context', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.createCustomFieldContextParams,
    body: 'CreateCustomFieldContext',
    response: {
      201: 'CreateCustomFieldContext',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Create custom field context',
      description:
        'Creates a custom field context.\n\nIf `projectIds` is empty, a global context is created. A global context is one that applies to all project. If `issueTypeIds` is empty, the context applies to all issue types.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createCustomFieldContext',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/field/:fieldKey/context/defaultValue', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getDefaultValuesParams,
    query: RestModel.getDefaultValuesQuery,
    response: {
      200: 'PageBeanCustomFieldContextDefaultValue',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Get custom field contexts default values',
      description:
        'Returns a [paginated](#pagination) list of defaults for a custom field. The results can be filtered by `contextId`, otherwise all values are returned. Only the base default for each context is returned; issue-type overrides are not included. Use `GET /rest/api/3/field/{fieldId}/context/defaultValues` to retrieve those overrides. An unset base default is represented by an object containing the type and contextId without value properties.  \nThe returned object depends on type of the custom field:\n\n *  `CustomFieldContextDefaultValueDate` (type `datepicker`) for date fields.\n *  `CustomFieldContextDefaultValueDateTime` (type `datetimepicker`) for date-time fields.\n *  `CustomFieldContextDefaultValueSingleOption` (type `option.single`) for single choice select lists and radio buttons.\n *  `CustomFieldContextDefaultValueMultipleOption` (type `option.multiple`) for multiple choice select lists and checkboxes.\n *  `CustomFieldContextDefaultValueCascadingOption` (type `option.cascading`) for cascading select lists.\n *  `CustomFieldContextSingleUserPickerDefaults` (type `single.user.select`) for single users.\n *  `CustomFieldContextDefaultValueMultiUserPicker` (type `multi.user.select`) for user lists.\n *  `CustomFieldContextDefaultValueSingleGroupPicker` (type `grouppicker.single`) for single choice group pickers.\n *  `CustomFieldContextDefaultValueMultipleGroupPicker` (type `grouppicker.multiple`) for multiple choice group pickers.\n *  `CustomFieldContextDefaultValueURL` (type `url`) for URLs.\n *  `CustomFieldContextDefaultValueProject` (type `project`) for project pickers.\n *  `CustomFieldContextDefaultValueFloat` (type `float`) for floats (floating-point numbers).\n *  `CustomFieldContextDefaultValueLabels` (type `labels`) for labels.\n *  `CustomFieldContextDefaultValueTextField` (type `textfield`) for text fields.\n *  `CustomFieldContextDefaultValueTextArea` (type `textarea`) for text area fields.\n *  `CustomFieldContextDefaultValueLongText` (type `longtext`) for plain text paragraph fields.\n *  `CustomFieldContextDefaultValueReadOnly` (type `readonly`) for read only (text) fields.\n *  `CustomFieldContextDefaultValueMultipleVersion` (type `version.multiple`) for single choice version pickers.\n *  `CustomFieldContextDefaultValueSingleVersion` (type `version.single`) for multiple choice version pickers.\n\nForge custom fields [types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/#data-types) are also supported, returning:\n\n *  `CustomFieldContextDefaultValueForgeStringFieldBean` (type `forge.string`) for Forge string fields.\n *  `CustomFieldContextDefaultValueForgeMultiStringFieldBean` (type `forge.string.list`) for Forge string collection fields.\n *  `CustomFieldContextDefaultValueForgeObjectFieldBean` (type `forge.object`) for Forge object fields.\n *  `CustomFieldContextDefaultValueForgeDateTimeFieldBean` (type `forge.datetime`) for Forge date-time fields.\n *  `CustomFieldContextDefaultValueForgeGroupFieldBean` (type `forge.group`) for Forge group fields.\n *  `CustomFieldContextDefaultValueForgeMultiGroupFieldBean` (type `forge.group.list`) for Forge group collection fields.\n *  `CustomFieldContextDefaultValueForgeNumberFieldBean` (type `forge.number`) for Forge number fields.\n *  `CustomFieldContextDefaultValueForgeUserFieldBean` (type `forge.user`) for Forge user fields.\n *  `CustomFieldContextDefaultValueForgeMultiUserFieldBean` (type `forge.user.list`) for Forge user collection fields.\n\n**Deprecated:** This API is deprecated and will be removed in October 2026. A replacement API that supports multiple default values per issue type within a context is coming soon. See the deprecation notice [CHANGE-3082](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3082) for more details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getDefaultValues',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/field/:fieldKey/context/defaultValue', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setDefaultValuesParams,
    body: 'CustomFieldContextDefaultValueUpdate',
    response: {
      204: RestModel.setDefaultValuesResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Set custom field contexts default values',
      description:
        'Sets default for contexts of a custom field. Default are defined using these objects:\n\n *  `CustomFieldContextDefaultValueDate` (type `datepicker`) for date fields.\n *  `CustomFieldContextDefaultValueDateTime` (type `datetimepicker`) for date-time fields.\n *  `CustomFieldContextDefaultValueSingleOption` (type `option.single`) for single choice select lists and radio buttons.\n *  `CustomFieldContextDefaultValueMultipleOption` (type `option.multiple`) for multiple choice select lists and checkboxes.\n *  `CustomFieldContextDefaultValueCascadingOption` (type `option.cascading`) for cascading select lists.\n *  `CustomFieldContextSingleUserPickerDefaults` (type `single.user.select`) for single users.\n *  `CustomFieldContextDefaultValueMultiUserPicker` (type `multi.user.select`) for user lists.\n *  `CustomFieldContextDefaultValueSingleGroupPicker` (type `grouppicker.single`) for single choice group pickers.\n *  `CustomFieldContextDefaultValueMultipleGroupPicker` (type `grouppicker.multiple`) for multiple choice group pickers.\n *  `CustomFieldContextDefaultValueURL` (type `url`) for URLs.\n *  `CustomFieldContextDefaultValueProject` (type `project`) for project pickers.\n *  `CustomFieldContextDefaultValueFloat` (type `float`) for floats (floating-point numbers).\n *  `CustomFieldContextDefaultValueLabels` (type `labels`) for labels.\n *  `CustomFieldContextDefaultValueTextField` (type `textfield`) for text fields.\n *  `CustomFieldContextDefaultValueTextArea` (type `textarea`) for text area fields.\n *  `CustomFieldContextDefaultValueLongText` (type `longtext`) for plain text paragraph fields.\n *  `CustomFieldContextDefaultValueReadOnly` (type `readonly`) for read only (text) fields.\n *  `CustomFieldContextDefaultValueMultipleVersion` (type `version.multiple`) for single choice version pickers.\n *  `CustomFieldContextDefaultValueSingleVersion` (type `version.single`) for multiple choice version pickers.\n\nForge custom fields [types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/#data-types) are also supported, returning:\n\n *  `CustomFieldContextDefaultValueForgeStringFieldBean` (type `forge.string`) for Forge string fields.\n *  `CustomFieldContextDefaultValueForgeMultiStringFieldBean` (type `forge.string.list`) for Forge string collection fields.\n *  `CustomFieldContextDefaultValueForgeObjectFieldBean` (type `forge.object`) for Forge object fields.\n *  `CustomFieldContextDefaultValueForgeDateTimeFieldBean` (type `forge.datetime`) for Forge date-time fields.\n *  `CustomFieldContextDefaultValueForgeGroupFieldBean` (type `forge.group`) for Forge group fields.\n *  `CustomFieldContextDefaultValueForgeMultiGroupFieldBean` (type `forge.group.list`) for Forge group collection fields.\n *  `CustomFieldContextDefaultValueForgeNumberFieldBean` (type `forge.number`) for Forge number fields.\n *  `CustomFieldContextDefaultValueForgeUserFieldBean` (type `forge.user`) for Forge user fields.\n *  `CustomFieldContextDefaultValueForgeMultiUserFieldBean` (type `forge.user.list`) for Forge user collection fields.\n\nOnly one type of default object can be included in a request. To remove a default for a context, set the default parameter to `null`.\n\n**Deprecated:** This API is deprecated and will be removed in October 2026. A replacement API that supports multiple default values per issue type within a context is coming soon. See the deprecation notice [CHANGE-3082](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3082) for more details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setDefaultValues',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/field/:fieldKey/context/defaultValues', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getContextDefaultValuesParams,
    query: RestModel.getContextDefaultValuesQuery,
    response: {
      200: 'PageBeanContextDefaultValues',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Get default values for a custom field grouped by context and issue type',
      description:
        "Returns a paginated list of default values grouped by custom field context.\n\nEach context includes its base default with `isAnyIssueType=true`, even in a restricted context or when unset (`value: null`). Additional entries are explicitly stored issue-type overrides. Inherited defaults are not duplicated. Pagination is by context. Filtering by \\{@code issueTypeId\\} limits only the returned overrides; each returned context still includes its base default, even when none of its overrides match the filter.\n\nThe value object on each entry is the same polymorphic `CustomFieldContextDefaultValueBean` exposed by the deprecated `GET /defaultValue` endpoint - its concrete subtype depends on the custom field's type (see the list of supported types on that endpoint).\n\nOnly tenants enrolled in the early access program (EAP) can access this resource. See the [EAP announcement](https://ecosystem.atlassian.net/browse/CHANGE-3082) for details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'getContextDefaultValues',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/field/:fieldKey/context/defaultValues', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setContextDefaultValuesParams,
    body: 'CustomFieldContextDefaultValuesUpdate',
    response: {
      204: RestModel.setContextDefaultValuesResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Set default values for a custom field by context and issue type',
      description:
        'Updates default values for individual issue types in custom field contexts.\n\nOnly tenants enrolled in the early access program (EAP) can access this resource. See the [EAP announcement](https://ecosystem.atlassian.net/browse/CHANGE-3082) for details.\n\nEach entry targets either one issue type through \\{@code issueTypeId\\}, or the catch-all configuration through \\{@code isAnyIssueType=true\\}. Null clears the base default. Each context group requires defaultValues. In merge mode (the default), omitted defaults are preserved. In replace mode, omitted defaults are cleared and removeOverride is invalid. Each scope may appear only once. The operation defaults to \\{@code set\\}, which requires a value. \\{@code operation="removeOverride"\\} requires issueTypeId and allows the value property to be omitted or null. The contextId belongs on the context group; setting contextId inside the value object is invalid.',
      operationId: 'setContextDefaultValues',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/field/:fieldKey/context/issuetypemapping', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueTypeMappingsForContextsParams,
    query: RestModel.getIssueTypeMappingsForContextsQuery,
    response: { 200: 'PageBeanIssueTypeToContextMapping', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Get issue types for custom field context',
      description:
        'Returns a [paginated](#pagination) list of context to issue type mappings for a custom field. Mappings are returned for all contexts or a list of contexts. Mappings are ordered first by context ID and then by issue type ID.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueTypeMappingsForContexts',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/field/:fieldKey/context/mapping', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCustomFieldContextsForProjectsAndIssueTypesParams,
    query: RestModel.getCustomFieldContextsForProjectsAndIssueTypesQuery,
    body: 'ProjectIssueTypeMappings',
    response: {
      200: 'PageBeanContextForProjectAndIssueType',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Get custom field contexts for projects and issue types',
      description:
        'Returns a [paginated](#pagination) list of project and issue type mappings and, for each mapping, the ID of a [custom field context](https://confluence.atlassian.com/x/k44fOw) that applies to the project and issue type.\n\nIf there is no custom field context assigned to the project then, if present, the custom field context that applies to all projects is returned if it also applies to the issue type or all issue types. If a custom field context is not found, the returned custom field context ID is `null`.\n\nDuplicate project and issue type mappings cannot be provided in the request.\n\nThe order of the returned values is the same as provided in the request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getCustomFieldContextsForProjectsAndIssueTypes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/field/:fieldKey/context/projectmapping', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectContextMappingParams,
    query: RestModel.getProjectContextMappingQuery,
    response: {
      200: 'PageBeanCustomFieldContextProjectMapping',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Get project mappings for custom field context',
      description:
        'Returns a [paginated](#pagination) list of context to project mappings for a custom field. The result can be filtered by `contextId`. Otherwise, all mappings are returned. Invalid IDs are ignored.\n\n**Note:** Jira is adding support for multiple field contexts per project. On sites where this is enabled, a custom field can have more than one context associated with the same project, so this operation can return several mappings that share the same `projectId`, each with a different `contextId`. Do not assume that a project appears at most once in the response. See [CHANGE-3082](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3082) for more details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getProjectContextMapping',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/field/:fieldKey/context/:contextId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateCustomFieldContextParams,
    body: 'CustomFieldContextUpdateDetails',
    response: {
      204: RestModel.updateCustomFieldContextResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Update custom field context',
      description:
        'Updates a [ custom field context](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateCustomFieldContext',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/field/:fieldKey/context/:contextId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteCustomFieldContextParams,
    response: {
      204: RestModel.deleteCustomFieldContextResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Delete custom field context',
      description:
        'Deletes a [ custom field context](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html).\n\nThis API will not allow removing the global context from April 2026. Instead, an HTTP 400 response will be returned. See [CHANGE-3019](https://developer.atlassian.com/changelog/#CHANGE-3019)\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteCustomFieldContext',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/field/:fieldKey/context/:contextId/issuetype', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addIssueTypesToContextParams,
    body: 'AddIssueTypesToContext',
    response: {
      204: RestModel.addIssueTypesToContextResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Add issue types to context',
      description:
        'Adds issue types to a custom field context, appending the issue types to the issue types list.\n\nA custom field context without any issue types applies to all issue types. Adding issue types replaces the any-issue-type mapping unless \\{@code isAnyIssueType\\} is true. Specific IDs and \\{@code isAnyIssueType=true\\} are mutually exclusive.\n\nIf any of the issue types exists in the custom field context, the operation fails and no issue types are added. Requesting \\{@code isAnyIssueType=true\\} when the context already applies to all issue types also returns HTTP 400.\n\nThis API will not allow adding issue types to the global context from April 2026. Instead, an HTTP 400 response will be returned. See [CHANGE-3019](https://developer.atlassian.com/changelog/#CHANGE-3019)\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'addIssueTypesToContext',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post(
    '/rest/api/3/field/:fieldKey/context/:contextId/issuetype/remove',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.removeIssueTypesFromContextParams,
      body: 'IssueTypeIds',
      response: {
        204: RestModel.removeIssueTypesFromContextResponse204,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Issue custom field contexts'],
        summary: 'Remove issue types from context',
        description:
          'Removes issue types from a custom field context.\n\nA custom field context without any issue types applies to all issue types.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'removeIssueTypesFromContext',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get('/rest/api/3/field/:fieldKey/context/:contextId/option', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getOptionsForContextParams,
    query: RestModel.getOptionsForContextQuery,
    response: {
      200: 'PageBeanCustomFieldContextOption',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field options'],
      summary: 'Get custom field options (context)',
      description:
        'Returns a [paginated](#pagination) list of all custom field option for a context. Options are returned first then cascading options, in the order they display in Jira.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). *Edit Workflow* [edit workflow permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Edit-Workflows)',
      operationId: 'getOptionsForContext',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/field/:fieldKey/context/:contextId/option', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateCustomFieldOptionParams,
    body: 'BulkCustomFieldOptionUpdateRequest',
    response: {
      200: 'CustomFieldUpdatedContextOptionsList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field options'],
      summary: 'Update custom field options (context)',
      description:
        "Updates the options of a custom field.\n\nIf any of the options are not found, no options are updated. Options where the values in the request match the current values aren't updated and aren't reported in the response.\n\nNote that this operation **only works for issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource**, it cannot be used with issue field select list options created by Connect apps.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'updateCustomFieldOption',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/field/:fieldKey/context/:contextId/option', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.createCustomFieldOptionParams,
    body: 'BulkCustomFieldOptionCreateRequest',
    response: {
      200: 'CustomFieldCreatedContextOptionsList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Issue custom field options'],
      summary: 'Create custom field options (context)',
      description:
        'Creates options and, where the custom select field is of the type Select List (cascading), cascading options for a custom select field. The options are added to a context of the field.\n\nThe maximum number of options that can be created per request is 1000 and each field can have a maximum of 10000 options.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createCustomFieldOption',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/field/:fieldKey/context/:contextId/option/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.reorderCustomFieldOptionsParams,
    body: 'OrderOfCustomFieldOptions',
    response: {
      204: RestModel.reorderCustomFieldOptionsResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field options'],
      summary: 'Reorder custom field options (context)',
      description:
        'Changes the order of custom field options or cascading options in a context.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'reorderCustomFieldOptions',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/field/:fieldKey/context/:contextId/option/:optionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteCustomFieldOptionParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue custom field options'],
      summary: 'Delete custom field options (context)',
      description:
        'Deletes a custom field option.\n\nOptions with cascading options cannot be deleted without deleting the cascading options first.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteCustomFieldOption',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete(
    '/rest/api/3/field/:fieldKey/context/:contextId/option/:optionId/issue',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.replaceCustomFieldOptionParams,
      query: RestModel.replaceCustomFieldOptionQuery,
      response: {
        303: 'TaskProgressBeanRemoveOptionFromIssuesResult',
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Issue custom field options'],
        summary: 'Replace custom field options',
        description:
          'Replaces the options of a custom field.\n\nNote that this operation **only works for issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource**, it cannot be used with issue field select list options created by Connect or Forge apps.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'replaceCustomFieldOption',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .put('/rest/api/3/field/:fieldKey/context/:contextId/project', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.assignProjectsToCustomFieldContextParams,
    body: 'ProjectIds',
    response: {
      204: RestModel.assignProjectsToCustomFieldContextResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Assign custom field context to projects',
      description:
        'Assigns a custom field context to projects.\n\nIf any project in the request is assigned to any context of the custom field, the operation fails.\n\nThis API will not allow adding projects to the global context from April 2026. Instead, an HTTP 400 response will be returned. See [CHANGE-3019](https://developer.atlassian.com/changelog/#CHANGE-3019)\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'assignProjectsToCustomFieldContext',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/field/:fieldKey/context/:contextId/project/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeCustomFieldContextFromProjectsParams,
    body: 'ProjectIds',
    response: {
      204: RestModel.removeCustomFieldContextFromProjectsResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field contexts'],
      summary: 'Remove custom field context from projects',
      description:
        'Removes a custom field context from projects.\n\nA custom field context without any projects applies to all projects. Removing all projects from a custom field context would result in it applying to all projects.\n\nIf any project in the request is not assigned to the context, or the operation would result in two global contexts for the field, the operation fails.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'removeCustomFieldContextFromProjects',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/field/:fieldKey/contexts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getContextsForFieldDeprecatedParams,
    query: RestModel.getContextsForFieldDeprecatedQuery,
    response: { 200: 'PageBeanContext', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue fields'],
      summary: 'Get contexts for a field',
      description:
        'Returns a [paginated](#pagination) list of the contexts a field is used in. Deprecated, use [ Get custom field contexts](#api-rest-api-3-field-fieldId-context-get).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getContextsForFieldDeprecated',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/field/:fieldKey/screens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getScreensForFieldParams,
    query: RestModel.getScreensForFieldQuery,
    response: { 200: 'PageBeanScreenWithTab', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Screens'],
      summary: 'Get screens for a field',
      description:
        'Returns a [paginated](#pagination) list of the screens a field is used in.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getScreensForField',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/field/:fieldKey/option', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAllIssueFieldOptionsParams,
    query: RestModel.getAllIssueFieldOptionsQuery,
    response: { 200: 'PageBeanIssueFieldOption', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue custom field options (apps)'],
      summary: 'Get all issue field options',
      description:
        'Returns a [paginated](#pagination) list of all the options of a select list issue field. A select list issue field is a type of [issue field](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field/) that enables a user to select a value from a list of options.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      operationId: 'getAllIssueFieldOptions',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/field/:fieldKey/option', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.createIssueFieldOptionParams,
    body: 'IssueFieldOptionCreateBean',
    response: { 200: 'IssueFieldOption', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue custom field options (apps)'],
      summary: 'Create issue field option',
      description:
        'Creates an option for a select list issue field.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\nEach field can have a maximum of 10000 options, and each option can have a maximum of 10000 scopes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      operationId: 'createIssueFieldOption',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/field/:fieldKey/option/suggestions/edit', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getSelectableIssueFieldOptionsParams,
    query: RestModel.getSelectableIssueFieldOptionsQuery,
    response: { 200: 'PageBeanIssueFieldOption', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue custom field options (apps)'],
      summary: 'Get selectable issue field options',
      description:
        'Returns a [paginated](#pagination) list of options for a select list issue field that can be viewed and selected by the user.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getSelectableIssueFieldOptions',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/field/:fieldKey/option/suggestions/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getVisibleIssueFieldOptionsParams,
    query: RestModel.getVisibleIssueFieldOptionsQuery,
    response: { 200: 'PageBeanIssueFieldOption', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue custom field options (apps)'],
      summary: 'Get visible issue field options',
      description:
        'Returns a [paginated](#pagination) list of options for a select list issue field that can be viewed by the user.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getVisibleIssueFieldOptions',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/field/:fieldKey/option/:optionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueFieldOptionParams,
    response: { 200: 'IssueFieldOption', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue custom field options (apps)'],
      summary: 'Get issue field option',
      description:
        'Returns an option from a select list issue field.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      operationId: 'getIssueFieldOption',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/field/:fieldKey/option/:optionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateIssueFieldOptionParams,
    body: 'IssueFieldOption',
    response: { 200: 'IssueFieldOption', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue custom field options (apps)'],
      summary: 'Update issue field option',
      description:
        'Updates or creates an option for a select list issue field. This operation requires that the option ID is provided when creating an option, therefore, the option ID needs to be specified as a path and body parameter. The option ID provided in the path and body must be identical.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      operationId: 'updateIssueFieldOption',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/field/:fieldKey/option/:optionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteIssueFieldOptionParams,
    response: {
      204: RestModel.deleteIssueFieldOptionResponse204,
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Issue custom field options (apps)'],
      summary: 'Delete issue field option',
      description:
        'Deletes an option from a select list issue field.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      operationId: 'deleteIssueFieldOption',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/field/:fieldKey/option/:optionId/issue', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.replaceIssueFieldOptionParams,
    query: RestModel.replaceIssueFieldOptionQuery,
    response: {
      303: 'TaskProgressBeanRemoveOptionFromIssuesResult',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue custom field options (apps)'],
      summary: 'Replace issue field option',
      description:
        'Deselects an issue-field select-list option from all issues where it is selected. A different option can be selected to replace the deselected option. The update can also be limited to a smaller set of issues by using a JQL query.\n\nConnect and Forge app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) can override the screen security configuration using `overrideScreenSecurity` and `overrideEditableFlag`.\n\nThis is an [asynchronous operation](#async). The response object contains a link to the long-running task.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      operationId: 'replaceIssueFieldOption',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/field/:fieldKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteCustomFieldParams,
    response: {
      303: 'TaskProgressBeanObject',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue fields'],
      summary: 'Delete custom field',
      description:
        'Deletes a custom field. The custom field is deleted whether it is in the trash or not. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw) for more information on trashing and deleting custom fields.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteCustomField',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/field/:fieldKey/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.restoreCustomFieldParams,
    response: {
      200: RestModel.restoreCustomFieldResponse200,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue fields'],
      summary: 'Restore custom field from trash',
      description:
        'Restores a custom field from trash. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw) for more information on trashing and deleting custom fields.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'restoreCustomField',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/field/:fieldKey/trash', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.trashCustomFieldParams,
    response: {
      200: RestModel.trashCustomFieldResponse200,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue fields'],
      summary: 'Move custom field to trash',
      description:
        'Moves a custom field to trash. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw) for more information on trashing and deleting custom fields.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'trashCustomField',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/fieldconfiguration', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllFieldConfigurationsQuery,
    response: { 200: 'PageBeanFieldConfigurationDetails', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Get all field configurations',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nReturns a [paginated](#pagination) list of field configurations. The list can be for all field configurations or a subset determined by any combination of these criteria:\n\n *  a list of field configuration item IDs.\n *  whether the field configuration is a default.\n *  whether the field configuration name or description contains a query string.\n\nOnly field configurations used in company-managed (classic) projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAllFieldConfigurations',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/fieldconfiguration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FieldConfigurationDetails',
    response: { 200: 'FieldConfiguration', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Create field configuration',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nCreates a field configuration. The field configuration is created with the same field properties as the default configuration, with all the fields being optional.\n\nThis operation can only create configurations for use in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createFieldConfiguration',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/fieldconfiguration/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateFieldConfigurationParams,
    body: 'FieldConfigurationDetails',
    response: {
      204: RestModel.updateFieldConfigurationResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Update field configuration',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nUpdates a field configuration. The name and the description provided in the request override the existing values.\n\nThis operation can only update configurations used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateFieldConfiguration',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/fieldconfiguration/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteFieldConfigurationParams,
    response: {
      204: RestModel.deleteFieldConfigurationResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Delete field configuration',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nDeletes a field configuration.\n\nThis operation can only delete configurations used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteFieldConfiguration',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/fieldconfiguration/:id/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getFieldConfigurationItemsParams,
    query: RestModel.getFieldConfigurationItemsQuery,
    response: {
      200: 'PageBeanFieldConfigurationItem',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Get field configuration items',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nReturns a [paginated](#pagination) list of all fields for a configuration.\n\nOnly the fields from configurations used in company-managed (classic) projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getFieldConfigurationItems',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/fieldconfiguration/:id/fields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateFieldConfigurationItemsParams,
    body: 'FieldConfigurationItemsDetails',
    response: {
      204: RestModel.updateFieldConfigurationItemsResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Update field configuration items',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nUpdates fields in a field configuration. The properties of the field configuration fields provided override the existing values.\n\nThis operation can only update field configurations used in company-managed (classic) projects.\n\nThe operation can set the renderer for text fields to the default text renderer (`text-renderer`) or wiki style renderer (`wiki-renderer`). However, the renderer cannot be updated for fields using the autocomplete renderer (`autocomplete-renderer`).\n\nHiding a field deletes it from the field configuration - deleting the required, description and renderer type values as well. As a result, hiding and unhiding will not restore the other values but use their default values.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateFieldConfigurationItems',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/fieldconfigurationscheme', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllFieldConfigurationSchemesQuery,
    response: {
      200: 'PageBeanFieldConfigurationScheme',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Get all field configuration schemes',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nReturns a [paginated](#pagination) list of field configuration schemes.\n\nOnly field configuration schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAllFieldConfigurationSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/fieldconfigurationscheme', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateFieldConfigurationSchemeDetails',
    response: { 201: 'FieldConfigurationScheme', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Create field configuration scheme',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nCreates a field configuration scheme.\n\nThis operation can only create field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createFieldConfigurationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/fieldconfigurationscheme/mapping', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getFieldConfigurationSchemeMappingsQuery,
    response: {
      200: 'PageBeanFieldConfigurationIssueTypeItem',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Get field configuration issue type items',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nReturns a [paginated](#pagination) list of field configuration issue type items.\n\nOnly items used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getFieldConfigurationSchemeMappings',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/fieldconfigurationscheme/project', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getFieldConfigurationSchemeProjectMappingQuery,
    response: {
      200: 'PageBeanFieldConfigurationSchemeProjects',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Get field configuration schemes for projects',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nReturns a [paginated](#pagination) list of field configuration schemes and, for each scheme, a list of the projects that use it.\n\nThe list is sorted by field configuration scheme ID. The first item contains the list of project IDs assigned to the default field configuration scheme.\n\nOnly field configuration schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getFieldConfigurationSchemeProjectMapping',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/fieldconfigurationscheme/project', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FieldConfigurationSchemeProjectAssociation',
    response: {
      204: RestModel.assignFieldConfigurationSchemeToProjectResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Assign field configuration scheme to project',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nAssigns a field configuration scheme to a project. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.\n\nField configuration schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'assignFieldConfigurationSchemeToProject',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/fieldconfigurationscheme/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateFieldConfigurationSchemeParams,
    body: 'UpdateFieldConfigurationSchemeDetails',
    response: {
      204: RestModel.updateFieldConfigurationSchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Update field configuration scheme',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nUpdates a field configuration scheme.\n\nThis operation can only update field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateFieldConfigurationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/fieldconfigurationscheme/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteFieldConfigurationSchemeParams,
    response: {
      204: RestModel.deleteFieldConfigurationSchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Delete field configuration scheme',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nDeletes a field configuration scheme.\n\nThis operation can only delete field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteFieldConfigurationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/fieldconfigurationscheme/:id/mapping', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setFieldConfigurationSchemeMappingParams,
    body: 'AssociateFieldConfigurationsWithIssueTypesRequest',
    response: {
      204: RestModel.setFieldConfigurationSchemeMappingResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Assign issue types to field configurations',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nAssigns issue types to field configurations on field configuration scheme.\n\nThis operation can only modify field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setFieldConfigurationSchemeMapping',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/fieldconfigurationscheme/:id/mapping/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeIssueTypesFromGlobalFieldConfigurationSchemeParams,
    body: 'IssueTypeIdsToRemove',
    response: {
      204: RestModel.removeIssueTypesFromGlobalFieldConfigurationSchemeResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue field configurations'],
      summary: 'Remove issue types from field configuration scheme',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nRemoves issue types from the field configuration scheme.\n\nThis operation can only modify field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'removeIssueTypesFromGlobalFieldConfigurationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/filter', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.createFilterQuery,
    body: 'Filter',
    response: { 200: 'Filter', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Create filter',
      description:
        'Creates a filter. The filter is shared according to the [default share scope](#api-rest-api-3-filter-post). The filter is not selected as a favorite.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'createFilter',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/filter/defaultShareScope', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DefaultShareScope', 401: t.Void() },
    detail: {
      tags: ['Filter sharing'],
      summary: 'Get default share scope',
      description:
        'Returns the default sharing settings for new filters and dashboards for a user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getDefaultShareScope',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/filter/defaultShareScope', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DefaultShareScope',
    response: { 200: 'DefaultShareScope', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Filter sharing'],
      summary: 'Set default share scope',
      description:
        'Sets the default sharing for new filters and dashboards for a user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'setDefaultShareScope',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/filter/favourite', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getFavouriteFiltersQuery,
    response: { 200: RestModel.getFavouriteFiltersResponse200, 401: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Get favorite filters',
      description:
        'Returns the visible favorite filters of the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** A favorite filter is only visible to the user where the filter is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.\n\nFor example, if the user favorites a public filter that is subsequently made private that filter is not returned by this operation.',
      operationId: 'getFavouriteFilters',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/filter/my', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getMyFiltersQuery,
    response: { 200: RestModel.getMyFiltersResponse200, 401: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Get my filters',
      description:
        "Returns the filters owned by the user. If `includeFavourites` is `true`, the user's visible favorite filters are also returned.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, a favorite filters is only visible to the user where the filter is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.\n\nFor example, if the user favorites a public filter that is subsequently made private that filter is not returned by this operation.",
      operationId: 'getMyFilters',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/filter/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getFiltersPaginatedQuery,
    response: { 200: 'PageBeanFilterDetails', 400: 'ErrorCollection', 401: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Search for filters',
      description:
        'Returns a [paginated](#pagination) list of filters. Use this operation to get:\n\n *  specific filters, by defining `id` only.\n *  filters that match all of the specified attributes. For example, all filters for a user with a particular word in their name. When multiple attributes are specified only filters matching all attributes are returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, only the following filters that match the query parameters are returned:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
      operationId: 'getFiltersPaginated',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/filter/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getFilterParams,
    query: RestModel.getFilterQuery,
    response: { 200: 'Filter', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Get filter',
      description:
        'Returns a filter.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, the filter is only returned where it is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.',
      operationId: 'getFilter',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/filter/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateFilterParams,
    query: RestModel.updateFilterQuery,
    body: 'Filter',
    response: { 200: 'Filter', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Update filter',
      description:
        "Updates a filter. Use this operation to update a filter's name, description, JQL, or sharing.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however the user must own the filter.",
      operationId: 'updateFilter',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/filter/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteFilterParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Delete filter',
      description:
        'Delete a filter.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however filters can only be deleted by the creator of the filter or a user with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteFilter',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/filter/:id/columns', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getColumnsParams,
    response: { 200: RestModel.getColumnsResponse200, 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Get columns',
      description:
        "Returns the columns configured for a filter. The column configuration is used when the filter's results are viewed in *List View* with the *Columns* set to *Filter*.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, column details are only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
      operationId: 'getColumns',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/filter/:id/columns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setColumnsParams,
    body: 'ColumnRequestBody',
    response: { 200: RestModel.setColumnsResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Set columns',
      description:
        'Sets the columns for a filter. Only navigable fields can be set as columns. Use [Get fields](#api-rest-api-3-field-get) to get the list fields in Jira. A navigable field has `navigable` set to `true`.\n\nSend the columns as a JSON request body, for example `{"columns": ["summary", "description"]}`. To remove all columns from the filter, send an empty `columns` array or omit `columns` from the request body.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, columns are only set for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
      operationId: 'setColumns',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/filter/:id/columns', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.resetColumnsParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Reset columns',
      description:
        "Reset the user's column configuration for the filter to the default.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, columns are only reset for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
      operationId: 'resetColumns',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/filter/:id/favourite', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.setFavouriteForFilterParams,
    query: RestModel.setFavouriteForFilterQuery,
    response: { 200: 'Filter', 400: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Add filter as favorite',
      description:
        'Add a filter as a favorite for the user.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, the user can only favorite:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
      operationId: 'setFavouriteForFilter',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/filter/:id/favourite', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteFavouriteForFilterParams,
    query: RestModel.deleteFavouriteForFilterQuery,
    response: { 200: 'Filter', 400: t.Void() },
    detail: {
      tags: ['Filters'],
      summary: 'Remove filter as favorite',
      description:
        "Removes a filter as a favorite for the user. Note that this operation only removes filters visible to the user from the user's favorites list. For example, if the user favorites a public filter that is subsequently made private (and is therefore no longer visible on their favorites list) they cannot remove it from their favorites list.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
      operationId: 'deleteFavouriteForFilter',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/filter/:id/owner', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.changeFilterOwnerParams,
    body: 'ChangeFilterOwner',
    response: {
      204: RestModel.changeFilterOwnerResponse204,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Filters'],
      summary: 'Change filter owner',
      description:
        'Changes the owner of the filter.\n\n**[Permissions](#permissions) required:** Permission to access Jira. However, the user must own the filter or have the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'changeFilterOwner',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/filter/:id/permission', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getSharePermissionsParams,
    response: { 200: RestModel.getSharePermissionsResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Filter sharing'],
      summary: 'Get share permissions',
      description:
        'Returns the share permissions for a filter. A filter can be shared with groups, projects, all logged-in users, or the public. Sharing with all logged-in users or the public is known as a global share permission.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, share permissions are only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
      operationId: 'getSharePermissions',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/filter/:id/permission', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addSharePermissionParams,
    body: 'SharePermissionInputBean',
    response: {
      201: RestModel.addSharePermissionResponse201,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Filter sharing'],
      summary: 'Add share permission',
      description:
        'Add a share permissions to a filter. If you add a global share permission (one for all logged-in users or the public) it will overwrite all share permissions for the filter.\n\nBe aware that this operation uses different objects for updating share permissions compared to [Update filter](#api-rest-api-3-filter-id-put).\n\n**[Permissions](#permissions) required:** *Share dashboards and filters* [global permission](https://confluence.atlassian.com/x/x4dKLg) and the user must own the filter.',
      operationId: 'addSharePermission',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/filter/:id/permission/:permissionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getSharePermissionParams,
    response: { 200: 'SharePermission', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Filter sharing'],
      summary: 'Get share permission',
      description:
        'Returns a share permission for a filter. A filter can be shared with groups, projects, all logged-in users, or the public. Sharing with all logged-in users or the public is known as a global share permission.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, a share permission is only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
      operationId: 'getSharePermission',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/filter/:id/permission/:permissionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteSharePermissionParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Filter sharing'],
      summary: 'Delete share permission',
      description:
        'Deletes a share permission from a filter.\n\n**[Permissions](#permissions) required:** Permission to access Jira and the user must own the filter.',
      operationId: 'deleteSharePermission',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/forge/panel/action/bulk/async', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ForgePanelProjectPinRequest',
    response: {
      202: 'ForgePanelProjectPinAsyncResponse',
      400: 'ErrorCollection',
      403: 'ErrorCollection',
      500: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue panels'],
      summary: 'Bulk pin or unpin issue panel to projects',
      description:
        'Bulk pin or unpin an issue panel (added by a Forge app) to or from multiple projects.\n\nThe operation runs asynchronously. The response includes a task ID - use the [Get task](#api-rest-api-3-task-taskId-get) endpoint to check progress.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'bulkPinUnpinProjectsAsync',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .post('/rest/api/3/forge/panel/action/bulk/status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ForgePanelProjectPinStatusRequest',
    response: {
      200: 'ForgePanelProjectPinStatusResponse',
      400: 'ErrorCollection',
      403: 'ErrorCollection',
      500: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue panels'],
      summary: 'Get issue panel pin status for projects',
      description:
        'Get the pin status of an issue panel (added by a Forge app) for multiple projects.\n\nThe operation is read-only and runs synchronously. Projects that do not exist, or that you do not have permission to access, are returned in the response with the panel reported as not pinned and the reason in the `error` field; the request itself still succeeds.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getBulkPinStatus',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .get('/rest/api/3/group', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getGroupQuery,
    response: { 200: 'Group', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Get group',
      description:
        'This operation is deprecated, use [`group/member`](#api-rest-api-3-group-member-get).\n\nReturns all users in a group.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getGroup',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .post('/rest/api/3/group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddGroupBean',
    response: { 201: 'Group', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Create group',
      description:
        'Creates a group.\n\n**[Permissions](#permissions) required:** Site administration (that is, member of the *site-admin* [group](https://confluence.atlassian.com/x/24xjL)).',
      operationId: 'createGroup',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/group', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.removeGroupQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Remove group',
      description:
        'Deletes a group.\n\n**[Permissions](#permissions) required:** Site administration (that is, member of the *site-admin* strategic [group](https://confluence.atlassian.com/x/24xjL)).',
      operationId: 'removeGroup',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/group/bulk', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.bulkGetGroupsQuery,
    response: {
      200: 'PageBeanGroupDetails',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Bulk get groups',
      description:
        'Returns a [paginated](#pagination) list of groups.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'bulkGetGroups',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .get('/rest/api/3/group/member', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getUsersFromGroupQuery,
    response: {
      200: 'PageBeanUserDetails',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get users from group',
      description:
        'Returns a [paginated](#pagination) list of all users in a group.\n\nNote that users are ordered by username, however the username is not returned in the results due to privacy reasons.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getUsersFromGroup',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/group/user', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.addUserToGroupQuery,
    body: 'UpdateUserToGroupBean',
    response: {
      201: 'Group',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Add user to group',
      description:
        'Adds a user to a group.\n\n**[Permissions](#permissions) required:** Site administration (that is, member of the *site-admin* [group](https://confluence.atlassian.com/x/24xjL)).',
      operationId: 'addUserToGroup',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/group/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.removeUserFromGroupQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Remove user from group',
      description:
        'Removes a user from a group.\n\n**[Permissions](#permissions) required:** Site administration (that is, member of the *site-admin* [group](https://confluence.atlassian.com/x/24xjL)).',
      operationId: 'removeUserFromGroup',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/groups/picker', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findGroupsQuery,
    response: { 200: 'FoundGroups' },
    detail: {
      tags: ['Groups'],
      summary: 'Find groups',
      description:
        'Returns a list of groups whose names contain a query string. A list of group names can be provided to exclude groups from the results.\n\nThe primary use case for this resource is to populate a group picker suggestions list. To this end, the returned object includes the `html` field where the matched query term is highlighted in the group name with the HTML strong tag. Also, the groups list is wrapped in a response object that contains a header for use in the picker, specifically *Showing X of Y matching groups*.\n\nThe list returns with the groups sorted. If no groups match the list criteria, an empty list is returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg). Anonymous calls and calls by users without the required permission return an empty list.\n\n*Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Without this permission, calls where query is not an exact match to an existing group will return an empty list.',
      operationId: 'findGroups',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .get('/rest/api/3/groupuserpicker', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findUsersAndGroupsQuery,
    response: {
      200: 'FoundUsersAndGroups',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Group and user picker'],
      summary: 'Find users and groups',
      description:
        'Returns a list of users and groups matching a string. The string is used:\n\n *  for users, to find a case-insensitive match with display name and e-mail address. Note that if a user has hidden their email address in their user profile, partial matches of the email address will not find the user. An exact match is required.\n *  for groups, to find a case-sensitive match with group name.\n\nFor example, if the string *tin* is used, records with the display name *Tina*, email address *sarah@tinplatetraining.com*, and the group *accounting* would be returned.\n\nOptionally, the search can be refined to:\n\n *  the projects and issue types associated with a custom field, such as a user picker. The search can then be further refined to return only users and groups that have permission to view specific:\n    \n     *  projects.\n     *  issue types.\n    \n    If multiple projects or issue types are specified, they must be a subset of those enabled for the custom field or no results are returned. For example, if a field is enabled for projects A, B, and C then the search could be limited to projects B and C. However, if the search is limited to projects B and D, nothing is returned.\n *  not return Connect app users and groups.\n *  return groups that have a case-insensitive match with the query.\n\nThe primary use case for this resource is to populate a picker field suggestion list with users or groups. To this end, the returned object includes an `html` field for each list. This field highlights the matched query term in the item name with the HTML strong tag. Also, each list is wrapped in a response object that contains a header for use in a picker, specifically *Showing X of Y matching groups*.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/yodKLg).',
      operationId: 'findUsersAndGroups',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/instance/license', () => { throw new Error('Not implemented') }, {
    response: { 200: 'License', 401: t.Void() },
    detail: {
      tags: ['License metrics'],
      summary: 'Get license',
      description:
        'Returns licensing information about the Jira instance.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getLicense',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/invalid-jqls-access-log', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAuditEntriesQuery,
    response: { 200: 'AuditPage', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['JQL'],
      summary: 'Get invalid JQL searches',
      description:
        'Returns JQL searches that need updating because Jira can no longer support them. Use the entries to find affected saved filters and JQL used by apps, automations, scripts, or REST integrations.\n\nEntries are ordered by creation time, newest first, and retained for three days. Pass the `nextPageToken` returned in a previous response to retrieve the next page. Results may be restricted to a user by external account ID.\n\n**[Permissions](#permissions) required:** *Administer Jira* global permission.',
      operationId: 'getAuditEntries',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/issue', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.createIssueQuery,
    body: 'IssueUpdateDetails',
    response: {
      201: 'CreatedIssue',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      422: 'ErrorCollection',
    },
    detail: {
      tags: ['Issues'],
      summary: 'Create issue',
      description:
        "Creates an issue or, where the option to create subtasks is enabled in Jira, a subtask. A transition may be applied, to move the issue or subtask to a workflow step other than the default start step, and issue properties set.\n\nThe content of the issue or subtask is defined using `update` and `fields`. The fields that can be set in the issue or subtask are determined using the [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get). These are the same fields that appear on the issue's create screen. Note that the `description`, `environment`, and any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom fields (`textfield`) accept a string and don't handle Atlassian Document Format content.\n\nCreating a subtask differs from creating an issue as follows:\n\n *  `issueType` must be set to a subtask issue type (use [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get) to find subtask issue types).\n *  `parent` must contain the ID or key of the parent issue.\n\nIn a next-gen project any issue may be made a child providing that the parent and child are members of the same project.\n\n**[Permissions](#permissions) required:** *Browse projects* and *Create issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project in which the issue or subtask is created.",
      operationId: 'createIssue',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/issue/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueArchivalSyncRequest',
    response: {
      200: 'IssueArchivalSyncResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['Issues'],
      summary: 'Archive issue(s) by issue ID/key',
      description:
        "Enables admins to archive up to 1000 issues in a single request using issue ID/key, returning details of the issue(s) archived in the process and the errors encountered, if any.\n\n**Note that:**\n\n *  you can't archive subtasks directly, only through their parent issues\n *  you can only archive issues from software, service management, and business projects\n\n**[Permissions](#permissions) required:** Jira admin or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)\n\n**License required:** Premium or Enterprise\n\n**Signed-in users only:** This API can't be accessed anonymously.\n\n  \n",
      operationId: 'archiveIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ArchiveIssueAsyncRequest',
    response: {
      202: RestModel.archiveIssuesAsyncResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['Issues'],
      summary: 'Archive issue(s) by JQL',
      description:
        "Enables admins to archive up to 100,000 issues in a single request using JQL, returning the URL to check the status of the submitted request.\n\nYou can use the [get task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-tasks/#api-rest-api-3-task-taskid-get) and [cancel task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-tasks/#api-rest-api-3-task-taskid-cancel-post) APIs to manage the request.\n\n**Note that:**\n\n *  you can't archive subtasks directly, only through their parent issues\n *  you can only archive issues from software, service management, and business projects\n\n**[Permissions](#permissions) required:** Jira admin or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)\n\n**License required:** Premium or Enterprise\n\n**Signed-in users only:** This API can't be accessed anonymously.\n\n**Rate limiting:** Only a single request per jira instance can be active at any given time.\n\n  \n",
      operationId: 'archiveIssuesAsync',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssuesUpdateBean',
    response: { 201: 'CreatedIssues', 400: 'CreatedIssues', 401: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Bulk create issue',
      description:
        "Creates upto **50** issues and, where the option to create subtasks is enabled in Jira, subtasks. Transitions may be applied, to move the issues or subtasks to a workflow step other than the default start step, and issue properties set.\n\nThe content of each issue or subtask is defined using `update` and `fields`. The fields that can be set in the issue or subtask are determined using the [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get). These are the same fields that appear on the issues' create screens. Note that the `description`, `environment`, and any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom fields (`textfield`) accept a string and don't handle Atlassian Document Format content.\n\nCreating a subtask differs from creating an issue as follows:\n\n *  `issueType` must be set to a subtask issue type (use [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get) to find subtask issue types).\n *  `parent` the must contain the ID or key of the parent issue.\n\n**[Permissions](#permissions) required:** *Browse projects* and *Create issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project in which each issue or subtask is created.",
      operationId: 'createIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/bulkfetch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkFetchIssueRequestBean',
    response: { 200: 'BulkIssueResults', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Bulk fetch issues',
      description:
        "Returns the details for a set of requested issues.\n\nBy default you can request up to 100 issues in a single call. You can request up to 1000 issues in a single call when the request is shaped so that it can be served efficiently, that is, when *all* of the following are true:\n\n *  the `fields` parameter explicitly names at least one field to include — a request that contains only exclusions is **not** eligible, and neither are the `*all` and `*navigable` wildcards or the default navigable field set, because the number of resolved fields depends on the site's configuration;\n *  no more than 100 fields are explicitly included;\n *  none of the included fields returns multiple values (for example `comment`, `worklog`, or `attachment`); and\n *  the `expand` parameter does not include `changelog`, `editmeta`, `operations`, `renderedFields`, `transitions`, or `versionedRepresentations`.\n\nRequests that do not meet all of these conditions can include at most 100 issues; larger requests are rejected with a 400 error.\n\nEach issue is identified by its ID or key, however, if the identifier doesn't match an issue, a case-insensitive search and check for moved issues is performed. If a matching issue is found its details are returned, a 302 or other redirect is **not** returned.\n\nIssues will be returned in ascending `id` order. If there are errors, Jira will return a list of issues which couldn't be fetched along with error messages.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'bulkFetchIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/createmeta', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getCreateIssueMetaQuery,
    response: { 200: 'IssueCreateMetadata', 401: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Get create issue metadata',
      description:
        'Returns details of projects, issue types within projects, and, when requested, the create screen fields for each issue type for the user. Use the information to populate the requests in [ Create issue](#api-rest-api-3-issue-post) and [Create issues](#api-rest-api-3-issue-bulk-post).\n\nDeprecated, see [Create Issue Meta Endpoint Deprecation Notice](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-1304).\n\nThe request can be restricted to specific projects or issue types using the query parameters. The response will contain information for the valid projects, issue types, or project and issue type combinations requested. Note that invalid project, issue type, or project and issue type combinations do not generate errors.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Create issues* [project permission](https://confluence.atlassian.com/x/yodKLg) in the requested projects.',
      operationId: 'getCreateIssueMeta',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCreateIssueMetaIssueTypesParams,
    query: RestModel.getCreateIssueMetaIssueTypesQuery,
    response: { 200: 'PageOfCreateMetaIssueTypes', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Get create metadata issue types for a project',
      description:
        'Returns a page of issue type metadata for a specified project. Use the information to populate the requests in [ Create issue](#api-rest-api-3-issue-post) and [Create issues](#api-rest-api-3-issue-bulk-post).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Create issues* [project permission](https://confluence.atlassian.com/x/yodKLg) in the requested projects.',
      operationId: 'getCreateIssueMetaIssueTypes',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get(
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes/:issueTypeId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getCreateIssueMetaIssueTypeIdParams,
      query: RestModel.getCreateIssueMetaIssueTypeIdQuery,
      response: { 200: 'PageOfCreateMetaIssueTypeWithField', 400: t.Void(), 401: t.Void() },
      detail: {
        tags: ['Issues'],
        summary: 'Get create field metadata for a project and issue type id',
        description:
          'Returns a page of field metadata for a specified project and issuetype id. Use the information to populate the requests in [ Create issue](#api-rest-api-3-issue-post) and [Create issues](#api-rest-api-3-issue-bulk-post).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Create issues* [project permission](https://confluence.atlassian.com/x/yodKLg) in the requested projects.',
        operationId: 'getCreateIssueMetaIssueTypeId',
        security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
      },
    },
  )
  .get('/rest/api/3/issue/limit/adf/report', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIssueAdfLimitReportQuery,
    response: { 200: 'IssueLimitReportResponseBean', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Get issue adf limit report',
      description:
        'Returns all issues whose ADF (rich text) field data breaches the universal ADF size limit.\n\nUnlike the issue limit report, which reports issues breaching per-issue entity *count* limits, this endpoint reports issues whose ADF field *byte size* exceeds that limit. The reported ADF field types are `comment_adf`, `worklog_adf`, `customfield_adf`, `description_adf` and `environment_adf`. The reported value for each issue is the number of breaching entities for that field (always 1 for the single-value description and environment fields).\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) is required for the project the issues are in. Results may be incomplete otherwise\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueAdfLimitReport',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/issue/limit/report', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIssueLimitReportQuery,
    response: { 200: 'IssueLimitReportResponseBean', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Get issue limit report',
      description:
        'Returns all issues breaching and approaching per-issue limits.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) is required for the project the issues are in. Results may be incomplete otherwise\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueLimitReport',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/issue/picker', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIssuePickerResourceQuery,
    response: { 200: 'IssuePickerSuggestions', 401: t.Void() },
    detail: {
      tags: ['Issue search'],
      summary: 'Get issue picker suggestions',
      description:
        "Returns lists of issues matching a query string. Use this resource to provide auto-completion suggestions when the user is looking for an issue using a word or string.\n\nThis operation returns two lists:\n\n *  `History Search` which includes issues from the user's history of created, edited, or viewed issues that contain the string in the `query` parameter.\n *  `Current Search` which includes issues that match the JQL expression in `currentJQL` and contain the string in the `query` parameter.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
      operationId: 'getIssuePickerResource',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/properties', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueEntityProperties',
    response: {
      303: t.Void(),
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue properties'],
      summary: 'Bulk set issues properties by list',
      description:
        'Sets or updates a list of entity property values on issues. A list of up to 10 entity properties can be specified along with up to 10,000 issues on which to set or update that list of entity properties.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON. The maximum length of single issue property value is 32768 characters. This operation can be accessed anonymously.\n\nThis operation is:\n\n *  transactional, either all properties are updated in all eligible issues or, when errors occur, no properties are updated.\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'bulkSetIssuesPropertiesList',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .post('/rest/api/3/issue/properties/multi', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MultiIssueEntityProperties',
    response: {
      303: t.Void(),
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue properties'],
      summary: 'Bulk set issue properties by issue',
      description:
        'Sets or updates entity property values on issues. Up to 10 entity properties can be specified for each issue and up to 100 issues included in the request.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON.\n\nThis operation is:\n\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n *  non-transactional. Updating some entities may fail. Such information will available in the task result.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'bulkSetIssuePropertiesByIssue',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .put('/rest/api/3/issue/properties/:propertyKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.bulkSetIssuePropertyParams,
    body: 'BulkIssuePropertyUpdateRequest',
    response: { 303: t.Void(), 400: 'ErrorCollection', 401: 'ErrorCollection' },
    detail: {
      tags: ['Issue properties'],
      summary: 'Bulk set issue property',
      description:
        'Sets a property value on multiple issues.\n\nThe value set can be a constant or determined by a [Jira expression](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/). Expressions must be computable with constant complexity when applied to a set of issues. Expressions must also comply with the [restrictions](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#restrictions) that apply to all Jira expressions.\n\nThe issues to be updated can be specified by a filter.\n\nThe filter identifies issues eligible for update using these criteria:\n\n *  `entityIds` Only issues from this list are eligible.\n *  `currentValue` Only issues with the property set to this value are eligible.\n *  `hasProperty`:\n    \n     *  If *true*, only issues with the property are eligible.\n     *  If *false*, only issues without the property are eligible.\n\nIf more than one criteria is specified, they are joined with the logical *AND*: only issues that satisfy all criteria are eligible.\n\nIf an invalid combination of criteria is provided, an error is returned. For example, specifying a `currentValue` and `hasProperty` as *false* would not match any issues (because without the property the property cannot have a value).\n\nThe filter is optional. Without the filter all the issues visible to the user and where the user has the EDIT\\_ISSUES permission for the issue are considered eligible.\n\nThis operation is:\n\n *  transactional, either all eligible issues are updated or, when errors occur, none are updated.\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for each project containing issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for each issue.',
      operationId: 'bulkSetIssueProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .delete('/rest/api/3/issue/properties/:propertyKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.bulkDeleteIssuePropertyParams,
    body: 'IssueFilterForBulkPropertyDelete',
    response: { 303: t.Void(), 400: 'ErrorCollection', 401: 'ErrorCollection' },
    detail: {
      tags: ['Issue properties'],
      summary: 'Bulk delete issue property',
      description:
        'Deletes a property value from multiple issues. The issues to be updated can be specified by filter criteria.\n\nThe criteria the filter used to identify eligible issues are:\n\n *  `entityIds` Only issues from this list are eligible.\n *  `currentValue` Only issues with the property set to this value are eligible.\n\nIf both criteria is specified, they are joined with the logical *AND*: only issues that satisfy both criteria are considered eligible.\n\nIf no filter criteria are specified, all the issues visible to the user and where the user has the EDIT\\_ISSUES permission for the issue are considered eligible.\n\nThis operation is:\n\n *  transactional, either the property is deleted from all eligible issues or, when errors occur, no properties are deleted.\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [ project permission](https://confluence.atlassian.com/x/yodKLg) for each project containing issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for each issue.',
      operationId: 'bulkDeleteIssueProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .put('/rest/api/3/issue/unarchive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueArchivalSyncRequest',
    response: {
      200: 'IssueArchivalSyncResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['Issues'],
      summary: 'Unarchive issue(s) by issue keys/ID',
      description:
        "Enables admins to unarchive up to 1000 issues in a single request using issue ID/key, returning details of the issue(s) unarchived in the process and the errors encountered, if any.\n\n**Note that:**\n\n *  you can't unarchive subtasks directly, only through their parent issues\n *  you can only unarchive issues from software, service management, and business projects\n\n**[Permissions](#permissions) required:** Jira admin or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)\n\n**License required:** Premium or Enterprise\n\n**Signed-in users only:** This API can't be accessed anonymously.\n\n  \n",
      operationId: 'unarchiveIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/watching', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueList',
    response: { 200: 'BulkIssueIsWatching', 401: t.Void() },
    detail: {
      tags: ['Issue watchers'],
      summary: 'Get is watching issue bulk',
      description:
        'Returns, for the user, details of the watched status of issues from a list. If an issue ID is invalid, the returned watched status is `false`.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'getIsWatchingIssueBulk',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueParams,
    query: RestModel.getIssueQuery,
    response: { 200: 'IssueBean', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Get issue',
      description:
        "Returns the details for an issue.\n\nThe issue is identified by its ID or key, however, if the identifier doesn't match an issue, a case-insensitive search and check for moved issues is performed. If a matching issue is found its details are returned, a 302 or other redirect is **not** returned. The issue key returned in the response is the key of the issue found.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'getIssue',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/issue/:issueIdOrKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.editIssueParams,
    query: RestModel.editIssueQuery,
    body: 'IssueUpdateDetails',
    response: {
      200: RestModel.editIssueResponse200,
      204: RestModel.editIssueResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Issues'],
      summary: 'Edit issue',
      description:
        "Edits an issue. Issue properties may be updated as part of the edit. Please note that issue transition is not supported and is ignored here. To transition an issue, please use [Transition issue](#api-rest-api-3-issue-issueIdOrKey-transitions-post).\n\nThe edits to the issue's fields are defined using `update` and `fields`. The fields that can be edited are determined using [ Get edit issue metadata](#api-rest-api-3-issue-issueIdOrKey-editmeta-get).\n\n**Note:** This endpoint doesn't check screen configurations to determine if a field is editable. For more context, see the [Deprecation of override screen security](https://community.developer.atlassian.com/t/deprecation-of-override-screen-security/97153) announcement.\n\nThe parent field may be set by key or ID. For standard issue types, the parent may be removed by setting `update.parent.set.none` to *true*. Note that the `description`, `environment`, and any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom fields (`textfield`) accept a string and don't handle Atlassian Document Format content.\n\nConnect apps having an app user with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), can override the screen security configuration using `overrideScreenSecurity` and `overrideEditableFlag`.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'editIssue',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/issue/:issueIdOrKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteIssueParams,
    query: RestModel.deleteIssueQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Delete issue',
      description:
        "Deletes an issue.\n\nAn issue cannot be deleted if it has one or more subtasks. To delete an issue with subtasks, set `deleteSubtasks`. This causes the issue's subtasks to be deleted with the issue.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Delete issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'deleteIssue',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/issue/:issueIdOrKey/assignee', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.assignIssueParams,
    body: 'User',
    response: {
      204: RestModel.assignIssueResponse204,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issues'],
      summary: 'Assign issue',
      description:
        'Assigns an issue to a user. Use this operation when the calling user does not have the *Edit Issues* permission but has the *Assign issue* permission for the project that the issue is in.\n\nIf `name` or `accountId` is set to:\n\n *  `"-1"`, the issue is assigned to the default assignee for the project.\n *  `null`, the issue is set to unassigned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse Projects* and *Assign Issues* [ project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'assignIssue',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/:issueIdOrKey/attachments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addAttachmentParams,
    body: RestModel.addAttachmentBody,
    response: {
      200: RestModel.addAttachmentResponse200,
      403: t.Void(),
      404: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['Issue attachments'],
      summary: 'Add attachment',
      description:
        "Adds one or more attachments to an issue. Attachments are posted as multipart/form-data ([RFC 1867](https://www.ietf.org/rfc/rfc1867.txt)).\n\nNote that:\n\n *  The request must have a `X-Atlassian-Token: no-check` header, if not it is blocked. See [Special headers](#special-request-headers) for more information.\n *  The name of the multipart/form-data parameter that contains the attachments must be `file`.\n\nThe following examples upload a file called *myfile.txt* to the issue *TEST-123*:\n\n#### curl ####\n\n    curl --location --request POST 'https://your-domain.atlassian.net/rest/api/3/issue/TEST-123/attachments'\n     -u 'email@example.com:<api_token>'\n     -H 'X-Atlassian-Token: no-check'\n     --form 'file=@\"myfile.txt\"'\n\n#### Node.js ####\n\n    // This code sample uses the 'node-fetch' and 'form-data' libraries:\n     // https://www.npmjs.com/package/node-fetch\n     // https://www.npmjs.com/package/form-data\n     const fetch = require('node-fetch');\n     const FormData = require('form-data');\n     const fs = require('fs');\n    \n     const filePath = 'myfile.txt';\n     const form = new FormData();\n     const stats = fs.statSync(filePath);\n     const fileSizeInBytes = stats.size;\n     const fileStream = fs.createReadStream(filePath);\n    \n     form.append('file', fileStream, {knownLength: fileSizeInBytes});\n    \n     fetch('https://your-domain.atlassian.net/rest/api/3/issue/TEST-123/attachments', {\n         method: 'POST',\n         body: form,\n         headers: {\n             'Authorization': `Basic ${Buffer.from(\n                 'email@example.com:'\n             ).toString('base64')}`,\n             'Accept': 'application/json',\n             'X-Atlassian-Token': 'no-check'\n         }\n     })\n         .then(response => {\n             console.log(\n                 `Response: ${response.status} ${response.statusText}`\n             );\n             return response.text();\n         })\n         .then(text => console.log(text))\n         .catch(err => console.error(err));\n\n#### Java ####\n\n    // This code sample uses the  'Unirest' library:\n     // http://unirest.io/java.html\n     HttpResponse response = Unirest.post(\"https://your-domain.atlassian.net/rest/api/2/issue/{issueIdOrKey}/attachments\")\n             .basicAuth(\"email@example.com\", \"\")\n             .header(\"Accept\", \"application/json\")\n             .header(\"X-Atlassian-Token\", \"no-check\")\n             .field(\"file\", new File(\"myfile.txt\"))\n             .asJson();\n    \n             System.out.println(response.getBody());\n\n#### Python ####\n\n    # This code sample uses the 'requests' library:\n     # http://docs.python-requests.org\n     import requests\n     from requests.auth import HTTPBasicAuth\n     import json\n    \n     url = \"https://your-domain.atlassian.net/rest/api/2/issue/{issueIdOrKey}/attachments\"\n    \n     auth = HTTPBasicAuth(\"email@example.com\", \"\")\n    \n     headers = {\n        \"Accept\": \"application/json\",\n        \"X-Atlassian-Token\": \"no-check\"\n     }\n    \n     response = requests.request(\n        \"POST\",\n        url,\n        headers = headers,\n        auth = auth,\n        files = {\n             \"file\": (\"myfile.txt\", open(\"myfile.txt\",\"rb\"), \"application-type\")\n        }\n     )\n    \n     print(json.dumps(json.loads(response.text), sort_keys=True, indent=4, separators=(\",\", \": \")))\n\n#### PHP ####\n\n    // This code sample uses the 'Unirest' library:\n     // http://unirest.io/php.html\n     Unirest\\Request::auth('email@example.com', '');\n    \n     $headers = array(\n       'Accept' => 'application/json',\n       'X-Atlassian-Token' => 'no-check'\n     );\n    \n     $parameters = array(\n       'file' => File::add('myfile.txt')\n     );\n    \n     $response = Unirest\\Request::post(\n       'https://your-domain.atlassian.net/rest/api/2/issue/{issueIdOrKey}/attachments',\n       $headers,\n       $parameters\n     );\n    \n     var_dump($response)\n\n#### Forge ####\n\n    // This sample uses Atlassian Forge and the `form-data` library.\n     // https://developer.atlassian.com/platform/forge/\n     // https://www.npmjs.com/package/form-data\n     import api from \"@forge/api\";\n     import FormData from \"form-data\";\n    \n     const form = new FormData();\n     form.append('file', fileStream, {knownLength: fileSizeInBytes});\n    \n     const response = await api.asApp().requestJira('/rest/api/2/issue/{issueIdOrKey}/attachments', {\n         method: 'POST',\n         body: form,\n         headers: {\n             'Accept': 'application/json',\n             'X-Atlassian-Token': 'no-check'\n         }\n     });\n    \n     console.log(`Response: ${response.status} ${response.statusText}`);\n     console.log(await response.json());\n\nTip: Use a client library. Many client libraries have classes for handling multipart POST operations. For example, in Java, the Apache HTTP Components library provides a [MultiPartEntity](http://hc.apache.org/httpcomponents-client-ga/httpmime/apidocs/org/apache/http/entity/mime/MultipartEntity.html) class for multipart POST operations.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** \n\n *  *Browse Projects* and *Create attachments* [ project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'addAttachment',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/changelog', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getChangeLogsParams,
    query: RestModel.getChangeLogsQuery,
    response: { 200: 'PageBeanChangelog', 404: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Get changelogs',
      description:
        'Returns a [paginated](#pagination) list of all changelogs for an issue sorted by date, starting from the oldest.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'getChangeLogs',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/:issueIdOrKey/changelog/list', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.getChangeLogsByIdsParams,
    body: 'IssueChangelogIds',
    response: { 200: 'PageOfChangelogs', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Get changelogs by IDs',
      description:
        'Returns changelogs for an issue specified by a list of changelog IDs.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'getChangeLogsByIds',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/comment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCommentsParams,
    query: RestModel.getCommentsQuery,
    response: { 200: 'PageOfComments', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue comments'],
      summary: 'Get comments',
      description:
        'Returns all comments for an issue.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Comments are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the comment.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is role visibility is restricted to.',
      operationId: 'getComments',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/:issueIdOrKey/comment', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addCommentParams,
    query: RestModel.addCommentQuery,
    body: 'Comment',
    response: { 201: 'Comment', 400: t.Void(), 401: t.Void(), 404: t.Void(), 413: t.Void() },
    detail: {
      tags: ['Issue comments'],
      summary: 'Add comment',
      description:
        'Adds a comment to an issue.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Add comments* [ project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue containing the comment is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'addComment',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/comment/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCommentParams,
    query: RestModel.getCommentQuery,
    response: { 200: 'Comment', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue comments'],
      summary: 'Get comment',
      description:
        'Returns a comment.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the comment.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, the user belongs to the group or has the role visibility is restricted to.',
      operationId: 'getComment',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/issue/:issueIdOrKey/comment/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateCommentParams,
    query: RestModel.updateCommentQuery,
    body: 'Comment',
    response: { 200: 'Comment', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue comments'],
      summary: 'Update comment',
      description:
        "Updates a comment.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue containing the comment is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit all comments*[ project permission](https://confluence.atlassian.com/x/yodKLg) to update any comment or *Edit own comments* to update comment created by the user.\n *  If the comment has visibility restrictions, the user belongs to the group or has the role visibility is restricted to.\n\n**WARNING:** Child comments inherit visibility from their parent comment. Attempting to update a child comment's visibility will result in a 400 (Bad Request) error.",
      operationId: 'updateComment',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/issue/:issueIdOrKey/comment/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteCommentParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 405: t.Void() },
    detail: {
      tags: ['Issue comments'],
      summary: 'Delete comment',
      description:
        'Deletes a comment.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue containing the comment is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Delete all comments*[ project permission](https://confluence.atlassian.com/x/yodKLg) to delete any comment or *Delete own comments* to delete comment created by the user,\n *  If the comment has visibility restrictions, the user belongs to the group or has the role visibility is restricted to.',
      operationId: 'deleteComment',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/editmeta', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getEditIssueMetaParams,
    query: RestModel.getEditIssueMetaQuery,
    response: { 200: 'IssueUpdateMetadata', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Get edit issue metadata',
      description:
        'Returns the edit screen fields for an issue that are visible to and editable by the user. Use the information to populate the requests in [Edit issue](#api-rest-api-3-issue-issueIdOrKey-put).\n\nThis endpoint will check for these conditions:\n\n1.  Field is available on a field screen - through screen, screen scheme, issue type screen scheme, and issue type scheme configuration. `overrideScreenSecurity=true` skips this condition.\n2.  Field is visible in the [field configuration](https://support.atlassian.com/jira-cloud-administration/docs/change-a-field-configuration/). `overrideScreenSecurity=true` skips this condition.\n3.  Field is shown on the issue: each field has different conditions here. For example: Attachment field only shows if attachments are enabled. Assignee only shows if user has permissions to assign the issue.\n4.  If a field is custom then it must have valid custom field context, applicable for its project and issue type. All system fields are assumed to have context in all projects and all issue types.\n5.  Issue has a project, issue type, and status defined.\n6.  Issue is assigned to a valid workflow, and the current status has assigned a workflow step. `overrideEditableFlag=true` skips this condition.\n7.  The current workflow step is editable. This is true by default, but [can be disabled by setting](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) the `jira.issue.editable` property to `false`. `overrideEditableFlag=true` skips this condition.\n8.  User has [Edit issues permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/).\n9.  Workflow permissions allow editing a field. This is true by default but [can be modified](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) using `jira.permission.*` workflow properties.\n\nFields hidden using [Issue layout settings page](https://support.atlassian.com/jira-software-cloud/docs/configure-field-layout-in-the-issue-view/) remain editable.\n\nConnect apps having an app user with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), can return additional details using:\n\n *  `overrideScreenSecurity` When this flag is `true`, then this endpoint skips checking if fields are available through screens, and field configuration (conditions 1. and 2. from the list above).\n *  `overrideEditableFlag` When this flag is `true`, then this endpoint skips checking if workflow is present and if the current step is editable (conditions 6. and 7. from the list above).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nNote: For any fields to be editable the user must have the *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the issue.',
      operationId: 'getEditIssueMeta',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/:issueIdOrKey/notify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.notifyParams,
    body: 'Notification',
    response: { 204: RestModel.notifyResponse204, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Send notification for issue',
      description:
        'Creates an email notification for an issue and adds it to the mail queue.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'notify',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/properties', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssuePropertyKeysParams,
    response: { 200: 'PropertyKeys', 404: t.Void() },
    detail: {
      tags: ['Issue properties'],
      summary: 'Get issue property keys',
      description:
        "Returns the URLs and keys of an issue's properties.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Property details are only returned where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'getIssuePropertyKeys',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssuePropertyParams,
    response: { 200: 'EntityProperty', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue properties'],
      summary: 'Get issue property',
      description:
        "Returns the key and value of an issue's property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'getIssueProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setIssuePropertyParams,
    body: RestModel.setIssuePropertyBody,
    response: {
      200: RestModel.setIssuePropertyResponse200,
      201: RestModel.setIssuePropertyResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue properties'],
      summary: 'Set issue property',
      description:
        "Sets the value of an issue's property. Use this resource to store custom data against an issue.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'setIssueProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteIssuePropertyParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue properties'],
      summary: 'Delete issue property',
      description:
        "Deletes an issue's property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'deleteIssueProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/remotelink', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getRemoteIssueLinksParams,
    query: RestModel.getRemoteIssueLinksQuery,
    response: {
      200: RestModel.getRemoteIssueLinksResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['Issue remote links'],
      summary: 'Get remote issue links',
      description:
        'Returns the remote issue links for an issue. When a remote issue link global ID is provided the record with that global ID is returned, otherwise all remote issue links are returned. Where a global ID includes reserved URL characters these must be escaped in the request. For example, pass `system=http://www.mycompany.com/support&id=1` as `system%3Dhttp%3A%2F%2Fwww.mycompany.com%2Fsupport%26id%3D1`.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'getRemoteIssueLinks',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/:issueIdOrKey/remotelink', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.createOrUpdateRemoteIssueLinkParams,
    body: 'RemoteIssueLinkRequest',
    response: {
      200: 'RemoteIssueLinkIdentifies',
      201: 'RemoteIssueLinkIdentifies',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue remote links'],
      summary: 'Create or update remote issue link',
      description:
        'Creates or updates a remote issue link for an issue.\n\nIf a `globalId` is provided and a remote issue link with that global ID is found it is updated. Any fields without values in the request are set to null. Otherwise, the remote issue link is created.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'createOrUpdateRemoteIssueLink',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/issue/:issueIdOrKey/remotelink', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteRemoteIssueLinkByGlobalIdParams,
    query: RestModel.deleteRemoteIssueLinkByGlobalIdQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue remote links'],
      summary: 'Delete remote issue link by global ID',
      description:
        "Deletes the remote issue link from the issue using the link's global ID. Where the global ID includes reserved URL characters these must be escaped in the request. For example, pass `system=http://www.mycompany.com/support&id=1` as `system%3Dhttp%3A%2F%2Fwww.mycompany.com%2Fsupport%26id%3D1`.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is implemented, issue-level security permission to view the issue.",
      operationId: 'deleteRemoteIssueLinkByGlobalId',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getRemoteIssueLinkByIdParams,
    response: {
      200: 'RemoteIssueLink',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue remote links'],
      summary: 'Get remote issue link by ID',
      description:
        'Returns a remote issue link for an issue.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'getRemoteIssueLinkById',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateRemoteIssueLinkParams,
    body: 'RemoteIssueLinkRequest',
    response: {
      204: RestModel.updateRemoteIssueLinkResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue remote links'],
      summary: 'Update remote issue link by ID',
      description:
        'Updates a remote issue link for an issue.\n\nNote: Fields without values in the request are set to null.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'updateRemoteIssueLink',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteRemoteIssueLinkByIdParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue remote links'],
      summary: 'Delete remote issue link by ID',
      description:
        'Deletes a remote issue link from an issue.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects*, *Edit issues*, and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'deleteRemoteIssueLinkById',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/transitions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getTransitionsParams,
    query: RestModel.getTransitionsQuery,
    response: { 200: 'Transitions', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issues'],
      summary: 'Get transitions',
      description:
        "Returns either all transitions or a transition that can be performed by the user on an issue, based on the issue's status.\n\nNote, if a request is made for a transition that does not exist or cannot be performed on the issue, given its status, the response will return any empty transitions list.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required: A list or transition is returned only when the user has:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nHowever, if the user does not have the *Transition issues* [ project permission](https://confluence.atlassian.com/x/yodKLg) the response will not list any transitions.",
      operationId: 'getTransitions',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/:issueIdOrKey/transitions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.doTransitionParams,
    query: RestModel.doTransitionQuery,
    body: 'IssueUpdateDetails',
    response: {
      204: RestModel.doTransitionResponse204,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      409: t.Void(),
      413: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Issues'],
      summary: 'Transition issue',
      description:
        'Performs an issue transition and, if the transition has a screen, updates the fields from the transition screen.\n\nsortByCategory To update the fields on the transition screen, specify the fields in the `fields` or `update` parameters in the request body. Get details about the fields using [ Get transitions](#api-rest-api-3-issue-issueIdOrKey-transitions-get) with the `transitions.fields` expand.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Transition issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'doTransition',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/votes', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getVotesParams,
    response: { 200: 'Votes', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue votes'],
      summary: 'Get votes',
      description:
        'Returns details about the votes on an issue.\n\nThis operation requires the **Allow users to vote on issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is ini\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nNote that users with the necessary permissions for this operation but without the *View voters and watchers* project permissions are not returned details in the `voters` field.',
      operationId: 'getVotes',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/:issueIdOrKey/votes', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.addVoteParams,
    response: {
      204: RestModel.addVoteResponse204,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['Issue votes'],
      summary: 'Add vote',
      description:
        "Adds the user's vote to an issue. This is the equivalent of the user clicking *Vote* on an issue in Jira.\n\nThis operation requires the **Allow users to vote on issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'addVote',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/issue/:issueIdOrKey/votes', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeVoteParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue votes'],
      summary: 'Delete vote',
      description:
        "Deletes a user's vote from an issue. This is the equivalent of the user clicking *Unvote* on an issue in Jira.\n\nThis operation requires the **Allow users to vote on issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      operationId: 'removeVote',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/watchers', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueWatchersParams,
    response: { 200: 'Watchers', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue watchers'],
      summary: 'Get issue watchers',
      description:
        'Returns the watchers for an issue.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is ini\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  To see details of users on the watchlist other than themselves, *View voters and watchers* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.',
      operationId: 'getIssueWatchers',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/:issueIdOrKey/watchers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addWatcherParams,
    body: RestModel.addWatcherBody,
    response: {
      204: RestModel.addWatcherResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue watchers'],
      summary: 'Add watcher',
      description:
        'Adds a user as a watcher of an issue by passing the account ID of the user. For example, `"5b10ac8d82e05b22cc7d4ef5"`. If no user is specified the calling user is added.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  To add users other than themselves to the watchlist, *Manage watcher list* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.',
      operationId: 'addWatcher',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/issue/:issueIdOrKey/watchers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeWatcherParams,
    query: RestModel.removeWatcherQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue watchers'],
      summary: 'Delete watcher',
      description:
        'Deletes a user as a watcher of an issue.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  To remove users other than themselves from the watchlist, *Manage watcher list* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.',
      operationId: 'removeWatcher',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/worklog', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueWorklogParams,
    query: RestModel.getIssueWorklogQuery,
    response: { 200: 'PageOfWorklogs', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue worklogs'],
      summary: 'Get issue worklogs',
      description:
        'Returns worklogs for an issue (ordered by created time), starting from the oldest worklog or from the worklog started on or after a date and time.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Workloads are only returned where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      operationId: 'getIssueWorklog',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/:issueIdOrKey/worklog', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addWorklogParams,
    query: RestModel.addWorklogQuery,
    body: 'Worklog',
    response: { 201: 'Worklog', 400: t.Void(), 401: t.Void(), 404: t.Void(), 413: t.Void() },
    detail: {
      tags: ['Issue worklogs'],
      summary: 'Add worklog',
      description:
        'Adds a worklog to an issue.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Work on issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'addWorklog',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/issue/:issueIdOrKey/worklog', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.bulkDeleteWorklogsParams,
    query: RestModel.bulkDeleteWorklogsQuery,
    body: 'WorklogIdsRequestBean',
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue worklogs'],
      summary: 'Bulk delete worklogs',
      description:
        "Deletes a list of worklogs from an issue. This is an experimental API with limitations:\n\n *  You can't delete more than 5000 worklogs at once.\n *  No notifications will be sent for deleted worklogs.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Delete all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to delete any worklog.\n *  If any worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
      operationId: 'bulkDeleteWorklogs',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issue/:issueIdOrKey/worklog/move', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.bulkMoveWorklogsParams,
    query: RestModel.bulkMoveWorklogsQuery,
    body: 'WorklogsMoveRequestBean',
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue worklogs'],
      summary: 'Bulk move worklogs',
      description:
        "Moves a list of worklogs from one issue to another. This is an experimental API with several limitations:\n\n *  You can't move more than 5000 worklogs at once.\n *  You can't move worklogs containing an attachment.\n *  You can't move worklogs restricted by project roles.\n *  No notifications will be sent for moved worklogs.\n *  No webhooks or events will be sent for moved worklogs.\n *  No issue history will be recorded for moved worklogs.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the projects containing the source and destination issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Delete all worklogs* [project permission](https://confluence.atlassian.com/x/yodKLg)\n *  *Work on issues* [project permission](https://confluence.atlassian.com/x/yodKLg) to log work on an issue, that is to create a worklog entry, if time tracking is enabled. This permission is required as a prerequisite for applying the other time-tracking permissions\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
      operationId: 'bulkMoveWorklogs',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getWorklogParams,
    query: RestModel.getWorklogQuery,
    response: { 200: 'Worklog', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue worklogs'],
      summary: 'Get worklog',
      description:
        'Returns a worklog.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      operationId: 'getWorklog',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateWorklogParams,
    query: RestModel.updateWorklogQuery,
    body: 'Worklog',
    response: { 200: 'Worklog', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue worklogs'],
      summary: 'Update worklog',
      description:
        'Updates a worklog.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to update any worklog or *Edit own worklogs* to update worklogs created by the user.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      operationId: 'updateWorklog',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteWorklogParams,
    query: RestModel.deleteWorklogQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue worklogs'],
      summary: 'Delete worklog',
      description:
        'Deletes a worklog from an issue.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Delete all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to delete any worklog or *Delete own worklogs* to delete worklogs created by the user,\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      operationId: 'deleteWorklog',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getWorklogPropertyKeysParams,
    response: { 200: 'PropertyKeys', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue worklog properties'],
      summary: 'Get worklog property keys',
      description:
        'Returns the keys of all properties for a worklog.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      operationId: 'getWorklogPropertyKeys',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getWorklogPropertyParams,
      response: { 200: 'EntityProperty', 400: t.Void(), 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Issue worklog properties'],
        summary: 'Get worklog property',
        description:
          'Returns the value of a worklog property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
        operationId: 'getWorklogProperty',
        security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
      },
    },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.setWorklogPropertyParams,
      body: RestModel.setWorklogPropertyBody,
      response: {
        200: RestModel.setWorklogPropertyResponse200,
        201: RestModel.setWorklogPropertyResponse201,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Issue worklog properties'],
        summary: 'Set worklog property',
        description:
          'Sets the value of a worklog property. Use this operation to store custom data against the worklog.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to update any worklog or *Edit own worklogs* to update worklogs created by the user.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
        operationId: 'setWorklogProperty',
        security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
      },
    },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.deleteWorklogPropertyParams,
      response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Issue worklog properties'],
        summary: 'Delete worklog property',
        description:
          'Deletes a worklog property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
        operationId: 'deleteWorklogProperty',
        security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
      },
    },
  )
  .post('/rest/api/3/issueLink', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LinkIssueRequestJsonBean',
    response: {
      201: RestModel.linkIssuesResponse201,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['Issue links'],
      summary: 'Create issue link',
      description:
        'Creates a link between two issues. Use this operation to indicate a relationship between two issues and optionally add a comment to the from (outward) issue. To use this resource the site must have [Issue Linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis resource returns nothing on the creation of an issue link. To obtain the ID of the issue link, use `https://your-domain.atlassian.net/rest/api/3/issue/[linked issue key]?fields=issuelinks`.\n\nIf the link request duplicates a link, the response indicates that the issue link was created. If the request included a comment, the comment is added.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse project* [project permission](https://confluence.atlassian.com/x/yodKLg) for all the projects containing the issues to be linked,\n *  *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) on the project containing the from (outward) issue,\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      operationId: 'linkIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issueLink/:linkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueLinkParams,
    response: { 200: 'IssueLink', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue links'],
      summary: 'Get issue link',
      description:
        'Returns an issue link.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse project* [project permission](https://confluence.atlassian.com/x/yodKLg) for all the projects containing the linked issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, permission to view both of the issues.',
      operationId: 'getIssueLink',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/issueLink/:linkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteIssueLinkParams,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue links'],
      summary: 'Delete issue link',
      description:
        'Deletes an issue link.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  Browse project [project permission](https://confluence.atlassian.com/x/yodKLg) for all the projects containing the issues in the link.\n *  *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one of the projects containing issues in the link.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, permission to view both of the issues.',
      operationId: 'deleteIssueLink',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issueLinkType', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IssueLinkTypes', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue link types'],
      summary: 'Get issue link types',
      description:
        'Returns a list of all issue link types.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project in the site.',
      operationId: 'getIssueLinkTypes',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issueLinkType', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueLinkType',
    response: { 201: 'IssueLinkType', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue link types'],
      summary: 'Create issue link type',
      description:
        "Creates an issue link type. Use this operation to create descriptions of the reasons why issues are linked. The issue link type consists of a name and descriptions for a link's inward and outward relationships.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'createIssueLinkType',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .get('/rest/api/3/issueLinkType/:issueLinkTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueLinkTypeParams,
    response: { 200: 'IssueLinkType', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue link types'],
      summary: 'Get issue link type',
      description:
        'Returns an issue link type.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project in the site.',
      operationId: 'getIssueLinkType',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/issueLinkType/:issueLinkTypeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateIssueLinkTypeParams,
    body: 'IssueLinkType',
    response: { 200: 'IssueLinkType', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue link types'],
      summary: 'Update issue link type',
      description:
        'Updates an issue link type.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateIssueLinkType',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .delete('/rest/api/3/issueLinkType/:issueLinkTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteIssueLinkTypeParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue link types'],
      summary: 'Delete issue link type',
      description:
        'Deletes an issue link type.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteIssueLinkType',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .put('/rest/api/3/issues/archive/export', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ArchivedIssuesFilterRequest',
    response: {
      202: 'ExportArchivedIssuesTaskProgressResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['Issues'],
      summary: 'Export archived issue(s)',
      description:
        "Enables admins to retrieve details of all archived issues. Upon a successful request, the admin who submitted it will receive an email with a link to download a CSV file with the issue details.\n\nNote that this API only exports the values of system fields and archival-specific fields (`ArchivedBy` and `ArchivedDate`). Custom fields aren't supported.\n\n**[Permissions](#permissions) required:** Jira admin or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)\n\n**License required:** Premium or Enterprise\n\n**Signed-in users only:** This API can't be accessed anonymously.\n\n**Rate limiting:** Only a single request can be active at any given time.\n\n  \n",
      operationId: 'exportArchivedIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/issuesecurityschemes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SecuritySchemes', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Get issue security schemes',
      description:
        'Returns all [issue security schemes](https://confluence.atlassian.com/x/J4lKLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueSecuritySchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .post('/rest/api/3/issuesecurityschemes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateIssueSecuritySchemeDetails',
    response: {
      201: 'SecuritySchemeId',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Create issue security scheme',
      description:
        "Creates a security scheme with security scheme levels and levels' members. You can create up to 100 security scheme levels and security scheme levels' members per request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'createIssueSecurityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/issuesecurityschemes/level', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getSecurityLevelsQuery,
    response: {
      200: 'PageBeanSecurityLevel',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Get issue security levels',
      description:
        'Returns a [paginated](#pagination) list of issue security levels.\n\nOnly issue security levels in the context of classic projects are returned.\n\nFiltering using IDs is inclusive: if you specify both security scheme IDs and level IDs, the result will include both specified issue security levels and all issue security levels from the specified schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getSecurityLevels',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/issuesecurityschemes/level/default', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetDefaultLevelsRequest',
    response: {
      204: RestModel.setDefaultLevelsResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Set default issue security levels',
      description:
        'Sets default issue security levels for schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setDefaultLevels',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/issuesecurityschemes/level/member', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getSecurityLevelMembersQuery,
    response: { 200: 'PageBeanSecurityLevelMember', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Get issue security level members',
      description:
        'Returns a [paginated](#pagination) list of issue security level members.\n\nOnly issue security level members in the context of classic projects are returned.\n\nFiltering using parameters is inclusive: if you specify both security scheme IDs and level IDs, the result will include all issue security level members from the specified schemes and levels.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getSecurityLevelMembers',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/issuesecurityschemes/project', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.searchProjectsUsingSecuritySchemesQuery,
    response: {
      200: 'PageBeanIssueSecuritySchemeToProjectMapping',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Get projects using issue security schemes',
      description:
        "Returns a [paginated](#pagination) mapping of projects that are using security schemes. You can provide either one or multiple security scheme IDs or project IDs to filter by. If you don't provide any, this will return a list of all mappings. Only issue security schemes in the context of classic projects are supported. **[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'searchProjectsUsingSecuritySchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/issuesecurityschemes/project', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssociateSecuritySchemeWithProjectDetails',
    response: {
      303: 'TaskProgressBeanObject',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Associate security scheme to project',
      description:
        'Associates an issue security scheme with a project and remaps security levels of issues to the new levels, if provided.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'associateSchemesToProjects',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/issuesecurityschemes/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.searchSecuritySchemesQuery,
    response: {
      200: 'PageBeanSecuritySchemeWithProjects',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Search issue security schemes',
      description:
        'Returns a [paginated](#pagination) list of issue security schemes.  \nIf you specify the project ID parameter, the result will contain issue security schemes and related project IDs you filter by. Use \\{@link IssueSecuritySchemeResource\\#searchProjectsUsingSecuritySchemes(String, String, Set, Set)\\} to obtain all projects related to scheme.\n\nOnly issue security schemes in the context of classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'searchSecuritySchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueSecuritySchemeParams,
    response: { 200: 'SecurityScheme', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Get issue security scheme',
      description:
        'Returns an issue security scheme along with its security levels.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project that uses the requested issue security scheme.',
      operationId: 'getIssueSecurityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .put('/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateIssueSecuritySchemeParams,
    body: 'UpdateIssueSecuritySchemeRequestBean',
    response: {
      204: RestModel.updateIssueSecuritySchemeResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Update issue security scheme',
      description:
        'Updates the issue security scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateIssueSecurityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get(
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/members',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getIssueSecurityLevelMembersParams,
      query: RestModel.getIssueSecurityLevelMembersQuery,
      response: {
        200: 'PageBeanIssueSecurityLevelMember',
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Issue security level'],
        summary: 'Get issue security level members by issue security scheme',
        description:
          'Returns issue security level members.\n\nOnly issue security level members in context of classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'getIssueSecurityLevelMembers',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .delete('/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteSecuritySchemeParams,
    response: {
      204: RestModel.deleteSecuritySchemeResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Delete issue security scheme',
      description:
        'Deletes an issue security scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteSecurityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/level', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addSecurityLevelParams,
    body: 'AddSecuritySchemeLevelsRequestBean',
    response: {
      204: RestModel.addSecurityLevelResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Issue security schemes'],
      summary: 'Add issue security levels',
      description:
        "Adds levels and levels' members to the issue security scheme. You can add up to 100 levels per request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'addSecurityLevel',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put(
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/level/:levelId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.updateSecurityLevelParams,
      body: 'UpdateIssueSecurityLevelDetails',
      response: {
        204: RestModel.updateSecurityLevelResponse204,
        400: 'ErrorCollection',
        401: 'ErrorCollection',
        403: 'ErrorCollection',
        404: 'ErrorCollection',
      },
      detail: {
        tags: ['Issue security schemes'],
        summary: 'Update issue security level',
        description:
          'Updates the issue security level.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'updateSecurityLevel',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/level/:levelId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.removeLevelParams,
      query: RestModel.removeLevelQuery,
      response: {
        303: 'TaskProgressBeanObject',
        400: 'ErrorCollection',
        401: 'ErrorCollection',
        403: 'ErrorCollection',
        404: 'ErrorCollection',
        409: 'ErrorCollection',
      },
      detail: {
        tags: ['Issue security schemes'],
        summary: 'Remove issue security level',
        description:
          'Deletes an issue security level.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'removeLevel',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/level/:levelId/member',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.addSecurityLevelMembersParams,
      body: 'SecuritySchemeMembersRequest',
      response: {
        204: RestModel.addSecurityLevelMembersResponse204,
        400: 'ErrorCollection',
        401: 'ErrorCollection',
        403: 'ErrorCollection',
        404: 'ErrorCollection',
      },
      detail: {
        tags: ['Issue security schemes'],
        summary: 'Add issue security level members',
        description:
          'Adds members to the issue security level. You can add up to 100 members per request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'addSecurityLevelMembers',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/level/:levelId/member/:memberId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.removeMemberFromSecurityLevelParams,
      response: {
        204: RestModel.removeMemberFromSecurityLevelResponse204,
        400: 'ErrorCollection',
        401: 'ErrorCollection',
        403: 'ErrorCollection',
        404: 'ErrorCollection',
      },
      detail: {
        tags: ['Issue security schemes'],
        summary: 'Remove member from issue security level',
        description:
          'Removes an issue security level member from an issue security scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'removeMemberFromSecurityLevel',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get('/rest/api/3/issuetype', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getIssueAllTypesResponse200 },
    detail: {
      tags: ['Issue types'],
      summary: 'Get all issue types for user',
      description:
        'Returns all issue types.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issue types are only returned as follows:\n\n *  if the user has the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), all issue types are returned.\n *  if the user has the *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for one or more projects, the issue types associated with the projects the user has permission to browse are returned.\n *  if the user is anonymous then they will be able to access projects with the *Browse projects* for anonymous users\n *  if the user authentication is incorrect they will fall back to anonymous',
      operationId: 'getIssueAllTypes',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issuetype', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueTypeCreateBean',
    response: {
      201: 'IssueTypeDetails',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Issue types'],
      summary: 'Create issue type',
      description:
        'Creates an issue type.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createIssueType',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .get('/rest/api/3/issuetype/project', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIssueTypesForProjectQuery,
    response: { 200: RestModel.getIssueTypesForProjectResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue types'],
      summary: 'Get issue types for project',
      description:
        'Returns issue types for a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) in the relevant project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueTypesForProject',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issuetype/:issueTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueTypeParams,
    response: { 200: 'IssueTypeDetails', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue types'],
      summary: 'Get issue type',
      description:
        'Returns an issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) in a project the issue type is associated with or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueType',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/issuetype/:issueTypeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateIssueTypeParams,
    body: 'IssueTypeUpdateBean',
    response: {
      200: 'IssueTypeDetails',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Issue types'],
      summary: 'Update issue type',
      description:
        'Updates the issue type.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateIssueType',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .delete('/rest/api/3/issuetype/:issueTypeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteIssueTypeParams,
    query: RestModel.deleteIssueTypeQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      423: t.Void(),
    },
    detail: {
      tags: ['Issue types'],
      summary: 'Delete issue type',
      description:
        'Deletes the issue type. If the issue type is in use, all uses are updated with the alternative issue type (`alternativeIssueTypeId`). A list of alternative issue types are obtained from the [Get alternative issue types](#api-rest-api-3-issuetype-id-alternatives-get) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteIssueType',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .get('/rest/api/3/issuetype/:issueTypeId/alternatives', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAlternativeIssueTypesParams,
    response: { 200: RestModel.getAlternativeIssueTypesResponse200, 404: t.Void() },
    detail: {
      tags: ['Issue types'],
      summary: 'Get alternative issue types',
      description:
        'Returns a list of issue types that can be used to replace the issue type. The alternative issue types are those assigned to the same workflow scheme, field configuration scheme, and screen scheme.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAlternativeIssueTypes',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/issuetype/:issueTypeId/avatar2', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.createIssueTypeAvatarParams,
    query: RestModel.createIssueTypeAvatarQuery,
    response: { 201: 'Avatar', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue types'],
      summary: 'Load issue type avatar',
      description:
        "Loads an avatar for the issue type.\n\nSpecify the avatar's local file location in the body of the request. Also, include the following headers:\n\n *  `X-Atlassian-Token: no-check` To prevent XSRF protection blocking the request, for more information see [Special Headers](#special-request-headers).\n *  `Content-Type: image/image type` Valid image types are JPEG, GIF, or PNG.\n\nFor example:  \n`curl --request POST \\ --user email@example.com:<api_token> \\ --header 'X-Atlassian-Token: no-check' \\ --header 'Content-Type: image/< image_type>' \\ --data-binary \"<@/path/to/file/with/your/avatar>\" \\ --url 'https://your-domain.atlassian.net/rest/api/3/issuetype/{issueTypeId}'This`\n\nThe avatar is cropped to a square. If no crop parameters are specified, the square originates at the top left of the image. The length of the square's sides is set to the smaller of the height or width of the image.\n\nThe cropped image is then used to create avatars of 16x16, 24x24, 32x32, and 48x48 in size.\n\nAfter creating the avatar, use [ Update issue type](#api-rest-api-3-issuetype-id-put) to set it as the issue type's displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'createIssueTypeAvatar',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .get('/rest/api/3/issuetype/:issueTypeId/properties', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueTypePropertyKeysParams,
    response: { 200: 'PropertyKeys', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue type properties'],
      summary: 'Get issue type property keys',
      description:
        'Returns all the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) keys of the issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to get the property keys of any issue type.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) to get the property keys of any issue types associated with the projects the user has permission to browse.',
      operationId: 'getIssueTypePropertyKeys',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueTypePropertyParams,
    response: { 200: 'EntityProperty', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue type properties'],
      summary: 'Get issue type property',
      description:
        'Returns the key and value of the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to get the details of any issue type.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) to get the details of any issue types associated with the projects the user has permission to browse.',
      operationId: 'getIssueTypeProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setIssueTypePropertyParams,
    body: RestModel.setIssueTypePropertyBody,
    response: {
      200: RestModel.setIssueTypePropertyResponse200,
      201: RestModel.setIssueTypePropertyResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue type properties'],
      summary: 'Set issue type property',
      description:
        'Creates or updates the value of the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties). Use this resource to store and update data against an issue type.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setIssueTypeProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .delete('/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteIssueTypePropertyParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue type properties'],
      summary: 'Delete issue type property',
      description:
        'Deletes the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteIssueTypeProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .get('/rest/api/3/issuetypescheme', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllIssueTypeSchemesQuery,
    response: { 200: 'PageBeanIssueTypeScheme', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue type schemes'],
      summary: 'Get all issue type schemes',
      description:
        'Returns a [paginated](#pagination) list of issue type schemes.\n\nOnly issue type schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAllIssueTypeSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/issuetypescheme', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueTypeSchemeDetails',
    response: {
      201: 'IssueTypeSchemeID',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Issue type schemes'],
      summary: 'Create issue type scheme',
      description:
        'Creates an issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createIssueTypeScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/issuetypescheme/mapping', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIssueTypeSchemesMappingQuery,
    response: {
      200: 'PageBeanIssueTypeSchemeMapping',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Issue type schemes'],
      summary: 'Get issue type scheme items',
      description:
        'Returns a [paginated](#pagination) list of issue type scheme items.\n\nOnly issue type scheme items used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueTypeSchemesMapping',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/issuetypescheme/project', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIssueTypeSchemeForProjectsQuery,
    response: {
      200: 'PageBeanIssueTypeSchemeProjects',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Issue type schemes'],
      summary: 'Get issue type schemes for projects',
      description:
        'Returns a [paginated](#pagination) list of issue type schemes and, for each issue type scheme, a list of the projects that use it.\n\nOnly issue type schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueTypeSchemeForProjects',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/issuetypescheme/project', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueTypeSchemeProjectAssociation',
    response: {
      204: RestModel.assignIssueTypeSchemeToProjectResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue type schemes'],
      summary: 'Assign issue type scheme to project',
      description:
        'Assigns an issue type scheme to a project.\n\nIf any issues in the project are assigned issue types not present in the new scheme, the operation will fail. To complete the assignment those issues must be updated to use issue types in the new scheme.\n\nIssue type schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'assignIssueTypeSchemeToProject',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/issuetypescheme/:issueTypeSchemeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateIssueTypeSchemeParams,
    body: 'IssueTypeSchemeUpdateDetails',
    response: {
      204: RestModel.updateIssueTypeSchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue type schemes'],
      summary: 'Update issue type scheme',
      description:
        'Updates an issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateIssueTypeScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/issuetypescheme/:issueTypeSchemeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteIssueTypeSchemeParams,
    response: {
      204: RestModel.deleteIssueTypeSchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue type schemes'],
      summary: 'Delete issue type scheme',
      description:
        'Deletes an issue type scheme.\n\nOnly issue type schemes used in classic projects can be deleted. Only issue type schemes not associated with a project can be deleted\n\nA validation error will be returned if the specified scheme is associated with one or more projects. Use [Get issue type scheme API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-schemes/#api-rest-api-3-issuetypescheme-get) (with the projects expand, and id query parameter) to get a list of projects. Then, use [Assign issue type scheme to project API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-schemes/#api-rest-api-3-issuetypescheme-project-put) to associate all projects to another scheme before deleting.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteIssueTypeScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addIssueTypesToIssueTypeSchemeParams,
    body: 'IssueTypeIds',
    response: {
      204: RestModel.addIssueTypesToIssueTypeSchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue type schemes'],
      summary: 'Add issue types to issue type scheme',
      description:
        'Adds issue types to an issue type scheme.\n\nThe added issue types are appended to the issue types list.\n\nIf any of the issue types exist in the issue type scheme, the operation fails and no issue types are added.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'addIssueTypesToIssueTypeScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.reorderIssueTypesInIssueTypeSchemeParams,
    body: 'OrderOfIssueTypes',
    response: {
      204: RestModel.reorderIssueTypesInIssueTypeSchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue type schemes'],
      summary: 'Change order of issue types',
      description:
        'Changes the order of issue types in an issue type scheme.\n\nThe request body parameters must meet the following requirements:\n\n *  all of the issue types must belong to the issue type scheme.\n *  either `after` or `position` must be provided.\n *  the issue type in `after` must not be in the issue type list.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'reorderIssueTypesInIssueTypeScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/:issueTypeId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.removeIssueTypeFromIssueTypeSchemeParams,
      response: {
        204: RestModel.removeIssueTypeFromIssueTypeSchemeResponse204,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Issue type schemes'],
        summary: 'Remove issue type from issue type scheme',
        description:
          'Removes an issue type from an issue type scheme.\n\nThis operation cannot remove:\n\n *  any issue type used by issues.\n *  any issue types from the default issue type scheme.\n *  the last standard issue type from an issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'removeIssueTypeFromIssueTypeScheme',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get('/rest/api/3/issuetypescreenscheme', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIssueTypeScreenSchemesQuery,
    response: { 200: 'PageBeanIssueTypeScreenScheme', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue type screen schemes'],
      summary: 'Get issue type screen schemes',
      description:
        'Returns a [paginated](#pagination) list of issue type screen schemes.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueTypeScreenSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/issuetypescreenscheme', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueTypeScreenSchemeDetails',
    response: {
      201: 'IssueTypeScreenSchemeId',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Issue type screen schemes'],
      summary: 'Create issue type screen scheme',
      description:
        'Creates an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createIssueTypeScreenScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/issuetypescreenscheme/mapping', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIssueTypeScreenSchemeMappingsQuery,
    response: {
      200: 'PageBeanIssueTypeScreenSchemeItem',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Issue type screen schemes'],
      summary: 'Get issue type screen scheme items',
      description:
        'Returns a [paginated](#pagination) list of issue type screen scheme items.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueTypeScreenSchemeMappings',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/issuetypescreenscheme/project', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIssueTypeScreenSchemeProjectAssociationsQuery,
    response: {
      200: 'PageBeanIssueTypeScreenSchemesProjects',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Issue type screen schemes'],
      summary: 'Get issue type screen schemes for projects',
      description:
        'Returns a [paginated](#pagination) list of issue type screen schemes and, for each issue type screen scheme, a list of the projects that use it.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueTypeScreenSchemeProjectAssociations',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/issuetypescreenscheme/project', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssueTypeScreenSchemeProjectAssociation',
    response: {
      204: RestModel.assignIssueTypeScreenSchemeToProjectResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue type screen schemes'],
      summary: 'Assign issue type screen scheme to project',
      description:
        'Assigns an issue type screen scheme to a project.\n\nIssue type screen schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'assignIssueTypeScreenSchemeToProject',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateIssueTypeScreenSchemeParams,
    body: 'IssueTypeScreenSchemeUpdateDetails',
    response: {
      204: RestModel.updateIssueTypeScreenSchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue type screen schemes'],
      summary: 'Update issue type screen scheme',
      description:
        'Updates an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateIssueTypeScreenScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteIssueTypeScreenSchemeParams,
    response: {
      204: RestModel.deleteIssueTypeScreenSchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Issue type screen schemes'],
      summary: 'Delete issue type screen scheme',
      description:
        'Deletes an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteIssueTypeScreenScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.appendMappingsForIssueTypeScreenSchemeParams,
      body: 'IssueTypeScreenSchemeMappingDetails',
      response: {
        204: RestModel.appendMappingsForIssueTypeScreenSchemeResponse204,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['Issue type screen schemes'],
        summary: 'Append mappings to issue type screen scheme',
        description:
          'Appends issue type to screen scheme mappings to an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'appendMappingsForIssueTypeScreenScheme',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/default',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.updateDefaultScreenSchemeParams,
      body: 'UpdateDefaultScreenScheme',
      response: {
        204: RestModel.updateDefaultScreenSchemeResponse204,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Issue type screen schemes'],
        summary: 'Update issue type screen scheme default screen scheme',
        description:
          'Updates the default screen scheme of an issue type screen scheme. The default screen scheme is used for all unmapped issue types.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'updateDefaultScreenScheme',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .post(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/remove',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.removeMappingsFromIssueTypeScreenSchemeParams,
      body: 'IssueTypeIds',
      response: {
        204: RestModel.removeMappingsFromIssueTypeScreenSchemeResponse204,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Issue type screen schemes'],
        summary: 'Remove mappings from issue type screen scheme',
        description:
          'Removes issue type to screen scheme mappings from an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'removeMappingsFromIssueTypeScreenScheme',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/project',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getProjectsForIssueTypeScreenSchemeParams,
      query: RestModel.getProjectsForIssueTypeScreenSchemeQuery,
      response: { 200: 'PageBeanProjectDetails', 400: t.Void(), 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Issue type screen schemes'],
        summary: 'Get issue type screen scheme projects',
        description:
          'Returns a [paginated](#pagination) list of projects associated with an issue type screen scheme.\n\nOnly company-managed projects associated with an issue type screen scheme are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'getProjectsForIssueTypeScreenScheme',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get('/rest/api/3/jql/autocompletedata', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JQLReferenceData', 401: t.Void() },
    detail: {
      tags: ['JQL'],
      summary: 'Get field reference data (GET)',
      description:
        'Returns reference data for JQL searches. This is a downloadable version of the documentation provided in [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ) and [Advanced searching - functions reference](https://confluence.atlassian.com/x/hgORLQ), along with a list of JQL-reserved words. Use this information to assist with the programmatic creation of JQL queries or the validation of queries built in a custom query builder.\n\nTo filter visible field details by project or collapse non-unique fields by field type then [Get field reference data (POST)](#api-rest-api-3-jql-autocompletedata-post) can be used.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAutoComplete',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/jql/autocompletedata', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchAutoCompleteFilter',
    response: { 200: 'JQLReferenceData', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['JQL'],
      summary: 'Get field reference data (POST)',
      description:
        'Returns reference data for JQL searches. This is a downloadable version of the documentation provided in [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ) and [Advanced searching - functions reference](https://confluence.atlassian.com/x/hgORLQ), along with a list of JQL-reserved words. Use this information to assist with the programmatic creation of JQL queries or the validation of queries built in a custom query builder.\n\nThis operation can filter the custom fields returned by project. Invalid project IDs in `projectIds` are ignored. System fields are always returned.\n\nIt can also return the collapsed field for custom fields. Collapsed fields enable searches to be performed across all fields with the same name and of the same field type. For example, the collapsed field `Component - Component[Dropdown]` enables dropdown fields `Component - cf[10061]` and `Component - cf[10062]` to be searched simultaneously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAutoCompletePost',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/jql/autocompletedata/suggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getFieldAutoCompleteForQueryStringQuery,
    response: { 200: 'AutoCompleteSuggestions', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['JQL'],
      summary: 'Get field auto complete suggestions',
      description:
        'Returns the JQL search auto complete suggestions for a field.\n\nSuggestions can be obtained by providing:\n\n *  `fieldName` to get a list of all values for the field.\n *  `fieldName` and `fieldValue` to get a list of values containing the text in `fieldValue`.\n *  `fieldName` and `predicateName` to get a list of all predicate values for the field.\n *  `fieldName`, `predicateName`, and `predicateValue` to get a list of predicate values containing the text in `predicateValue`.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getFieldAutoCompleteForQueryString',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/jql/function/computation', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getPrecomputationsQuery,
    response: {
      200: 'PageBean2JqlFunctionPrecomputationBean',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['JQL functions (apps)'],
      summary: 'Get precomputations (apps)',
      description:
        "Returns the list of a function's precomputations along with information about when they were created, updated, and last used. Each precomputation has a `value` \\- the JQL fragment to replace the custom function clause with.\n\n**[Permissions](#permissions) required:** This API is only accessible to apps and apps can only inspect their own functions.\n\nThe new `read:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'getPrecomputations',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .post('/rest/api/3/jql/function/computation', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.updatePrecomputationsQuery,
    body: 'JqlFunctionPrecomputationUpdateRequestBean',
    response: {
      200: 'JqlFunctionPrecomputationUpdateResponse',
      204: RestModel.updatePrecomputationsResponse204,
      400: 'JqlFunctionPrecomputationUpdateErrorResponse',
      403: 'JqlFunctionPrecomputationUpdateErrorResponse',
      404: 'JqlFunctionPrecomputationUpdateErrorResponse',
    },
    detail: {
      tags: ['JQL functions (apps)'],
      summary: 'Update precomputations (apps)',
      description:
        "Update the precomputation value of a function created by a Forge/Connect app.\n\n**[Permissions](#permissions) required:** An API for apps to update their own precomputations.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'updatePrecomputations',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .post('/rest/api/3/jql/function/computation/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.getPrecomputationsByIDQuery,
    body: 'JqlFunctionPrecomputationGetByIdRequest',
    response: {
      200: 'JqlFunctionPrecomputationGetByIdResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['JQL functions (apps)'],
      summary: 'Get precomputations by ID (apps)',
      description:
        "Returns function precomputations by IDs, along with information about when they were created, updated, and last used. Each precomputation has a `value` \\- the JQL fragment to replace the custom function clause with.\n\n**[Permissions](#permissions) required:** This API is only accessible to apps and apps can only inspect their own functions.\n\nThe new `read:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'getPrecomputationsByID',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .post('/rest/api/3/jql/match', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IssuesAndJQLQueries',
    response: { 200: 'IssueMatches', 400: t.Void() },
    detail: {
      tags: ['Issue search'],
      summary: 'Check issues against JQL',
      description:
        'Checks whether one or more issues would be returned by one or more JQL queries. Up to 10 JQL queries can be specified and up to 50 issue IDs included in the request.\n\n**[Permissions](#permissions) required:** None, however, issues are only matched against JQL queries where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'matchIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/jql/parse', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.parseJqlQueriesQuery,
    body: 'JqlQueriesToParse',
    response: { 200: 'ParsedJqlQueries', 400: 'ErrorCollection', 401: t.Void() },
    detail: {
      tags: ['JQL'],
      summary: 'Parse JQL query',
      description:
        'Parses and validates JQL queries.\n\nValidation is performed in context of the current user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'parseJqlQueries',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/jql/pdcleaner', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JQLPersonalDataMigrationRequest',
    response: {
      200: 'ConvertedJQLQueries',
      400: RestModel.migrateQueriesResponse400,
      401: RestModel.migrateQueriesResponse401,
    },
    detail: {
      tags: ['JQL'],
      summary: 'Convert user identifiers to account IDs in JQL queries',
      description:
        'Converts one or more JQL queries with user identifiers (username or user key) to equivalent JQL queries with account IDs.\n\nYou may wish to use this operation if your system stores JQL queries and you want to make them GDPR-compliant. For more information about GDPR-related changes, see the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/).\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'migrateQueries',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .post('/rest/api/3/jql/sanitize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JqlQueriesToSanitize',
    response: {
      200: 'SanitizedJqlQueries',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['JQL'],
      summary: 'Sanitize JQL queries',
      description:
        "Sanitizes one or more JQL queries by converting readable details into IDs where a user doesn't have permission to view the entity.\n\nFor example, if the query contains the clause *project = 'Secret project'*, and a user does not have browse permission for the project \"Secret project\", the sanitized query replaces the clause with *project = 12345\"* (where 12345 is the ID of the project). If a user has the required permission, the clause is not sanitized. If the account ID is null, sanitizing is performed for an anonymous user.\n\nNote that sanitization doesn't make the queries GDPR-compliant, because it doesn't remove user identifiers (username or user key). If you need to make queries GDPR-compliant, use [Convert user identifiers to account IDs in JQL queries](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-jql/#api-rest-api-3-jql-sanitize-post).\n\nBefore sanitization each JQL query is parsed. The queries are returned in the same order that they were passed.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'sanitiseJqlQueries',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/label', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllLabelsQuery,
    response: { 200: 'PageBeanString' },
    detail: {
      tags: ['Labels'],
      summary: 'Get all labels',
      description: 'Returns a [paginated](#pagination) list of labels.',
      operationId: 'getAllLabels',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/license/approximateLicenseCount', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LicenseMetric', 401: 'ErrorCollections', 403: 'ErrorCollections' },
    detail: {
      tags: ['License metrics'],
      summary: 'Get approximate license count',
      description:
        'Returns the approximate number of user accounts across all Jira licenses. Note that this information is cached with a 7-day lifecycle and could be stale at the time of call.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getApproximateLicenseCount',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/license/approximateLicenseCount/product/:applicationKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getApproximateApplicationLicenseCountParams,
    response: { 200: 'LicenseMetric', 401: 'ErrorCollection', 403: 'ErrorCollection' },
    detail: {
      tags: ['License metrics'],
      summary: 'Get approximate application license count',
      description:
        'Returns the total approximate number of user accounts for a single Jira license. Note that this information is cached with a 7-day lifecycle and could be stale at the time of call.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getApproximateApplicationLicenseCount',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/mypermissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getMyPermissionsQuery,
    response: {
      200: 'Permissions',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Permissions'],
      summary: 'Get my permissions',
      description:
        "Returns a list of permissions indicating which permissions the user has. Details of the user's permissions can be obtained in a global, project, issue or comment context.\n\nThe user is reported as having a project permission:\n\n *  in the global context, if the user has the project permission in any project.\n *  for a project, where the project permission is determined using issue data, if the user meets the permission's criteria for any issue in the project. Otherwise, if the user has the project permission in the project.\n *  for an issue, where a project permission is determined using issue data, if the user has the permission in the issue. Otherwise, if the user has the project permission in the project containing the issue.\n *  for a comment, where the user has both the permission to browse the comment and the project permission for the comment's parent issue. Only the BROWSE\\_PROJECTS permission is supported. If a `commentId` is provided whose `permissions` does not equal BROWSE\\_PROJECTS, a 400 error will be returned.\n\nThis means that users may be shown as having an issue permission (such as EDIT\\_ISSUES) in the global context or a project context but may not have the permission for any or all issues. For example, if Reporters have the EDIT\\_ISSUES permission a user would be shown as having this permission in the global context or the context of a project, because any user can be a reporter. However, if they are not the user who reported the issue queried they would not have EDIT\\_ISSUES permission for that issue.\n\nFor [Jira Service Management project permissions](https://support.atlassian.com/jira-cloud-administration/docs/customize-jira-service-management-permissions/), this will be evaluated similarly to a user in the customer portal. For example, if the BROWSE\\_PROJECTS permission is granted to Service Project Customer - Portal Access, any users with access to the customer portal will have the BROWSE\\_PROJECTS permission.\n\nGlobal permissions are unaffected by context.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
      operationId: 'getMyPermissions',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/mypreferences', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getPreferenceQuery,
    response: { 200: RestModel.getPreferenceResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Myself'],
      summary: 'Get preference',
      description:
        'Returns the value of a preference of the current user.\n\nNote that these keys are deprecated:\n\n *  *jira.user.locale* The locale of the user. By default this is not set and the user takes the locale of the instance.\n *  *jira.user.timezone* The time zone of the user. By default this is not set and the user takes the timezone of the instance.\n\nThese system preferences keys will be deprecated by 15/07/2024. You can still retrieve these keys, but it will not have any impact on Notification behaviour.\n\n *  *user.notifications.watcher* Whether the user gets notified when they are watcher.\n *  *user.notifications.assignee* Whether the user gets notified when they are assignee.\n *  *user.notifications.reporter* Whether the user gets notified when they are reporter.\n *  *user.notifications.mentions* Whether the user gets notified when they are mentions.\n\nUse [ Update a user profile](https://developer.atlassian.com/cloud/admin/user-management/rest/#api-users-account-id-manage-profile-patch) from the user management REST API to manage timezone and locale instead.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getPreference',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/mypreferences', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.setPreferenceQuery,
    body: RestModel.setPreferenceBody,
    response: { 204: RestModel.setPreferenceResponse204, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Myself'],
      summary: 'Set preference',
      description:
        "Creates a preference for the user or updates a preference's value by sending a plain text string. For example, `false`. An arbitrary preference can be created with the value containing up to 255 characters. In addition, the following keys define system preferences that can be set or created:\n\n *  *user.notifications.mimetype* The mime type used in notifications sent to the user. Defaults to `html`.\n *  *user.default.share.private* Whether new [ filters](https://confluence.atlassian.com/x/eQiiLQ) are set to private. Defaults to `true`.\n *  *user.keyboard.shortcuts.disabled* Whether keyboard shortcuts are disabled. Defaults to `false`.\n *  *user.autowatch.disabled* Whether the user automatically watches issues they create or add a comment to. By default, not set: the user takes the instance autowatch setting.\n *  *user.notifiy.own.changes* Whether the user gets notified of their own changes.\n\nNote that these keys are deprecated:\n\n *  *jira.user.locale* The locale of the user. By default, not set. The user takes the instance locale.\n *  *jira.user.timezone* The time zone of the user. By default, not set. The user takes the instance timezone.\n\nThese system preferences keys will be deprecated by 15/07/2024. You can still use these keys to create arbitrary preferences, but it will not have any impact on Notification behaviour.\n\n *  *user.notifications.watcher* Whether the user gets notified when they are watcher.\n *  *user.notifications.assignee* Whether the user gets notified when they are assignee.\n *  *user.notifications.reporter* Whether the user gets notified when they are reporter.\n *  *user.notifications.mentions* Whether the user gets notified when they are mentions.\n\nUse [ Update a user profile](https://developer.atlassian.com/cloud/admin/user-management/rest/#api-users-account-id-manage-profile-patch) from the user management REST API to manage timezone and locale instead.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
      operationId: 'setPreference',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/mypreferences', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.removePreferenceQuery,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Myself'],
      summary: 'Delete preference',
      description:
        'Deletes a preference of the user, which restores the default value of system defined settings.\n\nNote that these keys are deprecated:\n\n *  *jira.user.locale* The locale of the user. By default, not set. The user takes the instance locale.\n *  *jira.user.timezone* The time zone of the user. By default, not set. The user takes the instance timezone.\n\nUse [ Update a user profile](https://developer.atlassian.com/cloud/admin/user-management/rest/#api-users-account-id-manage-profile-patch) from the user management REST API to manage timezone and locale instead.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'removePreference',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/mypreferences/locale', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Locale', 401: t.Void() },
    detail: {
      tags: ['Myself'],
      summary: 'Get locale',
      description:
        "Returns the locale for the user.\n\nIf the user has no language preference set (which is the default setting) or this resource is accessed anonymous, the browser locale detected by Jira is returned. Jira detects the browser locale using the *Accept-Language* header in the request. However, if this doesn't match a locale available Jira, the site default locale is returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
      operationId: 'getLocale',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .put('/rest/api/3/mypreferences/locale', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Locale',
    response: { 204: RestModel.setLocaleResponse204, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Myself'],
      summary: 'Set locale',
      description:
        'Deprecated, use [ Update a user profile](https://developer.atlassian.com/cloud/admin/user-management/rest/#api-users-account-id-manage-profile-patch) from the user management REST API instead.\n\nSets the locale of the user. The locale must be one supported by the instance of Jira.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'setLocale',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/rest/api/3/myself', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getCurrentUserQuery,
    response: { 200: 'User', 401: t.Void() },
    detail: {
      tags: ['Myself'],
      summary: 'Get current user',
      description:
        'Returns details for the current user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getCurrentUser',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .get('/rest/api/3/notificationscheme', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getNotificationSchemesQuery,
    response: { 200: 'PageBeanNotificationScheme', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Issue notification schemes'],
      summary: 'Get notification schemes paginated',
      description:
        'Returns a [paginated](#pagination) list of [notification schemes](https://confluence.atlassian.com/x/8YdKLg) ordered by the display name.\n\n*Note that you should allow for events without recipients to appear in responses.*\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, the user must have permission to administer at least one project associated with a notification scheme for it to be returned.',
      operationId: 'getNotificationSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/notificationscheme', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateNotificationSchemeDetails',
    response: {
      201: 'NotificationSchemeId',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue notification schemes'],
      summary: 'Create notification scheme',
      description:
        'Creates a notification scheme with notifications. You can create up to 1000 notifications per request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createNotificationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/notificationscheme/project', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getNotificationSchemeToProjectMappingsQuery,
    response: {
      200: 'PageBeanNotificationSchemeAndProjectMappingJsonBean',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue notification schemes'],
      summary: 'Get projects using notification schemes paginated',
      description:
        "Returns a [paginated](#pagination) mapping of project that have notification scheme assigned. You can provide either one or multiple notification scheme IDs or project IDs to filter by. If you don't provide any, this will return a list of all mappings. Note that only company-managed (classic) projects are supported. This is because team-managed projects don't have a concept of a default notification scheme. The mappings are ordered by projectId.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
      operationId: 'getNotificationSchemeToProjectMappings',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/notificationscheme/:notificationSchemeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getNotificationSchemeParams,
    query: RestModel.getNotificationSchemeQuery,
    response: { 200: 'NotificationScheme', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue notification schemes'],
      summary: 'Get notification scheme',
      description:
        'Returns a [notification scheme](https://confluence.atlassian.com/x/8YdKLg), including the list of events and the recipients who will receive notifications for those events.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, the user must have permission to administer at least one project associated with the notification scheme.',
      operationId: 'getNotificationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/notificationscheme/:notificationSchemeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateNotificationSchemeParams,
    body: 'UpdateNotificationSchemeDetails',
    response: {
      204: RestModel.updateNotificationSchemeResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue notification schemes'],
      summary: 'Update notification scheme',
      description:
        'Updates a notification scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateNotificationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put(
    '/rest/api/3/notificationscheme/:notificationSchemeId/notification',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.addNotificationsParams,
      body: 'AddNotificationsDetails',
      response: {
        204: RestModel.addNotificationsResponse204,
        400: 'ErrorCollection',
        401: 'ErrorCollection',
        403: 'ErrorCollection',
        404: 'ErrorCollection',
      },
      detail: {
        tags: ['Issue notification schemes'],
        summary: 'Add notifications to notification scheme',
        description:
          'Adds notifications to a notification scheme. You can add up to 1000 notifications per request.\n\n*Deprecated: The notification type `EmailAddress` is no longer supported in Cloud. Refer to the [changelog](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-1031) for more details.*\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'addNotifications',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .delete('/rest/api/3/notificationscheme/:notificationSchemeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteNotificationSchemeParams,
    response: {
      204: RestModel.deleteNotificationSchemeResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue notification schemes'],
      summary: 'Delete notification scheme',
      description:
        'Deletes a notification scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteNotificationScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId/notification/:notificationId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.removeNotificationFromNotificationSchemeParams,
      response: {
        204: RestModel.removeNotificationFromNotificationSchemeResponse204,
        400: 'ErrorCollection',
        401: 'ErrorCollection',
        403: 'ErrorCollection',
        404: 'ErrorCollection',
      },
      detail: {
        tags: ['Issue notification schemes'],
        summary: 'Remove notification from notification scheme',
        description:
          'Removes a notification from a notification scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'removeNotificationFromNotificationScheme',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get('/rest/api/3/permissions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Permissions', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Permissions'],
      summary: 'Get all permissions',
      description:
        'Returns all permissions, including:\n\n *  global permissions.\n *  project permissions.\n *  global permissions added by plugins.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAllPermissions',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .post('/rest/api/3/permissions/check', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkPermissionsRequestBean',
    response: { 200: 'BulkPermissionGrants', 400: 'ErrorCollection', 403: 'ErrorCollection' },
    detail: {
      tags: ['Permissions'],
      summary: 'Get bulk permissions',
      description:
        "Returns:\n\n *  for a list of global permissions, the global permissions granted to a user.\n *  for a list of project permissions and lists of projects and issues, for each project permission a list of the projects and issues a user can access or manipulate.\n\nIf no account ID is provided, the operation returns details for the logged in user.\n\nNote that:\n\n *  Invalid project and issue IDs are ignored.\n *  A maximum of 1000 projects and 1000 issues can be checked.\n *  Null values in `globalPermissions`, `projectPermissions`, `projectPermissions.projects`, and `projectPermissions.issues` are ignored.\n *  Empty strings in `projectPermissions.permissions` are ignored.\n\n**Deprecation notice:** The required OAuth 2.0 scopes will be updated on June 15, 2024.\n\n *  **Classic**: `read:jira-work`\n *  **Granular**: `read:permission:jira`\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to check the permissions for other users, otherwise none. However, Connect apps can make a call from the app server to the product to obtain permission details for any user, without admin permission. This Connect app ability doesn't apply to calls made using AP.request() in a browser.",
      operationId: 'getBulkPermissions',
      security: [{ basicAuth: [] }, { OAuth2: [] }, {}],
    },
  })
  .post('/rest/api/3/permissions/project', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PermissionsKeysBean',
    response: { 200: 'PermittedProjects', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Permissions'],
      summary: 'Get permitted projects',
      description:
        'Returns all the projects where the user is granted a list of project permissions.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getPermittedProjects',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/permissionscheme', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllPermissionSchemesQuery,
    response: { 200: 'PermissionSchemes', 401: t.Void() },
    detail: {
      tags: ['Permission schemes'],
      summary: 'Get all permission schemes',
      description:
        'Returns all permission schemes.\n\n### About permission schemes and grants ###\n\nA permission scheme is a collection of permission grants. A permission grant consists of a `holder` and a `permission`.\n\n#### Holder object ####\n\nThe `holder` object contains information about the user or group being granted the permission. For example, the *Administer projects* permission is granted to a group named *Teams in space administrators*. In this case, the type is `"type": "group"`, and the parameter is the group name, `"parameter": "Teams in space administrators"` and the value is group ID, `"value": "ca85fac0-d974-40ca-a615-7af99c48d24f"`.\n\nThe `holder` object is defined by the following properties:\n\n *  `type` Identifies the user or group (see the list of types below).\n *  `parameter` As a group\'s name can change, use of `value` is recommended. The value of this property depends on the `type`. For example, if the `type` is a group, then you need to specify the group name.\n *  `value` The value of this property depends on the `type`. If the `type` is a group, then you need to specify the group ID. For other `type` it has the same value as `parameter`\n\nThe following `types` are available. The expected values for `parameter` and `value` are given in parentheses (some types may not have a `parameter` or `value`):\n\n *  `anyone` Grant for anonymous users.\n *  `applicationRole` Grant for users with access to the specified application (application name, application name). See [Update product access settings](https://confluence.atlassian.com/x/3YxjL) for more information.\n *  `assignee` Grant for the user currently assigned to an issue.\n *  `group` Grant for the specified group (`parameter` : group name, `value` : group ID).\n *  `groupCustomField` Grant for a user in the group selected in the specified custom field (`parameter` : custom field ID, `value` : custom field ID).\n *  `projectLead` Grant for a project lead.\n *  `projectRole` Grant for the specified project role (`parameter` :project role ID, `value` : project role ID).\n *  `reporter` Grant for the user who reported the issue.\n *  `sd.customer.portal.only` Jira Service Desk only. Grants customers permission to access the customer portal but not Jira. See [Customizing Jira Service Desk permissions](https://confluence.atlassian.com/x/24dKLg) for more information.\n *  `user` Grant for the specified user (`parameter` : user ID - historically this was the userkey but that is deprecated and the account ID should be used, `value` : user ID).\n *  `userCustomField` Grant for a user selected in the specified custom field (`parameter` : custom field ID, `value` : custom field ID).\n\n#### Built-in permissions ####\n\nThe [built-in Jira permissions](https://confluence.atlassian.com/x/yodKLg) are listed below. Apps can also define custom permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information.\n\n**Administration permissions**\n\n *  `ADMINISTER_PROJECTS`\n *  `EDIT_WORKFLOW`\n *  `EDIT_ISSUE_LAYOUT`\n\n**Project permissions**\n\n *  `BROWSE_PROJECTS`\n *  `MANAGE_SPRINTS_PERMISSION` (Jira Software only)\n *  `SERVICEDESK_AGENT` (Jira Service Desk only)\n *  `VIEW_DEV_TOOLS` (Jira Software only)\n *  `VIEW_READONLY_WORKFLOW`\n\n**Issue permissions**\n\n *  `ASSIGNABLE_USER`\n *  `ASSIGN_ISSUES`\n *  `CLOSE_ISSUES`\n *  `CREATE_ISSUES`\n *  `DELETE_ISSUES`\n *  `EDIT_ISSUES`\n *  `LINK_ISSUES`\n *  `MODIFY_REPORTER`\n *  `MOVE_ISSUES`\n *  `RESOLVE_ISSUES`\n *  `SCHEDULE_ISSUES`\n *  `SET_ISSUE_SECURITY`\n *  `TRANSITION_ISSUES`\n\n**Voters and watchers permissions**\n\n *  `MANAGE_WATCHERS`\n *  `VIEW_VOTERS_AND_WATCHERS`\n\n**Comments permissions**\n\n *  `ADD_COMMENTS`\n *  `DELETE_ALL_COMMENTS`\n *  `DELETE_OWN_COMMENTS`\n *  `EDIT_ALL_COMMENTS`\n *  `EDIT_OWN_COMMENTS`\n\n**Attachments permissions**\n\n *  `CREATE_ATTACHMENTS`\n *  `DELETE_ALL_ATTACHMENTS`\n *  `DELETE_OWN_ATTACHMENTS`\n\n**Time tracking permissions**\n\n *  `DELETE_ALL_WORKLOGS`\n *  `DELETE_OWN_WORKLOGS`\n *  `EDIT_ALL_WORKLOGS`\n *  `EDIT_OWN_WORKLOGS`\n *  `WORK_ON_ISSUES`\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getAllPermissionSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/permissionscheme', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.createPermissionSchemeQuery,
    body: 'PermissionScheme',
    response: {
      201: 'PermissionScheme',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Permission schemes'],
      summary: 'Create permission scheme',
      description:
        'Creates a new permission scheme. You can create a permission scheme with or without defining a set of permission grants.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createPermissionScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/permissionscheme/:schemeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getPermissionSchemeParams,
    query: RestModel.getPermissionSchemeQuery,
    response: { 200: 'PermissionScheme', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Permission schemes'],
      summary: 'Get permission scheme',
      description:
        'Returns a permission scheme.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getPermissionScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .put('/rest/api/3/permissionscheme/:schemeId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updatePermissionSchemeParams,
    query: RestModel.updatePermissionSchemeQuery,
    body: 'PermissionScheme',
    response: {
      200: 'PermissionScheme',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Permission schemes'],
      summary: 'Update permission scheme',
      description:
        'Updates a permission scheme. Below are some important things to note when using this resource:\n\n *  If a permissions list is present in the request, then it is set in the permission scheme, overwriting *all existing* grants.\n *  If you want to update only the name and description, then do not send a permissions list in the request.\n *  Sending an empty list will remove all permission grants from the permission scheme.\n\nIf you want to add or delete a permission grant instead of updating the whole list, see [Create permission grant](#api-rest-api-3-permissionscheme-schemeId-permission-post) or [Delete permission scheme entity](#api-rest-api-3-permissionscheme-schemeId-permission-permissionId-delete).\n\nSee [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updatePermissionScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/permissionscheme/:schemeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deletePermissionSchemeParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Permission schemes'],
      summary: 'Delete permission scheme',
      description:
        'Deletes a permission scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deletePermissionScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/permissionscheme/:schemeId/permission', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getPermissionSchemeGrantsParams,
    query: RestModel.getPermissionSchemeGrantsQuery,
    response: { 200: 'PermissionGrants', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Permission schemes'],
      summary: 'Get permission scheme grants',
      description:
        'Returns all permission grants for a permission scheme.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getPermissionSchemeGrants',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/permissionscheme/:schemeId/permission', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.createPermissionGrantParams,
    query: RestModel.createPermissionGrantQuery,
    body: 'PermissionGrant',
    response: {
      201: 'PermissionGrant',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Permission schemes'],
      summary: 'Create permission grant',
      description:
        'Creates a permission grant in a permission scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createPermissionGrant',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getPermissionSchemeGrantParams,
      query: RestModel.getPermissionSchemeGrantQuery,
      response: { 200: 'PermissionGrant', 401: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Permission schemes'],
        summary: 'Get permission scheme grant',
        description:
          'Returns a permission grant.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
        operationId: 'getPermissionSchemeGrant',
        security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
      },
    },
  )
  .delete('/rest/api/3/permissionscheme/:schemeId/permission/:permissionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deletePermissionSchemeEntityParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Permission schemes'],
      summary: 'Delete permission scheme grant',
      description:
        'Deletes a permission grant from a permission scheme. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deletePermissionSchemeEntity',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/plans/plan', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getPlansQuery,
    response: {
      200: 'PageWithCursorGetPlanResponseForPage',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Plans'],
      summary: 'Get plans paginated',
      description:
        'Returns a [paginated](#pagination) list of plans.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getPlans',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/plans/plan', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.createPlanQuery,
    body: 'CreatePlanRequest',
    response: {
      201: RestModel.createPlanResponse201,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Plans'],
      summary: 'Create plan',
      description:
        'Creates a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createPlan',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/plans/plan/:planId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getPlanParams,
    query: RestModel.getPlanQuery,
    response: {
      200: 'GetPlanResponse',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Plans'],
      summary: 'Get plan',
      description:
        'Returns a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getPlan',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .put('/rest/api/3/plans/plan/:planId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.updatePlanParams,
    query: RestModel.updatePlanQuery,
    response: {
      204: RestModel.updatePlanResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Plans'],
      summary: 'Update plan',
      description:
        'Updates any of the following details of a plan using [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902).\n\n *  name\n *  leadAccountId\n *  scheduling\n    \n     *  estimation with StoryPoints, Days or Hours as possible values\n     *  startDate\n        \n         *  type with DueDate, TargetStartDate, TargetEndDate or DateCustomField as possible values\n         *  dateCustomFieldId\n     *  endDate\n        \n         *  type with DueDate, TargetStartDate, TargetEndDate or DateCustomField as possible values\n         *  dateCustomFieldId\n     *  inferredDates with None, SprintDates or ReleaseDates as possible values\n     *  dependencies with Sequential or Concurrent as possible values\n *  issueSources\n    \n     *  type with Board, Project or Filter as possible values\n     *  value\n *  exclusionRules\n    \n     *  numberOfDaysToShowCompletedIssues\n     *  issueIds\n     *  workStatusIds\n     *  workStatusCategoryIds\n     *  issueTypeIds\n     *  releaseIds\n *  crossProjectReleases\n    \n     *  name\n     *  releaseIds\n *  customFields\n    \n     *  customFieldId\n     *  filter\n *  permissions\n    \n     *  type with View or Edit as possible values\n     *  holder\n        \n         *  type with Group or AccountId as possible values\n         *  value\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\n*Note that "add" operations do not respect array indexes in target locations. Call the "Get plan" endpoint to find out the order of array elements.*',
      operationId: 'updatePlan',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .put('/rest/api/3/plans/plan/:planId/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.archivePlanParams,
    response: {
      204: RestModel.archivePlanResponse204,
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Plans'],
      summary: 'Archive plan',
      description:
        'Archives a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'archivePlan',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .post('/rest/api/3/plans/plan/:planId/duplicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.duplicatePlanParams,
    body: 'DuplicatePlanRequest',
    response: {
      201: RestModel.duplicatePlanResponse201,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Plans'],
      summary: 'Duplicate plan',
      description:
        'Duplicates a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'duplicatePlan',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/plans/plan/:planId/team', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getTeamsParams,
    query: RestModel.getTeamsQuery,
    response: {
      200: 'PageWithCursorGetTeamResponseForPage',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Teams in plan'],
      summary: 'Get teams in plan paginated',
      description:
        'Returns a [paginated](#pagination) list of plan-only and Atlassian teams in a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getTeams',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/plans/plan/:planId/team/atlassian', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addAtlassianTeamParams,
    body: 'AddAtlassianTeamRequest',
    response: {
      204: RestModel.addAtlassianTeamResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Teams in plan'],
      summary: 'Add Atlassian team to plan',
      description:
        'Adds an existing Atlassian team to a plan and configures their plannning settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'addAtlassianTeam',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAtlassianTeamParams,
    response: {
      200: 'GetAtlassianTeamResponse',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Teams in plan'],
      summary: 'Get Atlassian team in plan',
      description:
        'Returns planning settings for an Atlassian team in a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAtlassianTeam',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .put('/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateAtlassianTeamParams,
    response: {
      204: RestModel.updateAtlassianTeamResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Teams in plan'],
      summary: 'Update Atlassian team in plan',
      description:
        'Updates any of the following planning settings of an Atlassian team in a plan using [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902).\n\n *  planningStyle\n *  issueSourceId\n *  sprintLength\n *  capacity\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\n*Note that "add" operations do not respect array indexes in target locations. Call the "Get Atlassian team in plan" endpoint to find out the order of array elements.*',
      operationId: 'updateAtlassianTeam',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .delete('/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeAtlassianTeamParams,
    response: {
      204: RestModel.removeAtlassianTeamResponse204,
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Teams in plan'],
      summary: 'Remove Atlassian team from plan',
      description:
        'Removes an Atlassian team from a plan and deletes their planning settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'removeAtlassianTeam',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .post('/rest/api/3/plans/plan/:planId/team/planonly', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.createPlanOnlyTeamParams,
    body: 'CreatePlanOnlyTeamRequest',
    response: {
      201: RestModel.createPlanOnlyTeamResponse201,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Teams in plan'],
      summary: 'Create plan-only team',
      description:
        'Creates a plan-only team and configures their planning settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createPlanOnlyTeam',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getPlanOnlyTeamParams,
    response: {
      200: 'GetPlanOnlyTeamResponse',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Teams in plan'],
      summary: 'Get plan-only team',
      description:
        'Returns planning settings for a plan-only team.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getPlanOnlyTeam',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .put('/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.updatePlanOnlyTeamParams,
    response: {
      204: RestModel.updatePlanOnlyTeamResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Teams in plan'],
      summary: 'Update plan-only team',
      description:
        'Updates any of the following planning settings of a plan-only team using [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902).\n\n *  name\n *  planningStyle\n *  issueSourceId\n *  sprintLength\n *  capacity\n *  memberAccountIds\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\n*Note that "add" operations do not respect array indexes in target locations. Call the "Get plan-only team" endpoint to find out the order of array elements.*',
      operationId: 'updatePlanOnlyTeam',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .delete('/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deletePlanOnlyTeamParams,
    response: {
      204: RestModel.deletePlanOnlyTeamResponse204,
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Teams in plan'],
      summary: 'Delete plan-only team',
      description:
        'Deletes a plan-only team and their planning settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deletePlanOnlyTeam',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .put('/rest/api/3/plans/plan/:planId/trash', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.trashPlanParams,
    response: {
      204: RestModel.trashPlanResponse204,
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Plans'],
      summary: 'Trash plan',
      description:
        'Moves a plan to trash.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'trashPlan',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.listPoliciesQuery,
    response: {
      200: 'PolicySummaryResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Policies'],
      summary: 'Get all policies',
      description:
        'Returns a paginated summary of all known policies, including their names, descriptions, and which projects each policy is assigned to.\n\nOmit cursor for the first page and pass the returned \\{@code nextPageCursor\\} for subsequent pages. The legacy \\{@code startAt\\} and \\{@code total\\} fields are null because an offset and total are not available in cursor mode.',
      operationId: 'listPolicies',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/policies/project/:projectIdOrKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getPolicyStateParams,
    response: {
      200: RestModel.getPolicyStateResponse200,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['Policies'],
      summary: 'Get project policy state',
      description: 'Returns the policies applied to a project.',
      operationId: 'getPolicyState',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .put('/rest/api/3/policies/project/:projectIdOrKey/policies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setProjectPoliciesParams,
    body: 'SetProjectPoliciesRequest',
    response: {
      200: RestModel.setProjectPoliciesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: RestModel.setProjectPoliciesResponse409,
    },
    detail: {
      tags: ['Policies'],
      summary: 'Set the policies applied to a project',
      description:
        'Sets the complete set of policies on a project (full replacement).\n\nA project may have at most one policy assigned. Jira Admin only.',
      operationId: 'setProjectPolicies',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .get('/rest/api/3/policies/project/:projectIdOrKey/rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectRulesParams,
    query: RestModel.getProjectRulesQuery,
    response: {
      200: RestModel.getProjectRulesResponse200,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['Policies'],
      summary: 'Get project policy rules',
      description:
        'Returns the configuration of the queried rule type IDs for a given project.\n\nUse this to check whether specific rules are active on a project, and if so, how they are configured.\n\nOnly rules that are actually active on the project are returned. Rules that are not active are omitted from the response.',
      operationId: 'getProjectRules',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .post('/rest/api/3/policies/project/:projectIdOrKey/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.validatePolicyApplicationParams,
    body: 'ValidatePolicyRequest',
    response: {
      200: RestModel.validatePolicyApplicationResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: RestModel.validatePolicyApplicationResponse409,
    },
    detail: {
      tags: ['Policies'],
      summary: 'Validate policy application to a project',
      description:
        "Validates whether a set of policies can be applied to a project without actually applying them.\n\nRuns the compliance checks for each specified policy against the project's current configuration. This can be called before applying policies to preview potential issues. Jira Admin only.",
      operationId: 'validatePolicyApplication',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .post('/rest/api/3/policies/:policyId/apply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addPolicyToProjectsParams,
    body: 'BulkProjectPolicyRequest',
    response: {
      200: 'BulkPolicyOperationResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'BulkPolicyOperationResponse',
    },
    detail: {
      tags: ['Policies'],
      summary: 'Apply a policy to projects',
      description:
        'Adds a policy to a set of projects. Handles partial results: each project is processed independently, and failures on individual projects do not prevent the operation from proceeding on the remaining projects.\n\nJira Admin only. Returns 200 with the successful and failed project results if at least one project succeeds, or 409 if none do.',
      operationId: 'addPolicyToProjects',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/policies/:policyId/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.removePolicyFromProjectsParams,
    body: 'BulkProjectPolicyRequest',
    response: {
      200: 'BulkPolicyOperationResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'BulkPolicyOperationResponse',
    },
    detail: {
      tags: ['Policies'],
      summary: 'Remove a policy from projects',
      description:
        'Removes a policy from a set of projects. Handles partial results: each project is processed independently, and failures on individual projects do not prevent the operation from proceeding on the remaining projects.\n\nJira Admin only. Returns 200 with the successful and failed project results if at least one project succeeds, or 409 if none do.',
      operationId: 'removePolicyFromProjects',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/priority', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getPrioritiesResponse200, 401: t.Void() },
    detail: {
      tags: ['Issue priorities'],
      summary: 'Get priorities',
      description:
        'Returns the list of all issue priorities.\n\n**Deprecated:** Use [Search priorities](#api-rest-api-3-priority-search-get) instead. **[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getPriorities',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/priority', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePriorityDetails',
    response: {
      201: 'PriorityId',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Issue priorities'],
      summary: 'Create priority',
      description:
        'Creates an issue priority.\n\n**Deprecation notice:** The `iconUrl` parameter was sunset on 16th Mar 2025, and replaced with `avatarId`. See [CHANGE-1525](https://developer.atlassian.com/changelog/#CHANGE-1525).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createPriority',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/priority/default', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetDefaultPriorityRequest',
    response: {
      204: RestModel.setDefaultPriorityResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue priorities'],
      summary: 'Set default priority',
      description:
        'Sets default issue priority.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setDefaultPriority',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/priority/move', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReorderIssuePriorities',
    response: {
      204: RestModel.movePrioritiesResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue priorities'],
      summary: 'Move priorities',
      description:
        'Changes the order of issue priorities.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'movePriorities',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/priority/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.searchPrioritiesQuery,
    response: { 200: 'PageBeanPriority', 401: 'ErrorCollection' },
    detail: {
      tags: ['Issue priorities'],
      summary: 'Search priorities',
      description:
        'Returns a [paginated](#pagination) list of priorities. The list can contain all priorities or a subset determined by any combination of these criteria:\n\n *  a list of priority IDs. Any invalid priority IDs are ignored.\n *  a list of project IDs. Only priorities that are available in these projects will be returned. Any invalid project IDs are ignored.\n *  whether the field configuration is a default. This returns priorities from company-managed (classic) projects only, as there is no concept of default priorities in team-managed projects.\n\n**Deprecation notice:** The `onlyDefault` parameter is deprecated and will be removed at a later date. See [CHANGE-1655](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-1655).\n\n**Deprecation notice:** The `isDefault` property of priorities is deprecated and will be removed at a later date. See [CHANGE-1655](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-1655).\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'searchPriorities',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/priority/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getPriorityParams,
    response: { 200: 'Priority', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue priorities'],
      summary: 'Get priority',
      description:
        'Returns an issue priority. To fetch multiple priorities at once, use [Search priorities](#api-rest-api-3-priority-search-get) instead.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getPriority',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/priority/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updatePriorityParams,
    body: 'UpdatePriorityDetails',
    response: {
      204: RestModel.updatePriorityResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue priorities'],
      summary: 'Update priority',
      description:
        'Updates an issue priority.\n\nAt least one request body parameter must be defined.\n\n**Deprecation notice:** The `iconUrl` parameter was sunset on 16th Mar 2025, and replaced with `avatarId`. See [CHANGE-1525](https://developer.atlassian.com/changelog/#CHANGE-1525).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updatePriority',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/priority/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deletePriorityParams,
    response: {
      303: 'TaskProgressBeanObject',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
      503: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue priorities'],
      summary: 'Delete priority',
      description:
        'Deletes an issue priority.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deletePriority',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/priorityscheme', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getPrioritySchemesQuery,
    response: {
      200: 'PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjects',
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Priority schemes'],
      summary: 'Get priority schemes',
      description:
        'Returns a [paginated](#pagination) list of priority schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getPrioritySchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/priorityscheme', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePrioritySchemeDetails',
    response: {
      201: 'PrioritySchemeId',
      202: 'PrioritySchemeId',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Priority schemes'],
      summary: 'Create priority scheme',
      description:
        'Creates a new priority scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createPriorityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/priorityscheme/mappings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SuggestedMappingsRequestBean',
    response: { 200: 'PageBeanPriorityWithSequence', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Priority schemes'],
      summary: 'Suggested priorities for mappings',
      description:
        'Returns a [paginated](#pagination) list of priorities that would require mapping, given a change in priorities or projects associated with a priority scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'suggestedPrioritiesForMappings',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/priorityscheme/priorities/available', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAvailablePrioritiesByPrioritySchemeQuery,
    response: { 200: 'PageBeanPriorityWithSequence', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Priority schemes'],
      summary: 'Get available priorities by priority scheme',
      description:
        'Returns a [paginated](#pagination) list of priorities available for adding to a priority scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAvailablePrioritiesByPriorityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/priorityscheme/:schemeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updatePrioritySchemeParams,
    body: 'UpdatePrioritySchemeRequestBean',
    response: {
      202: 'UpdatePrioritySchemeResponseBean',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Priority schemes'],
      summary: 'Update priority scheme',
      description:
        'Updates a priority scheme. This includes its details, the lists of priorities and projects in it\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updatePriorityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/priorityscheme/:schemeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deletePrioritySchemeParams,
    response: {
      204: RestModel.deletePrioritySchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Priority schemes'],
      summary: 'Delete priority scheme',
      description:
        'Deletes a priority scheme.\n\nThis operation is only available for priority schemes without any associated projects. Any associated projects must be removed from the priority scheme before this operation can be performed.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deletePriorityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/priorityscheme/:schemeId/priorities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getPrioritiesByPrioritySchemeParams,
    query: RestModel.getPrioritiesByPrioritySchemeQuery,
    response: { 200: 'PageBeanPriorityWithSequence', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Priority schemes'],
      summary: 'Get priorities by priority scheme',
      description:
        'Returns a [paginated](#pagination) list of priorities by scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getPrioritiesByPriorityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/priorityscheme/:schemeId/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectsByPrioritySchemeParams,
    query: RestModel.getProjectsByPrioritySchemeQuery,
    response: { 200: 'PageBeanProject', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Priority schemes'],
      summary: 'Get projects by priority scheme',
      description:
        'Returns a [paginated](#pagination) list of projects by scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getProjectsByPriorityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/project', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllProjectsQuery,
    response: { 200: RestModel.getAllProjectsResponse200, 401: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Get all projects',
      description:
        'Returns all projects visible to the user. Deprecated, use [ Get projects paginated](#api-rest-api-3-project-search-get) that supports search and pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has *Browse Projects* or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getAllProjects',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/project', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateProjectDetails',
    response: { 201: 'ProjectIdentifiers', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Create project',
      description:
        'Creates a project based on a project type template, as shown in the following table:\n\n| Project Type Key | Project Template Key |  \n|--|--|  \n| `business` | `com.atlassian.jira-core-project-templates:jira-core-simplified-content-management`, `com.atlassian.jira-core-project-templates:jira-core-simplified-document-approval`, `com.atlassian.jira-core-project-templates:jira-core-simplified-lead-tracking`, `com.atlassian.jira-core-project-templates:jira-core-simplified-process-control`, `com.atlassian.jira-core-project-templates:jira-core-simplified-procurement`, `com.atlassian.jira-core-project-templates:jira-core-simplified-project-management`, `com.atlassian.jira-core-project-templates:jira-core-simplified-recruitment`, `com.atlassian.jira-core-project-templates:jira-core-simplified-task-tracking` |  \n| `service_desk` | `com.atlassian.servicedesk:simplified-it-service-management`, `com.atlassian.servicedesk:simplified-external-service-desk`, `com.atlassian.servicedesk:simplified-hr-service-desk`, `com.atlassian.servicedesk:simplified-facilities-service-desk`, `com.atlassian.servicedesk:simplified-legal-service-desk`, `com.atlassian.servicedesk:simplified-analytics-service-desk`, `com.atlassian.servicedesk:simplified-marketing-service-desk`, `com.atlassian.servicedesk:simplified-design-service-desk`, `com.atlassian.servicedesk:simplified-sales-service-desk`, `com.atlassian.servicedesk:simplified-finance-service-desk`, `com.atlassian.servicedesk:company-managed-blank-service-project`, `com.atlassian.servicedesk:company-managed-general-service-project`, `com.atlassian.servicedesk:team-managed-general-service-project`, `com.atlassian.servicedesk:next-gen-it-service-desk`, `com.atlassian.servicedesk:next-gen-hr-service-desk`, `com.atlassian.servicedesk:next-gen-legal-service-desk`, `com.atlassian.servicedesk:next-gen-marketing-service-desk`, `com.atlassian.servicedesk:next-gen-facilities-service-desk`, `com.atlassian.servicedesk:next-gen-analytics-service-desk`, `com.atlassian.servicedesk:next-gen-finance-service-desk`, `com.atlassian.servicedesk:next-gen-design-service-desk`, `com.atlassian.servicedesk:next-gen-sales-service-desk` |  \n| `software` | `com.pyxis.greenhopper.jira:gh-simplified-agility-kanban`, `com.pyxis.greenhopper.jira:gh-simplified-agility-scrum`, `com.pyxis.greenhopper.jira:gh-simplified-basic`, `com.pyxis.greenhopper.jira:gh-simplified-kanban-classic`, `com.pyxis.greenhopper.jira:gh-simplified-scrum-classic` |  \n| `customer_service` | `com.atlassian.jcs:customer-service-management` |  \nThe project types are available according to the installed Jira features as follows:\n\n *  Jira Core, the default, enables `business` projects.\n *  Jira Service Management enables `service_desk` projects.\n *  Jira Software enables `software` projects.\n *  Jira Customer Service enables `customer_service` projects.\n\nTo determine which features are installed, go to **Jira settings** > **Apps** > **Manage apps** and review the System Apps list. To add Jira Software or Jira Service Management into a JIRA instance, use **Jira settings** > **Apps** > **Finding new apps**. For more information, see [ Managing add-ons](https://confluence.atlassian.com/x/S31NLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createProject',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .post('/rest/api/3/project-template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectCustomTemplateCreateRequestDTO',
    response: {
      303: RestModel.createProjectWithCustomTemplateResponse303,
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Project templates'],
      summary: 'Create custom project',
      description:
        'Creates a project based on a custom template provided in the request.\n\nThe request body should contain the project details and the capabilities that comprise the project:\n\n *  `details` \\- represents the project details settings\n *  `template` \\- represents a list of capabilities responsible for creating specific parts of a project\n\nA capability is defined as a unit of configuration for the project you want to create.\n\nThis operation is:\n\n *  [asynchronous](#async). Follow the `Location` link in the response header to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n***Note: This API is only supported for Jira Enterprise edition.***\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createProjectWithCustomTemplate',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/project-template/edit-template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EditTemplateRequest',
    response: { 200: RestModel.editTemplateResponse200 },
    detail: {
      tags: ['Project templates'],
      summary: 'Edit a custom project template',
      description:
        'Edit custom template\n\nThis API endpoint allows you to edit an existing customised template.\n\n***Note: Custom Templates are only supported for Jira Enterprise edition.***',
      operationId: 'editTemplate',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/project-template/live-template', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.liveTemplateQuery,
    response: { 200: 'ProjectTemplateModel' },
    detail: {
      tags: ['Project templates'],
      summary: 'Gets a custom project template',
      description:
        'Get custom template\n\nThis API endpoint allows you to get a live custom project template details by either templateKey or projectId\n\n***Note: Custom Templates are only supported for Jira Enterprise edition.***',
      operationId: 'liveTemplate',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/project-template/remove-template', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.removeTemplateQuery,
    response: { 200: RestModel.removeTemplateResponse200 },
    detail: {
      tags: ['Project templates'],
      summary: 'Deletes a custom project template',
      description:
        'Remove custom template\n\nThis API endpoint allows you to remove a specified customised template\n\n***Note: Custom Templates are only supported for Jira Enterprise edition.***',
      operationId: 'removeTemplate',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/project-template/save-template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SaveTemplateRequest',
    response: { 200: 'SaveTemplateResponse' },
    detail: {
      tags: ['Project templates'],
      summary: 'Save a custom project template',
      description:
        'Save custom template\n\nThis API endpoint allows you to save a customised template\n\n***Note: Custom Templates are only supported for Jira Enterprise edition.***',
      operationId: 'saveTemplate',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/project/recent', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getRecentQuery,
    response: { 200: RestModel.getRecentResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Get recent projects',
      description:
        'Returns a list of up to 20 projects recently viewed by the user that are still visible to the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has one of:\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getRecent',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.searchProjectsQuery,
    response: { 200: 'PageBeanProject', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Get projects paginated',
      description:
        'Returns a [paginated](#pagination) list of projects visible to the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has one of:\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'searchProjects',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/type', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getAllProjectTypesResponse200, 401: t.Void() },
    detail: {
      tags: ['Project types'],
      summary: 'Get all project types',
      description:
        'Returns all [project types](https://confluence.atlassian.com/x/Var1Nw), whether or not the instance has a valid license for each type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAllProjectTypes',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/type/accessible', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getAllAccessibleProjectTypesResponse200 },
    detail: {
      tags: ['Project types'],
      summary: 'Get licensed project types',
      description:
        'Returns all [project types](https://confluence.atlassian.com/x/Var1Nw) with a valid license.',
      operationId: 'getAllAccessibleProjectTypes',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/type/:projectTypeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectTypeByKeyParams,
    response: { 200: 'ProjectType', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project types'],
      summary: 'Get project type by key',
      description:
        'Returns a [project type](https://confluence.atlassian.com/x/Var1Nw).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getProjectTypeByKey',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/type/:projectTypeKey/accessible', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAccessibleProjectTypeByKeyParams,
    response: { 200: 'ProjectType', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project types'],
      summary: 'Get accessible project type by key',
      description:
        'Returns a [project type](https://confluence.atlassian.com/x/Var1Nw) if it is accessible to the user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getAccessibleProjectTypeByKey',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectParams,
    query: RestModel.getProjectQuery,
    response: { 200: 'Project', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Get project',
      description:
        'Returns the [project details](https://confluence.atlassian.com/x/ahLpNw) for a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getProject',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/project/:projectIdOrKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateProjectParams,
    query: RestModel.updateProjectQuery,
    body: 'UpdateProjectDetails',
    response: { 200: 'Project', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Update project',
      description:
        'Updates the [project details](https://confluence.atlassian.com/x/ahLpNw) of a project.\n\nAll parameters are optional in the body of the request. Schemes will only be updated if they are included in the request, any omitted schemes will be left unchanged.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). is only needed when changing the schemes or project key. Otherwise you will only need *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg)',
      operationId: 'updateProject',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .delete('/rest/api/3/project/:projectIdOrKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteProjectParams,
    query: RestModel.deleteProjectQuery,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Delete project',
      description:
        "Deletes a project.\n\nYou can't delete a project if it's archived. To delete an archived project, restore the project and then delete it. To restore a project, use the Jira UI.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'deleteProject',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .post('/rest/api/3/project/:projectIdOrKey/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.archiveProjectParams,
    response: {
      204: RestModel.archiveProjectResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Archive project',
      description:
        "Archives a project. You can't delete a project if it's archived. To delete an archived project, restore the project and then delete it. To restore a project, use the Jira UI.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'archiveProject',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .put('/rest/api/3/project/:projectIdOrKey/avatar', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateProjectAvatarParams,
    body: 'Avatar',
    response: {
      204: RestModel.updateProjectAvatarResponse204,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project avatars'],
      summary: 'Set project avatar',
      description:
        'Sets the avatar displayed for a project.\n\nUse [Load project avatar](#api-rest-api-3-project-projectIdOrKey-avatar2-post) to store avatars against the project, before using this operation to set the displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
      operationId: 'updateProjectAvatar',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .delete('/rest/api/3/project/:projectIdOrKey/avatar/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteProjectAvatarParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project avatars'],
      summary: 'Delete project avatar',
      description:
        'Deletes a custom avatar from a project. Note that system avatars cannot be deleted.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
      operationId: 'deleteProjectAvatar',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .post('/rest/api/3/project/:projectIdOrKey/avatar2', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.createProjectAvatarParams,
    query: RestModel.createProjectAvatarQuery,
    response: { 201: 'Avatar', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project avatars'],
      summary: 'Load project avatar',
      description:
        "Loads an avatar for a project.\n\nSpecify the avatar's local file location in the body of the request. Also, include the following headers:\n\n *  `X-Atlassian-Token: no-check` To prevent XSRF protection blocking the request, for more information see [Special Headers](#special-request-headers).\n *  `Content-Type: image/image type` Valid image types are JPEG, GIF, or PNG.\n\nFor example:  \n`curl --request POST `\n\n`--user email@example.com:<api_token> `\n\n`--header 'X-Atlassian-Token: no-check' `\n\n`--header 'Content-Type: image/< image_type>' `\n\n`--data-binary \"<@/path/to/file/with/your/avatar>\" `\n\n`--url 'https://your-domain.atlassian.net/rest/api/3/project/{projectIdOrKey}/avatar2'`\n\nThe avatar is cropped to a square. If no crop parameters are specified, the square originates at the top left of the image. The length of the square's sides is set to the smaller of the height or width of the image.\n\nThe cropped image is then used to create avatars of 16x16, 24x24, 32x32, and 48x48 in size.\n\nAfter creating the avatar use [Set project avatar](#api-rest-api-3-project-projectIdOrKey-avatar-put) to set it as the project's displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).",
      operationId: 'createProjectAvatar',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/avatars', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAllProjectAvatarsParams,
    response: { 200: 'ProjectAvatars', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project avatars'],
      summary: 'Get all project avatars',
      description:
        'Returns all project avatars, grouped by system and custom avatars.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getAllProjectAvatars',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/classification-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectClassificationConfigParams,
    response: {
      200: RestModel.getProjectClassificationConfigResponse200,
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project classification levels'],
      summary: 'Get the classification configuration for a project',
      description:
        "Returns the consolidated classification configuration for a project's admin settings page.\n\nThis includes permitted classification levels (with status), the project's default classification level, the organization's default classification level, and the container override setting.\n\n**[Permissions](#permissions) required:** any **one** of the following is sufficient.\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'getProjectClassificationConfig',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/classification-level/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getDefaultProjectClassificationParams,
    response: {
      200: RestModel.getDefaultProjectClassificationResponse200,
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project classification levels'],
      summary: 'Get the default data classification level of a project',
      description:
        'Returns the default data classification for a project.\n\n**[Permissions](#permissions) required:** any **one** of the following is sufficient.\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getDefaultProjectClassification',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .put(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.updateDefaultProjectClassificationParams,
      body: 'UpdateDefaultProjectClassificationBean',
      response: {
        204: RestModel.updateDefaultProjectClassificationResponse204,
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Project classification levels'],
        summary: 'Update the default data classification level of a project',
        description:
          'Updates the default data classification level for a project.\n\n**[Permissions](#permissions) required:** any **one** of the following is sufficient.\n\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'updateDefaultProjectClassification',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
      },
    },
  )
  .delete('/rest/api/3/project/:projectIdOrKey/classification-level/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeDefaultProjectClassificationParams,
    response: {
      204: RestModel.removeDefaultProjectClassificationResponse204,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project classification levels'],
      summary: 'Remove the default data classification level from a project',
      description:
        'Remove the default data classification level for a project.\n\n**[Permissions](#permissions) required:** any **one** of the following is sufficient.\n\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'removeDefaultProjectClassification',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/component', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectComponentsPaginatedParams,
    query: RestModel.getProjectComponentsPaginatedQuery,
    response: { 200: 'PageBeanComponentWithIssueCount', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project components'],
      summary: 'Get project components paginated',
      description:
        'Returns a [paginated](#pagination) list of all components in a project. See the [Get project components](#api-rest-api-3-project-projectIdOrKey-components-get) resource if you want to get a full list of versions without pagination.\n\nIf your project uses Compass components, this API will return a list of Compass components that are linked to issues in that project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getProjectComponentsPaginated',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/components', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectComponentsParams,
    query: RestModel.getProjectComponentsQuery,
    response: { 200: RestModel.getProjectComponentsResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project components'],
      summary: 'Get project components',
      description:
        'Returns all components in a project. See the [Get project components paginated](#api-rest-api-3-project-projectIdOrKey-component-get) resource if you want to get a full list of components with pagination.\n\nIf your project uses Compass components, this API will return a paginated list of Compass components that are linked to issues in that project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getProjectComponents',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/project/:projectIdOrKey/delete', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteProjectAsynchronouslyParams,
    response: { 303: 'TaskProgressBeanObject', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Delete project asynchronously',
      description:
        'Deletes a project asynchronously.\n\nThis operation is:\n\n *  transactional, that is, if part of the delete fails the project is not deleted.\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteProjectAsynchronously',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/features', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getFeaturesForProjectParams,
    response: {
      200: 'ContainerForProjectFeatures',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project features'],
      summary: 'Get project features',
      description: 'Returns the list of features for a project.',
      operationId: 'getFeaturesForProject',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .put('/rest/api/3/project/:projectIdOrKey/features/:featureKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.toggleFeatureForProjectParams,
    body: 'ProjectFeatureState',
    response: {
      200: 'ContainerForProjectFeatures',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project features'],
      summary: 'Set project feature state',
      description: 'Sets the state of a project feature.',
      operationId: 'toggleFeatureForProject',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/properties', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectPropertyKeysParams,
    response: { 200: 'PropertyKeys', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project properties'],
      summary: 'Get project property keys',
      description:
        'Returns all [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) keys for the project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getProjectPropertyKeys',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectPropertyParams,
    response: { 200: 'EntityProperty', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project properties'],
      summary: 'Get project property',
      description:
        'Returns the value of a [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the property.',
      operationId: 'getProjectProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/project/:projectIdOrKey/properties/:propertyKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setProjectPropertyParams,
    body: RestModel.setProjectPropertyBody,
    response: {
      200: RestModel.setProjectPropertyResponse200,
      201: RestModel.setProjectPropertyResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project properties'],
      summary: 'Set project property',
      description:
        'Sets the value of the [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties). You can use project properties to store custom data against the project.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project in which the property is created.',
      operationId: 'setProjectProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .delete('/rest/api/3/project/:projectIdOrKey/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteProjectPropertyParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project properties'],
      summary: 'Delete project property',
      description:
        'Deletes the [property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) from a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the property.',
      operationId: 'deleteProjectProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .post('/rest/api/3/project/:projectIdOrKey/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.restoreParams,
    response: { 200: 'Project', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Restore deleted or archived project',
      description:
        'Restores a project that has been archived or placed in the Jira recycle bin.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg)for Company managed projects.\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project for Team managed projects.',
      operationId: 'restore',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/role', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectRolesParams,
    response: { 200: RestModel.getProjectRolesResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project roles'],
      summary: 'Get project roles for project',
      description:
        'Returns a list of [project roles](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-roles/) for the project returning the name and self URL for each role.\n\nNote that all project roles are shared with all projects in Jira Cloud. See [Get all project roles](#api-rest-api-3-role-get) for more information.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for any project on the site or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getProjectRoles',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/role/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectRoleParams,
    query: RestModel.getProjectRoleQuery,
    response: { 200: 'ProjectRole', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project roles'],
      summary: 'Get project role for project',
      description:
        "Returns a project role's details and actors associated with the project. The list of actors is sorted by display name.\n\nTo check whether a user belongs to a role based on their group memberships, use [Get user](#api-rest-api-3-user-get) with the `groups` expand parameter selected. Then check whether the user keys and groups match with the actors returned for the project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'getProjectRole',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/project/:projectIdOrKey/role/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setActorsParams,
    body: 'ProjectRoleActorsUpdateBean',
    response: { 200: 'ProjectRole', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project role actors'],
      summary: 'Set actors for project role',
      description:
        'Sets the actors for a project role for a project, replacing all existing actors.\n\nTo add actors to the project without overwriting the existing list, use [Add actors to project role](#api-rest-api-3-project-projectIdOrKey-role-id-post).\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setActors',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .post('/rest/api/3/project/:projectIdOrKey/role/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addActorUsersParams,
    body: 'ActorsMap',
    response: { 200: 'ProjectRole', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project role actors'],
      summary: 'Add actors to project role',
      description:
        'Adds actors to a project role for the project.\n\nTo replace all actors for the project, use [Set actors for project role](#api-rest-api-3-project-projectIdOrKey-role-id-put).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'addActorUsers',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .delete('/rest/api/3/project/:projectIdOrKey/role/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteActorParams,
    query: RestModel.deleteActorQuery,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project role actors'],
      summary: 'Delete actors from project role',
      description:
        'Deletes actors from a project role for the project.\n\nTo remove default actors from the project role, use [Delete default actors from project role](#api-rest-api-3-role-id-actors-delete).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteActor',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/roledetails', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectRoleDetailsParams,
    query: RestModel.getProjectRoleDetailsQuery,
    response: { 200: RestModel.getProjectRoleDetailsResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project roles'],
      summary: 'Get project role details',
      description:
        'Returns all [project roles](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-roles/) and the details for each role. Note that the list of project roles is common to all projects.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getProjectRoleDetails',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/statuses', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAllStatusesParams,
    response: { 200: RestModel.getAllStatusesResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Get all statuses for project',
      description:
        'Returns the valid statuses for a project. The statuses are grouped by issue type, as each project has a set of valid issue types and each issue type has a set of valid statuses.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getAllStatuses',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectVersionsPaginatedParams,
    query: RestModel.getProjectVersionsPaginatedQuery,
    response: { 200: 'PageBeanVersion', 404: t.Void() },
    detail: {
      tags: ['Project versions'],
      summary: 'Get project versions paginated',
      description:
        'Returns a [paginated](#pagination) list of all versions in a project. See the [Get project versions](#api-rest-api-3-project-projectIdOrKey-versions-get) resource if you want to get a full list of versions without pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getProjectVersionsPaginated',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectVersionsParams,
    query: RestModel.getProjectVersionsQuery,
    response: { 200: RestModel.getProjectVersionsResponse200, 404: t.Void() },
    detail: {
      tags: ['Project versions'],
      summary: 'Get project versions',
      description:
        'Returns all versions in a project. The response is not paginated. Use [Get project versions paginated](#api-rest-api-3-project-projectIdOrKey-version-get) if you want to get the versions in a project with pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getProjectVersions',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/email', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectEmailParams,
    response: { 200: 'ProjectEmailAddress', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project email'],
      summary: "Get project's sender email",
      description:
        "Returns the [project's sender email address](https://confluence.atlassian.com/x/dolKLg).\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
      operationId: 'getProjectEmail',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .put('/rest/api/3/project/:projectIdOrKey/email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateProjectEmailParams,
    body: 'ProjectEmailAddress',
    response: {
      204: RestModel.updateProjectEmailResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project email'],
      summary: "Set project's sender email",
      description:
        "Sets the [project's sender email address](https://confluence.atlassian.com/x/dolKLg).\n\nIf `emailAddress` is an empty string, the default email address is restored.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)",
      operationId: 'updateProjectEmail',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/hierarchy', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getHierarchyParams,
    response: { 200: 'ProjectIssueTypeHierarchy', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Get project issue type hierarchy',
      description:
        'Get the issue type hierarchy for a next-gen project.\n\nThe issue type hierarchy for a project consists of:\n\n *  *Epic* at level 1 (optional).\n *  One or more issue types at level 0 such as *Story*, *Task*, or *Bug*. Where the issue type *Epic* is defined, these issue types are used to break down the content of an epic.\n *  *Subtask* at level -1 (optional). This issue type enables level 0 issue types to be broken down into components. Issues based on a level -1 issue type must have a parent issue.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      operationId: 'getHierarchy',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/issuesecuritylevelscheme', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectIssueSecuritySchemeParams,
    response: { 200: 'SecurityScheme', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project permission schemes'],
      summary: 'Get project issue security scheme',
      description:
        'Returns the [issue security scheme](https://confluence.atlassian.com/x/J4lKLg) associated with the project.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or the *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
      operationId: 'getProjectIssueSecurityScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/notificationscheme', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getNotificationSchemeForProjectParams,
    query: RestModel.getNotificationSchemeForProjectQuery,
    response: { 200: 'NotificationScheme', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Get project notification scheme',
      description:
        'Gets a [notification scheme](https://confluence.atlassian.com/x/8YdKLg) associated with the project.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
      operationId: 'getNotificationSchemeForProject',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/permissionscheme', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAssignedPermissionSchemeParams,
    query: RestModel.getAssignedPermissionSchemeQuery,
    response: { 200: 'PermissionScheme', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project permission schemes'],
      summary: 'Get assigned permission scheme',
      description:
        'Gets the [permission scheme](https://confluence.atlassian.com/x/yodKLg) associated with the project.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
      operationId: 'getAssignedPermissionScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .put('/rest/api/3/project/:projectIdOrKey/permissionscheme', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.assignPermissionSchemeParams,
    query: RestModel.assignPermissionSchemeQuery,
    body: 'IdBean',
    response: { 200: 'PermissionScheme', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project permission schemes'],
      summary: 'Assign permission scheme',
      description:
        'Assigns a permission scheme with a project. See [Managing project permissions](https://confluence.atlassian.com/x/yodKLg) for more information about permission schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg)',
      operationId: 'assignPermissionScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .get('/rest/api/3/project/:projectIdOrKey/securitylevel', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getSecurityLevelsForProjectParams,
    response: { 200: 'ProjectIssueSecurityLevels', 404: t.Void() },
    detail: {
      tags: ['Project permission schemes'],
      summary: 'Get project issue security levels',
      description:
        'Returns all [issue security](https://confluence.atlassian.com/x/J4lKLg) levels for the project that the user has access to.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [global permission](https://confluence.atlassian.com/x/x4dKLg) for the project, however, issue security levels are only returned for authenticated user with *Set Issue Security* [global permission](https://confluence.atlassian.com/x/x4dKLg) for the project.',
      operationId: 'getSecurityLevelsForProject',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/projectCategory', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getAllProjectCategoriesResponse200, 401: t.Void() },
    detail: {
      tags: ['Project categories'],
      summary: 'Get all project categories',
      description:
        'Returns all project categories.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getAllProjectCategories',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/projectCategory', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectCategory',
    response: {
      201: 'ProjectCategory',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Project categories'],
      summary: 'Create project category',
      description:
        'Creates a project category.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createProjectCategory',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .get('/rest/api/3/projectCategory/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectCategoryByIdParams,
    response: { 200: 'ProjectCategory', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project categories'],
      summary: 'Get project category by ID',
      description:
        'Returns a project category.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getProjectCategoryById',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .put('/rest/api/3/projectCategory/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateProjectCategoryParams,
    body: 'ProjectCategory',
    response: {
      200: 'UpdatedProjectCategory',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project categories'],
      summary: 'Update project category',
      description:
        'Updates a project category.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateProjectCategory',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .delete('/rest/api/3/projectCategory/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeProjectCategoryParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project categories'],
      summary: 'Delete project category',
      description:
        'Deletes a project category.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'removeProjectCategory',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .get('/rest/api/3/projects/fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getProjectFieldsQuery,
    response: { 200: 'PageBean2ProjectFieldBean', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Issue fields'],
      summary: 'Get fields for projects',
      description:
        'Returns a [paginated](#pagination) list of fields for the requested projects and work types.\n\nOnly fields that are available for the specified combination of projects and work types are returned. This endpoint allows filtering to specific fields if field IDs are provided.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getProjectFields',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/projectvalidate/key', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.validateProjectKeyQuery,
    response: { 200: 'ErrorCollection', 401: t.Void() },
    detail: {
      tags: ['Project key and name validation'],
      summary: 'Validate project key',
      description:
        'Validates a project key by confirming the key is a valid string and not in use.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'validateProjectKey',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/projectvalidate/validProjectKey', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getValidProjectKeyQuery,
    response: { 200: RestModel.getValidProjectKeyResponse200, 401: t.Void() },
    detail: {
      tags: ['Project key and name validation'],
      summary: 'Get valid project key',
      description:
        'Validates a project key and, if the key is invalid or in use, generates a valid random string for the project key.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getValidProjectKey',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/projectvalidate/validProjectName', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getValidProjectNameQuery,
    response: {
      200: RestModel.getValidProjectNameResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project key and name validation'],
      summary: 'Get valid project name',
      description:
        "Checks that a project name isn't in use. If the name isn't in use, the passed string is returned. If the name is in use, this operation attempts to generate a valid project name based on the one supplied, usually by adding a sequence number. If a valid project name cannot be generated, a 404 response is returned.\n\n**[Permissions](#permissions) required:** None.",
      operationId: 'getValidProjectName',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/redact', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkRedactionRequest',
    response: {
      202: RestModel.redactResponse202,
      400: 'ErrorCollection',
      401: t.Void(),
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue redaction'],
      summary: 'Redact',
      description:
        'Submit a job to redact issue field data. This will trigger the redaction of the data in the specified fields asynchronously.\n\nThe redaction status can be polled using the job id.',
      operationId: 'redact',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/rest/api/3/redact/status/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getRedactionStatusParams,
    response: { 200: 'RedactionJobStatusResponse', 403: 'ErrorCollection', 404: 'ErrorCollection' },
    detail: {
      tags: ['Issue redaction'],
      summary: 'Get redaction status',
      description:
        'Retrieves the current status of a redaction job ID.\n\nThe jobStatus will be one of the following:\n\n *  IN\\_PROGRESS - The redaction job is currently in progress\n *  COMPLETED - The redaction job has completed successfully.\n *  PENDING - The redaction job has not started yet',
      operationId: 'getRedactionStatus',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/rest/api/3/resolution', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getResolutionsResponse200, 401: t.Void() },
    detail: {
      tags: ['Issue resolutions'],
      summary: 'Get resolutions',
      description:
        'Returns a list of all issue resolution values.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getResolutions',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/resolution', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateResolutionDetails',
    response: {
      201: 'ResolutionId',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue resolutions'],
      summary: 'Create resolution',
      description:
        'Creates an issue resolution.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createResolution',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/resolution/default', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetDefaultResolutionRequest',
    response: {
      204: RestModel.setDefaultResolutionResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue resolutions'],
      summary: 'Set default resolution',
      description:
        'Sets default issue resolution.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setDefaultResolution',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/resolution/move', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReorderIssueResolutionsRequest',
    response: {
      204: RestModel.moveResolutionsResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue resolutions'],
      summary: 'Move resolutions',
      description:
        'Changes the order of issue resolutions.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'moveResolutions',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/resolution/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.searchResolutionsQuery,
    response: { 200: 'PageBeanResolutionJsonBean', 401: 'ErrorCollection' },
    detail: {
      tags: ['Issue resolutions'],
      summary: 'Search resolutions',
      description:
        'Returns a [paginated](#pagination) list of resolutions. The list can contain all resolutions or a subset determined by any combination of these criteria:\n\n *  a list of resolutions IDs.\n *  whether the field configuration is a default. This returns resolutions from company-managed (classic) projects only, as there is no concept of default resolutions in team-managed projects.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'searchResolutions',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/resolution/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getResolutionParams,
    response: { 200: 'Resolution', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue resolutions'],
      summary: 'Get resolution',
      description:
        'Returns an issue resolution value.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getResolution',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/resolution/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateResolutionParams,
    body: 'UpdateResolutionDetails',
    response: {
      204: RestModel.updateResolutionResponse204,
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue resolutions'],
      summary: 'Update resolution',
      description:
        'Updates an issue resolution.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateResolution',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/resolution/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteResolutionParams,
    query: RestModel.deleteResolutionQuery,
    response: {
      303: 'TaskProgressBeanObject',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
      409: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue resolutions'],
      summary: 'Delete resolution',
      description:
        'Deletes an issue resolution.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteResolution',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/role', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getAllProjectRolesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Project roles'],
      summary: 'Get all project roles',
      description:
        "Gets a list of all project roles, complete with project role details and default actors.\n\n### About project roles ###\n\n[Project roles](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-roles/) are a flexible way to to associate users and groups with projects. In Jira Cloud, the list of project roles is shared globally with all projects, but each project can have a different set of actors associated with it (unlike groups, which have the same membership throughout all Jira applications).\n\nProject roles are used in [permission schemes](#api-rest-api-3-permissionscheme-get), [email notification schemes](#api-rest-api-3-notificationscheme-get), [issue security levels](#api-rest-api-3-issuesecurityschemes-get), [comment visibility](#api-rest-api-3-comment-list-post), and workflow conditions.\n\n#### Members and actors ####\n\nIn the Jira REST API, a member of a project role is called an *actor*. An *actor* is a group or user associated with a project role.\n\nActors may be set as [default members](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-roles/#Specifying-'default-members'-for-a-project-role) of the project role or set at the project level:\n\n *  Default actors: Users and groups that are assigned to the project role for all newly created projects. The default actors can be removed at the project level later if desired.\n *  Actors: Users and groups that are associated with a project role for a project, which may differ from the default actors. This enables you to assign a user to different roles in different projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'getAllProjectRoles',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/role', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUpdateRoleRequestBean',
    response: { 200: 'ProjectRole', 400: t.Void(), 401: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Project roles'],
      summary: 'Create project role',
      description:
        'Creates a new project role with no [default actors](#api-rest-api-3-resolution-get). You can use the [Add default actors to project role](#api-rest-api-3-role-id-actors-post) operation to add default actors to the project role after creating it.\n\n*Note that although a new project role is available to all projects upon creation, any default actors that are associated with the project role are not added to projects that existed prior to the role being created.*<\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createProjectRole',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/role/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectRoleByIdParams,
    response: { 200: 'ProjectRole', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project roles'],
      summary: 'Get project role by ID',
      description:
        'Gets the project role details and the default actors associated with the role. The list of default actors is sorted by display name.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getProjectRoleById',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/role/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.fullyUpdateProjectRoleParams,
    body: 'CreateUpdateRoleRequestBean',
    response: { 200: 'ProjectRole', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project roles'],
      summary: 'Fully update project role',
      description:
        "Updates the project role's name and description. You must include both a name and a description in the request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'fullyUpdateProjectRole',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/role/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.partialUpdateProjectRoleParams,
    body: 'CreateUpdateRoleRequestBean',
    response: { 200: 'ProjectRole', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project roles'],
      summary: 'Partial update project role',
      description:
        "Updates either the project role's name or its description.\n\nYou cannot update both the name and description at the same time using this operation. If you send a request with a name and a description only the name is updated.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'partialUpdateProjectRole',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/role/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteProjectRoleParams,
    query: RestModel.deleteProjectRoleQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Project roles'],
      summary: 'Delete project role',
      description:
        'Deletes a project role. You must specify a replacement project role if you wish to delete a project role that is in use.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteProjectRole',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/role/:id/actors', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectRoleActorsForRoleParams,
    response: { 200: 'ProjectRole', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project role actors'],
      summary: 'Get default actors for project role',
      description:
        'Returns the [default actors](#api-rest-api-3-resolution-get) for the project role.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getProjectRoleActorsForRole',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/role/:id/actors', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addProjectRoleActorsToRoleParams,
    body: 'ActorInputBean',
    response: { 200: 'ProjectRole', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project role actors'],
      summary: 'Add default actors to project role',
      description:
        "Adds [default actors](#api-rest-api-3-resolution-get) to a role. You may add groups or users, but you cannot add groups and users in the same request.\n\nChanging a project role's default actors does not affect project role members for projects already created.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'addProjectRoleActorsToRole',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/role/:id/actors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteProjectRoleActorsFromRoleParams,
    query: RestModel.deleteProjectRoleActorsFromRoleQuery,
    response: { 200: 'ProjectRole', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project role actors'],
      summary: 'Delete default actors from project role',
      description:
        "Deletes the [default actors](#api-rest-api-3-resolution-get) from a project role. You may delete a group or user, but you cannot delete a group and a user in the same request.\n\nChanging a project role's default actors does not affect project role members for projects already created.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'deleteProjectRoleActorsFromRole',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/screens', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getScreensQuery,
    response: { 200: 'PageBeanScreen', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Screens'],
      summary: 'Get screens',
      description:
        'Returns a [paginated](#pagination) list of all screens or those specified by one or more screen IDs.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getScreens',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .post('/rest/api/3/screens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScreenDetails',
    response: { 201: 'Screen', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Screens'],
      summary: 'Create screen',
      description:
        'Creates a screen with a default field tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createScreen',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .post('/rest/api/3/screens/addToDefault/:fieldId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.addFieldToDefaultScreenParams,
    response: {
      200: RestModel.addFieldToDefaultScreenResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Screens'],
      summary: 'Add field to default screen',
      description:
        'Adds a field to the default tab of the default screen.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'addFieldToDefaultScreen',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/screens/tabs', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getBulkScreenTabsQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Screen tabs'],
      summary: 'Get bulk screen tabs',
      description:
        'Returns the list of tabs for a bulk of screens.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getBulkScreenTabs',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .put('/rest/api/3/screens/:screenId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateScreenParams,
    body: 'UpdateScreenDetails',
    response: { 200: 'Screen', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Screens'],
      summary: 'Update screen',
      description:
        'Updates a screen. Only screens used in classic projects can be updated.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateScreen',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .delete('/rest/api/3/screens/:screenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteScreenParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Screens'],
      summary: 'Delete screen',
      description:
        'Deletes a screen. A screen cannot be deleted if it is used in a screen scheme, workflow, or workflow draft.\n\nOnly screens used in classic projects can be deleted.',
      operationId: 'deleteScreen',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .get('/rest/api/3/screens/:screenId/availableFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAvailableScreenFieldsParams,
    response: {
      200: RestModel.getAvailableScreenFieldsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Screens'],
      summary: 'Get available screen fields',
      description:
        'Returns the fields that can be added to a tab on a screen.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAvailableScreenFields',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/screens/:screenId/tabs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAllScreenTabsParams,
    query: RestModel.getAllScreenTabsQuery,
    response: {
      200: RestModel.getAllScreenTabsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Screen tabs'],
      summary: 'Get all screen tabs',
      description:
        'Returns the list of tabs for a screen.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) when the project key is specified, providing that the screen is associated with the project through a Screen Scheme and Issue Type Screen Scheme.',
      operationId: 'getAllScreenTabs',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .post('/rest/api/3/screens/:screenId/tabs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addScreenTabParams,
    body: 'ScreenableTab',
    response: { 200: 'ScreenableTab', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Screen tabs'],
      summary: 'Create screen tab',
      description:
        'Creates a tab for a screen.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'addScreenTab',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .put('/rest/api/3/screens/:screenId/tabs/:tabId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.renameScreenTabParams,
    body: 'ScreenableTab',
    response: { 200: 'ScreenableTab', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Screen tabs'],
      summary: 'Update screen tab',
      description:
        'Updates the name of a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'renameScreenTab',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .delete('/rest/api/3/screens/:screenId/tabs/:tabId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteScreenTabParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Screen tabs'],
      summary: 'Delete screen tab',
      description:
        'Deletes a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteScreenTab',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/screens/:screenId/tabs/:tabId/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAllScreenTabFieldsParams,
    query: RestModel.getAllScreenTabFieldsQuery,
    response: {
      200: RestModel.getAllScreenTabFieldsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Screen tab fields'],
      summary: 'Get all screen tab fields',
      description:
        'Returns all fields for a screen tab.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) when the project key is specified, providing that the screen is associated with the project through a Screen Scheme and Issue Type Screen Scheme.',
      operationId: 'getAllScreenTabFields',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .post('/rest/api/3/screens/:screenId/tabs/:tabId/fields', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addScreenTabFieldParams,
    query: RestModel.addScreenTabFieldQuery,
    body: 'AddFieldBean',
    response: {
      200: 'ScreenableField',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Screen tab fields'],
      summary: 'Add screen tab field',
      description:
        'Adds a field to a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'addScreenTabField',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .delete('/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeScreenTabFieldParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Screen tab fields'],
      summary: 'Remove screen tab field',
      description:
        'Removes a field from a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'removeScreenTabField',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .post('/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.moveScreenTabFieldParams,
    body: 'MoveFieldBean',
    response: {
      204: RestModel.moveScreenTabFieldResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Screen tab fields'],
      summary: 'Move screen tab field',
      description:
        'Moves a screen tab field.\n\nIf `after` and `position` are provided in the request, `position` is ignored.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'moveScreenTabField',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .post('/rest/api/3/screens/:screenId/tabs/:tabId/move/:pos', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.moveScreenTabParams,
    response: {
      204: RestModel.moveScreenTabResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Screen tabs'],
      summary: 'Move screen tab',
      description:
        'Moves a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'moveScreenTab',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/screenscheme', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getScreenSchemesQuery,
    response: { 200: 'PageBeanScreenScheme', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Screen schemes'],
      summary: 'Get screen schemes',
      description:
        'Returns a [paginated](#pagination) list of screen schemes.\n\nOnly screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getScreenSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .post('/rest/api/3/screenscheme', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScreenSchemeDetails',
    response: { 201: 'ScreenSchemeId', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Screen schemes'],
      summary: 'Create screen scheme',
      description:
        'Creates a screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createScreenScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/screenscheme/:screenSchemeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateScreenSchemeParams,
    body: 'UpdateScreenSchemeDetails',
    response: {
      204: RestModel.updateScreenSchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Screen schemes'],
      summary: 'Update screen scheme',
      description:
        'Updates a screen scheme. Only screen schemes used in classic projects can be updated.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateScreenScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/screenscheme/:screenSchemeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteScreenSchemeParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Screen schemes'],
      summary: 'Delete screen scheme',
      description:
        'Deletes a screen scheme. A screen scheme cannot be deleted if it is used in an issue type screen scheme.\n\nOnly screens schemes used in classic projects can be deleted.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteScreenScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .get('/rest/api/3/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.searchForIssuesUsingJqlQuery,
    response: { 200: 'SearchResults', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Issue search'],
      summary: 'Currently being removed. Search for issues using JQL (GET)',
      description:
        'Endpoint is currently being removed. [More details](https://developer.atlassian.com/changelog/#CHANGE-2046)\n\nSearches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ).\n\nIf the JQL query expression is too large to be encoded as a query parameter, use the [POST](#api-rest-api-3-search-post) version of this resource.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'searchForIssuesUsingJql',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchRequestBean',
    response: { 200: 'SearchResults', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Issue search'],
      summary: 'Currently being removed. Search for issues using JQL (POST)',
      description:
        'Endpoint is currently being removed. [More details](https://developer.atlassian.com/changelog/#CHANGE-2046)\n\nSearches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ).\n\nThere is a [GET](#api-rest-api-3-search-get) version of this resource that can be used for smaller JQL query expressions.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'searchForIssuesUsingJqlPost',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/search/approximate-count', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JQLCountRequestBean',
    response: { 200: 'JQLCountResultsBean', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Issue search'],
      summary: 'Count issues using JQL',
      description:
        'Provide an estimated count of the issues that match the [JQL](https://confluence.atlassian.com/x/egORLQ). Recent updates might not be immediately visible in the returned output. This endpoint requires JQL to be bounded.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'countIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/search/jql', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.searchAndReconsileIssuesUsingJqlQuery,
    response: { 200: 'SearchAndReconcileResults', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Issue search'],
      summary: 'Search for issues using JQL enhanced search (GET)',
      description:
        'Searches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ). Recent updates might not be immediately visible in the returned search results. If you need [read-after-write](https://developer.atlassian.com/cloud/jira/platform/search-and-reconcile/) consistency, you can utilize the `reconcileIssues` parameter to ensure stronger consistency assurances. This operation can be accessed anonymously.\n\nIf the JQL query expression is too large to be encoded as a query parameter, use the [POST](#api-rest-api-3-search-post) version of this resource.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'searchAndReconsileIssuesUsingJql',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/search/jql', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchAndReconcileRequestBean',
    response: { 200: 'SearchAndReconcileResults', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Issue search'],
      summary: 'Search for issues using JQL enhanced search (POST)',
      description:
        'Searches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ). Recent updates might not be immediately visible in the returned search results. If you need [read-after-write](https://developer.atlassian.com/cloud/jira/platform/search-and-reconcile/) consistency, you can utilize the `reconcileIssues` parameter to ensure stronger consistency assurances. This operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      operationId: 'searchAndReconsileIssuesUsingJqlPost',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/securitylevel/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getIssueSecurityLevelParams,
    response: { 200: 'SecurityLevel', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue security level'],
      summary: 'Get issue security level',
      description:
        'Returns details of an issue security level.\n\nUse [Get issue security scheme](#api-rest-api-3-issuesecurityschemes-id-get) to obtain the IDs of issue security levels associated with the issue security scheme.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getIssueSecurityLevel',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .get('/rest/api/3/serverInfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerInformation', 401: t.Void() },
    detail: {
      tags: ['Server info'],
      summary: 'Get Jira instance info',
      description:
        'Returns information about the Jira instance.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getServerInfo',
      security: [{ basicAuth: [] }, { OAuth2: [] }, {}],
    },
  })
  .get('/rest/api/3/settings/columns', () => { throw new Error('Not implemented') }, {
    response: {
      200: RestModel.getIssueNavigatorDefaultColumnsResponse200,
      401: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Issue navigator settings'],
      summary: 'Get issue navigator default columns',
      description:
        'Returns the default issue navigator columns.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getIssueNavigatorDefaultColumns',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/settings/columns', ({ body }) => { throw new Error('Not implemented') }, {
    body: RestModel.setIssueNavigatorDefaultColumnsBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Issue navigator settings'],
      summary: 'Set issue navigator default columns',
      description:
        'Sets the default issue navigator columns.\n\nThe `columns` parameter accepts a navigable field value and is expressed as HTML form data. To specify multiple columns, pass multiple `columns` parameters. For example, in curl:\n\n`curl -X PUT -d columns=summary -d columns=description https://your-domain.atlassian.net/rest/api/3/settings/columns`\n\nIf no column details are sent, then all default columns are removed.\n\nA navigable field is one that can be used as a column on the issue navigator. Find details of navigable issue columns using [Get fields](#api-rest-api-3-field-get).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'setIssueNavigatorDefaultColumns',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/status', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getStatusesResponse200, 401: t.Void() },
    detail: {
      tags: ['Workflow statuses'],
      summary: 'Get all statuses',
      description:
        'Returns a list of all statuses associated with active workflows.\n\nThis operation can be accessed anonymously.\n\n[Permissions](#permissions) required: *Browse projects* [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) for the project.',
      operationId: 'getStatuses',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/status/:idOrName', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getStatusParams,
    response: { 200: 'StatusDetails', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow statuses'],
      summary: 'Get status',
      description:
        'Returns a status. The status must be associated with an active workflow to be returned.\n\nIf a name is used on more than one status, only the status found first is returned. Therefore, identifying the status by its ID may be preferable.\n\nThis operation can be accessed anonymously.\n\n[Permissions](#permissions) required: *Browse projects* [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) for the project.',
      operationId: 'getStatus',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/statuscategory', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getStatusCategoriesResponse200, 401: t.Void() },
    detail: {
      tags: ['Workflow status categories'],
      summary: 'Get all status categories',
      description:
        'Returns a list of all status categories.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getStatusCategories',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/statuscategory/:idOrKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getStatusCategoryParams,
    response: { 200: 'StatusCategory', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow status categories'],
      summary: 'Get status category',
      description:
        'Returns a status category. Status categories provided a mechanism for categorizing [statuses](#api-rest-api-3-status-idOrName-get).\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getStatusCategory',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getStatusesByIdQuery,
    response: { 200: RestModel.getStatusesByIdResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Status'],
      summary: 'Bulk get statuses',
      description:
        'Returns a list of the statuses specified by one or more status IDs.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      operationId: 'getStatusesById',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/statuses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StatusUpdateRequest',
    response: {
      204: RestModel.updateStatusesResponse204,
      400: t.Void(),
      401: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Status'],
      summary: 'Bulk update statuses',
      description:
        'Updates statuses by ID.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      operationId: 'updateStatuses',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/statuses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StatusCreateRequest',
    response: {
      200: RestModel.createStatusesResponse200,
      400: t.Void(),
      401: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Status'],
      summary: 'Bulk create statuses',
      description:
        'Creates statuses for a global or project scope.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      operationId: 'createStatuses',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.deleteStatusesByIdQuery,
    response: { 204: RestModel.deleteStatusesByIdResponse204, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Status'],
      summary: 'Bulk delete Statuses',
      description:
        'Deletes statuses by ID.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      operationId: 'deleteStatusesById',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/statuses/byNames', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getStatusesByNameQuery,
    response: { 200: RestModel.getStatusesByNameResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Status'],
      summary: 'Bulk get statuses by name',
      description:
        'Returns a list of the statuses specified by one or more status names.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Browse projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      operationId: 'getStatusesByName',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/statuses/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.searchQuery,
    response: { 200: 'PageOfStatuses', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Status'],
      summary: 'Search statuses paginated',
      description:
        'Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/#pagination) list of statuses that match a search on name or project.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      operationId: 'search',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get(
    '/rest/api/3/statuses/:statusId/project/:projectId/issueTypeUsages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getProjectIssueTypeUsagesForStatusParams,
      query: RestModel.getProjectIssueTypeUsagesForStatusQuery,
      response: {
        200: 'StatusProjectIssueTypeUsageDTO',
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Status'],
        summary: 'Get issue type usages by status and project',
        description: 'Returns a page of issue types in a project using a given status.',
        operationId: 'getProjectIssueTypeUsagesForStatus',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get('/rest/api/3/statuses/:statusId/projectUsages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectUsagesForStatusParams,
    query: RestModel.getProjectUsagesForStatusQuery,
    response: { 200: 'StatusProjectUsageDTO', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Status'],
      summary: 'Get project usages by status',
      description: 'Returns a page of projects using a given status.',
      operationId: 'getProjectUsagesForStatus',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/statuses/:statusId/workflowUsages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getWorkflowUsagesForStatusParams,
    query: RestModel.getWorkflowUsagesForStatusQuery,
    response: { 200: 'StatusWorkflowUsageDTO', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Status'],
      summary: 'Get workflow usages by status',
      description: 'Returns a page of workflows using a given status.',
      operationId: 'getWorkflowUsagesForStatus',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/task/:taskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getTaskParams,
    response: { 200: 'TaskProgressBeanObject', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tasks'],
      summary: 'Get task',
      description:
        'Returns the status of a [long-running asynchronous task](#async).\n\nWhen a task has finished, this operation returns the JSON blob applicable to the task. See the documentation of the operation that created the task for details. Task details are not permanently retained. As of September 2019, details are retained for 14 days although this period may change without notice.\n\n**Deprecation notice:** The required OAuth 2.0 scopes will be updated on June 15, 2024.\n\n *  `read:jira-work`\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  Creator of the task.',
      operationId: 'getTask',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/task/:taskId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.cancelTaskParams,
    response: {
      202: RestModel.cancelTaskResponse202,
      400: RestModel.cancelTaskResponse400,
      401: RestModel.cancelTaskResponse401,
      403: RestModel.cancelTaskResponse403,
      404: RestModel.cancelTaskResponse404,
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Cancel task',
      description:
        'Cancels a task.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  Creator of the task.',
      operationId: 'cancelTask',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/uiModifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getUiModificationsQuery,
    response: { 200: 'PageBeanUiModificationDetails', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UI modifications (apps)'],
      summary: 'Get UI modifications',
      description:
        "Gets UI modifications. UI modifications can only be retrieved by Forge apps.\n\n**[Permissions](#permissions) required:** None.\n\nThe new `read:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'getUiModifications',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/uiModifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUiModificationDetails',
    response: {
      201: 'UiModificationIdentifiers',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: 'DetailedErrorCollection',
    },
    detail: {
      tags: ['UI modifications (apps)'],
      summary: 'Create UI modification',
      description:
        "Creates a UI modification. UI modification can only be created by Forge apps.\n\nEach app can define up to 3000 UI modifications. Each UI modification can define up to 1000 contexts. The same context can be assigned to maximum 100 UI modifications.\n\n**Context types:**\n\n *  **Jira contexts:** For Jira view types, use `projectId` and `issueTypeId`. One field can act as a wildcard. Supported Jira views:\n    \n     *  `GIC` \\- Jira global issue create\n     *  `IssueView` \\- Jira issue view\n     *  `IssueTransition` \\- Jira issue transition\n *  **Jira Service Management contexts:** For Jira Service Management view types, use `portalId` and `requestTypeId`. Wildcards are not supported. Supported JSM views:\n    \n     *  `JSMRequestCreate` \\- Jira Service Management request create portal view\n *  **Agent view contexts:** For Agent view types, use `projectId` and `issueTypeId` like Jira contexts, and optionally set `requestTypeId`. `portalId` must not be set. One of `projectId`, `issueTypeId`, or `viewType` can act as a wildcard. Supported Agent views:\n    \n     *  `GICAgentView` \\- Agent view variant of Jira global issue create\n     *  `IssueViewAgentView` \\- Agent view variant of Jira issue view\n     *  `IssueTransitionAgentView` \\- Agent view variant of Jira issue transition\n\n**[Permissions](#permissions) required:**\n\n *  *None* if the UI modification is created without contexts.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for one or more projects, if the UI modification is created with contexts.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'createUiModification',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .put('/rest/api/3/uiModifications/:uiModificationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateUiModificationParams,
    body: 'UpdateUiModificationDetails',
    response: {
      204: RestModel.updateUiModificationResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: 'DetailedErrorCollection',
    },
    detail: {
      tags: ['UI modifications (apps)'],
      summary: 'Update UI modification',
      description:
        "Updates a UI modification. UI modification can only be updated by Forge apps.\n\nEach UI modification can define up to 1000 contexts. The same context can be assigned to maximum 100 UI modifications.\n\n**Context types:**\n\n *  **Jira contexts:** For Jira view types, use `projectId` and `issueTypeId`. One field can act as a wildcard. Supported Jira views:\n    \n     *  `GIC` \\- Jira global issue create\n     *  `IssueView` \\- Jira issue view\n     *  `IssueTransition` \\- Jira issue transition\n *  **Jira Service Management contexts:** For Jira Service Management view types, use `portalId` and `requestTypeId`. Wildcards are not supported. Supported JSM views:\n    \n     *  `JSMRequestCreate` \\- Jira Service Management request create portal view\n *  **Agent view contexts:** For Agent view types, use `projectId` and `issueTypeId` like Jira contexts, and optionally set `requestTypeId`. `portalId` must not be set. One of `projectId`, `issueTypeId`, or `viewType` can act as a wildcard. Supported Agent views:\n    \n     *  `GICAgentView` \\- Agent view variant of Jira global issue create\n     *  `IssueViewAgentView` \\- Agent view variant of Jira issue view\n     *  `IssueTransitionAgentView` \\- Agent view variant of Jira issue transition\n\n**[Permissions](#permissions) required:**\n\n *  *None* if the UI modification is created without contexts.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for one or more projects, if the UI modification is created with contexts.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'updateUiModification',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .delete('/rest/api/3/uiModifications/:uiModificationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteUiModificationParams,
    response: {
      204: RestModel.deleteUiModificationResponse204,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['UI modifications (apps)'],
      summary: 'Delete UI modification',
      description:
        "Deletes a UI modification. All the contexts that belong to the UI modification are deleted too. UI modification can only be deleted by Forge apps.\n\n**[Permissions](#permissions) required:** None.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'deleteUiModification',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .get('/rest/api/3/universal_avatar/type/:type/owner/:owningObjectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAvatarsParams,
    response: { 200: 'Avatars', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Avatars'],
      summary: 'Get avatars',
      description:
        'Returns the system and custom avatars for a project, issue type or priority.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  for custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  for custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.\n *  for system avatars, none.\n *  for priority avatars, none.',
      operationId: 'getAvatars',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .post(
    '/rest/api/3/universal_avatar/type/:type/owner/:owningObjectId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.storeAvatarParams,
      query: RestModel.storeAvatarQuery,
      response: { 201: 'Avatar', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Avatars'],
        summary: 'Load avatar',
        description:
          "Loads a custom avatar for a project, issue type or priority.\n\nSpecify the avatar's local file location in the body of the request. Also, include the following headers:\n\n *  `X-Atlassian-Token: no-check` To prevent XSRF protection blocking the request, for more information see [Special Headers](#special-request-headers).\n *  `Content-Type: image/image type` Valid image types are JPEG, GIF, or PNG.\n\nFor example:  \n`curl --request POST `\n\n`--user email@example.com:<api_token> `\n\n`--header 'X-Atlassian-Token: no-check' `\n\n`--header 'Content-Type: image/< image_type>' `\n\n`--data-binary \"<@/path/to/file/with/your/avatar>\" `\n\n`--url 'https://your-domain.atlassian.net/rest/api/3/universal_avatar/type/{type}/owner/{entityId}'`\n\nThe avatar is cropped to a square. If no crop parameters are specified, the square originates at the top left of the image. The length of the square's sides is set to the smaller of the height or width of the image.\n\nThe cropped image is then used to create avatars of 16x16, 24x24, 32x32, and 48x48 in size.\n\nAfter creating the avatar use:\n\n *  [Update issue type](#api-rest-api-3-issuetype-id-put) to set it as the issue type's displayed avatar.\n *  [Set project avatar](#api-rest-api-3-project-projectIdOrKey-avatar-put) to set it as the project's displayed avatar.\n *  [Update priority](#api-rest-api-3-priority-id-put) to set it as the priority's displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
        operationId: 'storeAvatar',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
      },
    },
  )
  .delete(
    '/rest/api/3/universal_avatar/type/:type/owner/:owningObjectId/avatar/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.deleteAvatarParams,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Avatars'],
        summary: 'Delete avatar',
        description:
          'Deletes an avatar from a project, issue type or priority.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'deleteAvatar',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
      },
    },
  )
  .get('/rest/api/3/universal_avatar/view/type/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAvatarImageByTypeParams,
    query: RestModel.getAvatarImageByTypeQuery,
    response: {
      200: 'StreamingResponseBody',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Avatars'],
      summary: 'Get avatar image by type',
      description:
        'Returns the default project, issue type or priority avatar image.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      operationId: 'getAvatarImageByType',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/universal_avatar/view/type/:type/avatar/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAvatarImageByIDParams,
    query: RestModel.getAvatarImageByIDQuery,
    response: {
      200: 'StreamingResponseBody',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Avatars'],
      summary: 'Get avatar image by ID',
      description:
        'Returns a project, issue type or priority avatar image by ID.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  For system avatars, none.\n *  For custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  For custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.\n *  For priority avatars, none.',
      operationId: 'getAvatarImageByID',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/universal_avatar/view/type/:type/owner/:entityId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAvatarImageByOwnerParams,
    query: RestModel.getAvatarImageByOwnerQuery,
    response: {
      200: 'StreamingResponseBody',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      404: 'ErrorCollection',
    },
    detail: {
      tags: ['Avatars'],
      summary: 'Get avatar image by owner',
      description:
        'Returns the avatar image for a project, issue type or priority.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  For system avatars, none.\n *  For custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  For custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.\n *  For priority avatars, none.',
      operationId: 'getAvatarImageByOwner',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getUserQuery,
    response: { 200: 'User', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get user',
      description:
        "Returns a user.\n\nPrivacy controls are applied to the response based on the user's preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'getUser',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .post('/rest/api/3/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewUserDetails',
    response: { 200: 'User', 201: 'User', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Create user',
      description:
        'Creates a user. This resource is retained for legacy compatibility. As soon as a more suitable alternative is available this resource will be deprecated.\n\n**Note:** This API does not support Forge apps.\n\nIf the user exists and has access to Jira, the operation returns a 201 status. If the user exists but does not have access to Jira & no new jira-products are requested, the operation returns a 400 status.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). The caller has to be an **organization admin**.',
      operationId: 'createUser',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .delete('/rest/api/3/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.removeUserQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete user',
      description:
        "Deletes a user. If the operation completes successfully then the user is removed from Jira's user base. This operation does not delete the user's Atlassian account.\n\n**[Permissions](#permissions) required:** Site administration (that is, membership of the *site-admin* [group](https://confluence.atlassian.com/x/24xjL)).",
      operationId: 'removeUser',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .get('/rest/api/3/user/assignable/multiProjectSearch', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findBulkAssignableUsersQuery,
    response: {
      200: RestModel.findBulkAssignableUsersResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['User search'],
      summary: 'Find users assignable to projects',
      description:
        "Returns a list of users who can be assigned issues in one or more projects. The list may be restricted to users whose attributes match a string.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that can be assigned issues in the projects. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who can be assigned issues in the projects, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for each project specified in `projectKeys`.",
      operationId: 'findBulkAssignableUsers',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .get('/rest/api/3/user/assignable/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findAssignableUsersQuery,
    response: {
      200: RestModel.findAssignableUsersResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['User search'],
      summary: 'Find users assignable to issues',
      description:
        "Returns a list of users that can be assigned to an issue. Use this operation to find the list of users who can be assigned to:\n\n *  a new issue, by providing the `projectKeyOrId`.\n *  an updated issue, by providing the `issueKey` or `issueId`.\n *  to an issue during a transition (workflow action), by providing the `issueKey` or `issueId` and the transition id in `actionDescriptorId`. You can obtain the IDs of an issue's valid transitions using the `transitions` option in the `expand` parameter of [ Get issue](#api-rest-api-3-issue-issueIdOrKey-get).\n\nIn all these cases, you can pass an account ID to determine if a user can be assigned to an issue. The user is returned in the response if they can be assigned to the issue or issue transition.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that can be assigned the issue. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who can be assigned the issue, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Assign issues* [project permission](https://confluence.atlassian.com/x/yodKLg)",
      operationId: 'findAssignableUsers',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .get('/rest/api/3/user/bulk', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.bulkGetUsersQuery,
    response: { 200: 'PageBeanUser', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Bulk get users',
      description:
        'Returns a [paginated](#pagination) list of the users specified by one or more account IDs.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'bulkGetUsers',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .get('/rest/api/3/user/bulk/migration', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.bulkGetUsersMigrationQuery,
    response: { 200: RestModel.bulkGetUsersMigrationResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get account IDs for users',
      description:
        'Returns the account IDs for the users specified in the `key` or `username` parameters. Note that multiple `key` or `username` parameters can be specified.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'bulkGetUsersMigration',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .get('/rest/api/3/user/columns', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getUserDefaultColumnsQuery,
    response: {
      200: RestModel.getUserDefaultColumnsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get user default columns',
      description:
        "Returns the default [issue table columns](https://confluence.atlassian.com/x/XYdKLg) for the user. If `accountId` is not passed in the request, the calling user's details are returned.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLgl), to get the column details for any user.\n *  Permission to access Jira, to get the calling user's column details.",
      operationId: 'getUserDefaultColumns',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .put('/rest/api/3/user/columns', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.setUserColumnsQuery,
    body: RestModel.setUserColumnsBody,
    response: {
      200: RestModel.setUserColumnsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Set user default columns',
      description:
        "Sets the default [ issue table columns](https://confluence.atlassian.com/x/XYdKLg) for the user. If an account ID is not passed, the calling user's default columns are set. If no column details are sent, then all default columns are removed.\n\nThe parameters for this resource are expressed as HTML form data. For example, in curl:\n\n`curl -X PUT -d columns=summary -d columns=description https://your-domain.atlassian.net/rest/api/3/user/columns?accountId=5b10ac8d82e05b22cc7d4ef5'`\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to set the columns on any user.\n *  Permission to access Jira, to set the calling user's columns.",
      operationId: 'setUserColumns',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .delete('/rest/api/3/user/columns', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.resetUserColumnsQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Reset user default columns',
      description:
        "Resets the default [ issue table columns](https://confluence.atlassian.com/x/XYdKLg) for the user to the system default. If `accountId` is not passed, the calling user's default columns are reset.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to set the columns on any user.\n *  Permission to access Jira, to set the calling user's columns.",
      operationId: 'resetUserColumns',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }, {}],
    },
  })
  .get('/rest/api/3/user/email', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getUserEmailQuery,
    response: {
      200: 'UnrestrictedUserEmail',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get user email',
      description:
        "Returns a user's email address regardless of the user's profile visibility settings. For Connect apps, this API is only available to apps approved by Atlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603). For Forge apps, this API only supports access via asApp() requests.",
      operationId: 'getUserEmail',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/rest/api/3/user/email/bulk', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getUserEmailBulkQuery,
    response: { 200: 'UnrestrictedUserEmail', 400: t.Void(), 401: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Get user email bulk',
      description:
        "Returns a user's email address regardless of the user's profile visibility settings. For Connect apps, this API is only available to apps approved by Atlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603). For Forge apps, this API only supports access via asApp() requests.",
      operationId: 'getUserEmailBulk',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/rest/api/3/user/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getUserGroupsQuery,
    response: {
      200: RestModel.getUserGroupsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get user groups',
      description:
        'Returns the groups to which a user belongs.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getUserGroups',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .get('/rest/api/3/user/permission/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findUsersWithAllPermissionsQuery,
    response: {
      200: RestModel.findUsersWithAllPermissionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['User search'],
      summary: 'Find users with permissions',
      description:
        "Returns a list of users who fulfill these criteria:\n\n *  their user attributes match a search string.\n *  they have a set of permissions for a project or issue.\n\nIf no search string is provided, a list of all users with the permissions is returned.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the search string and have permission for the project or issue. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the search string and have permission for the project or issue, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to get users for any project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project, to get users for that project.",
      operationId: 'findUsersWithAllPermissions',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .get('/rest/api/3/user/picker', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findUsersForPickerQuery,
    response: { 200: 'FoundUsers', 400: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['User search'],
      summary: 'Find users for picker',
      description:
        "Returns a list of users whose attributes match the query term. The returned object includes the `html` field where the matched query term is highlighted with the HTML strong tag. A list of account IDs can be provided to exclude users from the results.\n\nThis operation takes the users in the range defined by `maxResults`, up to the thousandth user, and then returns only the users from that range that match the query term. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the query term, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls and calls by users without the required permission return search results for an exact name match only.",
      operationId: 'findUsersForPicker',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .get('/rest/api/3/user/properties', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getUserPropertyKeysQuery,
    response: { 200: 'PropertyKeys', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User properties'],
      summary: 'Get user property keys',
      description:
        "Returns the keys of all properties for a user.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to access the property keys on any user.\n *  Access to Jira, to access the calling user's property keys.",
      operationId: 'getUserPropertyKeys',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .get('/rest/api/3/user/properties/:propertyKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getUserPropertyParams,
    query: RestModel.getUserPropertyQuery,
    response: { 200: 'EntityProperty', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User properties'],
      summary: 'Get user property',
      description:
        "Returns the value of a user's property. If no property key is provided [Get user property keys](#api-rest-api-3-user-properties-get) is called.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to get a property from any user.\n *  Access to Jira, to get a property from the calling user's record.",
      operationId: 'getUserProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .put('/rest/api/3/user/properties/:propertyKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.setUserPropertyParams,
    query: RestModel.setUserPropertyQuery,
    body: RestModel.setUserPropertyBody,
    response: {
      200: RestModel.setUserPropertyResponse200,
      201: RestModel.setUserPropertyResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
    },
    detail: {
      tags: ['User properties'],
      summary: 'Set user property',
      description:
        "Sets the value of a user's property. Use this resource to store custom data against a user.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to set a property on any user.\n *  Access to Jira, to set a property on the calling user's record.",
      operationId: 'setUserProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .delete('/rest/api/3/user/properties/:propertyKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteUserPropertyParams,
    query: RestModel.deleteUserPropertyQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['User properties'],
      summary: 'Delete user property',
      description:
        "Deletes a property from a user.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to delete a property from any user.\n *  Access to Jira, to delete a property from the calling user's record.",
      operationId: 'deleteUserProperty',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }],
    },
  })
  .get('/rest/api/3/user/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findUsersQuery,
    response: { 200: RestModel.findUsersResponse200, 400: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['User search'],
      summary: 'Find users',
      description:
        "Returns a list of active users that match the search string and property.\n\nThis operation first applies a filter to match the search string and property, and then takes the filtered users in the range defined by `startAt` and `maxResults`, up to the thousandth user. To get all the users who match the search string and property, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nThis operation can be accessed anonymously.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls or calls by users without the required permission return empty search results.",
      operationId: 'findUsers',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .get('/rest/api/3/user/search/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findUsersByQueryQuery,
    response: {
      200: 'PageBeanUser',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      408: 'ErrorCollection',
    },
    detail: {
      tags: ['User search'],
      summary: 'Find users by query',
      description:
        'Finds users with a structured query and returns a [paginated](#pagination) list of user details.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the structured query. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the structured query, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\nThe query statements are:\n\n *  `is assignee of PROJ` Returns the users that are assignees of at least one issue in project *PROJ*.\n *  `is assignee of (PROJ-1, PROJ-2)` Returns users that are assignees on the issues *PROJ-1* or *PROJ-2*.\n *  `is reporter of (PROJ-1, PROJ-2)` Returns users that are reporters on the issues *PROJ-1* or *PROJ-2*.\n *  `is watcher of (PROJ-1, PROJ-2)` Returns users that are watchers on the issues *PROJ-1* or *PROJ-2*.\n *  `is voter of (PROJ-1, PROJ-2)` Returns users that are voters on the issues *PROJ-1* or *PROJ-2*.\n *  `is commenter of (PROJ-1, PROJ-2)` Returns users that have posted a comment on the issues *PROJ-1* or *PROJ-2*.\n *  `is transitioner of (PROJ-1, PROJ-2)` Returns users that have performed a transition on issues *PROJ-1* or *PROJ-2*.\n *  `[propertyKey].entity.property.path is "property value"` Returns users with the entity property value. For example, if user property `location` is set to value `{"office": {"country": "AU", "city": "Sydney"}}`, then it\'s possible to use `[location].office.city is "Sydney"` to match the user.\n\nThe list of issues can be extended as needed, as in *(PROJ-1, PROJ-2, ... PROJ-n)*. Statements can be combined using the `AND` and `OR` operators to form more complex queries. For example:\n\n`is assignee of PROJ AND [propertyKey].entity.property.path is "property value"`',
      operationId: 'findUsersByQuery',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .get('/rest/api/3/user/search/query/key', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findUserKeysByQueryQuery,
    response: {
      200: 'PageBeanUserKey',
      400: 'ErrorCollection',
      401: 'ErrorCollection',
      403: 'ErrorCollection',
      408: 'ErrorCollection',
    },
    detail: {
      tags: ['User search'],
      summary: 'Find user keys by query',
      description:
        'Finds users with a structured query and returns a [paginated](#pagination) list of user keys.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the structured query. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the structured query, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\nThe query statements are:\n\n *  `is assignee of PROJ` Returns the users that are assignees of at least one issue in project *PROJ*.\n *  `is assignee of (PROJ-1, PROJ-2)` Returns users that are assignees on the issues *PROJ-1* or *PROJ-2*.\n *  `is reporter of (PROJ-1, PROJ-2)` Returns users that are reporters on the issues *PROJ-1* or *PROJ-2*.\n *  `is watcher of (PROJ-1, PROJ-2)` Returns users that are watchers on the issues *PROJ-1* or *PROJ-2*.\n *  `is voter of (PROJ-1, PROJ-2)` Returns users that are voters on the issues *PROJ-1* or *PROJ-2*.\n *  `is commenter of (PROJ-1, PROJ-2)` Returns users that have posted a comment on the issues *PROJ-1* or *PROJ-2*.\n *  `is transitioner of (PROJ-1, PROJ-2)` Returns users that have performed a transition on issues *PROJ-1* or *PROJ-2*.\n *  `[propertyKey].entity.property.path is "property value"` Returns users with the entity property value. For example, if user property `location` is set to value `{"office": {"country": "AU", "city": "Sydney"}}`, then it\'s possible to use `[location].office.city is "Sydney"` to match the user.\n\nThe list of issues can be extended as needed, as in *(PROJ-1, PROJ-2, ... PROJ-n)*. Statements can be combined using the `AND` and `OR` operators to form more complex queries. For example:\n\n`is assignee of PROJ AND [propertyKey].entity.property.path is "property value"`',
      operationId: 'findUserKeysByQuery',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }],
    },
  })
  .get('/rest/api/3/user/viewissue/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.findUsersWithBrowsePermissionQuery,
    response: {
      200: RestModel.findUsersWithBrowsePermissionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['User search'],
      summary: 'Find users with browse permission',
      description:
        "Returns a list of users who fulfill these criteria:\n\n *  their user attributes match a search string.\n *  they have permission to browse issues.\n\nUse this resource to find users who can browse:\n\n *  an issue, by providing the `issueKey`.\n *  any issue in a project, by providing the `projectKey`.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the search string and have permission to browse issues. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the search string and have permission to browse issues, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls and calls by users without the required permission return empty search results.",
      operationId: 'findUsersWithBrowsePermission',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .get('/rest/api/3/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllUsersDefaultQuery,
    response: {
      200: RestModel.getAllUsersDefaultResponse200,
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get all users default',
      description:
        "Returns a list of all users, including active users, inactive users and previously deleted users that have an Atlassian account.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'getAllUsersDefault',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .get('/rest/api/3/users/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllUsersQuery,
    response: {
      200: RestModel.getAllUsersResponse200,
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Get all users',
      description:
        "Returns a list of all users, including active users, inactive users and previously deleted users that have an Atlassian account.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'getAllUsers',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-user'] }, {}],
    },
  })
  .post('/rest/api/3/version', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Version',
    response: {
      201: 'Version',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      422: 'LimitExceededResponseBean',
    },
    detail: {
      tags: ['Project versions'],
      summary: 'Create version',
      description:
        'Creates a project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the version is added to.',
      operationId: 'createVersion',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/version/:versionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getVersionParams,
    query: RestModel.getVersionQuery,
    response: { 200: 'Version', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project versions'],
      summary: 'Get version',
      description:
        'Returns a project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the version.',
      operationId: 'getVersion',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/version/:versionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateVersionParams,
    body: 'Version',
    response: { 200: 'Version', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project versions'],
      summary: 'Update version',
      description:
        'Updates a project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.',
      operationId: 'updateVersion',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .delete('/rest/api/3/version/:versionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteVersionParams,
    query: RestModel.deleteVersionQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project versions'],
      summary: 'Delete version',
      description:
        'Deletes a project version.\n\nDeprecated, use [ Delete and replace version](#api-rest-api-3-version-id-removeAndSwap-post) that supports swapping version values in custom fields, in addition to the swapping for `fixVersion` and `affectedVersion` provided in this resource.\n\nAlternative versions can be provided to update issues that use the deleted version in `fixVersion` or `affectedVersion`. If alternatives are not provided, occurrences of `fixVersion` and `affectedVersion` that contain the deleted version are cleared.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.',
      operationId: 'deleteVersion',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .put('/rest/api/3/version/:versionId/mergeto/:moveIssuesTo', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.mergeVersionsParams,
    response: {
      204: RestModel.mergeVersionsResponse204,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project versions'],
      summary: 'Merge versions',
      description:
        'Merges two project versions. The merge is completed by deleting the version specified in `id` and replacing any occurrences of its ID in `fixVersion` with the version ID specified in `moveIssuesTo`.\n\nConsider using [ Delete and replace version](#api-rest-api-3-version-id-removeAndSwap-post) instead. This resource supports swapping version values in `fixVersion`, `affectedVersion`, and custom fields.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.',
      operationId: 'mergeVersions',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .post('/rest/api/3/version/:versionId/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.moveVersionParams,
    body: 'VersionMoveBean',
    response: { 200: 'Version', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project versions'],
      summary: 'Move version',
      description:
        "Modifies the version's sequence within the project, which affects the display order of the versions in Jira.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.",
      operationId: 'moveVersion',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/version/:versionId/relatedIssueCounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getVersionRelatedIssuesParams,
    response: { 200: 'VersionIssueCounts', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project versions'],
      summary: "Get version's related issues count",
      description:
        'Returns the following counts for a version:\n\n *  Number of issues where the `fixVersion` is set to the version.\n *  Number of issues where the `affectedVersion` is set to the version.\n *  Number of issues where a version custom field is set to the version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.',
      operationId: 'getVersionRelatedIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/version/:versionId/relatedwork', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getRelatedWorkParams,
    response: {
      200: RestModel.getRelatedWorkResponse200,
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Project versions'],
      summary: 'Get related work',
      description:
        'Returns related work items for the given version id.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the version.',
      operationId: 'getRelatedWork',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .put('/rest/api/3/version/:versionId/relatedwork', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateRelatedWorkParams,
    body: 'VersionRelatedWork',
    response: {
      200: 'VersionRelatedWork',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project versions'],
      summary: 'Update related work',
      description:
        "Updates the given related work. You can only update generic link related works via Rest APIs. Any archived version related works can't be edited.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Resolve issues:* and *Edit issues* [Managing project permissions](https://confluence.atlassian.com/adminjiraserver/managing-project-permissions-938847145.html) for the project that contains the version.",
      operationId: 'updateRelatedWork',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/version/:versionId/relatedwork', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.createRelatedWorkParams,
    body: 'VersionRelatedWork',
    response: {
      201: 'VersionRelatedWork',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project versions'],
      summary: 'Create related work',
      description:
        'Creates a related work for the given version. You can only create a generic link type of related works via this API. relatedWorkId will be auto-generated UUID, that does not need to be provided.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Resolve issues:* and *Edit issues* [Managing project permissions](https://confluence.atlassian.com/adminjiraserver/managing-project-permissions-938847145.html) for the project that contains the version.',
      operationId: 'createRelatedWork',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .post('/rest/api/3/version/:versionId/removeAndSwap', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteAndReplaceVersionParams,
    body: 'DeleteAndReplaceVersionBean',
    response: {
      204: RestModel.deleteAndReplaceVersionResponse204,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Project versions'],
      summary: 'Delete and replace version',
      description:
        'Deletes a project version.\n\nAlternative versions can be provided to update issues that use the deleted version in `fixVersion`, `affectedVersion`, or any version picker custom fields. If alternatives are not provided, occurrences of `fixVersion`, `affectedVersion`, and any version picker custom field, that contain the deleted version, are cleared. Any replacement version must be in the same project as the version being deleted and cannot be the version being deleted.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.',
      operationId: 'deleteAndReplaceVersion',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }, {}],
    },
  })
  .get('/rest/api/3/version/:versionId/unresolvedIssueCount', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getVersionUnresolvedIssuesParams,
    response: { 200: 'VersionUnresolvedIssuesCount', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project versions'],
      summary: "Get version's unresolved issues count",
      description:
        'Returns counts of the issues and unresolved issues for the project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.',
      operationId: 'getVersionUnresolvedIssues',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }, {}],
    },
  })
  .delete('/rest/api/3/version/:versionId/relatedwork/:relatedWorkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteRelatedWorkParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Project versions'],
      summary: 'Delete related work',
      description:
        'Deletes the given related work for the given version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Resolve issues:* and *Edit issues* [Managing project permissions](https://confluence.atlassian.com/adminjiraserver/managing-project-permissions-938847145.html) for the project that contains the version.',
      operationId: 'deleteRelatedWork',
      security: [{ basicAuth: [] }, { OAuth2: ['write:jira-work'] }, {}],
    },
  })
  .get('/rest/api/3/webhook', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getDynamicWebhooksForAppQuery,
    response: { 200: 'PageBeanWebhook', 400: 'ErrorCollection', 403: 'ErrorCollection' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get dynamic webhooks for app',
      description:
        'Returns a [paginated](#pagination) list of the webhooks registered by the calling app.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.',
      operationId: 'getDynamicWebhooksForApp',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work', 'manage:jira-webhook'] }],
    },
  })
  .post('/rest/api/3/webhook', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookRegistrationDetails',
    response: {
      200: 'ContainerForRegisteredWebhooks',
      400: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Register dynamic webhooks',
      description:
        'Registers webhooks.\n\n**NOTE:** for non-public OAuth apps, webhooks are delivered only if there is a match between the app owner and the user who registered a dynamic webhook.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.',
      operationId: 'registerDynamicWebhooks',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work', 'manage:jira-webhook'] }],
    },
  })
  .delete('/rest/api/3/webhook', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContainerForWebhookIDs',
    response: { 202: t.Void(), 400: 'ErrorCollection', 403: 'ErrorCollection' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete webhooks by ID',
      description:
        'Removes webhooks by ID. Only webhooks registered by the calling app are removed. If webhooks created by other apps are specified, they are ignored.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.',
      operationId: 'deleteWebhookById',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work', 'manage:jira-webhook'] }],
    },
  })
  .get('/rest/api/3/webhook/failed', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getFailedWebhooksQuery,
    response: { 200: 'FailedWebhooks', 400: 'ErrorCollection', 403: 'ErrorCollection' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get failed webhooks',
      description:
        'Returns webhooks that have recently failed to be delivered to the requesting app after the maximum number of retries.\n\nAfter 72 hours the failure may no longer be returned by this operation.\n\nThe oldest failure is returned first.\n\nThis method uses a cursor-based pagination. To request the next page use the failure time of the last webhook on the list as the `failedAfter` value or use the URL provided in `next`.\n\n**[Permissions](#permissions) required:** Only [Connect apps](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) can use this operation.',
      operationId: 'getFailedWebhooks',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work', 'manage:jira-webhook'] }],
    },
  })
  .put('/rest/api/3/webhook/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContainerForWebhookIDs',
    response: { 200: 'WebhooksExpirationDate', 400: 'ErrorCollection', 403: 'ErrorCollection' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Extend webhook life',
      description:
        'Extends the life of webhook. Webhooks registered through the REST API expire after 30 days. Call this operation to keep them alive.\n\nUnrecognized webhook IDs (those that are not found or belong to other apps) are ignored.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.',
      operationId: 'refreshWebhooks',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work', 'manage:jira-webhook'] }],
    },
  })
  .post('/rest/api/3/workflow/history', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowHistoryReadRequest',
    response: { 200: 'WorkflowHistoryReadResponseDTO', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Read workflow version from history',
      description:
        'Returns a workflow and related statuses for a specified workflow id and version number.\n\n**Note:** Stored workflow data expires after 60 days. Additionally, no data from before the 30th of October 2025 is available.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to access all, including project-scoped, workflows\n *  At least one of the *Administer projects* and *View (read-only) workflow* project permissions to access project-scoped workflows',
      operationId: 'readWorkflowFromHistory',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflow/history/list', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.listWorkflowHistoryQuery,
    body: 'WorkflowHistoryListRequest',
    response: { 200: 'WorkflowHistoryListResponseDTO', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'List workflow history entries',
      description:
        'Returns a list of workflow history entries for a specified workflow id.\n\n**Note:** Stored workflow data expires after 60 days. Additionally, no data from before the 30th of October 2025 is available.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to access all, including project-scoped, workflows\n *  At least one of the *Administer projects* and *View (read-only) workflow* project permissions to access project-scoped workflows',
      operationId: 'listWorkflowHistory',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflow/rule/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getWorkflowTransitionRuleConfigurationsQuery,
    response: {
      200: 'PageBeanWorkflowTransitionRules',
      400: 'ErrorCollection',
      403: 'ErrorCollection',
      404: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Workflow transition rules'],
      summary: 'Get workflow transition rule configurations',
      description:
        'Returns a [paginated](#pagination) list of workflows with transition rules. The workflows can be filtered to return only those containing workflow transition rules:\n\n *  of one or more transition rule types, such as [workflow post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/).\n *  matching one or more transition rule keys.\n\nOnly workflows containing transition rules created by the calling [Connect](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) or [Forge](https://developer.atlassian.com/cloud/jira/platform/index/#forge-apps) app are returned.\n\nDue to server-side optimizations, workflows with an empty list of rules may be returned; these workflows can be ignored.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) or [Forge](https://developer.atlassian.com/cloud/jira/platform/index/#forge-apps) apps can use this operation.',
      operationId: 'getWorkflowTransitionRuleConfigurations',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/workflow/rule/config', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowTransitionRulesUpdate',
    response: {
      200: 'WorkflowTransitionRulesUpdateErrors',
      400: 'ErrorCollection',
      403: 'ErrorCollection',
      503: t.Void(),
    },
    detail: {
      tags: ['Workflow transition rules'],
      summary: 'Update workflow transition rule configurations',
      description:
        'Updates configuration of workflow transition rules. The following rule types are supported:\n\n *  [post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/)\n *  [conditions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-condition/)\n *  [validators](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-validator/)\n\nOnly rules created by the calling [Connect](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) or [Forge](https://developer.atlassian.com/cloud/jira/platform/index/#forge-apps) app can be updated.\n\nTo assist with app migration, this operation can be used to:\n\n *  Disable a rule.\n *  Add a `tag`. Use this to filter rules in the [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).\n\nRules are enabled if the `disabled` parameter is not provided.\n\n**Note:** The `draft` parameter in the request body WorkflowId is deprecated and will be removed from this API on [November 2, 2026](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3147).\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) or [Forge](https://developer.atlassian.com/cloud/jira/platform/index/#forge-apps) apps can use this operation.',
      operationId: 'updateWorkflowTransitionRuleConfigurations',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/workflow/rule/config/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowsWithTransitionRulesDetails',
    response: {
      200: 'WorkflowTransitionRulesUpdateErrors',
      400: 'ErrorCollection',
      403: 'ErrorCollection',
    },
    detail: {
      tags: ['Workflow transition rules'],
      summary: 'Delete workflow transition rule configurations',
      description:
        'Deletes workflow transition rules from one or more workflows. These rule types are supported:\n\n *  [post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/)\n *  [conditions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-condition/)\n *  [validators](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-validator/)\n\nOnly rules created by the calling Connect app can be deleted.\n\n**Note:** The `draft` parameter in the request body WorkflowId is deprecated and will be removed from this API on [November 2, 2026](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3147).\n\n**[Permissions](#permissions) required:** Only Connect apps can use this operation.',
      operationId: 'deleteWorkflowTransitionRuleConfigurations',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/rest/api/3/workflow/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getWorkflowsPaginatedQuery,
    response: { 200: 'PageBeanWorkflow', 401: t.Void(), 403: 'ErrorCollection' },
    detail: {
      tags: ['Workflows'],
      summary: 'Get workflows paginated',
      description:
        'This will be removed on [June 1, 2026](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-2569); use [Search workflows](#api-rest-api-3-workflows-search-get) instead.\n\nReturns a [paginated](#pagination) list of published classic workflows. When workflow names are specified, details of those workflows are returned. Otherwise, all published classic workflows are returned.\n\nThis operation does not return next-gen workflows.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getWorkflowsPaginated',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-project'] }],
    },
  })
  .delete('/rest/api/3/workflow/:workflowId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteInactiveWorkflowParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Delete inactive workflow',
      description:
        'Deletes a workflow.\n\nThe workflow cannot be deleted if it is:\n\n *  an active workflow.\n *  a system workflow.\n *  associated with any workflow scheme.\n *  associated with any draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteInactiveWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get(
    '/rest/api/3/workflow/:workflowId/project/:projectId/issueTypeUsages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getWorkflowProjectIssueTypeUsagesParams,
      query: RestModel.getWorkflowProjectIssueTypeUsagesQuery,
      response: {
        200: 'WorkflowProjectIssueTypeUsageDTO',
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Workflows'],
        summary: 'Get issue types in a project that are using a given workflow',
        description: 'Returns a page of issue types using a given workflow within a project.',
        operationId: 'getWorkflowProjectIssueTypeUsages',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get('/rest/api/3/workflow/:workflowId/projectUsages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectUsagesForWorkflowParams,
    query: RestModel.getProjectUsagesForWorkflowQuery,
    response: { 200: 'WorkflowProjectUsageDTO', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Get projects using a given workflow',
      description: 'Returns a page of projects using a given workflow.',
      operationId: 'getProjectUsagesForWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflow/:workflowId/workflowSchemes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getWorkflowSchemeUsagesForWorkflowParams,
    query: RestModel.getWorkflowSchemeUsagesForWorkflowQuery,
    response: { 200: 'WorkflowSchemeUsageDTO', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Get workflow schemes which are using a given workflow',
      description: 'Returns a page of workflow schemes using a given workflow.',
      operationId: 'getWorkflowSchemeUsagesForWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowReadRequest',
    response: { 200: 'WorkflowReadResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Bulk get workflows',
      description:
        'Returns a list of workflows and related statuses by providing workflow names, workflow IDs, or project and issue types.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to access all, including project-scoped, workflows\n *  At least one of the *Administer projects* and *View (read-only) workflow* project permissions to access project-scoped workflows',
      operationId: 'readWorkflows',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflows/capabilities', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.workflowCapabilitiesQuery,
    response: { 200: 'WorkflowCapabilities', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Get available workflow capabilities',
      description:
        'Get the list of workflow capabilities for a specific workflow using either the workflow ID, or the project and issue type ID pair. The response includes the scope of the workflow, defined as global/project-based, and a list of project types that the workflow is scoped to. It also includes all rules organised into their broad categories (conditions, validators, actions, triggers, screens) as well as the source location (Atlassian-provided, Connect, Forge).\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to access all, including global-scoped, workflows\n *  *Administer projects* project permissions to access project-scoped workflows\n\nThe current list of Atlassian-provided rules:\n\n#### Validators ####\n\nA validator rule that checks if a user has the required permissions to execute the transition in the workflow.\n\n##### Permission validator #####\n\nA validator rule that checks if a user has the required permissions to execute the transition in the workflow.\n\n    {\n       "ruleKey": "system:check-permission-validator",\n       "parameters": {\n         "permissionKey": "ADMINISTER_PROJECTS"\n       }\n     }\n\nParameters:\n\n *  `permissionKey` The permission required to perform the transition. Allowed values: [built-in Jira permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#built-in-permissions).\n\n##### Parent or child blocking validator #####\n\nA validator to block the child issue\'s transition depending on the parent issue\'s status.\n\n    {\n       "ruleKey" : "system:parent-or-child-blocking-validator"\n       "parameters" : {\n         "blocker" : "PARENT"\n         "statusIds" : "1,2,3"\n       }\n     }\n\nParameters:\n\n *  `blocker` currently only supports `PARENT`.\n *  `statusIds` a comma-separated list of status IDs.\n\n##### Previous status validator #####\n\nA validator that checks if an issue has transitioned through specified previous status(es) before allowing the current transition to occur.\n\n    {\n       "ruleKey": "system:previous-status-validator",\n       "parameters": {\n         "previousStatusIds": "10014",\n         "mostRecentStatusOnly": "true"\n       }\n     }\n\nParameters:\n\n *  `previousStatusIds` a comma-separated list of status IDs, currently only support one ID.\n *  `mostRecentStatusOnly` when `true` only considers the most recent status for the condition evaluation. Allowed values: `true`, `false`.\n\n##### Validate a field value #####\n\nA validation that ensures a specific field\'s value meets the defined criteria before allowing an issue to transition in the workflow.\n\nDepending on the rule type, the result will vary:\n\n###### Field required ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "fieldRequired",\n         "fieldsRequired": "assignee",\n         "ignoreContext": "true",\n         "errorMessage": "An assignee must be set!"\n       }\n     }\n\nParameters:\n\n *  `fieldsRequired` the ID of the field that is required. For a custom field, it would look like `customfield_123`.\n *  `ignoreContext` controls the impact of context settings on field validation. When set to `true`, the validator doesn\'t check a required field if its context isn\'t configured for the current issue. When set to `false`, the validator requires a field even if its context is invalid. Allowed values: `true`, `false`.\n *  `errorMessage` is the error message to display if the user does not provide a value during the transition. A default error message will be shown if you don\'t provide one (Optional).\n\n###### Field changed ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "fieldChanged",\n         "groupsExemptFromValidation": "6862ac20-8672-4f68-896d-4854f5efb79e",\n         "fieldKey": "versions",\n         "errorMessage": "Affect versions must be modified before transition"\n       }\n     }\n\nParameters:\n\n *  `groupsExemptFromValidation` a comma-separated list of group IDs to be exempt from the validation.\n *  `fieldKey` the ID of the field that has changed. For a custom field, it would look like `customfield_123`.\n *  `errorMessage` the error message to display if the user does not provide a value during the transition. A default error message will be shown if you don\'t provide one (Optional).\n\n###### Field has a single value ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "fieldHasSingleValue",\n         "fieldKey": "created",\n         "excludeSubtasks": "true"\n       }\n     }\n\nParameters:\n\n *  `fieldKey` the ID of the field to validate. For a custom field, it would look like `customfield_123`.\n *  `excludeSubtasks` Option to exclude values copied from sub-tasks. Allowed values: `true`, `false`.\n\n###### Field matches regular expression ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "fieldMatchesRegularExpression",\n         "regexp": "[0-9]{4}",\n         "fieldKey": "description",\n         "errorMessage": "Description must contain a 4-digit year"\n       }\n     }\n\nParameters:\n\n *  `regexp` the regular expression used to validate the field\'s content.\n *  `fieldKey` the ID of the field to validate. For a custom field, it would look like `customfield_123`.\n *  `errorMessage` the error message to display if the field value does not match the regular expression. A default error message will be shown if you don\'t provide one (Optional).\n\n###### Date field comparison ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "dateFieldComparison",\n         "date1FieldKey": "duedate",\n         "date2FieldKey": "customfield_10054",\n         "includeTime": "true",\n         "conditionSelected": ">="\n       }\n     }\n\nParameters:\n\n *  `date1FieldKey` the ID of the first field to compare. For a custom field, it would look like `customfield_123`.\n *  `date2FieldKey` the ID of the second field to compare. For a custom field, it would look like `customfield_123`.\n *  `includeTime` if `true`, compares both date and time. Allowed values: `true`, `false`.\n *  `conditionSelected` the condition to compare with. Allowed values: `>`, `>=`, `=`, `<=`, `<`, `!=`.\n\n###### Date range comparison ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "windowDateComparison",\n         "date1FieldKey": "customfield_10009",\n         "date2FieldKey": "customfield_10054",\n         "numberOfDays": "3"\n       }\n     }\n\nParameters:\n\n *  `date1FieldKey` the ID of the first field to compare. For a custom field, it would look like `customfield_123`.\n *  `date2FieldKey` the ID of the second field to compare. For a custom field, it would look like `customfield_123`.\n *  `numberOfDays` maximum number of days past the reference date (`date2FieldKey`) to pass validation.\n\nThis rule is composed by aggregating the following legacy rules:\n\n *  FieldRequiredValidator\n *  FieldChangedValidator\n *  FieldHasSingleValueValidator\n *  RegexpFieldValidator\n *  DateFieldValidator\n *  WindowsDateValidator\n\n##### Pro forma: Forms attached validator #####\n\nValidates that one or more forms are attached to the issue.\n\n    {\n       "ruleKey" : "system:proforma-forms-attached"\n       "parameters" : {}\n     }\n\n##### Proforma: Forms submitted validator #####\n\nValidates that all forms attached to the issue have been submitted.\n\n    {\n       "ruleKey" : "system:proforma-forms-submitted"\n       "parameters" : {}\n     }\n\n#### Conditions ####\n\nConditions enable workflow rules that govern whether a transition can execute.\n\n##### Check field value #####\n\nA condition rule evaluates as true if a specific field\'s value meets the defined criteria. This rule ensures that an issue can only transition to the next step in the workflow if the field\'s value matches the desired condition.\n\n    {\n       "ruleKey": "system:check-field-value",\n       "parameters": {\n         "fieldId": "description",\n         "fieldValue": "[\\"Done\\"]",\n         "comparator": "=",\n         "comparisonType": "STRING"\n       }\n     }\n\nParameters:\n\n *  `fieldId` The ID of the field to check the value of. For non-system fields, it will look like `customfield_123`. Note: `fieldId` is used interchangeably with the idea of `fieldKey` here, they refer to the same field.\n *  `fieldValue` the list of values to check against the field\\\\u2019s value.\n *  `comparator` The comparison logic. Allowed values: `>`, `>=`, `=`, `<=`, `<`, `!=`.\n *  `comparisonType` The type of data being compared. Allowed values: `STRING`, `NUMBER`, `DATE`, `DATE_WITHOUT_TIME`, `OPTIONID`.\n\n##### Restrict issue transition #####\n\nThis rule ensures that issue transitions are restricted based on user accounts, roles, group memberships, and permissions, maintaining control over who can transition an issue. This condition evaluates as `true` if any of the following criteria is met.\n\n    {\n       "ruleKey": "system:restrict-issue-transition",\n       "parameters": {\n         "accountIds": "allow-reporter,5e68ac137d64450d01a77fa0",\n         "roleIds": "10002,10004",\n         "groupIds": "703ff44a-7dc8-4f4b-9aa6-a65bf3574fa4",\n         "permissionKeys": "ADMINISTER_PROJECTS",\n         "groupCustomFields": "customfield_10028",\n         "allowUserCustomFields": "customfield_10072,customfield_10144,customfield_10007",\n         "denyUserCustomFields": "customfield_10107"\n       }\n     }\n\nParameters:\n\n *  `accountIds` a comma-separated list of the user account IDs. It also allows generic values like: `allow-assignee`, `allow-reporter`, and `accountIds` Note: This is only supported in team-managed projects\n *  `roleIds` a comma-separated list of role IDs.\n *  `groupIds` a comma-separated list of group IDs.\n *  `permissionKeys` a comma-separated list of permission keys. Allowed values: [built-in Jira permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#built-in-permissions).\n *  `groupCustomFields` a comma-separated list of group custom field IDs.\n *  `allowUserCustomFields` a comma-separated list of user custom field IDs to allow for issue transition.\n *  `denyUserCustomFields` a comma-separated list of user custom field IDs to deny for issue transition.\n\nThis rule is composed by aggregating the following legacy rules:\n\n *  AllowOnlyAssignee\n *  AllowOnlyReporter\n *  InAnyProjectRoleCondition\n *  InProjectRoleCondition\n *  UserInAnyGroupCondition\n *  UserInGroupCondition\n *  PermissionCondtion\n *  InGroupCFCondition\n *  UserIsInCustomFieldCondition\n\n##### Previous status condition #####\n\nA condition that evaluates based on an issue\'s previous status(es) and specific criteria.\n\n    {\n       "ruleKey" : "system:previous-status-condition"\n       "parameters" : {\n         "previousStatusIds" : "10004",\n         "not": "true",\n         "mostRecentStatusOnly" : "true",\n         "includeCurrentStatus": "true",\n         "ignoreLoopTransitions": "true"\n       }\n     }\n\nParameters:\n\n *  `previousStatusIds` a comma-separated list of status IDs, current only support one ID.\n *  `not` indicates if the condition should be reversed. When `true` it checks that the issue has not been in the selected statuses. Allowed values: `true`, `false`.\n *  `mostRecentStatusOnly` when true only considers the most recent status for the condition evaluation. Allowed values: `true`, `false`.\n *  `includeCurrentStatus` includes the current status when evaluating if the issue has been through the selected statuses. Allowed values: `true`, `false`.\n *  `ignoreLoopTransitions` ignore loop transitions. Allowed values: `true`, `false`.\n\n##### Parent or child blocking condition #####\n\nA condition to block the parent\\\\u2019s issue transition depending on the child\\\\u2019s issue status.\n\n    {\n       "ruleKey" : "system:parent-or-child-blocking-condition"\n       "parameters" : {\n         "blocker" : "CHILD",\n         "statusIds" : "1,2,3"\n       }\n     }\n\nParameters:\n\n *  `blocker` currently only supports `CHILD`.\n *  `statusIds` a comma-separated list of status IDs.\n\n##### Separation of duties #####\n\nA condition preventing the user from performing, if the user has already performed a transition on the issue.\n\n    {\n       "ruleKey": "system:separation-of-duties",\n       "parameters": {\n         "fromStatusId": "10161",\n         "toStatusId": "10160"\n       }\n     }\n\nParameters:\n\n *  `fromStatusId` represents the status ID from which the issue is transitioning. It ensures that the user performing the current transition has not performed any actions when the issue was in the specified status.\n *  `toStatusId` represents the status ID to which the issue is transitioning. It ensures that the user performing the current transition is not the same user who has previously transitioned the issue.\n\n##### Restrict transitions #####\n\nA condition preventing all users from transitioning the issue can also optionally include APIs as well.\n\n    {\n       "ruleKey": "system:restrict-from-all-users",\n       "parameters": {\n         "restrictMode": "users"\n       }\n     }\n\nParameters:\n\n *  `restrictMode` restricts the issue transition including/excluding APIs. Allowed values: `"users"`, `"usersAndAPI"`.\n\n##### Jira Service Management block until approved #####\n\nBlock an issue transition until approval. Note: This is only supported in team-managed projects.\n\n    {\n       "ruleKey": "system:jsd-approvals-block-until-approved",\n       "parameters": {\n         "approvalConfigurationJson": "{"statusExternalUuid...}"\n       }\n     }\n\nParameters:\n\n *  `approvalConfigurationJson` a stringified JSON holding the Jira Service Management approval configuration.\n\n##### Jira Service Management block until rejected #####\n\nBlock an issue transition until rejected. Note: This is only supported in team-managed projects.\n\n    {\n       "ruleKey": "system:jsd-approvals-block-until-rejected",\n       "parameters": {\n         "approvalConfigurationJson": "{"statusExternalUuid...}"\n       }\n     }\n\nParameters:\n\n *  `approvalConfigurationJson` a stringified JSON holding the Jira Service Management approval configuration.\n\n##### Block in progress approval #####\n\nCondition to block issue transition if there is pending approval. Note: This is only supported in company-managed projects.\n\n    {\n       "ruleKey": "system:block-in-progress-approval",\n       "parameters": {}\n     }\n\n#### Post functions ####\n\nPost functions carry out any additional processing required after a workflow transition is executed.\n\n##### Change assignee #####\n\nA post function rule that changes the assignee of an issue after a transition.\n\n    {\n       "ruleKey": "system:change-assignee",\n       "parameters": {\n         "type": "to-selected-user",\n         "accountId": "example-account-id"\n       }\n     }\n\nParameters:\n\n *  `type` the parameter used to determine the new assignee. Allowed values: `to-selected-user`, `to-unassigned`, `to-current-user`, `to-current-user`, `to-default-user`, `to-default-user`\n *  `accountId` the account ID of the user to assign the issue to. This parameter is required only when the type is `"to-selected-user"`.\n\n##### Copy field value #####\n\nA post function that automates the process of copying values between fields during a specific transition, ensuring data consistency and reducing manual effort.\n\n    {\n       "ruleKey": "system:copy-value-from-other-field",\n       "parameters": {\n         "sourceFieldKey": "description",\n         "targetFieldKey": "components",\n         "issueSource": "SAME"\n       }\n     }\n\nParameters:\n\n *  `sourceFieldKey` the field key to copy from. For a custom field, it would look like `customfield_123`\n *  `targetFieldKey` the field key to copy to. For a custom field, it would look like `customfield_123`\n *  `issueSource` `SAME` or `PARENT`. Defaults to `SAME` if no value is provided.\n\n##### Update field #####\n\nA post function that updates or appends a specific field with the given value.\n\n    {\n       "ruleKey": "system:update-field",\n       "parameters": {\n         "field": "customfield_10056",\n         "value": "asdf",\n         "mode": "append"\n       }\n     }\n\nParameters:\n\n *  `field` the ID of the field to update. For a custom field, it would look like `customfield_123`\n *  `value` the value to update the field with.\n *  `mode` `append` or `replace`. Determines if a value will be appended to the current value, or if the current value will be replaced.\n\n##### Trigger webhook #####\n\nA post function that automatically triggers a predefined webhook when a transition occurs in the workflow.\n\n    {\n       "ruleKey": "system:trigger-webhook",\n       "parameters": {\n         "webhookId": "1"\n       }\n     }\n\nParameters:\n\n *  `webhookId` the ID of the webhook.\n\n##### Trigger agent #####\n\nA post function that triggers a Jira AI agent for the issue after the transition runs, using the configured agent and an optional prompt. The agent run is asynchronous: it is scheduled after the transition finishes and does not block the transition.\n\n    {\n       "ruleKey": "system:trigger-agent",\n       "parameters": {\n         "agentId": "712020:3c6d3f05-331a-4488-932e-37c34b704720",\n         "promptValue": ""\n       }\n     }\n\nParameters:\n\n *  `agentId` the identifier of the agent to trigger (the Atlassian account ID of the agent).\n *  `promptValue` optional text passed to the agent as a user prompt after the transition runs; use an empty string if no extra prompt is needed.\n\n#### Screen ####\n\n##### Remind people to update fields #####\n\nA screen rule that prompts users to update a specific field when they interact with an issue screen during a transition. This rule is useful for ensuring that users provide or modify necessary information before moving an issue to the next step in the workflow.\n\n    {\n       "ruleKey": "system:remind-people-to-update-fields",\n       "params": {\n         "remindingFieldIds": "assignee,customfield_10025",\n         "remindingMessage": "The message",\n         "remindingAlwaysAsk": "true"\n       }\n     }\n\nParameters:\n\n *  `remindingFieldIds` a comma-separated list of field IDs. Note: `fieldId` is used interchangeably with the idea of `fieldKey` here, they refer to the same field.\n *  `remindingMessage` the message to display when prompting the users to update the fields.\n *  `remindingAlwaysAsk` always remind to update fields. Allowed values: `true`, `false`.\n\n##### Shared transition screen #####\n\nA common screen that is shared between transitions in a workflow.\n\n    {\n       "ruleKey": "system:transition-screen",\n       "params": {\n         "screenId": "3"\n       }\n     }\n\nParameters:\n\n *  `screenId` the ID of the screen.\n\n#### Connect & Forge ####\n\n##### Connect rules #####\n\nValidator/Condition/Post function for Connect app.\n\n    {\n       "ruleKey": "connect:expression-validator",\n       "parameters": {\n         "appKey": "com.atlassian.app",\n         "config": "",\n         "id": "90ce590f-e90c-4cd3-8281-165ce41f2ac3",\n         "disabled": "false",\n         "tag": ""\n       }\n     }\n\nParameters:\n\n *  `ruleKey` Validator: `connect:expression-validator`, Condition: `connect:expression-condition`, and Post function: `connect:remote-workflow-function`\n *  `appKey` the reference to the Connect app\n *  `config` a JSON payload string describing the configuration\n *  `id` the ID of the rule\n *  `disabled` determine if the Connect app is disabled. Allowed values: `true`, `false`.\n *  `tag` additional tags for the Connect app\n\n##### Forge rules #####\n\nValidator/Condition/Post function for Forge app.\n\n    {\n       "ruleKey": "forge:expression-validator",\n       "parameters": {\n         "key": "ari:cloud:ecosystem::extension/{appId}/{environmentId}/static/{moduleKey}",\n         "config": "{"searchString":"workflow validator"}",\n         "id": "a865ddf6-bb3f-4a7b-9540-c2f8b3f9f6c2",\n         "disabled": "false",\n         "tag": ""\n       }\n     }\n\nParameters:\n\n *  `ruleKey` Validator: `forge:expression-validator`, Condition: `forge:expression-condition`, and Post function: `forge:workflow-post-function`\n *  `key` the identifier for the Forge app\n *  `config` the persistent stringified JSON configuration for the Forge rule\n *  `id` the ID of the Forge rule\n *  `disabled` determine if the Forge app is disabled. Allowed values: `true`, `false`.\n *  `tag` additional tags for the Forge app',
      operationId: 'workflowCapabilities',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflows/copy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowCopyRequest',
    response: {
      200: 'WorkflowCreateResponse',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Copy workflow',
      description:
        'Copies an existing workflow, and the statuses it uses, into a new workflow with the given name. The copy is created in the same scope as the workflow it is copied from. If no description is provided, the copy is created with an empty description.\n\nCopying a workflow requires permission both to read the workflow being copied and to create the copy, which is created in the same scope as its source.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to copy all, including project-scoped, workflows\n *  To copy a project-scoped workflow, either the *Edit workflows* project permission, or both the *View (read-only) workflow* and *Administer projects* project permissions',
      operationId: 'copyWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflows/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowCreateRequest',
    response: { 200: 'WorkflowCreateResponse', 400: t.Void(), 401: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Bulk create workflows',
      description:
        'Create workflows and related statuses.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to create all, including global-scoped, workflows\n *  *Administer projects* project permissions to create project-scoped workflows',
      operationId: 'createWorkflows',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflows/create/validation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowCreateValidateRequest',
    response: { 200: 'WorkflowValidationErrorList', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Validate create workflows',
      description:
        'Validate the payload for bulk create workflows.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to create all, including global-scoped, workflows\n *  *Administer projects* project permissions to create project-scoped workflows',
      operationId: 'validateCreateWorkflows',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflows/defaultEditor', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DefaultWorkflowEditorResponse' },
    detail: {
      tags: ['Workflows'],
      summary: "Get the user's default workflow editor",
      description:
        "Get the user's default workflow editor. This can be either the new editor or the legacy editor.",
      operationId: 'getDefaultEditor',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflows/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowPreviewRequest',
    response: { 200: 'WorkflowPreviewResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Preview workflow',
      description:
        'Returns a requested workflow within a given project. The response provides a read-only preview of the workflow, omitting full configuration details.\n\n**[Permissions](#permissions) required:**\n\n *  At least one of the *Administer projects* and *View (read-only) workflow* project permissions',
      operationId: 'readWorkflowPreviews',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflows/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.searchWorkflowsQuery,
    response: { 200: 'WorkflowSearchResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Search workflows',
      description:
        'Returns a [paginated](#pagination) list of global and project workflows. If workflow names are specified in the query string, details of those workflows are returned. Otherwise, all workflows are returned.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to access all, including project-scoped, workflows\n *  At least one of the *Administer projects* and *View (read-only) workflow* project permissions to access project-scoped workflows',
      operationId: 'searchWorkflows',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflows/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowUpdateRequest',
    response: { 200: 'WorkflowUpdateResponse', 400: t.Void(), 401: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Bulk update workflows',
      description:
        'Update workflows and related statuses.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to create all, including global-scoped, workflows\n *  *Administer projects* project permissions to create project-scoped workflows',
      operationId: 'updateWorkflows',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflows/update/validation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowUpdateValidateRequestBean',
    response: { 200: 'WorkflowValidationErrorList', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Validate update workflows',
      description:
        'Validate the payload for bulk update workflows.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to create all, including global-scoped, workflows\n *  *Administer projects* project permissions to create project-scoped workflows',
      operationId: 'validateUpdateWorkflows',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflowscheme', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllWorkflowSchemesQuery,
    response: { 200: 'PageBeanWorkflowScheme', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Get all workflow schemes',
      description:
        'Returns a [paginated](#pagination) list of all workflow schemes, not including draft workflow schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getAllWorkflowSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflowscheme', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowScheme',
    response: { 201: 'WorkflowScheme', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Create workflow scheme',
      description:
        'Creates a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createWorkflowScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflowscheme/project', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getWorkflowSchemeProjectAssociationsQuery,
    response: {
      200: 'ContainerOfWorkflowSchemeAssociations',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Workflow scheme project associations'],
      summary: 'Get workflow scheme project associations',
      description:
        'Returns a list of the workflow schemes associated with a list of projects. Each returned workflow scheme includes a list of the requested projects associated with it. Any team-managed or non-existent projects in the request are ignored and no errors are returned.\n\nIf the project is associated with the `Default Workflow Scheme` no ID is returned. This is because the way the `Default Workflow Scheme` is stored means it has no ID.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getWorkflowSchemeProjectAssociations',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/workflowscheme/project', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowSchemeProjectAssociation',
    response: {
      204: RestModel.assignSchemeToProjectResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Workflow scheme project associations'],
      summary: 'Assign workflow scheme to project',
      description:
        'Assigns a workflow scheme to a project. This operation is performed only when there are no issues in the project.\n\nWorkflow schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'assignSchemeToProject',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflowscheme/project/switch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowSchemeProjectSwitchBean',
    response: { 303: 'TaskProgressBeanObject', 400: t.Void(), 401: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Switch workflow scheme for project',
      description:
        "Switches a workflow scheme for a project.\n\nWorkflow schemes can only be assigned to classic projects.\n\n**Calculating required mappings:** If statuses from the current workflow scheme won't exist in the target workflow scheme, you must provide `mappingsByIssueTypeOverride` to specify how issues with those statuses should be migrated. Use [the required workflow scheme mappings API](#api-rest-api-3-workflowscheme-update-mappings-post) to determine which statuses and issue types require mappings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'switchWorkflowSchemeForProject',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflowscheme/read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowSchemeReadRequest',
    response: { 200: RestModel.readWorkflowSchemesResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Bulk get workflow schemes',
      description:
        'Returns a list of workflow schemes by providing workflow scheme IDs or project IDs.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to access all, including project-scoped, workflow schemes\n *  *Administer projects* project permissions to access project-scoped workflow schemes',
      operationId: 'readWorkflowSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflowscheme/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowSchemeUpdateRequest',
    response: {
      200: RestModel.updateSchemesResponse200,
      303: 'TaskProgressBeanObject',
      400: t.Void(),
      401: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Update workflow scheme',
      description:
        "Updates company-managed and team-managed project workflow schemes. This API doesn't have a concept of draft, so any changes made to a workflow scheme are immediately available. When changing the available statuses for issue types, an [asynchronous task](#async) migrates the issues as defined in the provided mappings.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to update all, including global-scoped, workflow schemes.\n *  *Administer projects* project permission to update project-scoped workflow schemes.",
      operationId: 'updateSchemes',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflowscheme/update/mappings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowSchemeUpdateRequiredMappingsRequest',
    response: { 200: 'WorkflowSchemeUpdateRequiredMappingsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Get required status mappings for workflow scheme update',
      description:
        'Gets the required status mappings for the desired changes to a workflow scheme. The results are provided per issue type and workflow. When updating a workflow scheme, status mappings can be provided per issue type, per workflow, or both.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* permission to update all, including global-scoped, workflow schemes.\n *  *Administer projects* project permission to update project-scoped workflow schemes.',
      operationId: 'getRequiredWorkflowSchemeMappings',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflowscheme/:workflowSchemeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getWorkflowSchemeParams,
    query: RestModel.getWorkflowSchemeQuery,
    response: { 200: 'WorkflowScheme', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Get workflow scheme',
      description:
        'Returns a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getWorkflowScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/workflowscheme/:workflowSchemeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateWorkflowSchemeParams,
    body: 'WorkflowScheme',
    response: { 200: 'WorkflowScheme', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Classic update workflow scheme',
      description:
        'Updates a company-manged project workflow scheme, including the name, default workflow, issue type to project mappings, and more. If the workflow scheme is active (that is, being used by at least one project), then a draft workflow scheme is created or updated instead, provided that `updateDraftIfNeeded` is set to `true`.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateWorkflowScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/workflowscheme/:workflowSchemeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteWorkflowSchemeParams,
    response: {
      204: RestModel.deleteWorkflowSchemeResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Delete workflow scheme',
      description:
        'Deletes a workflow scheme. Note that a workflow scheme cannot be deleted if it is active (that is, being used by at least one project).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteWorkflowScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .post('/rest/api/3/workflowscheme/:workflowSchemeId/createdraft', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.createWorkflowSchemeDraftFromParentParams,
    response: { 201: 'WorkflowScheme', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Workflow scheme drafts'],
      summary: 'Create draft workflow scheme',
      description:
        'Create a draft workflow scheme from an active workflow scheme, by copying the active workflow scheme. Note that an active workflow scheme can only have one draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'createWorkflowSchemeDraftFromParent',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflowscheme/:workflowSchemeId/default', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getDefaultWorkflowParams,
    query: RestModel.getDefaultWorkflowQuery,
    response: { 200: 'DefaultWorkflow', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Get default workflow',
      description:
        'Returns the default workflow for a workflow scheme. The default workflow is the workflow that is assigned any issue types that have not been mapped to any other workflow. The default workflow has *All Unassigned Issue Types* listed in its issue types for the workflow scheme in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getDefaultWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/workflowscheme/:workflowSchemeId/default', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateDefaultWorkflowParams,
    body: 'DefaultWorkflow',
    response: { 200: 'WorkflowScheme', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Update default workflow',
      description:
        'Sets the default workflow for a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` in the request object and a draft workflow scheme is created or updated with the new default workflow. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateDefaultWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/workflowscheme/:workflowSchemeId/default', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteDefaultWorkflowParams,
    query: RestModel.deleteDefaultWorkflowQuery,
    response: { 200: 'WorkflowScheme', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Delete default workflow',
      description:
        "Resets the default workflow for a workflow scheme. That is, the default workflow is set to Jira's system workflow (the *jira* workflow).\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` and a draft workflow scheme is created or updated with the default workflow reset. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'deleteDefaultWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflowscheme/:workflowSchemeId/draft', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getWorkflowSchemeDraftParams,
    response: { 200: 'WorkflowScheme', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow scheme drafts'],
      summary: 'Get draft workflow scheme',
      description:
        'Returns the draft workflow scheme for an active workflow scheme. Draft workflow schemes allow changes to be made to the active workflow schemes: When an active workflow scheme is updated, a draft copy is created. The draft is modified, then the changes in the draft are copied back to the active workflow scheme. See [Configuring workflow schemes](https://confluence.atlassian.com/x/tohKLg) for more information.  \nNote that:\n\n *  Only active workflow schemes can have draft workflow schemes.\n *  An active workflow scheme can only have one draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getWorkflowSchemeDraft',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/workflowscheme/:workflowSchemeId/draft', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateWorkflowSchemeDraftParams,
    body: 'WorkflowScheme',
    response: { 200: 'WorkflowScheme', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow scheme drafts'],
      summary: 'Update draft workflow scheme',
      description:
        'Updates a draft workflow scheme. If a draft workflow scheme does not exist for the active workflow scheme, then a draft is created. Note that an active workflow scheme can only have one draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateWorkflowSchemeDraft',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/workflowscheme/:workflowSchemeId/draft', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteWorkflowSchemeDraftParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow scheme drafts'],
      summary: 'Delete draft workflow scheme',
      description:
        'Deletes a draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteWorkflowSchemeDraft',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflowscheme/:workflowSchemeId/draft/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getDraftDefaultWorkflowParams,
    response: { 200: 'DefaultWorkflow', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow scheme drafts'],
      summary: 'Get draft default workflow',
      description:
        "Returns the default workflow for a workflow scheme's draft. The default workflow is the workflow that is assigned any issue types that have not been mapped to any other workflow. The default workflow has *All Unassigned Issue Types* listed in its issue types for the workflow scheme in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'getDraftDefaultWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/workflowscheme/:workflowSchemeId/draft/default', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateDraftDefaultWorkflowParams,
    body: 'DefaultWorkflow',
    response: { 200: 'WorkflowScheme', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow scheme drafts'],
      summary: 'Update draft default workflow',
      description:
        "Sets the default workflow for a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'updateDraftDefaultWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/workflowscheme/:workflowSchemeId/draft/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteDraftDefaultWorkflowParams,
    response: { 200: 'WorkflowScheme', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow scheme drafts'],
      summary: 'Delete draft default workflow',
      description:
        "Resets the default workflow for a workflow scheme's draft. That is, the default workflow is set to Jira's system workflow (the *jira* workflow).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'deleteDraftDefaultWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get(
    '/rest/api/3/workflowscheme/:workflowSchemeId/draft/issuetype/:issueType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getWorkflowSchemeDraftIssueTypeParams,
      response: { 200: 'IssueTypeWorkflowMapping', 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Workflow scheme drafts'],
        summary: 'Get workflow for issue type in draft workflow scheme',
        description:
          "Returns the issue type-workflow mapping for an issue type in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
        operationId: 'getWorkflowSchemeDraftIssueType',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .put(
    '/rest/api/3/workflowscheme/:workflowSchemeId/draft/issuetype/:issueType',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.setWorkflowSchemeDraftIssueTypeParams,
      body: 'IssueTypeWorkflowMapping',
      response: {
        200: 'WorkflowScheme',
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Workflow scheme drafts'],
        summary: 'Set workflow for issue type in draft workflow scheme',
        description:
          "Sets the workflow for an issue type in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
        operationId: 'setWorkflowSchemeDraftIssueType',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .delete(
    '/rest/api/3/workflowscheme/:workflowSchemeId/draft/issuetype/:issueType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.deleteWorkflowSchemeDraftIssueTypeParams,
      response: { 200: 'WorkflowScheme', 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Workflow scheme drafts'],
        summary: 'Delete workflow for issue type in draft workflow scheme',
        description:
          "Deletes the issue type-workflow mapping for an issue type in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
        operationId: 'deleteWorkflowSchemeDraftIssueType',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .post(
    '/rest/api/3/workflowscheme/:workflowSchemeId/draft/publish',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.publishDraftWorkflowSchemeParams,
      query: RestModel.publishDraftWorkflowSchemeQuery,
      body: 'PublishDraftWorkflowScheme',
      response: {
        204: t.Void(),
        303: 'TaskProgressBeanObject',
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Workflow scheme drafts'],
        summary: 'Publish draft workflow scheme',
        description:
          'Publishes a draft workflow scheme.\n\nWhere the draft workflow includes new workflow statuses for an issue type, mappings are provided to update issues with the original workflow status to the new workflow status.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'publishDraftWorkflowScheme',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get('/rest/api/3/workflowscheme/:workflowSchemeId/draft/workflow', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getDraftWorkflowParams,
    query: RestModel.getDraftWorkflowQuery,
    response: { 200: 'IssueTypesWorkflowMapping', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow scheme drafts'],
      summary: 'Get issue types for workflows in draft workflow scheme',
      description:
        "Returns the workflow-issue type mappings for a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      operationId: 'getDraftWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put(
    '/rest/api/3/workflowscheme/:workflowSchemeId/draft/workflow',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.updateDraftWorkflowMappingParams,
      query: RestModel.updateDraftWorkflowMappingQuery,
      body: 'IssueTypesWorkflowMapping',
      response: {
        200: 'WorkflowScheme',
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Workflow scheme drafts'],
        summary: 'Set issue types for workflow in workflow scheme',
        description:
          "Sets the issue types for a workflow in a workflow scheme's draft. The workflow can also be set as the default workflow for the draft workflow scheme. Unmapped issues types are mapped to the default workflow.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
        operationId: 'updateDraftWorkflowMapping',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .delete(
    '/rest/api/3/workflowscheme/:workflowSchemeId/draft/workflow',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.deleteDraftWorkflowMappingParams,
      query: RestModel.deleteDraftWorkflowMappingQuery,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Workflow scheme drafts'],
        summary: 'Delete issue types for workflow in draft workflow scheme',
        description:
          "Deletes the workflow-issue type mapping for a workflow in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
        operationId: 'deleteDraftWorkflowMapping',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get(
    '/rest/api/3/workflowscheme/:workflowSchemeId/issuetype/:issueType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getWorkflowSchemeIssueTypeParams,
      query: RestModel.getWorkflowSchemeIssueTypeQuery,
      response: { 200: 'IssueTypeWorkflowMapping', 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Workflow schemes'],
        summary: 'Get workflow for issue type in workflow scheme',
        description:
          'Returns the issue type-workflow mapping for an issue type in a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'getWorkflowSchemeIssueType',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .put(
    '/rest/api/3/workflowscheme/:workflowSchemeId/issuetype/:issueType',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.setWorkflowSchemeIssueTypeParams,
      body: 'IssueTypeWorkflowMapping',
      response: {
        200: 'WorkflowScheme',
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Workflow schemes'],
        summary: 'Set workflow for issue type in workflow scheme',
        description:
          'Sets the workflow for an issue type in a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` in the request body and a draft workflow scheme is created or updated with the new issue type-workflow mapping. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'setWorkflowSchemeIssueType',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .delete(
    '/rest/api/3/workflowscheme/:workflowSchemeId/issuetype/:issueType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.deleteWorkflowSchemeIssueTypeParams,
      query: RestModel.deleteWorkflowSchemeIssueTypeQuery,
      response: {
        200: 'WorkflowScheme',
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Workflow schemes'],
        summary: 'Delete workflow for issue type in workflow scheme',
        description:
          'Deletes the issue type-workflow mapping for an issue type in a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` and a draft workflow scheme is created or updated with the issue type-workflow mapping deleted. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
        operationId: 'deleteWorkflowSchemeIssueType',
        security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
      },
    },
  )
  .get('/rest/api/3/workflowscheme/:workflowSchemeId/workflow', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getWorkflowParams,
    query: RestModel.getWorkflowQuery,
    response: { 200: 'IssueTypesWorkflowMapping', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Get issue types for workflows in workflow scheme',
      description:
        'Returns the workflow-issue type mappings for a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'getWorkflow',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .put('/rest/api/3/workflowscheme/:workflowSchemeId/workflow', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.updateWorkflowMappingParams,
    query: RestModel.updateWorkflowMappingQuery,
    body: 'IssueTypesWorkflowMapping',
    response: { 200: 'WorkflowScheme', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Set issue types for workflow in workflow scheme',
      description:
        'Sets the issue types for a workflow in a workflow scheme. The workflow can also be set as the default workflow for the workflow scheme. Unmapped issues types are mapped to the default workflow.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` in the request body and a draft workflow scheme is created or updated with the new workflow-issue types mappings. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'updateWorkflowMapping',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .delete('/rest/api/3/workflowscheme/:workflowSchemeId/workflow', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteWorkflowMappingParams,
    query: RestModel.deleteWorkflowMappingQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Delete issue types for workflow in workflow scheme',
      description:
        'Deletes the workflow-issue type mapping for a workflow in a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` and a draft workflow scheme is created or updated with the workflow-issue type mapping deleted. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      operationId: 'deleteWorkflowMapping',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/workflowscheme/:workflowSchemeId/projectUsages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getProjectUsagesForWorkflowSchemeParams,
    query: RestModel.getProjectUsagesForWorkflowSchemeQuery,
    response: { 200: 'WorkflowSchemeProjectUsageDTO', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Workflow schemes'],
      summary: 'Get projects which are using a given workflow scheme',
      description: 'Returns a page of projects using a given workflow scheme.',
      operationId: 'getProjectUsagesForWorkflowScheme',
      security: [{ basicAuth: [] }, { OAuth2: ['manage:jira-configuration'] }],
    },
  })
  .get('/rest/api/3/worklog/deleted', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIdsOfWorklogsDeletedSinceQuery,
    response: { 200: 'ChangedWorklogs', 401: t.Void() },
    detail: {
      tags: ['Issue worklogs'],
      summary: 'Get IDs of deleted worklogs',
      description:
        'Returns a list of IDs and delete timestamps for worklogs deleted after a date and time.\n\nThis resource is paginated, with a limit of 1000 worklogs per page. Each page lists worklogs from oldest to youngest. If the number of items in the date range exceeds 1000, `until` indicates the timestamp of the youngest item on the page. Also, `nextPage` provides the URL for the next page of worklogs. The `lastPage` parameter is set to true on the last page of worklogs.\n\nThis resource does not return worklogs deleted during the minute preceding the request.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      operationId: 'getIdsOfWorklogsDeletedSince',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .post('/rest/api/3/worklog/list', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.getWorklogsForIdsQuery,
    body: 'WorklogIdsRequestBean',
    response: { 200: RestModel.getWorklogsForIdsResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Issue worklogs'],
      summary: 'Get worklogs',
      description:
        'Returns worklog details for a list of worklog IDs.\n\nThe returned list of worklogs is limited to 1000 items.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, worklogs are only returned where either of the following is true:\n\n *  the worklog is set as *Viewable by All Users*.\n *  the user is a member of a project role or group with permission to view the worklog.',
      operationId: 'getWorklogsForIds',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/api/3/worklog/updated', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getIdsOfWorklogsModifiedSinceQuery,
    response: { 200: 'ChangedWorklogs', 401: t.Void() },
    detail: {
      tags: ['Issue worklogs'],
      summary: 'Get IDs of updated worklogs',
      description:
        'Returns a list of IDs and update timestamps for worklogs updated after a date and time.\n\nThis resource is paginated, with a limit of 1000 worklogs per page. Each page lists worklogs from oldest to youngest. If the number of items in the date range exceeds 1000, `until` indicates the timestamp of the youngest item on the page. Also, `nextPage` provides the URL for the next page of worklogs. The `lastPage` parameter is set to true on the last page of worklogs.\n\nThis resource does not return worklogs updated during the minute preceding the request.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, worklogs are only returned where either of the following is true:\n\n *  the worklog is set as *Viewable by All Users*.\n *  the user is a member of a project role or group with permission to view the worklog.',
      operationId: 'getIdsOfWorklogsModifiedSince',
      security: [{ basicAuth: [] }, { OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/atlassian-connect/1/addons/:addonKey/properties', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.AddonPropertiesResourceGetAddonPropertiesGetParams,
    response: { 200: 'PropertyKeys', 401: 'OperationMessage' },
    detail: {
      tags: ['App properties'],
      summary: 'Get app properties',
      description:
        'Gets all the properties of an app. The reserved key `connect_client_key_019cdff3-8bfb-71fe-9628-875b700aebb8` is not returned.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.\nAdditionally, Forge apps can access Connect app properties (stored against the same `app.connect.key`).',
      operationId: 'AddonPropertiesResource.getAddonProperties_get',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .get('/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.AddonPropertiesResourceGetAddonPropertyGetParams,
    response: {
      200: 'EntityProperty',
      400: 'OperationMessage',
      401: 'OperationMessage',
      404: 'OperationMessage',
    },
    detail: {
      tags: ['App properties'],
      summary: 'Get app property',
      description:
        "Returns the key and value of an app's property. The property key `connect_client_key_019cdff3-8bfb-71fe-9628-875b700aebb8`\nis reserved. It returns a synthetic, read-only property containing the Connect `clientKey` for the requested tenant.\nThis is intended for Forge apps with `app.connect.key` to retrieve the Connect client key during migration.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.\nAdditionally, Forge apps can access Connect app properties (stored against the same `app.connect.key`).",
      operationId: 'AddonPropertiesResource.getAddonProperty_get',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .put(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.AddonPropertiesResourcePutAddonPropertyPutParams,
      body: RestModel.AddonPropertiesResourcePutAddonPropertyPutBody,
      response: {
        200: 'OperationMessage',
        201: 'OperationMessage',
        400: 'OperationMessage',
        401: 'OperationMessage',
        403: 'OperationMessage',
      },
      detail: {
        tags: ['App properties'],
        summary: 'Set app property',
        description:
          "Sets the value of an app's property. Use this resource to store custom data for your app.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.\nAdditionally, Forge apps can access Connect app properties (stored against the same `app.connect.key`).",
        operationId: 'AddonPropertiesResource.putAddonProperty_put',
        security: [{ basicAuth: [] }, { OAuth2: [] }],
      },
    },
  )
  .delete(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.AddonPropertiesResourceDeleteAddonPropertyDeleteParams,
      response: {
        204: t.Void(),
        400: 'OperationMessage',
        401: 'OperationMessage',
        403: 'OperationMessage',
        404: 'OperationMessage',
      },
      detail: {
        tags: ['App properties'],
        summary: 'Delete app property',
        description:
          "Deletes an app's property.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.\nAdditionally, Forge apps can access Connect app properties (stored against the same `app.connect.key`).",
        operationId: 'AddonPropertiesResource.deleteAddonProperty_delete',
        security: [{ basicAuth: [] }, { OAuth2: [] }],
      },
    },
  )
  .get('/rest/atlassian-connect/1/app/module/dynamic', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ConnectModules', 401: 'ErrorMessage' },
    detail: {
      tags: ['Dynamic modules'],
      summary: 'Get modules',
      description:
        'Returns all modules registered dynamically by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      operationId: 'DynamicModulesResource.getModules_get',
    },
  })
  .post('/rest/atlassian-connect/1/app/module/dynamic', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectModules',
    response: { 200: t.Void(), 400: 'ErrorMessage', 401: 'ErrorMessage' },
    detail: {
      tags: ['Dynamic modules'],
      summary: 'Register modules',
      description:
        'Registers a list of modules.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      operationId: 'DynamicModulesResource.registerModules_post',
    },
  })
  .delete('/rest/atlassian-connect/1/app/module/dynamic', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.DynamicModulesResourceRemoveModulesDeleteQuery,
    response: { 204: t.Void(), 401: 'ErrorMessage' },
    detail: {
      tags: ['Dynamic modules'],
      summary: 'Remove modules',
      description:
        'Remove all or a list of modules registered by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      operationId: 'DynamicModulesResource.removeModules_delete',
    },
  })
  .put('/rest/atlassian-connect/1/migration/field', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RestModel.AppIssueFieldValueUpdateResourceUpdateIssueFieldsPutHeaders,
    body: 'ConnectCustomFieldValues',
    response: {
      200: RestModel.AppIssueFieldValueUpdateResourceUpdateIssueFieldsPutResponse200,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['App migration'],
      summary: 'Bulk update custom field value',
      description:
        'Updates the value of a custom field added by Connect apps on one or more issues.\nThe values of up to 200 custom fields can be updated.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request',
      operationId: 'AppIssueFieldValueUpdateResource.updateIssueFields_put',
    },
  })
  .put(
    '/rest/atlassian-connect/1/migration/properties/:entityType',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.MigrationResourceUpdateEntityPropertiesValuePutParams,
      headers: RestModel.MigrationResourceUpdateEntityPropertiesValuePutHeaders,
      body: RestModel.MigrationResourceUpdateEntityPropertiesValuePutBody,
      response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
      detail: {
        tags: ['App migration'],
        summary: 'Bulk update entity properties',
        description:
          'Updates the values of multiple entity properties for an object, up to 50 updates per request. This operation is for use by Connect apps during app migration.',
        operationId: 'MigrationResource.updateEntityPropertiesValue_put',
      },
    },
  )
  .post('/rest/atlassian-connect/1/migration/workflow/rule/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RestModel.MigrationResourceWorkflowRuleSearchPostHeaders,
    body: 'WorkflowRulesSearch',
    response: { 200: 'WorkflowRulesSearchDetails', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['App migration'],
      summary: 'Get workflow transition rule configurations',
      description:
        'Returns configurations for workflow transition rules migrated from server to cloud and owned by the calling Connect app.',
      operationId: 'MigrationResource.workflowRuleSearch_post',
    },
  })
  .get(
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.ConnectToForgeMigrationFetchTaskResourceFetchMigrationTaskGetParams,
      response: { 200: 'TaskProgress', 401: 'OperationMessage', 404: 'OperationMessage' },
      detail: {
        tags: ['Migration of Connect modules to Forge'],
        summary: 'Get Connect issue field migration task',
        description:
          "Returns the details of a Connect issue field's migration to Forge.\n\nWhen migrating a Connect app to Forge, [Issue Field](https://developer.atlassian.com/cloud/jira/software/modules/issue-field/) modules\nmust be converted to [Custom field](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/). When the\nForge version of the app is installed, Forge creates a\n[background task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-tasks/#api-group-tasks) to track the\nmigration of field data across. This endpoint returns the status and other details of that background task.\n\nFor more details, see\n[Jira modules > Jira Custom Fields](https://developer.atlassian.com/platform/adopting-forge-from-connect/migrate-jira-custom-fields/).\n\n**[Permissions](#permissions) required:** Only Connect and Forge apps can make this request.",
        operationId: 'ConnectToForgeMigrationFetchTaskResource.fetchMigrationTask_get',
        security: [{ basicAuth: [] }, { OAuth2: [] }],
      },
    },
  )
  .post(
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.ConnectToForgeMigrationTaskSubmissionResourceSubmitTaskPostParams,
      query: RestModel.ConnectToForgeMigrationTaskSubmissionResourceSubmitTaskPostQuery,
      response: {
        202: t.Void(),
        401: 'OperationMessage',
        404: 'OperationMessage',
        409: 'OperationMessage',
      },
      detail: {
        tags: ['Migration of Connect modules to Forge'],
        summary: 'Submit Connect issue field migration task',
        description:
          'Submits a request to trigger migration of connect issue field to its Forge custom field counterpart.\n\nWhen migrating a Connect app to Forge, [Issue Field](https://developer.atlassian.com/cloud/jira/software/modules/issue-field/) modules\nmust be converted to [Custom field](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/) modules.\nThis endpoint triggers the background migration of field data. Use the GET endpoint to retrieve\nthe status and progress of the task.\n\nFor more details, see\n[Jira modules > Jira Custom Fields](https://developer.atlassian.com/platform/adopting-forge-from-connect/migrate-jira-custom-fields/).\n\n**[Permissions](#permissions) required:** Only Connect and Forge apps can make this request.',
        operationId: 'ConnectToForgeMigrationTaskSubmissionResource.submitTask_post',
        security: [{ basicAuth: [] }, { OAuth2: [] }],
      },
    },
  )
  .get('/rest/atlassian-connect/1/service-registry', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.ServiceRegistryResourceServicesGetQuery,
    response: {
      200: RestModel.ServiceRegistryResourceServicesGetResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
      501: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['Service Registry'],
      summary: 'Retrieve the attributes of service registries',
      description:
        'Retrieve the attributes of given service registries.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request and the servicesIds belong to the tenant you are requesting',
      operationId: 'ServiceRegistryResource.services_get',
    },
  })
  .get('/rest/forge/1/app/properties', () => { throw new Error('Not implemented') }, {
    response: { 200: RestModel.getForgeAppPropertyKeysResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['App properties'],
      summary: 'Get app property keys (Forge)',
      description:
        'Returns all property keys for the Forge app.\n\n**[Permissions](#permissions) required:** Only Forge apps can make this request. This API can only be accessed using **[asApp()](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/#method-signature)** requests from Forge.',
      operationId: 'getForgeAppPropertyKeys',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .get('/rest/forge/1/app/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getForgeAppPropertyParams,
    response: {
      200: RestModel.getForgeAppPropertyResponse200,
      400: 'OperationMessage',
      401: t.Void(),
      403: t.Void(),
      404: 'OperationMessage',
    },
    detail: {
      tags: ['App properties'],
      summary: 'Get app property (Forge)',
      description:
        "Returns the value of a Forge app's property.\n\n**[Permissions](#permissions) required:** Only Forge apps can make this request. This API can only be accessed using **[asApp()](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/#method-signature)** requests from Forge.",
      operationId: 'getForgeAppProperty',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .put('/rest/forge/1/app/properties/:propertyKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.putForgeAppPropertyParams,
    body: RestModel.putForgeAppPropertyBody,
    response: {
      200: 'OperationMessage',
      201: 'OperationMessage',
      400: 'OperationMessage',
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['App properties'],
      summary: 'Set app property (Forge)',
      description:
        "Sets the value of a Forge app's property.\nThese values can be retrieved in [Jira expressions](/cloud/jira/platform/jira-expressions/)\nthrough the `app` [context variable](/cloud/jira/platform/jira-expressions/#context-variables).\nThey are also available in [entity property display conditions](/platform/forge/manifest-reference/display-conditions/entity-property-conditions/).\n\nFor other use cases, use the [Storage API](/platform/forge/runtime-reference/storage-api/).\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** Only Forge apps can make this request. This API can only be accessed using **[asApp()](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/#method-signature)** requests from Forge.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'putForgeAppProperty',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .delete('/rest/forge/1/app/properties/:propertyKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteForgeAppPropertyParams,
    response: {
      204: t.Void(),
      400: 'OperationMessage',
      401: t.Void(),
      403: t.Void(),
      404: 'OperationMessage',
    },
    detail: {
      tags: ['App properties'],
      summary: 'Delete app property (Forge)',
      description:
        "Deletes a Forge app's property.\n\n**[Permissions](#permissions) required:** Only Forge apps can make this request. This API can only be accessed using **[asApp()](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/#method-signature)** requests from Forge.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      operationId: 'deleteForgeAppProperty',
      security: [{ basicAuth: [] }, { OAuth2: [] }],
    },
  })
  .post('/rest/internal/api/latest/worklog/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkWorklogKeyRequestBean',
    response: { 200: 'BulkWorklogKeyResponseBean', 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      summary: 'Get worklogs by issue id and worklog id',
      description:
        "Returns worklog details for a list of issue ID and worklog ID pairs.\n\nThis is an internal API for bulk fetching worklogs by their issue and worklog IDs. Worklogs that don't exist will be filtered out from the response.\n\nThe returned list of worklogs is limited to 1000 items.\n\n**[Permissions](#permissions) required:** This is an internal service-to-service API that requires ASAP authentication. No user permission checks are performed as this bypasses normal user context.",
      operationId: 'getWorklogsByIssueIdAndWorklogId',
      security: [{ basicAuth: [] }],
    },
  })
