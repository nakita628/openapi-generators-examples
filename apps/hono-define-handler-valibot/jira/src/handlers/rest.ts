import { Hono } from 'hono'
import {
  postRestApi3AgentsBulkInvokeBatchHandler,
  postRestApi3AgentsBulkInvokeUniformHandler,
  getRestApi3AnnouncementBannerHandler,
  putRestApi3AnnouncementBannerHandler,
  postRestApi3AppFieldContextConfigurationListHandler,
  postRestApi3AppFieldValueHandler,
  getRestApi3AppFieldFieldIdOrKeyContextConfigurationHandler,
  putRestApi3AppFieldFieldIdOrKeyContextConfigurationHandler,
  putRestApi3AppFieldFieldIdOrKeyValueHandler,
  getRestApi3ApplicationPropertiesHandler,
  getRestApi3ApplicationPropertiesAdvancedSettingsHandler,
  putRestApi3ApplicationPropertiesIdHandler,
  getRestApi3ApplicationroleHandler,
  getRestApi3ApplicationroleKeyHandler,
  getRestApi3AttachmentContentIdHandler,
  getRestApi3AttachmentMetaHandler,
  getRestApi3AttachmentThumbnailIdHandler,
  getRestApi3AttachmentIdHandler,
  deleteRestApi3AttachmentIdHandler,
  getRestApi3AttachmentIdExpandHumanHandler,
  getRestApi3AttachmentIdExpandRawHandler,
  getRestApi3AuditingRecordHandler,
  getRestApi3AvatarTypeSystemHandler,
  postRestApi3BulkIssuesDeleteHandler,
  getRestApi3BulkIssuesFieldsHandler,
  postRestApi3BulkIssuesFieldsHandler,
  postRestApi3BulkIssuesMoveHandler,
  getRestApi3BulkIssuesTransitionHandler,
  postRestApi3BulkIssuesTransitionHandler,
  postRestApi3BulkIssuesUnwatchHandler,
  postRestApi3BulkIssuesWatchHandler,
  getRestApi3BulkQueueTaskIdHandler,
  postRestApi3ChangelogBulkfetchHandler,
  getRestApi3ClassificationLevelsHandler,
  postRestApi3CommentListHandler,
  getRestApi3CommentCommentIdPropertiesHandler,
  getRestApi3CommentCommentIdPropertiesPropertyKeyHandler,
  putRestApi3CommentCommentIdPropertiesPropertyKeyHandler,
  deleteRestApi3CommentCommentIdPropertiesPropertyKeyHandler,
  getRestApi3ComponentHandler,
  postRestApi3ComponentHandler,
  getRestApi3ComponentIdHandler,
  putRestApi3ComponentIdHandler,
  deleteRestApi3ComponentIdHandler,
  getRestApi3ComponentIdRelatedIssueCountsHandler,
  getRestApi3ConfigFieldschemesHandler,
  postRestApi3ConfigFieldschemesHandler,
  putRestApi3ConfigFieldschemesFieldsHandler,
  deleteRestApi3ConfigFieldschemesFieldsHandler,
  putRestApi3ConfigFieldschemesFieldsParametersHandler,
  deleteRestApi3ConfigFieldschemesFieldsParametersHandler,
  getRestApi3ConfigFieldschemesProjectsHandler,
  putRestApi3ConfigFieldschemesProjectsHandler,
  getRestApi3ConfigFieldschemesIdHandler,
  putRestApi3ConfigFieldschemesIdHandler,
  deleteRestApi3ConfigFieldschemesIdHandler,
  postRestApi3ConfigFieldschemesIdCloneHandler,
  getRestApi3ConfigFieldschemesIdFieldsHandler,
  getRestApi3ConfigFieldschemesIdFieldsFieldIdParametersHandler,
  getRestApi3ConfigFieldschemesIdProjectsHandler,
  getRestApi3ConfigurationHandler,
  getRestApi3ConfigurationTimetrackingHandler,
  putRestApi3ConfigurationTimetrackingHandler,
  getRestApi3ConfigurationTimetrackingListHandler,
  getRestApi3ConfigurationTimetrackingOptionsHandler,
  putRestApi3ConfigurationTimetrackingOptionsHandler,
  getRestApi3CustomFieldOptionIdHandler,
  getRestApi3DashboardHandler,
  postRestApi3DashboardHandler,
  putRestApi3DashboardBulkEditHandler,
  getRestApi3DashboardGadgetsHandler,
  getRestApi3DashboardSearchHandler,
  getRestApi3DashboardDashboardIdGadgetHandler,
  postRestApi3DashboardDashboardIdGadgetHandler,
  putRestApi3DashboardDashboardIdGadgetGadgetIdHandler,
  deleteRestApi3DashboardDashboardIdGadgetGadgetIdHandler,
  getRestApi3DashboardDashboardIdItemsItemIdPropertiesHandler,
  getRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler,
  putRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler,
  deleteRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler,
  getRestApi3DashboardIdHandler,
  putRestApi3DashboardIdHandler,
  deleteRestApi3DashboardIdHandler,
  postRestApi3DashboardIdCopyHandler,
  getRestApi3DataPolicyHandler,
  getRestApi3DataPolicyProjectHandler,
  getRestApi3EventsHandler,
  postRestApi3ExpressionAnalyseHandler,
  postRestApi3ExpressionEvalHandler,
  postRestApi3ExpressionEvaluateHandler,
  getRestApi3FieldHandler,
  postRestApi3FieldHandler,
  putRestApi3FieldAssociationHandler,
  deleteRestApi3FieldAssociationHandler,
  getRestApi3FieldSearchHandler,
  getRestApi3FieldSearchTrashedHandler,
  putRestApi3FieldFieldIdHandler,
  getRestApi3FieldFieldIdAssociationProjectHandler,
  getRestApi3FieldFieldIdContextHandler,
  postRestApi3FieldFieldIdContextHandler,
  getRestApi3FieldFieldIdContextDefaultValueHandler,
  putRestApi3FieldFieldIdContextDefaultValueHandler,
  getRestApi3FieldFieldIdContextDefaultValuesHandler,
  putRestApi3FieldFieldIdContextDefaultValuesHandler,
  getRestApi3FieldFieldIdContextIssuetypemappingHandler,
  postRestApi3FieldFieldIdContextMappingHandler,
  getRestApi3FieldFieldIdContextProjectmappingHandler,
  putRestApi3FieldFieldIdContextContextIdHandler,
  deleteRestApi3FieldFieldIdContextContextIdHandler,
  putRestApi3FieldFieldIdContextContextIdIssuetypeHandler,
  postRestApi3FieldFieldIdContextContextIdIssuetypeRemoveHandler,
  getRestApi3FieldFieldIdContextContextIdOptionHandler,
  putRestApi3FieldFieldIdContextContextIdOptionHandler,
  postRestApi3FieldFieldIdContextContextIdOptionHandler,
  putRestApi3FieldFieldIdContextContextIdOptionMoveHandler,
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdHandler,
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdIssueHandler,
  putRestApi3FieldFieldIdContextContextIdProjectHandler,
  postRestApi3FieldFieldIdContextContextIdProjectRemoveHandler,
  getRestApi3FieldFieldIdContextsHandler,
  getRestApi3FieldFieldIdScreensHandler,
  getRestApi3FieldFieldKeyOptionHandler,
  postRestApi3FieldFieldKeyOptionHandler,
  getRestApi3FieldFieldKeyOptionSuggestionsEditHandler,
  getRestApi3FieldFieldKeyOptionSuggestionsSearchHandler,
  getRestApi3FieldFieldKeyOptionOptionIdHandler,
  putRestApi3FieldFieldKeyOptionOptionIdHandler,
  deleteRestApi3FieldFieldKeyOptionOptionIdHandler,
  deleteRestApi3FieldFieldKeyOptionOptionIdIssueHandler,
  deleteRestApi3FieldIdHandler,
  postRestApi3FieldIdRestoreHandler,
  postRestApi3FieldIdTrashHandler,
  getRestApi3FieldconfigurationHandler,
  postRestApi3FieldconfigurationHandler,
  putRestApi3FieldconfigurationIdHandler,
  deleteRestApi3FieldconfigurationIdHandler,
  getRestApi3FieldconfigurationIdFieldsHandler,
  putRestApi3FieldconfigurationIdFieldsHandler,
  getRestApi3FieldconfigurationschemeHandler,
  postRestApi3FieldconfigurationschemeHandler,
  getRestApi3FieldconfigurationschemeMappingHandler,
  getRestApi3FieldconfigurationschemeProjectHandler,
  putRestApi3FieldconfigurationschemeProjectHandler,
  putRestApi3FieldconfigurationschemeIdHandler,
  deleteRestApi3FieldconfigurationschemeIdHandler,
  putRestApi3FieldconfigurationschemeIdMappingHandler,
  postRestApi3FieldconfigurationschemeIdMappingDeleteHandler,
  postRestApi3FilterHandler,
  getRestApi3FilterDefaultShareScopeHandler,
  putRestApi3FilterDefaultShareScopeHandler,
  getRestApi3FilterFavouriteHandler,
  getRestApi3FilterMyHandler,
  getRestApi3FilterSearchHandler,
  getRestApi3FilterIdHandler,
  putRestApi3FilterIdHandler,
  deleteRestApi3FilterIdHandler,
  getRestApi3FilterIdColumnsHandler,
  putRestApi3FilterIdColumnsHandler,
  deleteRestApi3FilterIdColumnsHandler,
  putRestApi3FilterIdFavouriteHandler,
  deleteRestApi3FilterIdFavouriteHandler,
  putRestApi3FilterIdOwnerHandler,
  getRestApi3FilterIdPermissionHandler,
  postRestApi3FilterIdPermissionHandler,
  getRestApi3FilterIdPermissionPermissionIdHandler,
  deleteRestApi3FilterIdPermissionPermissionIdHandler,
  postRestApi3ForgePanelActionBulkAsyncHandler,
  postRestApi3ForgePanelActionBulkStatusHandler,
  getRestApi3GroupHandler,
  postRestApi3GroupHandler,
  deleteRestApi3GroupHandler,
  getRestApi3GroupBulkHandler,
  getRestApi3GroupMemberHandler,
  postRestApi3GroupUserHandler,
  deleteRestApi3GroupUserHandler,
  getRestApi3GroupsPickerHandler,
  getRestApi3GroupuserpickerHandler,
  getRestApi3InstanceLicenseHandler,
  getRestApi3InvalidJqlsAccessLogHandler,
  postRestApi3IssueHandler,
  putRestApi3IssueArchiveHandler,
  postRestApi3IssueArchiveHandler,
  postRestApi3IssueBulkHandler,
  postRestApi3IssueBulkfetchHandler,
  getRestApi3IssueCreatemetaHandler,
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypesHandler,
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypesIssueTypeIdHandler,
  getRestApi3IssueLimitAdfReportHandler,
  getRestApi3IssueLimitReportHandler,
  getRestApi3IssuePickerHandler,
  postRestApi3IssuePropertiesHandler,
  postRestApi3IssuePropertiesMultiHandler,
  putRestApi3IssuePropertiesPropertyKeyHandler,
  deleteRestApi3IssuePropertiesPropertyKeyHandler,
  putRestApi3IssueUnarchiveHandler,
  postRestApi3IssueWatchingHandler,
  getRestApi3IssueIssueIdOrKeyHandler,
  putRestApi3IssueIssueIdOrKeyHandler,
  deleteRestApi3IssueIssueIdOrKeyHandler,
  putRestApi3IssueIssueIdOrKeyAssigneeHandler,
  postRestApi3IssueIssueIdOrKeyAttachmentsHandler,
  getRestApi3IssueIssueIdOrKeyChangelogHandler,
  postRestApi3IssueIssueIdOrKeyChangelogListHandler,
  getRestApi3IssueIssueIdOrKeyCommentHandler,
  postRestApi3IssueIssueIdOrKeyCommentHandler,
  getRestApi3IssueIssueIdOrKeyCommentIdHandler,
  putRestApi3IssueIssueIdOrKeyCommentIdHandler,
  deleteRestApi3IssueIssueIdOrKeyCommentIdHandler,
  getRestApi3IssueIssueIdOrKeyEditmetaHandler,
  postRestApi3IssueIssueIdOrKeyNotifyHandler,
  getRestApi3IssueIssueIdOrKeyPropertiesHandler,
  getRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler,
  putRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler,
  deleteRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler,
  getRestApi3IssueIssueIdOrKeyRemotelinkHandler,
  postRestApi3IssueIssueIdOrKeyRemotelinkHandler,
  deleteRestApi3IssueIssueIdOrKeyRemotelinkHandler,
  getRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler,
  putRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler,
  deleteRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler,
  getRestApi3IssueIssueIdOrKeyTransitionsHandler,
  postRestApi3IssueIssueIdOrKeyTransitionsHandler,
  getRestApi3IssueIssueIdOrKeyVotesHandler,
  postRestApi3IssueIssueIdOrKeyVotesHandler,
  deleteRestApi3IssueIssueIdOrKeyVotesHandler,
  getRestApi3IssueIssueIdOrKeyWatchersHandler,
  postRestApi3IssueIssueIdOrKeyWatchersHandler,
  deleteRestApi3IssueIssueIdOrKeyWatchersHandler,
  getRestApi3IssueIssueIdOrKeyWorklogHandler,
  postRestApi3IssueIssueIdOrKeyWorklogHandler,
  deleteRestApi3IssueIssueIdOrKeyWorklogHandler,
  postRestApi3IssueIssueIdOrKeyWorklogMoveHandler,
  getRestApi3IssueIssueIdOrKeyWorklogIdHandler,
  putRestApi3IssueIssueIdOrKeyWorklogIdHandler,
  deleteRestApi3IssueIssueIdOrKeyWorklogIdHandler,
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesHandler,
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler,
  putRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler,
  deleteRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler,
  postRestApi3IssueLinkHandler,
  getRestApi3IssueLinkLinkIdHandler,
  deleteRestApi3IssueLinkLinkIdHandler,
  getRestApi3IssueLinkTypeHandler,
  postRestApi3IssueLinkTypeHandler,
  getRestApi3IssueLinkTypeIssueLinkTypeIdHandler,
  putRestApi3IssueLinkTypeIssueLinkTypeIdHandler,
  deleteRestApi3IssueLinkTypeIssueLinkTypeIdHandler,
  putRestApi3IssuesArchiveExportHandler,
  getRestApi3IssuesecurityschemesHandler,
  postRestApi3IssuesecurityschemesHandler,
  getRestApi3IssuesecurityschemesLevelHandler,
  putRestApi3IssuesecurityschemesLevelDefaultHandler,
  getRestApi3IssuesecurityschemesLevelMemberHandler,
  getRestApi3IssuesecurityschemesProjectHandler,
  putRestApi3IssuesecurityschemesProjectHandler,
  getRestApi3IssuesecurityschemesSearchHandler,
  getRestApi3IssuesecurityschemesIdHandler,
  putRestApi3IssuesecurityschemesIdHandler,
  getRestApi3IssuesecurityschemesIssueSecuritySchemeIdMembersHandler,
  deleteRestApi3IssuesecurityschemesSchemeIdHandler,
  putRestApi3IssuesecurityschemesSchemeIdLevelHandler,
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelIdHandler,
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelIdHandler,
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMemberHandler,
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMemberMemberIdHandler,
  getRestApi3IssuetypeHandler,
  postRestApi3IssuetypeHandler,
  getRestApi3IssuetypeProjectHandler,
  getRestApi3IssuetypeIdHandler,
  putRestApi3IssuetypeIdHandler,
  deleteRestApi3IssuetypeIdHandler,
  getRestApi3IssuetypeIdAlternativesHandler,
  postRestApi3IssuetypeIdAvatar2Handler,
  getRestApi3IssuetypeIssueTypeIdPropertiesHandler,
  getRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler,
  putRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler,
  deleteRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler,
  getRestApi3IssuetypeschemeHandler,
  postRestApi3IssuetypeschemeHandler,
  getRestApi3IssuetypeschemeMappingHandler,
  getRestApi3IssuetypeschemeProjectHandler,
  putRestApi3IssuetypeschemeProjectHandler,
  putRestApi3IssuetypeschemeIssueTypeSchemeIdHandler,
  deleteRestApi3IssuetypeschemeIssueTypeSchemeIdHandler,
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeHandler,
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeMoveHandler,
  deleteRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeIssueTypeIdHandler,
  getRestApi3IssuetypescreenschemeHandler,
  postRestApi3IssuetypescreenschemeHandler,
  getRestApi3IssuetypescreenschemeMappingHandler,
  getRestApi3IssuetypescreenschemeProjectHandler,
  putRestApi3IssuetypescreenschemeProjectHandler,
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdHandler,
  deleteRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdHandler,
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingHandler,
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingDefaultHandler,
  postRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingRemoveHandler,
  getRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdProjectHandler,
  getRestApi3JqlAutocompletedataHandler,
  postRestApi3JqlAutocompletedataHandler,
  getRestApi3JqlAutocompletedataSuggestionsHandler,
  getRestApi3JqlFunctionComputationHandler,
  postRestApi3JqlFunctionComputationHandler,
  postRestApi3JqlFunctionComputationSearchHandler,
  postRestApi3JqlMatchHandler,
  postRestApi3JqlParseHandler,
  postRestApi3JqlPdcleanerHandler,
  postRestApi3JqlSanitizeHandler,
  getRestApi3LabelHandler,
  getRestApi3LicenseApproximateLicenseCountHandler,
  getRestApi3LicenseApproximateLicenseCountProductApplicationKeyHandler,
  getRestApi3MypermissionsHandler,
  getRestApi3MypreferencesHandler,
  putRestApi3MypreferencesHandler,
  deleteRestApi3MypreferencesHandler,
  getRestApi3MypreferencesLocaleHandler,
  putRestApi3MypreferencesLocaleHandler,
  getRestApi3MyselfHandler,
  getRestApi3NotificationschemeHandler,
  postRestApi3NotificationschemeHandler,
  getRestApi3NotificationschemeProjectHandler,
  getRestApi3NotificationschemeIdHandler,
  putRestApi3NotificationschemeIdHandler,
  putRestApi3NotificationschemeIdNotificationHandler,
  deleteRestApi3NotificationschemeNotificationSchemeIdHandler,
  deleteRestApi3NotificationschemeNotificationSchemeIdNotificationNotificationIdHandler,
  getRestApi3PermissionsHandler,
  postRestApi3PermissionsCheckHandler,
  postRestApi3PermissionsProjectHandler,
  getRestApi3PermissionschemeHandler,
  postRestApi3PermissionschemeHandler,
  getRestApi3PermissionschemeSchemeIdHandler,
  putRestApi3PermissionschemeSchemeIdHandler,
  deleteRestApi3PermissionschemeSchemeIdHandler,
  getRestApi3PermissionschemeSchemeIdPermissionHandler,
  postRestApi3PermissionschemeSchemeIdPermissionHandler,
  getRestApi3PermissionschemeSchemeIdPermissionPermissionIdHandler,
  deleteRestApi3PermissionschemeSchemeIdPermissionPermissionIdHandler,
  getRestApi3PlansPlanHandler,
  postRestApi3PlansPlanHandler,
  getRestApi3PlansPlanPlanIdHandler,
  putRestApi3PlansPlanPlanIdHandler,
  putRestApi3PlansPlanPlanIdArchiveHandler,
  postRestApi3PlansPlanPlanIdDuplicateHandler,
  getRestApi3PlansPlanPlanIdTeamHandler,
  postRestApi3PlansPlanPlanIdTeamAtlassianHandler,
  getRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamIdHandler,
  putRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamIdHandler,
  deleteRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamIdHandler,
  postRestApi3PlansPlanPlanIdTeamPlanonlyHandler,
  getRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamIdHandler,
  putRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamIdHandler,
  deleteRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamIdHandler,
  putRestApi3PlansPlanPlanIdTrashHandler,
  getRestApi3PoliciesHandler,
  getRestApi3PoliciesProjectProjectIdOrKeyHandler,
  putRestApi3PoliciesProjectProjectIdOrKeyPoliciesHandler,
  getRestApi3PoliciesProjectProjectIdOrKeyRulesHandler,
  postRestApi3PoliciesProjectProjectIdOrKeyValidateHandler,
  postRestApi3PoliciesPolicyIdApplyHandler,
  postRestApi3PoliciesPolicyIdRemoveHandler,
  getRestApi3PriorityHandler,
  postRestApi3PriorityHandler,
  putRestApi3PriorityDefaultHandler,
  putRestApi3PriorityMoveHandler,
  getRestApi3PrioritySearchHandler,
  getRestApi3PriorityIdHandler,
  putRestApi3PriorityIdHandler,
  deleteRestApi3PriorityIdHandler,
  getRestApi3PriorityschemeHandler,
  postRestApi3PriorityschemeHandler,
  postRestApi3PriorityschemeMappingsHandler,
  getRestApi3PriorityschemePrioritiesAvailableHandler,
  putRestApi3PriorityschemeSchemeIdHandler,
  deleteRestApi3PriorityschemeSchemeIdHandler,
  getRestApi3PriorityschemeSchemeIdPrioritiesHandler,
  getRestApi3PriorityschemeSchemeIdProjectsHandler,
  getRestApi3ProjectHandler,
  postRestApi3ProjectHandler,
  postRestApi3ProjectTemplateHandler,
  putRestApi3ProjectTemplateEditTemplateHandler,
  getRestApi3ProjectTemplateLiveTemplateHandler,
  deleteRestApi3ProjectTemplateRemoveTemplateHandler,
  postRestApi3ProjectTemplateSaveTemplateHandler,
  getRestApi3ProjectRecentHandler,
  getRestApi3ProjectSearchHandler,
  getRestApi3ProjectTypeHandler,
  getRestApi3ProjectTypeAccessibleHandler,
  getRestApi3ProjectTypeProjectTypeKeyHandler,
  getRestApi3ProjectTypeProjectTypeKeyAccessibleHandler,
  getRestApi3ProjectProjectIdOrKeyHandler,
  putRestApi3ProjectProjectIdOrKeyHandler,
  deleteRestApi3ProjectProjectIdOrKeyHandler,
  postRestApi3ProjectProjectIdOrKeyArchiveHandler,
  putRestApi3ProjectProjectIdOrKeyAvatarHandler,
  deleteRestApi3ProjectProjectIdOrKeyAvatarIdHandler,
  postRestApi3ProjectProjectIdOrKeyAvatar2Handler,
  getRestApi3ProjectProjectIdOrKeyAvatarsHandler,
  getRestApi3ProjectProjectIdOrKeyClassificationConfigHandler,
  getRestApi3ProjectProjectIdOrKeyClassificationLevelDefaultHandler,
  putRestApi3ProjectProjectIdOrKeyClassificationLevelDefaultHandler,
  deleteRestApi3ProjectProjectIdOrKeyClassificationLevelDefaultHandler,
  getRestApi3ProjectProjectIdOrKeyComponentHandler,
  getRestApi3ProjectProjectIdOrKeyComponentsHandler,
  postRestApi3ProjectProjectIdOrKeyDeleteHandler,
  getRestApi3ProjectProjectIdOrKeyFeaturesHandler,
  putRestApi3ProjectProjectIdOrKeyFeaturesFeatureKeyHandler,
  getRestApi3ProjectProjectIdOrKeyPropertiesHandler,
  getRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler,
  putRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler,
  deleteRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler,
  postRestApi3ProjectProjectIdOrKeyRestoreHandler,
  getRestApi3ProjectProjectIdOrKeyRoleHandler,
  getRestApi3ProjectProjectIdOrKeyRoleIdHandler,
  putRestApi3ProjectProjectIdOrKeyRoleIdHandler,
  postRestApi3ProjectProjectIdOrKeyRoleIdHandler,
  deleteRestApi3ProjectProjectIdOrKeyRoleIdHandler,
  getRestApi3ProjectProjectIdOrKeyRoledetailsHandler,
  getRestApi3ProjectProjectIdOrKeyStatusesHandler,
  getRestApi3ProjectProjectIdOrKeyVersionHandler,
  getRestApi3ProjectProjectIdOrKeyVersionsHandler,
  getRestApi3ProjectProjectIdEmailHandler,
  putRestApi3ProjectProjectIdEmailHandler,
  getRestApi3ProjectProjectIdHierarchyHandler,
  getRestApi3ProjectProjectKeyOrIdIssuesecuritylevelschemeHandler,
  getRestApi3ProjectProjectKeyOrIdNotificationschemeHandler,
  getRestApi3ProjectProjectKeyOrIdPermissionschemeHandler,
  putRestApi3ProjectProjectKeyOrIdPermissionschemeHandler,
  getRestApi3ProjectProjectKeyOrIdSecuritylevelHandler,
  getRestApi3ProjectCategoryHandler,
  postRestApi3ProjectCategoryHandler,
  getRestApi3ProjectCategoryIdHandler,
  putRestApi3ProjectCategoryIdHandler,
  deleteRestApi3ProjectCategoryIdHandler,
  getRestApi3ProjectsFieldsHandler,
  getRestApi3ProjectvalidateKeyHandler,
  getRestApi3ProjectvalidateValidProjectKeyHandler,
  getRestApi3ProjectvalidateValidProjectNameHandler,
  postRestApi3RedactHandler,
  getRestApi3RedactStatusJobIdHandler,
  getRestApi3ResolutionHandler,
  postRestApi3ResolutionHandler,
  putRestApi3ResolutionDefaultHandler,
  putRestApi3ResolutionMoveHandler,
  getRestApi3ResolutionSearchHandler,
  getRestApi3ResolutionIdHandler,
  putRestApi3ResolutionIdHandler,
  deleteRestApi3ResolutionIdHandler,
  getRestApi3RoleHandler,
  postRestApi3RoleHandler,
  getRestApi3RoleIdHandler,
  putRestApi3RoleIdHandler,
  postRestApi3RoleIdHandler,
  deleteRestApi3RoleIdHandler,
  getRestApi3RoleIdActorsHandler,
  postRestApi3RoleIdActorsHandler,
  deleteRestApi3RoleIdActorsHandler,
  getRestApi3ScreensHandler,
  postRestApi3ScreensHandler,
  postRestApi3ScreensAddToDefaultFieldIdHandler,
  getRestApi3ScreensTabsHandler,
  putRestApi3ScreensScreenIdHandler,
  deleteRestApi3ScreensScreenIdHandler,
  getRestApi3ScreensScreenIdAvailableFieldsHandler,
  getRestApi3ScreensScreenIdTabsHandler,
  postRestApi3ScreensScreenIdTabsHandler,
  putRestApi3ScreensScreenIdTabsTabIdHandler,
  deleteRestApi3ScreensScreenIdTabsTabIdHandler,
  getRestApi3ScreensScreenIdTabsTabIdFieldsHandler,
  postRestApi3ScreensScreenIdTabsTabIdFieldsHandler,
  deleteRestApi3ScreensScreenIdTabsTabIdFieldsIdHandler,
  postRestApi3ScreensScreenIdTabsTabIdFieldsIdMoveHandler,
  postRestApi3ScreensScreenIdTabsTabIdMovePosHandler,
  getRestApi3ScreenschemeHandler,
  postRestApi3ScreenschemeHandler,
  putRestApi3ScreenschemeScreenSchemeIdHandler,
  deleteRestApi3ScreenschemeScreenSchemeIdHandler,
  getRestApi3SearchHandler,
  postRestApi3SearchHandler,
  postRestApi3SearchApproximateCountHandler,
  getRestApi3SearchJqlHandler,
  postRestApi3SearchJqlHandler,
  getRestApi3SecuritylevelIdHandler,
  getRestApi3ServerInfoHandler,
  getRestApi3SettingsColumnsHandler,
  putRestApi3SettingsColumnsHandler,
  getRestApi3StatusHandler,
  getRestApi3StatusIdOrNameHandler,
  getRestApi3StatuscategoryHandler,
  getRestApi3StatuscategoryIdOrKeyHandler,
  getRestApi3StatusesHandler,
  putRestApi3StatusesHandler,
  postRestApi3StatusesHandler,
  deleteRestApi3StatusesHandler,
  getRestApi3StatusesByNamesHandler,
  getRestApi3StatusesSearchHandler,
  getRestApi3StatusesStatusIdProjectProjectIdIssueTypeUsagesHandler,
  getRestApi3StatusesStatusIdProjectUsagesHandler,
  getRestApi3StatusesStatusIdWorkflowUsagesHandler,
  getRestApi3TaskTaskIdHandler,
  postRestApi3TaskTaskIdCancelHandler,
  getRestApi3UiModificationsHandler,
  postRestApi3UiModificationsHandler,
  putRestApi3UiModificationsUiModificationIdHandler,
  deleteRestApi3UiModificationsUiModificationIdHandler,
  getRestApi3UniversalAvatarTypeTypeOwnerEntityIdHandler,
  postRestApi3UniversalAvatarTypeTypeOwnerEntityIdHandler,
  deleteRestApi3UniversalAvatarTypeTypeOwnerOwningObjectIdAvatarIdHandler,
  getRestApi3UniversalAvatarViewTypeTypeHandler,
  getRestApi3UniversalAvatarViewTypeTypeAvatarIdHandler,
  getRestApi3UniversalAvatarViewTypeTypeOwnerEntityIdHandler,
  getRestApi3UserHandler,
  postRestApi3UserHandler,
  deleteRestApi3UserHandler,
  getRestApi3UserAssignableMultiProjectSearchHandler,
  getRestApi3UserAssignableSearchHandler,
  getRestApi3UserBulkHandler,
  getRestApi3UserBulkMigrationHandler,
  getRestApi3UserColumnsHandler,
  putRestApi3UserColumnsHandler,
  deleteRestApi3UserColumnsHandler,
  getRestApi3UserEmailHandler,
  getRestApi3UserEmailBulkHandler,
  getRestApi3UserGroupsHandler,
  getRestApi3UserPermissionSearchHandler,
  getRestApi3UserPickerHandler,
  getRestApi3UserPropertiesHandler,
  getRestApi3UserPropertiesPropertyKeyHandler,
  putRestApi3UserPropertiesPropertyKeyHandler,
  deleteRestApi3UserPropertiesPropertyKeyHandler,
  getRestApi3UserSearchHandler,
  getRestApi3UserSearchQueryHandler,
  getRestApi3UserSearchQueryKeyHandler,
  getRestApi3UserViewissueSearchHandler,
  getRestApi3UsersHandler,
  getRestApi3UsersSearchHandler,
  postRestApi3VersionHandler,
  getRestApi3VersionIdHandler,
  putRestApi3VersionIdHandler,
  deleteRestApi3VersionIdHandler,
  putRestApi3VersionIdMergetoMoveIssuesToHandler,
  postRestApi3VersionIdMoveHandler,
  getRestApi3VersionIdRelatedIssueCountsHandler,
  getRestApi3VersionIdRelatedworkHandler,
  putRestApi3VersionIdRelatedworkHandler,
  postRestApi3VersionIdRelatedworkHandler,
  postRestApi3VersionIdRemoveAndSwapHandler,
  getRestApi3VersionIdUnresolvedIssueCountHandler,
  deleteRestApi3VersionVersionIdRelatedworkRelatedWorkIdHandler,
  getRestApi3WebhookHandler,
  postRestApi3WebhookHandler,
  deleteRestApi3WebhookHandler,
  getRestApi3WebhookFailedHandler,
  putRestApi3WebhookRefreshHandler,
  postRestApi3WorkflowHistoryHandler,
  postRestApi3WorkflowHistoryListHandler,
  getRestApi3WorkflowRuleConfigHandler,
  putRestApi3WorkflowRuleConfigHandler,
  putRestApi3WorkflowRuleConfigDeleteHandler,
  getRestApi3WorkflowSearchHandler,
  deleteRestApi3WorkflowEntityIdHandler,
  getRestApi3WorkflowWorkflowIdProjectProjectIdIssueTypeUsagesHandler,
  getRestApi3WorkflowWorkflowIdProjectUsagesHandler,
  getRestApi3WorkflowWorkflowIdWorkflowSchemesHandler,
  postRestApi3WorkflowsHandler,
  getRestApi3WorkflowsCapabilitiesHandler,
  postRestApi3WorkflowsCopyHandler,
  postRestApi3WorkflowsCreateHandler,
  postRestApi3WorkflowsCreateValidationHandler,
  getRestApi3WorkflowsDefaultEditorHandler,
  postRestApi3WorkflowsPreviewHandler,
  getRestApi3WorkflowsSearchHandler,
  postRestApi3WorkflowsUpdateHandler,
  postRestApi3WorkflowsUpdateValidationHandler,
  getRestApi3WorkflowschemeHandler,
  postRestApi3WorkflowschemeHandler,
  getRestApi3WorkflowschemeProjectHandler,
  putRestApi3WorkflowschemeProjectHandler,
  postRestApi3WorkflowschemeProjectSwitchHandler,
  postRestApi3WorkflowschemeReadHandler,
  postRestApi3WorkflowschemeUpdateHandler,
  postRestApi3WorkflowschemeUpdateMappingsHandler,
  getRestApi3WorkflowschemeIdHandler,
  putRestApi3WorkflowschemeIdHandler,
  deleteRestApi3WorkflowschemeIdHandler,
  postRestApi3WorkflowschemeIdCreatedraftHandler,
  getRestApi3WorkflowschemeIdDefaultHandler,
  putRestApi3WorkflowschemeIdDefaultHandler,
  deleteRestApi3WorkflowschemeIdDefaultHandler,
  getRestApi3WorkflowschemeIdDraftHandler,
  putRestApi3WorkflowschemeIdDraftHandler,
  deleteRestApi3WorkflowschemeIdDraftHandler,
  getRestApi3WorkflowschemeIdDraftDefaultHandler,
  putRestApi3WorkflowschemeIdDraftDefaultHandler,
  deleteRestApi3WorkflowschemeIdDraftDefaultHandler,
  getRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler,
  putRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler,
  deleteRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler,
  postRestApi3WorkflowschemeIdDraftPublishHandler,
  getRestApi3WorkflowschemeIdDraftWorkflowHandler,
  putRestApi3WorkflowschemeIdDraftWorkflowHandler,
  deleteRestApi3WorkflowschemeIdDraftWorkflowHandler,
  getRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler,
  putRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler,
  deleteRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler,
  getRestApi3WorkflowschemeIdWorkflowHandler,
  putRestApi3WorkflowschemeIdWorkflowHandler,
  deleteRestApi3WorkflowschemeIdWorkflowHandler,
  getRestApi3WorkflowschemeWorkflowSchemeIdProjectUsagesHandler,
  getRestApi3WorklogDeletedHandler,
  postRestApi3WorklogListHandler,
  getRestApi3WorklogUpdatedHandler,
  getRestAtlassianConnect1AddonsAddonKeyPropertiesHandler,
  getRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler,
  putRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler,
  deleteRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler,
  getRestAtlassianConnect1AppModuleDynamicHandler,
  postRestAtlassianConnect1AppModuleDynamicHandler,
  deleteRestAtlassianConnect1AppModuleDynamicHandler,
  putRestAtlassianConnect1MigrationFieldHandler,
  putRestAtlassianConnect1MigrationPropertiesEntityTypeHandler,
  postRestAtlassianConnect1MigrationWorkflowRuleSearchHandler,
  getRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTaskHandler,
  postRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTaskHandler,
  getRestAtlassianConnect1ServiceRegistryHandler,
  getRestForge1AppPropertiesHandler,
  getRestForge1AppPropertiesPropertyKeyHandler,
  putRestForge1AppPropertiesPropertyKeyHandler,
  deleteRestForge1AppPropertiesPropertyKeyHandler,
  postRestInternalApiLatestWorklogBulkHandler,
} from '../routes'

