import { Hono } from 'hono'
import {
  getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdHandler,
  putAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdHandler,
  deleteAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdHandler,
  getAccountsAwsAccountIdCustomizationsHandler,
  putAccountsAwsAccountIdCustomizationsHandler,
  postAccountsAwsAccountIdCustomizationsHandler,
  deleteAccountsAwsAccountIdCustomizationsHandler,
  getAccountsAwsAccountIdAnalysesAnalysisIdHandler,
  putAccountsAwsAccountIdAnalysesAnalysisIdHandler,
  postAccountsAwsAccountIdAnalysesAnalysisIdHandler,
  deleteAccountsAwsAccountIdAnalysesAnalysisIdHandler,
  getAccountsAwsAccountIdDashboardsDashboardIdHandler,
  putAccountsAwsAccountIdDashboardsDashboardIdHandler,
  postAccountsAwsAccountIdDashboardsDashboardIdHandler,
  deleteAccountsAwsAccountIdDashboardsDashboardIdHandler,
  getAccountsAwsAccountIdDataSetsHandler,
  postAccountsAwsAccountIdDataSetsHandler,
  getAccountsAwsAccountIdDataSourcesHandler,
  postAccountsAwsAccountIdDataSourcesHandler,
  getAccountsAwsAccountIdFoldersFolderIdHandler,
  putAccountsAwsAccountIdFoldersFolderIdHandler,
  postAccountsAwsAccountIdFoldersFolderIdHandler,
  deleteAccountsAwsAccountIdFoldersFolderIdHandler,
  putAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdHandler,
  deleteAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdHandler,
  getAccountsAwsAccountIdNamespacesNamespaceGroupsHandler,
  postAccountsAwsAccountIdNamespacesNamespaceGroupsHandler,
  getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameHandler,
  putAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameHandler,
  deleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameHandler,
  postAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsIndexHandler,
  postAccountsAwsAccountIdHandler,
  getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesHandler,
  putAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesHandler,
  postAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesHandler,
  getAccountsAwsAccountIdTemplatesTemplateIdHandler,
  putAccountsAwsAccountIdTemplatesTemplateIdHandler,
  postAccountsAwsAccountIdTemplatesTemplateIdHandler,
  deleteAccountsAwsAccountIdTemplatesTemplateIdHandler,
  getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameHandler,
  putAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameHandler,
  postAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameHandler,
  deleteAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameHandler,
  getAccountsAwsAccountIdThemesThemeIdHandler,
  putAccountsAwsAccountIdThemesThemeIdHandler,
  postAccountsAwsAccountIdThemesThemeIdHandler,
  deleteAccountsAwsAccountIdThemesThemeIdHandler,
  getAccountsAwsAccountIdThemesThemeIdAliasesAliasNameHandler,
  putAccountsAwsAccountIdThemesThemeIdAliasesAliasNameHandler,
  postAccountsAwsAccountIdThemesThemeIdAliasesAliasNameHandler,
  deleteAccountsAwsAccountIdThemesThemeIdAliasesAliasNameHandler,
  getAccountsAwsAccountIdDataSetsDataSetIdHandler,
  putAccountsAwsAccountIdDataSetsDataSetIdHandler,
  deleteAccountsAwsAccountIdDataSetsDataSetIdHandler,
  getAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesHandler,
  putAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesHandler,
  deleteAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesHandler,
  getAccountsAwsAccountIdDataSourcesDataSourceIdHandler,
  putAccountsAwsAccountIdDataSourcesDataSourceIdHandler,
  deleteAccountsAwsAccountIdDataSourcesDataSourceIdHandler,
  getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameHandler,
  putAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameHandler,
  deleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameHandler,
  deleteAccountsAwsAccountIdNamespaceNamespaceIamPolicyAssignmentsAssignmentNameHandler,
  getAccountsAwsAccountIdNamespacesNamespaceHandler,
  deleteAccountsAwsAccountIdNamespacesNamespaceHandler,
  getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdHandler,
  deleteAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdHandler,
  getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameHandler,
  putAccountsAwsAccountIdNamespacesNamespaceUsersUserNameHandler,
  deleteAccountsAwsAccountIdNamespacesNamespaceUsersUserNameHandler,
  deleteAccountsAwsAccountIdNamespacesNamespaceUserPrincipalsPrincipalIdHandler,
  getAccountsAwsAccountIdSettingsHandler,
  putAccountsAwsAccountIdSettingsHandler,
  getAccountsAwsAccountIdAnalysesAnalysisIdDefinitionHandler,
  getAccountsAwsAccountIdAnalysesAnalysisIdPermissionsHandler,
  putAccountsAwsAccountIdAnalysesAnalysisIdPermissionsHandler,
  getAccountsAwsAccountIdDashboardsDashboardIdDefinitionHandler,
  getAccountsAwsAccountIdDashboardsDashboardIdPermissionsHandler,
  putAccountsAwsAccountIdDashboardsDashboardIdPermissionsHandler,
  getAccountsAwsAccountIdDataSetsDataSetIdPermissionsHandler,
  postAccountsAwsAccountIdDataSetsDataSetIdPermissionsHandler,
  getAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsHandler,
  postAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsHandler,
  getAccountsAwsAccountIdFoldersFolderIdPermissionsHandler,
  putAccountsAwsAccountIdFoldersFolderIdPermissionsHandler,
  getAccountsAwsAccountIdFoldersFolderIdResolvedPermissionsHandler,
  getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameHandler,
  putAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameHandler,
  getAccountsAwsAccountIdIpRestrictionHandler,
  postAccountsAwsAccountIdIpRestrictionHandler,
  getAccountsAwsAccountIdTemplatesTemplateIdDefinitionHandler,
  getAccountsAwsAccountIdTemplatesTemplateIdPermissionsHandler,
  putAccountsAwsAccountIdTemplatesTemplateIdPermissionsHandler,
  getAccountsAwsAccountIdThemesThemeIdPermissionsHandler,
  putAccountsAwsAccountIdThemesThemeIdPermissionsHandler,
  postAccountsAwsAccountIdEmbedUrlAnonymousUserHandler,
  postAccountsAwsAccountIdEmbedUrlRegisteredUserHandler,
  getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsTypeHandler,
  getAccountsAwsAccountIdSessionEmbedUrlHandler,
  getAccountsAwsAccountIdAnalysesHandler,
  getAccountsAwsAccountIdDashboardsDashboardIdVersionsHandler,
  getAccountsAwsAccountIdDashboardsHandler,
  getAccountsAwsAccountIdFoldersFolderIdMembersHandler,
  getAccountsAwsAccountIdFoldersHandler,
  getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersHandler,
  getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsHandler,
  getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignmentsHandler,
  getAccountsAwsAccountIdDataSetsDataSetIdIngestionsHandler,
  getAccountsAwsAccountIdNamespacesHandler,
  getAccountsAwsAccountIdTemplatesTemplateIdAliasesHandler,
  getAccountsAwsAccountIdTemplatesTemplateIdVersionsHandler,
  getAccountsAwsAccountIdTemplatesHandler,
  getAccountsAwsAccountIdThemesThemeIdAliasesHandler,
  getAccountsAwsAccountIdThemesThemeIdVersionsHandler,
  getAccountsAwsAccountIdThemesHandler,
  getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroupsHandler,
  getAccountsAwsAccountIdNamespacesNamespaceUsersHandler,
  postAccountsAwsAccountIdNamespacesNamespaceUsersHandler,
  postAccountsAwsAccountIdRestoreAnalysesAnalysisIdHandler,
  postAccountsAwsAccountIdSearchAnalysesHandler,
  postAccountsAwsAccountIdSearchDashboardsHandler,
  postAccountsAwsAccountIdSearchDataSetsHandler,
  postAccountsAwsAccountIdSearchDataSourcesHandler,
  postAccountsAwsAccountIdSearchFoldersHandler,
  postAccountsAwsAccountIdNamespacesNamespaceGroupsSearchHandler,
  putAccountsAwsAccountIdDashboardsDashboardIdVersionsVersionNumberHandler,
  putAccountsAwsAccountIdPublicSharingSettingsHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    putAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId',
    deleteAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/customizations',
    getAccountsAwsAccountIdCustomizationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/customizations',
    putAccountsAwsAccountIdCustomizationsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/customizations',
    postAccountsAwsAccountIdCustomizationsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:AwsAccountId/customizations',
    deleteAccountsAwsAccountIdCustomizationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    getAccountsAwsAccountIdAnalysesAnalysisIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    putAccountsAwsAccountIdAnalysesAnalysisIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    postAccountsAwsAccountIdAnalysesAnalysisIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:AwsAccountId/analyses/:AnalysisId',
    deleteAccountsAwsAccountIdAnalysesAnalysisIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    getAccountsAwsAccountIdDashboardsDashboardIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    putAccountsAwsAccountIdDashboardsDashboardIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    postAccountsAwsAccountIdDashboardsDashboardIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:AwsAccountId/dashboards/:DashboardId',
    deleteAccountsAwsAccountIdDashboardsDashboardIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/data-sets',
    getAccountsAwsAccountIdDataSetsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/data-sets',
    postAccountsAwsAccountIdDataSetsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/data-sources',
    getAccountsAwsAccountIdDataSourcesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/data-sources',
    postAccountsAwsAccountIdDataSourcesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId',
    getAccountsAwsAccountIdFoldersFolderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId',
    putAccountsAwsAccountIdFoldersFolderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/folders/:FolderId',
    postAccountsAwsAccountIdFoldersFolderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:AwsAccountId/folders/:FolderId',
    deleteAccountsAwsAccountIdFoldersFolderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId/members/:MemberType/:MemberId',
    putAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/folders/:FolderId/members/:MemberType/:MemberId',
    deleteAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups',
    getAccountsAwsAccountIdNamespacesNamespaceGroupsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups',
    postAccountsAwsAccountIdNamespacesNamespaceGroupsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    putAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName',
    deleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/',
    postAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId',
    postAccountsAwsAccountIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    putAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules',
    postAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    getAccountsAwsAccountIdTemplatesTemplateIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    putAccountsAwsAccountIdTemplatesTemplateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    postAccountsAwsAccountIdTemplatesTemplateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:AwsAccountId/templates/:TemplateId',
    deleteAccountsAwsAccountIdTemplatesTemplateIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    putAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    postAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName',
    deleteAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    getAccountsAwsAccountIdThemesThemeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    putAccountsAwsAccountIdThemesThemeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    postAccountsAwsAccountIdThemesThemeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:AwsAccountId/themes/:ThemeId',
    deleteAccountsAwsAccountIdThemesThemeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    getAccountsAwsAccountIdThemesThemeIdAliasesAliasNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    putAccountsAwsAccountIdThemesThemeIdAliasesAliasNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    postAccountsAwsAccountIdThemesThemeIdAliasesAliasNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName',
    deleteAccountsAwsAccountIdThemesThemeIdAliasesAliasNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    getAccountsAwsAccountIdDataSetsDataSetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    putAccountsAwsAccountIdDataSetsDataSetIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId',
    deleteAccountsAwsAccountIdDataSetsDataSetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    getAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    putAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties',
    deleteAccountsAwsAccountIdDataSetsDataSetIdRefreshPropertiesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    getAccountsAwsAccountIdDataSourcesDataSourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    putAccountsAwsAccountIdDataSourcesDataSourceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId',
    deleteAccountsAwsAccountIdDataSourcesDataSourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    putAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName',
    deleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/namespace/:Namespace/iam-policy-assignments/:AssignmentName',
    deleteAccountsAwsAccountIdNamespaceNamespaceIamPolicyAssignmentsAssignmentNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace',
    getAccountsAwsAccountIdNamespacesNamespaceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace',
    deleteAccountsAwsAccountIdNamespacesNamespaceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules/:ScheduleId',
    getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules/:ScheduleId',
    deleteAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    putAccountsAwsAccountIdNamespacesNamespaceUsersUserNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName',
    deleteAccountsAwsAccountIdNamespacesNamespaceUsersUserNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:AwsAccountId/namespaces/:Namespace/user-principals/:PrincipalId',
    deleteAccountsAwsAccountIdNamespacesNamespaceUserPrincipalsPrincipalIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/settings',
    getAccountsAwsAccountIdSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/settings',
    putAccountsAwsAccountIdSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/definition',
    getAccountsAwsAccountIdAnalysesAnalysisIdDefinitionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/permissions',
    getAccountsAwsAccountIdAnalysesAnalysisIdPermissionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/analyses/:AnalysisId/permissions',
    putAccountsAwsAccountIdAnalysesAnalysisIdPermissionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/definition',
    getAccountsAwsAccountIdDashboardsDashboardIdDefinitionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/permissions',
    getAccountsAwsAccountIdDashboardsDashboardIdPermissionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/permissions',
    putAccountsAwsAccountIdDashboardsDashboardIdPermissionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/permissions',
    getAccountsAwsAccountIdDataSetsDataSetIdPermissionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/permissions',
    postAccountsAwsAccountIdDataSetsDataSetIdPermissionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId/permissions',
    getAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/data-sources/:DataSourceId/permissions',
    postAccountsAwsAccountIdDataSourcesDataSourceIdPermissionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/permissions',
    getAccountsAwsAccountIdFoldersFolderIdPermissionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/folders/:FolderId/permissions',
    putAccountsAwsAccountIdFoldersFolderIdPermissionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/resolved-permissions',
    getAccountsAwsAccountIdFoldersFolderIdResolvedPermissionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/:AssignmentName',
    getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/:AssignmentName',
    putAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/ip-restriction',
    getAccountsAwsAccountIdIpRestrictionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/ip-restriction',
    postAccountsAwsAccountIdIpRestrictionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/definition',
    getAccountsAwsAccountIdTemplatesTemplateIdDefinitionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/permissions',
    getAccountsAwsAccountIdTemplatesTemplateIdPermissionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/templates/:TemplateId/permissions',
    putAccountsAwsAccountIdTemplatesTemplateIdPermissionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/permissions',
    getAccountsAwsAccountIdThemesThemeIdPermissionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:AwsAccountId/themes/:ThemeId/permissions',
    putAccountsAwsAccountIdThemesThemeIdPermissionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/embed-url/anonymous-user',
    postAccountsAwsAccountIdEmbedUrlAnonymousUserHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/embed-url/registered-user',
    postAccountsAwsAccountIdEmbedUrlRegisteredUserHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/embed-url#creds-type',
    getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/session-embed-url',
    getAccountsAwsAccountIdSessionEmbedUrlHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/analyses',
    getAccountsAwsAccountIdAnalysesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/versions',
    getAccountsAwsAccountIdDashboardsDashboardIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/dashboards',
    getAccountsAwsAccountIdDashboardsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/folders/:FolderId/members',
    getAccountsAwsAccountIdFoldersFolderIdMembersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/folders',
    getAccountsAwsAccountIdFoldersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members',
    getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments',
    getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/iam-policy-assignments',
    getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignmentsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions',
    getAccountsAwsAccountIdDataSetsDataSetIdIngestionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces',
    getAccountsAwsAccountIdNamespacesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/aliases',
    getAccountsAwsAccountIdTemplatesTemplateIdAliasesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/templates/:TemplateId/versions',
    getAccountsAwsAccountIdTemplatesTemplateIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/templates',
    getAccountsAwsAccountIdTemplatesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/aliases',
    getAccountsAwsAccountIdThemesThemeIdAliasesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/themes/:ThemeId/versions',
    getAccountsAwsAccountIdThemesThemeIdVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/themes',
    getAccountsAwsAccountIdThemesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/groups',
    getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroupsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users',
    getAccountsAwsAccountIdNamespacesNamespaceUsersHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/users',
    postAccountsAwsAccountIdNamespacesNamespaceUsersHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/restore/analyses/:AnalysisId',
    postAccountsAwsAccountIdRestoreAnalysesAnalysisIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/search/analyses',
    postAccountsAwsAccountIdSearchAnalysesHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/search/dashboards',
    postAccountsAwsAccountIdSearchDashboardsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/search/data-sets',
    postAccountsAwsAccountIdSearchDataSetsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/search/data-sources',
    postAccountsAwsAccountIdSearchDataSourcesHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:AwsAccountId/search/folders',
    postAccountsAwsAccountIdSearchFoldersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:AwsAccountId/namespaces/:Namespace/groups-search',
    postAccountsAwsAccountIdNamespacesNamespaceGroupsSearchHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/dashboards/:DashboardId/versions/:VersionNumber',
    putAccountsAwsAccountIdDashboardsDashboardIdVersionsVersionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:AwsAccountId/public-sharing-settings',
    putAccountsAwsAccountIdPublicSharingSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