export const restHandler = new Hono()
  .post(
    '/rest/api/3/agents/bulk/invoke/batch',
    postRestApi3AgentsBulkInvokeBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/agents/bulk/invoke/uniform',
    postRestApi3AgentsBulkInvokeUniformHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/announcementBanner',
    getRestApi3AnnouncementBannerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/announcementBanner',
    putRestApi3AnnouncementBannerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/app/field/context/configuration/list',
    postRestApi3AppFieldContextConfigurationListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/app/field/value',
    postRestApi3AppFieldValueHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration',
    getRestApi3AppFieldFieldIdOrKeyContextConfigurationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration',
    putRestApi3AppFieldFieldIdOrKeyContextConfigurationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/app/field/:fieldIdOrKey/value',
    putRestApi3AppFieldFieldIdOrKeyValueHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/application-properties',
    getRestApi3ApplicationPropertiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/application-properties/advanced-settings',
    getRestApi3ApplicationPropertiesAdvancedSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/application-properties/:id',
    putRestApi3ApplicationPropertiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/applicationrole',
    getRestApi3ApplicationroleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/applicationrole/:key',
    getRestApi3ApplicationroleKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/attachment/content/:id',
    getRestApi3AttachmentContentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/attachment/meta',
    getRestApi3AttachmentMetaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/attachment/thumbnail/:id',
    getRestApi3AttachmentThumbnailIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/attachment/:id',
    getRestApi3AttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/attachment/:id',
    deleteRestApi3AttachmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/attachment/:id/expand/human',
    getRestApi3AttachmentIdExpandHumanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/attachment/:id/expand/raw',
    getRestApi3AttachmentIdExpandRawHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/auditing/record',
    getRestApi3AuditingRecordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/avatar/:type/system',
    getRestApi3AvatarTypeSystemHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/bulk/issues/delete',
    postRestApi3BulkIssuesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/bulk/issues/fields',
    getRestApi3BulkIssuesFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/bulk/issues/fields',
    postRestApi3BulkIssuesFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/bulk/issues/move',
    postRestApi3BulkIssuesMoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/bulk/issues/transition',
    getRestApi3BulkIssuesTransitionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/bulk/issues/transition',
    postRestApi3BulkIssuesTransitionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/bulk/issues/unwatch',
    postRestApi3BulkIssuesUnwatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/bulk/issues/watch',
    postRestApi3BulkIssuesWatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/bulk/queue/:taskId',
    getRestApi3BulkQueueTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/changelog/bulkfetch',
    postRestApi3ChangelogBulkfetchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/classification-levels',
    getRestApi3ClassificationLevelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/comment/list',
    postRestApi3CommentListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/comment/:commentId/properties',
    getRestApi3CommentCommentIdPropertiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    getRestApi3CommentCommentIdPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    putRestApi3CommentCommentIdPropertiesPropertyKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    deleteRestApi3CommentCommentIdPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/component',
    getRestApi3ComponentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/component',
    postRestApi3ComponentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/component/:id',
    getRestApi3ComponentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/component/:id',
    putRestApi3ComponentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/component/:id',
    deleteRestApi3ComponentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/component/:id/relatedIssueCounts',
    getRestApi3ComponentIdRelatedIssueCountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/config/fieldschemes',
    getRestApi3ConfigFieldschemesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/config/fieldschemes',
    postRestApi3ConfigFieldschemesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/config/fieldschemes/fields',
    putRestApi3ConfigFieldschemesFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/config/fieldschemes/fields',
    deleteRestApi3ConfigFieldschemesFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/config/fieldschemes/fields/parameters',
    putRestApi3ConfigFieldschemesFieldsParametersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/config/fieldschemes/fields/parameters',
    deleteRestApi3ConfigFieldschemesFieldsParametersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/config/fieldschemes/projects',
    getRestApi3ConfigFieldschemesProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/config/fieldschemes/projects',
    putRestApi3ConfigFieldschemesProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id',
    getRestApi3ConfigFieldschemesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/config/fieldschemes/:id',
    putRestApi3ConfigFieldschemesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/config/fieldschemes/:id',
    deleteRestApi3ConfigFieldschemesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/config/fieldschemes/:id/clone',
    postRestApi3ConfigFieldschemesIdCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/fields',
    getRestApi3ConfigFieldschemesIdFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/fields/:fieldId/parameters',
    getRestApi3ConfigFieldschemesIdFieldsFieldIdParametersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/projects',
    getRestApi3ConfigFieldschemesIdProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/configuration',
    getRestApi3ConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/configuration/timetracking',
    getRestApi3ConfigurationTimetrackingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/configuration/timetracking',
    putRestApi3ConfigurationTimetrackingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/configuration/timetracking/list',
    getRestApi3ConfigurationTimetrackingListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/configuration/timetracking/options',
    getRestApi3ConfigurationTimetrackingOptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/configuration/timetracking/options',
    putRestApi3ConfigurationTimetrackingOptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/customFieldOption/:id',
    getRestApi3CustomFieldOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/dashboard',
    getRestApi3DashboardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/dashboard',
    postRestApi3DashboardHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/dashboard/bulk/edit',
    putRestApi3DashboardBulkEditHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/dashboard/gadgets',
    getRestApi3DashboardGadgetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/dashboard/search',
    getRestApi3DashboardSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/gadget',
    getRestApi3DashboardDashboardIdGadgetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/dashboard/:dashboardId/gadget',
    postRestApi3DashboardDashboardIdGadgetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId',
    putRestApi3DashboardDashboardIdGadgetGadgetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId',
    deleteRestApi3DashboardDashboardIdGadgetGadgetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties',
    getRestApi3DashboardDashboardIdItemsItemIdPropertiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    getRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    putRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    deleteRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/dashboard/:id',
    getRestApi3DashboardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/dashboard/:id',
    putRestApi3DashboardIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/dashboard/:id',
    deleteRestApi3DashboardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/dashboard/:id/copy',
    postRestApi3DashboardIdCopyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/data-policy',
    getRestApi3DataPolicyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/data-policy/project',
    getRestApi3DataPolicyProjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/events',
    getRestApi3EventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/expression/analyse',
    postRestApi3ExpressionAnalyseHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/expression/eval',
    postRestApi3ExpressionEvalHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/expression/evaluate',
    postRestApi3ExpressionEvaluateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field',
    getRestApi3FieldHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/field',
    postRestApi3FieldHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/field/association',
    putRestApi3FieldAssociationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/field/association',
    deleteRestApi3FieldAssociationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/search',
    getRestApi3FieldSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/search/trashed',
    getRestApi3FieldSearchTrashedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/field/:fieldId',
    putRestApi3FieldFieldIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldId/association/project',
    getRestApi3FieldFieldIdAssociationProjectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldId/context',
    getRestApi3FieldFieldIdContextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/field/:fieldId/context',
    postRestApi3FieldFieldIdContextHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldId/context/defaultValue',
    getRestApi3FieldFieldIdContextDefaultValueHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/field/:fieldId/context/defaultValue',
    putRestApi3FieldFieldIdContextDefaultValueHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldId/context/defaultValues',
    getRestApi3FieldFieldIdContextDefaultValuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/field/:fieldId/context/defaultValues',
    putRestApi3FieldFieldIdContextDefaultValuesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldId/context/issuetypemapping',
    getRestApi3FieldFieldIdContextIssuetypemappingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/field/:fieldId/context/mapping',
    postRestApi3FieldFieldIdContextMappingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldId/context/projectmapping',
    getRestApi3FieldFieldIdContextProjectmappingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId',
    putRestApi3FieldFieldIdContextContextIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId',
    deleteRestApi3FieldFieldIdContextContextIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype',
    putRestApi3FieldFieldIdContextContextIdIssuetypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype/remove',
    postRestApi3FieldFieldIdContextContextIdIssuetypeRemoveHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    getRestApi3FieldFieldIdContextContextIdOptionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    putRestApi3FieldFieldIdContextContextIdOptionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    postRestApi3FieldFieldIdContextContextIdOptionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/option/move',
    putRestApi3FieldFieldIdContextContextIdOptionMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId',
    deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId/issue',
    deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdIssueHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/project',
    putRestApi3FieldFieldIdContextContextIdProjectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/project/remove',
    postRestApi3FieldFieldIdContextContextIdProjectRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldId/contexts',
    getRestApi3FieldFieldIdContextsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldId/screens',
    getRestApi3FieldFieldIdScreensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldKey/option',
    getRestApi3FieldFieldKeyOptionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/field/:fieldKey/option',
    postRestApi3FieldFieldKeyOptionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/suggestions/edit',
    getRestApi3FieldFieldKeyOptionSuggestionsEditHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/suggestions/search',
    getRestApi3FieldFieldKeyOptionSuggestionsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    getRestApi3FieldFieldKeyOptionOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    putRestApi3FieldFieldKeyOptionOptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    deleteRestApi3FieldFieldKeyOptionOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/field/:fieldKey/option/:optionId/issue',
    deleteRestApi3FieldFieldKeyOptionOptionIdIssueHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/field/:id',
    deleteRestApi3FieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/field/:id/restore',
    postRestApi3FieldIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/field/:id/trash',
    postRestApi3FieldIdTrashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/fieldconfiguration',
    getRestApi3FieldconfigurationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/fieldconfiguration',
    postRestApi3FieldconfigurationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/fieldconfiguration/:id',
    putRestApi3FieldconfigurationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/fieldconfiguration/:id',
    deleteRestApi3FieldconfigurationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/fieldconfiguration/:id/fields',
    getRestApi3FieldconfigurationIdFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/fieldconfiguration/:id/fields',
    putRestApi3FieldconfigurationIdFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme',
    getRestApi3FieldconfigurationschemeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/fieldconfigurationscheme',
    postRestApi3FieldconfigurationschemeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme/mapping',
    getRestApi3FieldconfigurationschemeMappingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme/project',
    getRestApi3FieldconfigurationschemeProjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/project',
    putRestApi3FieldconfigurationschemeProjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/:id',
    putRestApi3FieldconfigurationschemeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/fieldconfigurationscheme/:id',
    deleteRestApi3FieldconfigurationschemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/:id/mapping',
    putRestApi3FieldconfigurationschemeIdMappingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/fieldconfigurationscheme/:id/mapping/delete',
    postRestApi3FieldconfigurationschemeIdMappingDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/filter',
    postRestApi3FilterHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/filter/defaultShareScope',
    getRestApi3FilterDefaultShareScopeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/filter/defaultShareScope',
    putRestApi3FilterDefaultShareScopeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/filter/favourite',
    getRestApi3FilterFavouriteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/filter/my',
    getRestApi3FilterMyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/filter/search',
    getRestApi3FilterSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/filter/:id',
    getRestApi3FilterIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/filter/:id',
    putRestApi3FilterIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/filter/:id',
    deleteRestApi3FilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/filter/:id/columns',
    getRestApi3FilterIdColumnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/filter/:id/columns',
    putRestApi3FilterIdColumnsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/filter/:id/columns',
    deleteRestApi3FilterIdColumnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/filter/:id/favourite',
    putRestApi3FilterIdFavouriteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/filter/:id/favourite',
    deleteRestApi3FilterIdFavouriteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/filter/:id/owner',
    putRestApi3FilterIdOwnerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/filter/:id/permission',
    getRestApi3FilterIdPermissionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/filter/:id/permission',
    postRestApi3FilterIdPermissionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/filter/:id/permission/:permissionId',
    getRestApi3FilterIdPermissionPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/filter/:id/permission/:permissionId',
    deleteRestApi3FilterIdPermissionPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/forge/panel/action/bulk/async',
    postRestApi3ForgePanelActionBulkAsyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/forge/panel/action/bulk/status',
    postRestApi3ForgePanelActionBulkStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/group',
    getRestApi3GroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/group',
    postRestApi3GroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/group',
    deleteRestApi3GroupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/group/bulk',
    getRestApi3GroupBulkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/group/member',
    getRestApi3GroupMemberHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/group/user',
    postRestApi3GroupUserHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/group/user',
    deleteRestApi3GroupUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/groups/picker',
    getRestApi3GroupsPickerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/groupuserpicker',
    getRestApi3GroupuserpickerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/instance/license',
    getRestApi3InstanceLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/invalid-jqls-access-log',
    getRestApi3InvalidJqlsAccessLogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue',
    postRestApi3IssueHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issue/archive',
    putRestApi3IssueArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/archive',
    postRestApi3IssueArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/bulk',
    postRestApi3IssueBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/bulkfetch',
    postRestApi3IssueBulkfetchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/createmeta',
    getRestApi3IssueCreatemetaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes',
    getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes/:issueTypeId',
    getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypesIssueTypeIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/issue/limit/adf/report',
    getRestApi3IssueLimitAdfReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/limit/report',
    getRestApi3IssueLimitReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/picker',
    getRestApi3IssuePickerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/properties',
    postRestApi3IssuePropertiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/properties/multi',
    postRestApi3IssuePropertiesMultiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issue/properties/:propertyKey',
    putRestApi3IssuePropertiesPropertyKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issue/properties/:propertyKey',
    deleteRestApi3IssuePropertiesPropertyKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issue/unarchive',
    putRestApi3IssueUnarchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/watching',
    postRestApi3IssueWatchingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey',
    getRestApi3IssueIssueIdOrKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey',
    putRestApi3IssueIssueIdOrKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey',
    deleteRestApi3IssueIssueIdOrKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/assignee',
    putRestApi3IssueIssueIdOrKeyAssigneeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/attachments',
    postRestApi3IssueIssueIdOrKeyAttachmentsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/changelog',
    getRestApi3IssueIssueIdOrKeyChangelogHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/changelog/list',
    postRestApi3IssueIssueIdOrKeyChangelogListHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/comment',
    getRestApi3IssueIssueIdOrKeyCommentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/comment',
    postRestApi3IssueIssueIdOrKeyCommentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    getRestApi3IssueIssueIdOrKeyCommentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    putRestApi3IssueIssueIdOrKeyCommentIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    deleteRestApi3IssueIssueIdOrKeyCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/editmeta',
    getRestApi3IssueIssueIdOrKeyEditmetaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/notify',
    postRestApi3IssueIssueIdOrKeyNotifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/properties',
    getRestApi3IssueIssueIdOrKeyPropertiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    getRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    putRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    deleteRestApi3IssueIssueIdOrKeyPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    getRestApi3IssueIssueIdOrKeyRemotelinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    postRestApi3IssueIssueIdOrKeyRemotelinkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    deleteRestApi3IssueIssueIdOrKeyRemotelinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    getRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    putRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    deleteRestApi3IssueIssueIdOrKeyRemotelinkLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/transitions',
    getRestApi3IssueIssueIdOrKeyTransitionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/transitions',
    postRestApi3IssueIssueIdOrKeyTransitionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    getRestApi3IssueIssueIdOrKeyVotesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    postRestApi3IssueIssueIdOrKeyVotesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    deleteRestApi3IssueIssueIdOrKeyVotesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    getRestApi3IssueIssueIdOrKeyWatchersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    postRestApi3IssueIssueIdOrKeyWatchersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    deleteRestApi3IssueIssueIdOrKeyWatchersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    getRestApi3IssueIssueIdOrKeyWorklogHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    postRestApi3IssueIssueIdOrKeyWorklogHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    deleteRestApi3IssueIssueIdOrKeyWorklogHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/worklog/move',
    postRestApi3IssueIssueIdOrKeyWorklogMoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    getRestApi3IssueIssueIdOrKeyWorklogIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    putRestApi3IssueIssueIdOrKeyWorklogIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    deleteRestApi3IssueIssueIdOrKeyWorklogIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties',
    getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    putRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    deleteRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/rest/api/3/issueLink',
    postRestApi3IssueLinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issueLink/:linkId',
    getRestApi3IssueLinkLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issueLink/:linkId',
    deleteRestApi3IssueLinkLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issueLinkType',
    getRestApi3IssueLinkTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issueLinkType',
    postRestApi3IssueLinkTypeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    getRestApi3IssueLinkTypeIssueLinkTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    putRestApi3IssueLinkTypeIssueLinkTypeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    deleteRestApi3IssueLinkTypeIssueLinkTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issues/archive/export',
    putRestApi3IssuesArchiveExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuesecurityschemes',
    getRestApi3IssuesecurityschemesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issuesecurityschemes',
    postRestApi3IssuesecurityschemesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuesecurityschemes/level',
    getRestApi3IssuesecurityschemesLevelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuesecurityschemes/level/default',
    putRestApi3IssuesecurityschemesLevelDefaultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuesecurityschemes/level/member',
    getRestApi3IssuesecurityschemesLevelMemberHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuesecurityschemes/project',
    getRestApi3IssuesecurityschemesProjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuesecurityschemes/project',
    putRestApi3IssuesecurityschemesProjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuesecurityschemes/search',
    getRestApi3IssuesecurityschemesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuesecurityschemes/:id',
    getRestApi3IssuesecurityschemesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:id',
    putRestApi3IssuesecurityschemesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/members',
    getRestApi3IssuesecurityschemesIssueSecuritySchemeIdMembersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId',
    deleteRestApi3IssuesecurityschemesSchemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level',
    putRestApi3IssuesecurityschemesSchemeIdLevelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId',
    putRestApi3IssuesecurityschemesSchemeIdLevelLevelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId',
    deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId/member',
    putRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMemberHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId/member/:memberId',
    deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMemberMemberIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/issuetype',
    getRestApi3IssuetypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issuetype',
    postRestApi3IssuetypeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuetype/project',
    getRestApi3IssuetypeProjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuetype/:id',
    getRestApi3IssuetypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuetype/:id',
    putRestApi3IssuetypeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issuetype/:id',
    deleteRestApi3IssuetypeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuetype/:id/alternatives',
    getRestApi3IssuetypeIdAlternativesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issuetype/:id/avatar2',
    postRestApi3IssuetypeIdAvatar2Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuetype/:issueTypeId/properties',
    getRestApi3IssuetypeIssueTypeIdPropertiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    getRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    putRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    deleteRestApi3IssuetypeIssueTypeIdPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuetypescheme',
    getRestApi3IssuetypeschemeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issuetypescheme',
    postRestApi3IssuetypeschemeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuetypescheme/mapping',
    getRestApi3IssuetypeschemeMappingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuetypescheme/project',
    getRestApi3IssuetypeschemeProjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuetypescheme/project',
    putRestApi3IssuetypeschemeProjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId',
    putRestApi3IssuetypeschemeIssueTypeSchemeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId',
    deleteRestApi3IssuetypeschemeIssueTypeSchemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype',
    putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/move',
    putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeMoveHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/:issueTypeId',
    deleteRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeIssueTypeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/issuetypescreenscheme',
    getRestApi3IssuetypescreenschemeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/issuetypescreenscheme',
    postRestApi3IssuetypescreenschemeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/mapping',
    getRestApi3IssuetypescreenschemeMappingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/project',
    getRestApi3IssuetypescreenschemeProjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/project',
    putRestApi3IssuetypescreenschemeProjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId',
    putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId',
    deleteRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping',
    putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/default',
    putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingDefaultHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/remove',
    postRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingRemoveHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/project',
    getRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdProjectHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/jql/autocompletedata',
    getRestApi3JqlAutocompletedataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/jql/autocompletedata',
    postRestApi3JqlAutocompletedataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/jql/autocompletedata/suggestions',
    getRestApi3JqlAutocompletedataSuggestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/jql/function/computation',
    getRestApi3JqlFunctionComputationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/jql/function/computation',
    postRestApi3JqlFunctionComputationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/jql/function/computation/search',
    postRestApi3JqlFunctionComputationSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/jql/match',
    postRestApi3JqlMatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/jql/parse',
    postRestApi3JqlParseHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/jql/pdcleaner',
    postRestApi3JqlPdcleanerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/jql/sanitize',
    postRestApi3JqlSanitizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/label',
    getRestApi3LabelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/license/approximateLicenseCount',
    getRestApi3LicenseApproximateLicenseCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/license/approximateLicenseCount/product/:applicationKey',
    getRestApi3LicenseApproximateLicenseCountProductApplicationKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/mypermissions',
    getRestApi3MypermissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/mypreferences',
    getRestApi3MypreferencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/mypreferences',
    putRestApi3MypreferencesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/mypreferences',
    deleteRestApi3MypreferencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/mypreferences/locale',
    getRestApi3MypreferencesLocaleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/mypreferences/locale',
    putRestApi3MypreferencesLocaleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/myself',
    getRestApi3MyselfHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/notificationscheme',
    getRestApi3NotificationschemeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/notificationscheme',
    postRestApi3NotificationschemeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/notificationscheme/project',
    getRestApi3NotificationschemeProjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/notificationscheme/:id',
    getRestApi3NotificationschemeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/notificationscheme/:id',
    putRestApi3NotificationschemeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/notificationscheme/:id/notification',
    putRestApi3NotificationschemeIdNotificationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId',
    deleteRestApi3NotificationschemeNotificationSchemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId/notification/:notificationId',
    deleteRestApi3NotificationschemeNotificationSchemeIdNotificationNotificationIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/permissions',
    getRestApi3PermissionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/permissions/check',
    postRestApi3PermissionsCheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/permissions/project',
    postRestApi3PermissionsProjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/permissionscheme',
    getRestApi3PermissionschemeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/permissionscheme',
    postRestApi3PermissionschemeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId',
    getRestApi3PermissionschemeSchemeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/permissionscheme/:schemeId',
    putRestApi3PermissionschemeSchemeIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/permissionscheme/:schemeId',
    deleteRestApi3PermissionschemeSchemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission',
    getRestApi3PermissionschemeSchemeIdPermissionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/permissionscheme/:schemeId/permission',
    postRestApi3PermissionschemeSchemeIdPermissionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    getRestApi3PermissionschemeSchemeIdPermissionPermissionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    deleteRestApi3PermissionschemeSchemeIdPermissionPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/plans/plan',
    getRestApi3PlansPlanHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/plans/plan',
    postRestApi3PlansPlanHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/plans/plan/:planId',
    getRestApi3PlansPlanPlanIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/plans/plan/:planId',
    putRestApi3PlansPlanPlanIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/plans/plan/:planId/archive',
    putRestApi3PlansPlanPlanIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/plans/plan/:planId/duplicate',
    postRestApi3PlansPlanPlanIdDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team',
    getRestApi3PlansPlanPlanIdTeamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/plans/plan/:planId/team/atlassian',
    postRestApi3PlansPlanPlanIdTeamAtlassianHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    getRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    putRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    deleteRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/plans/plan/:planId/team/planonly',
    postRestApi3PlansPlanPlanIdTeamPlanonlyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    getRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    putRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    deleteRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/plans/plan/:planId/trash',
    putRestApi3PlansPlanPlanIdTrashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/policies',
    getRestApi3PoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/policies/project/:projectIdOrKey',
    getRestApi3PoliciesProjectProjectIdOrKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/policies/project/:projectIdOrKey/policies',
    putRestApi3PoliciesProjectProjectIdOrKeyPoliciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/policies/project/:projectIdOrKey/rules',
    getRestApi3PoliciesProjectProjectIdOrKeyRulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/policies/project/:projectIdOrKey/validate',
    postRestApi3PoliciesProjectProjectIdOrKeyValidateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/policies/:policyId/apply',
    postRestApi3PoliciesPolicyIdApplyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/policies/:policyId/remove',
    postRestApi3PoliciesPolicyIdRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/priority',
    getRestApi3PriorityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/priority',
    postRestApi3PriorityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/priority/default',
    putRestApi3PriorityDefaultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/priority/move',
    putRestApi3PriorityMoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/priority/search',
    getRestApi3PrioritySearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/priority/:id',
    getRestApi3PriorityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/priority/:id',
    putRestApi3PriorityIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/priority/:id',
    deleteRestApi3PriorityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/priorityscheme',
    getRestApi3PriorityschemeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/priorityscheme',
    postRestApi3PriorityschemeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/priorityscheme/mappings',
    postRestApi3PriorityschemeMappingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/priorityscheme/priorities/available',
    getRestApi3PriorityschemePrioritiesAvailableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/priorityscheme/:schemeId',
    putRestApi3PriorityschemeSchemeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/priorityscheme/:schemeId',
    deleteRestApi3PriorityschemeSchemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/priorityscheme/:schemeId/priorities',
    getRestApi3PriorityschemeSchemeIdPrioritiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/priorityscheme/:schemeId/projects',
    getRestApi3PriorityschemeSchemeIdProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project',
    getRestApi3ProjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/project',
    postRestApi3ProjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/project-template',
    postRestApi3ProjectTemplateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/project-template/edit-template',
    putRestApi3ProjectTemplateEditTemplateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project-template/live-template',
    getRestApi3ProjectTemplateLiveTemplateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/project-template/remove-template',
    deleteRestApi3ProjectTemplateRemoveTemplateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/project-template/save-template',
    postRestApi3ProjectTemplateSaveTemplateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/recent',
    getRestApi3ProjectRecentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/search',
    getRestApi3ProjectSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/type',
    getRestApi3ProjectTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/type/accessible',
    getRestApi3ProjectTypeAccessibleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/type/:projectTypeKey',
    getRestApi3ProjectTypeProjectTypeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/type/:projectTypeKey/accessible',
    getRestApi3ProjectTypeProjectTypeKeyAccessibleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey',
    getRestApi3ProjectProjectIdOrKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey',
    putRestApi3ProjectProjectIdOrKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey',
    deleteRestApi3ProjectProjectIdOrKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/archive',
    postRestApi3ProjectProjectIdOrKeyArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/avatar',
    putRestApi3ProjectProjectIdOrKeyAvatarHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/avatar/:id',
    deleteRestApi3ProjectProjectIdOrKeyAvatarIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/avatar2',
    postRestApi3ProjectProjectIdOrKeyAvatar2Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/avatars',
    getRestApi3ProjectProjectIdOrKeyAvatarsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/classification-config',
    getRestApi3ProjectProjectIdOrKeyClassificationConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    getRestApi3ProjectProjectIdOrKeyClassificationLevelDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    putRestApi3ProjectProjectIdOrKeyClassificationLevelDefaultHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    deleteRestApi3ProjectProjectIdOrKeyClassificationLevelDefaultHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/component',
    getRestApi3ProjectProjectIdOrKeyComponentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/components',
    getRestApi3ProjectProjectIdOrKeyComponentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/delete',
    postRestApi3ProjectProjectIdOrKeyDeleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/features',
    getRestApi3ProjectProjectIdOrKeyFeaturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/features/:featureKey',
    putRestApi3ProjectProjectIdOrKeyFeaturesFeatureKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/properties',
    getRestApi3ProjectProjectIdOrKeyPropertiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    getRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    putRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    deleteRestApi3ProjectProjectIdOrKeyPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/restore',
    postRestApi3ProjectProjectIdOrKeyRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/role',
    getRestApi3ProjectProjectIdOrKeyRoleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    getRestApi3ProjectProjectIdOrKeyRoleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    putRestApi3ProjectProjectIdOrKeyRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    postRestApi3ProjectProjectIdOrKeyRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    deleteRestApi3ProjectProjectIdOrKeyRoleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/roledetails',
    getRestApi3ProjectProjectIdOrKeyRoledetailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/statuses',
    getRestApi3ProjectProjectIdOrKeyStatusesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/version',
    getRestApi3ProjectProjectIdOrKeyVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/versions',
    getRestApi3ProjectProjectIdOrKeyVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectId/email',
    getRestApi3ProjectProjectIdEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/project/:projectId/email',
    putRestApi3ProjectProjectIdEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectId/hierarchy',
    getRestApi3ProjectProjectIdHierarchyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/issuesecuritylevelscheme',
    getRestApi3ProjectProjectKeyOrIdIssuesecuritylevelschemeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/notificationscheme',
    getRestApi3ProjectProjectKeyOrIdNotificationschemeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/permissionscheme',
    getRestApi3ProjectProjectKeyOrIdPermissionschemeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/project/:projectKeyOrId/permissionscheme',
    putRestApi3ProjectProjectKeyOrIdPermissionschemeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/securitylevel',
    getRestApi3ProjectProjectKeyOrIdSecuritylevelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/projectCategory',
    getRestApi3ProjectCategoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/projectCategory',
    postRestApi3ProjectCategoryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/projectCategory/:id',
    getRestApi3ProjectCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/projectCategory/:id',
    putRestApi3ProjectCategoryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/projectCategory/:id',
    deleteRestApi3ProjectCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/projects/fields',
    getRestApi3ProjectsFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/projectvalidate/key',
    getRestApi3ProjectvalidateKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/projectvalidate/validProjectKey',
    getRestApi3ProjectvalidateValidProjectKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/projectvalidate/validProjectName',
    getRestApi3ProjectvalidateValidProjectNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/redact',
    postRestApi3RedactHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/redact/status/:jobId',
    getRestApi3RedactStatusJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/resolution',
    getRestApi3ResolutionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/resolution',
    postRestApi3ResolutionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/resolution/default',
    putRestApi3ResolutionDefaultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/resolution/move',
    putRestApi3ResolutionMoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/resolution/search',
    getRestApi3ResolutionSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/resolution/:id',
    getRestApi3ResolutionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/resolution/:id',
    putRestApi3ResolutionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/resolution/:id',
    deleteRestApi3ResolutionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/role',
    getRestApi3RoleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/role',
    postRestApi3RoleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/role/:id',
    getRestApi3RoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/role/:id',
    putRestApi3RoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/role/:id',
    postRestApi3RoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/role/:id',
    deleteRestApi3RoleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/role/:id/actors',
    getRestApi3RoleIdActorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/role/:id/actors',
    postRestApi3RoleIdActorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/role/:id/actors',
    deleteRestApi3RoleIdActorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/screens',
    getRestApi3ScreensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/screens',
    postRestApi3ScreensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/screens/addToDefault/:fieldId',
    postRestApi3ScreensAddToDefaultFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/screens/tabs',
    getRestApi3ScreensTabsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/screens/:screenId',
    putRestApi3ScreensScreenIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/screens/:screenId',
    deleteRestApi3ScreensScreenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/screens/:screenId/availableFields',
    getRestApi3ScreensScreenIdAvailableFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/screens/:screenId/tabs',
    getRestApi3ScreensScreenIdTabsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs',
    postRestApi3ScreensScreenIdTabsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/screens/:screenId/tabs/:tabId',
    putRestApi3ScreensScreenIdTabsTabIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/screens/:screenId/tabs/:tabId',
    deleteRestApi3ScreensScreenIdTabsTabIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields',
    getRestApi3ScreensScreenIdTabsTabIdFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields',
    postRestApi3ScreensScreenIdTabsTabIdFieldsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id',
    deleteRestApi3ScreensScreenIdTabsTabIdFieldsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id/move',
    postRestApi3ScreensScreenIdTabsTabIdFieldsIdMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/move/:pos',
    postRestApi3ScreensScreenIdTabsTabIdMovePosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/screenscheme',
    getRestApi3ScreenschemeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/screenscheme',
    postRestApi3ScreenschemeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/screenscheme/:screenSchemeId',
    putRestApi3ScreenschemeScreenSchemeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/screenscheme/:screenSchemeId',
    deleteRestApi3ScreenschemeScreenSchemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/search',
    getRestApi3SearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/search',
    postRestApi3SearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/search/approximate-count',
    postRestApi3SearchApproximateCountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/search/jql',
    getRestApi3SearchJqlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/search/jql',
    postRestApi3SearchJqlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/securitylevel/:id',
    getRestApi3SecuritylevelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/serverInfo',
    getRestApi3ServerInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/settings/columns',
    getRestApi3SettingsColumnsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/settings/columns',
    putRestApi3SettingsColumnsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/status',
    getRestApi3StatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/status/:idOrName',
    getRestApi3StatusIdOrNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/statuscategory',
    getRestApi3StatuscategoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/statuscategory/:idOrKey',
    getRestApi3StatuscategoryIdOrKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/statuses',
    getRestApi3StatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/statuses',
    putRestApi3StatusesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/statuses',
    postRestApi3StatusesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/statuses',
    deleteRestApi3StatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/statuses/byNames',
    getRestApi3StatusesByNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/statuses/search',
    getRestApi3StatusesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/statuses/:statusId/project/:projectId/issueTypeUsages',
    getRestApi3StatusesStatusIdProjectProjectIdIssueTypeUsagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/statuses/:statusId/projectUsages',
    getRestApi3StatusesStatusIdProjectUsagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/statuses/:statusId/workflowUsages',
    getRestApi3StatusesStatusIdWorkflowUsagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/task/:taskId',
    getRestApi3TaskTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/task/:taskId/cancel',
    postRestApi3TaskTaskIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/uiModifications',
    getRestApi3UiModificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/uiModifications',
    postRestApi3UiModificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/uiModifications/:uiModificationId',
    putRestApi3UiModificationsUiModificationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/uiModifications/:uiModificationId',
    deleteRestApi3UiModificationsUiModificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    getRestApi3UniversalAvatarTypeTypeOwnerEntityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    postRestApi3UniversalAvatarTypeTypeOwnerEntityIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/universal_avatar/type/:type/owner/:owningObjectId/avatar/:id',
    deleteRestApi3UniversalAvatarTypeTypeOwnerOwningObjectIdAvatarIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type',
    getRestApi3UniversalAvatarViewTypeTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type/avatar/:id',
    getRestApi3UniversalAvatarViewTypeTypeAvatarIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type/owner/:entityId',
    getRestApi3UniversalAvatarViewTypeTypeOwnerEntityIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user',
    getRestApi3UserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/user',
    postRestApi3UserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/user',
    deleteRestApi3UserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/assignable/multiProjectSearch',
    getRestApi3UserAssignableMultiProjectSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/assignable/search',
    getRestApi3UserAssignableSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/bulk',
    getRestApi3UserBulkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/bulk/migration',
    getRestApi3UserBulkMigrationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/columns',
    getRestApi3UserColumnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/user/columns',
    putRestApi3UserColumnsHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/user/columns',
    deleteRestApi3UserColumnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/email',
    getRestApi3UserEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/email/bulk',
    getRestApi3UserEmailBulkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/groups',
    getRestApi3UserGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/permission/search',
    getRestApi3UserPermissionSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/picker',
    getRestApi3UserPickerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/properties',
    getRestApi3UserPropertiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/properties/:propertyKey',
    getRestApi3UserPropertiesPropertyKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/user/properties/:propertyKey',
    putRestApi3UserPropertiesPropertyKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/user/properties/:propertyKey',
    deleteRestApi3UserPropertiesPropertyKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/search',
    getRestApi3UserSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/search/query',
    getRestApi3UserSearchQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/search/query/key',
    getRestApi3UserSearchQueryKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/user/viewissue/search',
    getRestApi3UserViewissueSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/users',
    getRestApi3UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/users/search',
    getRestApi3UsersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/version',
    postRestApi3VersionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/version/:id',
    getRestApi3VersionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/version/:id',
    putRestApi3VersionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/version/:id',
    deleteRestApi3VersionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/version/:id/mergeto/:moveIssuesTo',
    putRestApi3VersionIdMergetoMoveIssuesToHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/version/:id/move',
    postRestApi3VersionIdMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/version/:id/relatedIssueCounts',
    getRestApi3VersionIdRelatedIssueCountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/version/:id/relatedwork',
    getRestApi3VersionIdRelatedworkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/version/:id/relatedwork',
    putRestApi3VersionIdRelatedworkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/version/:id/relatedwork',
    postRestApi3VersionIdRelatedworkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/version/:id/removeAndSwap',
    postRestApi3VersionIdRemoveAndSwapHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/version/:id/unresolvedIssueCount',
    getRestApi3VersionIdUnresolvedIssueCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/version/:versionId/relatedwork/:relatedWorkId',
    deleteRestApi3VersionVersionIdRelatedworkRelatedWorkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/webhook',
    getRestApi3WebhookHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/webhook',
    postRestApi3WebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/webhook',
    deleteRestApi3WebhookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/webhook/failed',
    getRestApi3WebhookFailedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/webhook/refresh',
    putRestApi3WebhookRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflow/history',
    postRestApi3WorkflowHistoryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflow/history/list',
    postRestApi3WorkflowHistoryListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflow/rule/config',
    getRestApi3WorkflowRuleConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflow/rule/config',
    putRestApi3WorkflowRuleConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflow/rule/config/delete',
    putRestApi3WorkflowRuleConfigDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflow/search',
    getRestApi3WorkflowSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/workflow/:entityId',
    deleteRestApi3WorkflowEntityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflow/:workflowId/project/:projectId/issueTypeUsages',
    getRestApi3WorkflowWorkflowIdProjectProjectIdIssueTypeUsagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/workflow/:workflowId/projectUsages',
    getRestApi3WorkflowWorkflowIdProjectUsagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflow/:workflowId/workflowSchemes',
    getRestApi3WorkflowWorkflowIdWorkflowSchemesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflows',
    postRestApi3WorkflowsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflows/capabilities',
    getRestApi3WorkflowsCapabilitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflows/copy',
    postRestApi3WorkflowsCopyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflows/create',
    postRestApi3WorkflowsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflows/create/validation',
    postRestApi3WorkflowsCreateValidationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflows/defaultEditor',
    getRestApi3WorkflowsDefaultEditorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflows/preview',
    postRestApi3WorkflowsPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflows/search',
    getRestApi3WorkflowsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflows/update',
    postRestApi3WorkflowsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflows/update/validation',
    postRestApi3WorkflowsUpdateValidationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme',
    getRestApi3WorkflowschemeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflowscheme',
    postRestApi3WorkflowschemeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme/project',
    getRestApi3WorkflowschemeProjectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflowscheme/project',
    putRestApi3WorkflowschemeProjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflowscheme/project/switch',
    postRestApi3WorkflowschemeProjectSwitchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflowscheme/read',
    postRestApi3WorkflowschemeReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflowscheme/update',
    postRestApi3WorkflowschemeUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflowscheme/update/mappings',
    postRestApi3WorkflowschemeUpdateMappingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme/:id',
    getRestApi3WorkflowschemeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflowscheme/:id',
    putRestApi3WorkflowschemeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/workflowscheme/:id',
    deleteRestApi3WorkflowschemeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflowscheme/:id/createdraft',
    postRestApi3WorkflowschemeIdCreatedraftHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme/:id/default',
    getRestApi3WorkflowschemeIdDefaultHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflowscheme/:id/default',
    putRestApi3WorkflowschemeIdDefaultHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/default',
    deleteRestApi3WorkflowschemeIdDefaultHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft',
    getRestApi3WorkflowschemeIdDraftHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft',
    putRestApi3WorkflowschemeIdDraftHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft',
    deleteRestApi3WorkflowschemeIdDraftHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/default',
    getRestApi3WorkflowschemeIdDraftDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/default',
    putRestApi3WorkflowschemeIdDraftDefaultHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/default',
    deleteRestApi3WorkflowschemeIdDraftDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    getRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    putRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    deleteRestApi3WorkflowschemeIdDraftIssuetypeIssueTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/workflowscheme/:id/draft/publish',
    postRestApi3WorkflowschemeIdDraftPublishHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    getRestApi3WorkflowschemeIdDraftWorkflowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    putRestApi3WorkflowschemeIdDraftWorkflowHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    deleteRestApi3WorkflowschemeIdDraftWorkflowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    getRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    putRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    deleteRestApi3WorkflowschemeIdIssuetypeIssueTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme/:id/workflow',
    getRestApi3WorkflowschemeIdWorkflowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/api/3/workflowscheme/:id/workflow',
    putRestApi3WorkflowschemeIdWorkflowHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/workflow',
    deleteRestApi3WorkflowschemeIdWorkflowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/workflowscheme/:workflowSchemeId/projectUsages',
    getRestApi3WorkflowschemeWorkflowSchemeIdProjectUsagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/api/3/worklog/deleted',
    getRestApi3WorklogDeletedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/api/3/worklog/list',
    postRestApi3WorklogListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/api/3/worklog/updated',
    getRestApi3WorklogUpdatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/atlassian-connect/1/addons/:addonKey/properties',
    getRestAtlassianConnect1AddonsAddonKeyPropertiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    getRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    putRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    deleteRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/atlassian-connect/1/app/module/dynamic',
    getRestAtlassianConnect1AppModuleDynamicHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/atlassian-connect/1/app/module/dynamic',
    postRestAtlassianConnect1AppModuleDynamicHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/atlassian-connect/1/app/module/dynamic',
    deleteRestAtlassianConnect1AppModuleDynamicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/atlassian-connect/1/migration/field',
    putRestAtlassianConnect1MigrationFieldHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/atlassian-connect/1/migration/properties/:entityType',
    putRestAtlassianConnect1MigrationPropertiesEntityTypeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/rest/atlassian-connect/1/migration/workflow/rule/search',
    postRestAtlassianConnect1MigrationWorkflowRuleSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task',
    getRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTaskHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task',
    postRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTaskHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/atlassian-connect/1/service-registry',
    getRestAtlassianConnect1ServiceRegistryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/forge/1/app/properties',
    getRestForge1AppPropertiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/forge/1/app/properties/:propertyKey',
    getRestForge1AppPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/forge/1/app/properties/:propertyKey',
    putRestForge1AppPropertiesPropertyKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/forge/1/app/properties/:propertyKey',
    deleteRestForge1AppPropertiesPropertyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/internal/api/latest/worklog/bulk',
    postRestInternalApiLatestWorklogBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
