import { t, type UnwrapSchema } from 'elysia'
import {
  ApplicationPropertySchema,
  ApplicationRoleSchema,
  AttachmentSchema,
  ColumnItemSchema,
  EntityPropertyDetailsSchema,
  FieldDetailsSchema,
  FieldSchemeToProjectsRequestSchema,
  FilterSchema,
  GroupNameSchema,
  IssueEventSchema,
  IssueTypeDetailsSchema,
  IssueTypeWithStatusSchema,
  JiraStatusSchema,
  MultipartFileSchema,
  ParameterRemovalDetailsSchema,
  PolicyApplicationViolationSchema,
  PrioritySchema,
  ProjectSchema,
  ProjectCategorySchema,
  ProjectComponentSchema,
  ProjectRoleSchema,
  ProjectRoleDetailsSchema,
  ProjectTypeSchema,
  RemoteIssueLinkSchema,
  RemoveFieldAssociationsRequestItemSchema,
  ResolutionSchema,
  ScreenableFieldSchema,
  ScreenableTabSchema,
  ServiceRegistrySchema,
  SharePermissionSchema,
  StatePolicyDocumentSchema,
  StatePolicyRuleSchema,
  StatusCategorySchema,
  StatusDetailsSchema,
  StringListSchema,
  TimeTrackingProviderSchema,
  UpdateFieldAssociationsRequestItemSchema,
  UpdateFieldSchemeParametersRequestSchema,
  UserSchema,
  UserMigrationBeanSchema,
  VersionSchema,
  VersionRelatedWorkSchema,
  WorkflowSchemeReadResponseSchema,
  WorklogSchema,
} from '../../components/schemas'

export const RestModel = {
  setBannerResponse204: t.Unknown(),
  getCustomFieldsConfigurationsQuery: t.Object({
    id: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    fieldContextId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    issueId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    projectKeyOrId: t.Optional(t.String()),
    issueTypeId: t.Optional(t.String()),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
  }),
  updateMultipleCustomFieldValuesQuery: t.Object({
    generateChangelog: t.Optional(t.Boolean({ default: true })),
    generateAppEvents: t.Optional(t.Boolean({ default: true })),
  }),
  updateMultipleCustomFieldValuesResponse204: t.Unknown(),
  getCustomFieldConfigurationParams: t.Object({ fieldIdOrKey: t.String() }),
  getCustomFieldConfigurationQuery: t.Object({
    id: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    fieldContextId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    issueId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    projectKeyOrId: t.Optional(t.String()),
    issueTypeId: t.Optional(t.String()),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
  }),
  updateCustomFieldConfigurationParams: t.Object({ fieldIdOrKey: t.String() }),
  updateCustomFieldConfigurationResponse200: t.Unknown(),
  updateCustomFieldValueParams: t.Object({ fieldIdOrKey: t.String() }),
  updateCustomFieldValueQuery: t.Object({
    generateChangelog: t.Optional(t.Boolean({ default: true })),
    generateAppEvents: t.Optional(t.Boolean({ default: true })),
  }),
  updateCustomFieldValueResponse204: t.Unknown(),
  getApplicationPropertyQuery: t.Object({
    key: t.Optional(t.String()),
    permissionLevel: t.Optional(t.String()),
    keyFilter: t.Optional(t.String()),
  }),
  getApplicationPropertyResponse200: t.Array(ApplicationPropertySchema),
  getAdvancedSettingsResponse200: t.Array(ApplicationPropertySchema),
  setApplicationPropertyParams: t.Object({ id: t.String() }),
  getAllApplicationRolesResponse200: t.Array(ApplicationRoleSchema),
  getApplicationRoleParams: t.Object({ key: t.String({ example: 'jira-software' }) }),
  getAttachmentContentParams: t.Object({ id: t.String() }),
  getAttachmentContentQuery: t.Object({ redirect: t.Optional(t.Boolean({ default: true })) }),
  getAttachmentThumbnailParams: t.Object({ id: t.String() }),
  getAttachmentThumbnailQuery: t.Object({
    redirect: t.Optional(t.Boolean({ default: true })),
    fallbackToDefault: t.Optional(t.Boolean({ default: true })),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getAttachmentParams: t.Object({ id: t.String() }),
  removeAttachmentParams: t.Object({ id: t.String() }),
  expandAttachmentForHumansParams: t.Object({ id: t.String() }),
  expandAttachmentForMachinesParams: t.Object({ id: t.String() }),
  getAuditRecordsQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1000 }),
    ),
    filter: t.Optional(t.String()),
    from: t.Optional(t.String()),
    to: t.Optional(t.String()),
  }),
  getAllSystemAvatarsParams: t.Object({
    type: t.UnionEnum(['issuetype', 'project', 'user', 'priority'], {
      example: 'project',
      default: undefined,
    }),
  }),
  getBulkEditableFieldsQuery: t.Object({
    issueIdsOrKeys: t.String(),
    searchText: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
    startingAfter: t.Optional(t.String()),
  }),
  getAvailableTransitionsQuery: t.Object({
    issueIdsOrKeys: t.String(),
    endingBefore: t.Optional(t.String()),
    startingAfter: t.Optional(t.String()),
  }),
  getBulkOperationProgressParams: t.Object({ taskId: t.String() }),
  getAllUserDataClassificationLevelsQuery: t.Object({
    status: t.Optional(
      t.Array(
        t.UnionEnum(['PUBLISHED', 'ARCHIVED', 'DRAFT'], {
          description: 'The status of the project classification.',
          default: '',
        }),
        { uniqueItems: true },
      ),
    ),
    orderBy: t.Optional(t.UnionEnum(['rank', '-rank', '+rank'], { default: undefined })),
  }),
  getCommentsByIdsQuery: t.Object({ expand: t.Optional(t.String()) }),
  getCommentPropertyKeysParams: t.Object({ commentId: t.String() }),
  getCommentPropertyParams: t.Object({ commentId: t.String(), propertyKey: t.String() }),
  setCommentPropertyParams: t.Object({ commentId: t.String(), propertyKey: t.String() }),
  setCommentPropertyBody: t.Unknown(),
  setCommentPropertyResponse200: t.Unknown(),
  setCommentPropertyResponse201: t.Unknown(),
  deleteCommentPropertyParams: t.Object({ commentId: t.String(), propertyKey: t.String() }),
  findComponentsForProjectsQuery: t.Object({
    projectIdsOrKeys: t.Optional(t.Array(t.String())),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['description', '-description', '+description', 'name', '-name', '+name'], {
        default: undefined,
      }),
    ),
    query: t.Optional(t.String()),
  }),
  getComponentParams: t.Object({ id: t.String() }),
  updateComponentParams: t.Object({ id: t.String() }),
  deleteComponentParams: t.Object({ id: t.String() }),
  deleteComponentQuery: t.Object({ moveIssuesTo: t.Optional(t.String()) }),
  getComponentRelatedIssuesParams: t.Object({ id: t.String() }),
  getFieldAssociationSchemesQuery: t.Object({
    projectId: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    query: t.Optional(t.String()),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 100, default: 50 }),
    ),
  }),
  getFieldAssociationSchemesResponse401: t.Unknown(),
  getFieldAssociationSchemesResponse403: t.Unknown(),
  getFieldAssociationSchemesResponse404: t.Unknown(),
  createFieldAssociationSchemeResponse401: t.Unknown(),
  createFieldAssociationSchemeResponse403: t.Unknown(),
  createFieldAssociationSchemeResponse404: t.Unknown(),
  updateFieldsAssociatedWithSchemesBody: t.Record(
    t.String(),
    t.Array(UpdateFieldAssociationsRequestItemSchema),
  ),
  updateFieldsAssociatedWithSchemesResponse204: t.Unknown(),
  updateFieldsAssociatedWithSchemesResponse401: t.Unknown(),
  updateFieldsAssociatedWithSchemesResponse403: t.Unknown(),
  removeFieldsAssociatedWithSchemesBody: t.Record(
    t.String(),
    RemoveFieldAssociationsRequestItemSchema,
  ),
  removeFieldsAssociatedWithSchemesResponse204: t.Unknown(),
  removeFieldsAssociatedWithSchemesResponse401: t.Unknown(),
  removeFieldsAssociatedWithSchemesResponse403: t.Unknown(),
  updateFieldAssociationSchemeItemParametersBody: t.Record(
    t.String(),
    t.Array(UpdateFieldSchemeParametersRequestSchema),
  ),
  updateFieldAssociationSchemeItemParametersResponse204: t.Unknown(),
  updateFieldAssociationSchemeItemParametersResponse401: t.Unknown(),
  updateFieldAssociationSchemeItemParametersResponse403: t.Unknown(),
  removeFieldAssociationSchemeItemParametersBody: t.Record(
    t.String(),
    t.Array(ParameterRemovalDetailsSchema),
  ),
  removeFieldAssociationSchemeItemParametersResponse204: t.Unknown(),
  removeFieldAssociationSchemeItemParametersResponse401: t.Unknown(),
  removeFieldAssociationSchemeItemParametersResponse403: t.Unknown(),
  getProjectsWithFieldSchemesQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 100, default: 50 }),
    ),
    projectId: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getProjectsWithFieldSchemesResponse401: t.Unknown(),
  getProjectsWithFieldSchemesResponse403: t.Unknown(),
  getProjectsWithFieldSchemesResponse404: t.Unknown(),
  associateProjectsToFieldAssociationSchemesBody: t.Record(
    t.String(),
    FieldSchemeToProjectsRequestSchema,
  ),
  associateProjectsToFieldAssociationSchemesResponse204: t.Unknown(),
  associateProjectsToFieldAssociationSchemesResponse401: t.Unknown(),
  associateProjectsToFieldAssociationSchemesResponse403: t.Unknown(),
  getFieldAssociationSchemeByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getFieldAssociationSchemeByIdResponse403: t.Unknown(),
  getFieldAssociationSchemeByIdResponse404: t.Unknown(),
  updateFieldAssociationSchemeParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateFieldAssociationSchemeResponse401: t.Unknown(),
  updateFieldAssociationSchemeResponse403: t.Unknown(),
  updateFieldAssociationSchemeResponse404: t.Unknown(),
  deleteFieldAssociationSchemeParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteFieldAssociationSchemeResponse400: t.Unknown(),
  deleteFieldAssociationSchemeResponse401: t.Unknown(),
  deleteFieldAssociationSchemeResponse403: t.Unknown(),
  deleteFieldAssociationSchemeResponse404: t.Unknown(),
  deleteFieldAssociationSchemeResponse409: t.Unknown(),
  cloneFieldAssociationSchemeParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  cloneFieldAssociationSchemeResponse401: t.Unknown(),
  cloneFieldAssociationSchemeResponse403: t.Unknown(),
  cloneFieldAssociationSchemeResponse404: t.Unknown(),
  searchFieldAssociationSchemeFieldsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  searchFieldAssociationSchemeFieldsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 100, default: 50 }),
    ),
    fieldId: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  }),
  searchFieldAssociationSchemeFieldsResponse400: t.Unknown(),
  searchFieldAssociationSchemeFieldsResponse401: t.Unknown(),
  searchFieldAssociationSchemeFieldsResponse403: t.Unknown(),
  searchFieldAssociationSchemeFieldsResponse404: t.Unknown(),
  getFieldAssociationSchemeItemParametersParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    fieldId: t.String(),
  }),
  getFieldAssociationSchemeItemParametersResponse401: t.Unknown(),
  getFieldAssociationSchemeItemParametersResponse403: t.Unknown(),
  searchFieldAssociationSchemeProjectsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  searchFieldAssociationSchemeProjectsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 100, default: 50 }),
    ),
    projectId: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    query: t.Optional(
      t.String({
        description:
          'Filters results to projects whose name, key or id contains the query, ignoring case.',
      }),
    ),
  }),
  searchFieldAssociationSchemeProjectsResponse400: t.Unknown(),
  searchFieldAssociationSchemeProjectsResponse401: t.Unknown(),
  searchFieldAssociationSchemeProjectsResponse403: t.Unknown(),
  searchFieldAssociationSchemeProjectsResponse404: t.Unknown(),
  getSelectedTimeTrackingImplementationResponse204: t.Unknown(),
  selectTimeTrackingImplementationResponse204: t.Unknown(),
  getAvailableTimeTrackingImplementationsResponse200: t.Array(TimeTrackingProviderSchema),
  getCustomFieldOptionParams: t.Object({ id: t.String() }),
  getAllDashboardsQuery: t.Object({
    filter: t.Optional(t.UnionEnum(['my', 'favourite'], { default: undefined })),
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  createDashboardQuery: t.Object({
    extendAdminPermissions: t.Optional(t.Boolean({ default: false })),
  }),
  getDashboardsPaginatedQuery: t.Object({
    dashboardName: t.Optional(t.String()),
    accountId: t.Optional(t.String({ maxLength: 128 })),
    owner: t.Optional(t.String()),
    groupname: t.Optional(t.String()),
    groupId: t.Optional(t.String()),
    projectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    orderBy: t.Optional(
      t.UnionEnum(
        [
          'description',
          '-description',
          '+description',
          'favorite_count',
          '-favorite_count',
          '+favorite_count',
          'id',
          '-id',
          '+id',
          'is_favorite',
          '-is_favorite',
          '+is_favorite',
          'name',
          '-name',
          '+name',
          'owner',
          '-owner',
          '+owner',
        ],
        { default: 'name' },
      ),
    ),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    status: t.Optional(t.UnionEnum(['active', 'archived', 'deleted'], { default: 'active' })),
    expand: t.Optional(t.String()),
  }),
  getAllGadgetsParams: t.Object({
    dashboardId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAllGadgetsQuery: t.Object({
    moduleKey: t.Optional(t.Array(t.String({ default: '' }))),
    uri: t.Optional(t.Array(t.String({ default: '' }))),
    gadgetId: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  }),
  addGadgetParams: t.Object({
    dashboardId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateGadgetParams: t.Object({
    dashboardId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    gadgetId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateGadgetResponse204: t.Unknown(),
  removeGadgetParams: t.Object({
    dashboardId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    gadgetId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeGadgetResponse204: t.Unknown(),
  getDashboardItemPropertyKeysParams: t.Object({ dashboardId: t.String(), itemId: t.String() }),
  getDashboardItemPropertyParams: t.Object({
    dashboardId: t.String(),
    itemId: t.String(),
    propertyKey: t.String(),
  }),
  setDashboardItemPropertyParams: t.Object({
    dashboardId: t.String(),
    itemId: t.String(),
    propertyKey: t.String(),
  }),
  setDashboardItemPropertyBody: t.Unknown(),
  setDashboardItemPropertyResponse200: t.Unknown(),
  setDashboardItemPropertyResponse201: t.Unknown(),
  deleteDashboardItemPropertyParams: t.Object({
    dashboardId: t.String(),
    itemId: t.String(),
    propertyKey: t.String(),
  }),
  deleteDashboardItemPropertyResponse204: t.Unknown(),
  getDashboardParams: t.Object({ dashboardId: t.String() }),
  updateDashboardParams: t.Object({ dashboardId: t.String() }),
  updateDashboardQuery: t.Object({
    extendAdminPermissions: t.Optional(t.Boolean({ default: false })),
  }),
  deleteDashboardParams: t.Object({ dashboardId: t.String() }),
  copyDashboardParams: t.Object({ dashboardId: t.String() }),
  copyDashboardQuery: t.Object({
    extendAdminPermissions: t.Optional(t.Boolean({ default: false })),
  }),
  getPoliciesQuery: t.Object({
    ids: t.Optional(
      t.String({
        description:
          'A list of up to 50 project identifiers. This parameter accepts a comma-separated list.',
      }),
    ),
  }),
  getEventsResponse200: t.Array(IssueEventSchema),
  analyseExpressionQuery: t.Object({
    check: t.Optional(t.UnionEnum(['syntax', 'type', 'complexity'], { default: 'syntax' })),
  }),
  evaluateJiraExpressionQuery: t.Object({ expand: t.Optional(t.String()) }),
  evaluateJSISJiraExpressionQuery: t.Object({ expand: t.Optional(t.String()) }),
  getFieldsResponse200: t.Array(FieldDetailsSchema),
  createAssociationsResponse204: t.Unknown(),
  removeAssociationsResponse204: t.Unknown(),
  getFieldsPaginatedQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    type: t.Optional(t.Array(t.UnionEnum(['custom', 'system'], { default: '' }))),
    id: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
    query: t.Optional(t.String()),
    orderBy: t.Optional(
      t.UnionEnum(
        [
          'contextsCount',
          '-contextsCount',
          '+contextsCount',
          'lastUsed',
          '-lastUsed',
          '+lastUsed',
          'name',
          '-name',
          '+name',
          'screensCount',
          '-screensCount',
          '+screensCount',
          'projectsCount',
          '-projectsCount',
          '+projectsCount',
        ],
        { default: undefined },
      ),
    ),
    expand: t.Optional(t.String()),
    projectIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
  }),
  getTrashedFieldsPaginatedQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    id: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
    query: t.Optional(t.String()),
    expand: t.Optional(
      t.UnionEnum(
        [
          'name',
          '-name',
          '+name',
          'trashDate',
          '-trashDate',
          '+trashDate',
          'plannedDeletionDate',
          '-plannedDeletionDate',
          '+plannedDeletionDate',
          'projectsCount',
          '-projectsCount',
          '+projectsCount',
        ],
        { default: undefined },
      ),
    ),
    orderBy: t.Optional(t.String()),
  }),
  updateCustomFieldParams: t.Object({ fieldKey: t.String() }),
  updateCustomFieldResponse204: t.Unknown(),
  getFieldProjectAssociationsParams: t.Object({ fieldKey: t.String() }),
  getFieldProjectAssociationsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getContextsForFieldParams: t.Object({ fieldKey: t.String() }),
  getContextsForFieldQuery: t.Object({
    isAnyIssueType: t.Optional(t.Boolean()),
    isGlobalContext: t.Optional(t.Boolean()),
    contextId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  createCustomFieldContextParams: t.Object({ fieldKey: t.String() }),
  getDefaultValuesParams: t.Object({ fieldKey: t.String() }),
  getDefaultValuesQuery: t.Object({
    contextId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  setDefaultValuesParams: t.Object({ fieldKey: t.String() }),
  setDefaultValuesResponse204: t.Unknown(),
  getContextDefaultValuesParams: t.Object({ fieldKey: t.String() }),
  getContextDefaultValuesQuery: t.Object({
    contextId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    issueTypeId: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  setContextDefaultValuesParams: t.Object({ fieldKey: t.String() }),
  setContextDefaultValuesResponse204: t.Unknown(),
  getIssueTypeMappingsForContextsParams: t.Object({ fieldKey: t.String() }),
  getIssueTypeMappingsForContextsQuery: t.Object({
    contextId: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getCustomFieldContextsForProjectsAndIssueTypesParams: t.Object({ fieldKey: t.String() }),
  getCustomFieldContextsForProjectsAndIssueTypesQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getProjectContextMappingParams: t.Object({ fieldKey: t.String() }),
  getProjectContextMappingQuery: t.Object({
    contextId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  updateCustomFieldContextParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateCustomFieldContextResponse204: t.Unknown(),
  deleteCustomFieldContextParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteCustomFieldContextResponse204: t.Unknown(),
  addIssueTypesToContextParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addIssueTypesToContextResponse204: t.Unknown(),
  removeIssueTypesFromContextParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeIssueTypesFromContextResponse204: t.Unknown(),
  getOptionsForContextParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getOptionsForContextQuery: t.Object({
    optionId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    query: t.Optional(t.String()),
    onlyOptions: t.Optional(t.Boolean({ default: false })),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
  }),
  updateCustomFieldOptionParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createCustomFieldOptionParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  reorderCustomFieldOptionsParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  reorderCustomFieldOptionsResponse204: t.Unknown(),
  deleteCustomFieldOptionParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    optionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  replaceCustomFieldOptionParams: t.Object({
    fieldKey: t.String(),
    optionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  replaceCustomFieldOptionQuery: t.Object({
    replaceWith: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    jql: t.Optional(t.String()),
  }),
  assignProjectsToCustomFieldContextParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  assignProjectsToCustomFieldContextResponse204: t.Unknown(),
  removeCustomFieldContextFromProjectsParams: t.Object({
    fieldKey: t.String(),
    contextId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeCustomFieldContextFromProjectsResponse204: t.Unknown(),
  getContextsForFieldDeprecatedParams: t.Object({ fieldKey: t.String() }),
  getContextsForFieldDeprecatedQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
  getScreensForFieldParams: t.Object({ fieldKey: t.String() }),
  getScreensForFieldQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    expand: t.Optional(t.String()),
  }),
  getAllIssueFieldOptionsParams: t.Object({ fieldKey: t.String() }),
  getAllIssueFieldOptionsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  createIssueFieldOptionParams: t.Object({ fieldKey: t.String() }),
  getSelectableIssueFieldOptionsParams: t.Object({ fieldKey: t.String() }),
  getSelectableIssueFieldOptionsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    projectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getVisibleIssueFieldOptionsParams: t.Object({ fieldKey: t.String() }),
  getVisibleIssueFieldOptionsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    projectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getIssueFieldOptionParams: t.Object({
    fieldKey: t.String(),
    optionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateIssueFieldOptionParams: t.Object({
    fieldKey: t.String(),
    optionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteIssueFieldOptionParams: t.Object({
    fieldKey: t.String(),
    optionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteIssueFieldOptionResponse204: t.Unknown(),
  replaceIssueFieldOptionParams: t.Object({
    fieldKey: t.String(),
    optionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  replaceIssueFieldOptionQuery: t.Object({
    replaceWith: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    jql: t.Optional(t.String()),
    overrideScreenSecurity: t.Optional(t.Boolean({ default: false })),
    overrideEditableFlag: t.Optional(t.Boolean({ default: false })),
  }),
  deleteCustomFieldParams: t.Object({ fieldKey: t.String() }),
  restoreCustomFieldParams: t.Object({ fieldKey: t.String() }),
  restoreCustomFieldResponse200: t.Unknown(),
  trashCustomFieldParams: t.Object({ fieldKey: t.String() }),
  trashCustomFieldResponse200: t.Unknown(),
  getAllFieldConfigurationsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    id: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    isDefault: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.String({ default: '' })),
  }),
  updateFieldConfigurationParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateFieldConfigurationResponse204: t.Unknown(),
  deleteFieldConfigurationParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteFieldConfigurationResponse204: t.Unknown(),
  getFieldConfigurationItemsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getFieldConfigurationItemsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  updateFieldConfigurationItemsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateFieldConfigurationItemsResponse204: t.Unknown(),
  getAllFieldConfigurationSchemesQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    id: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
  }),
  getFieldConfigurationSchemeMappingsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    fieldConfigurationSchemeId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10020 }), {
        minItems: 1,
        maxItems: 50,
        uniqueItems: true,
      }),
    ),
  }),
  getFieldConfigurationSchemeProjectMappingQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    projectId: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      uniqueItems: true,
    }),
  }),
  assignFieldConfigurationSchemeToProjectResponse204: t.Unknown(),
  updateFieldConfigurationSchemeParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateFieldConfigurationSchemeResponse204: t.Unknown(),
  deleteFieldConfigurationSchemeParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteFieldConfigurationSchemeResponse204: t.Unknown(),
  setFieldConfigurationSchemeMappingParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  setFieldConfigurationSchemeMappingResponse204: t.Unknown(),
  removeIssueTypesFromGlobalFieldConfigurationSchemeParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeIssueTypesFromGlobalFieldConfigurationSchemeResponse204: t.Unknown(),
  createFilterQuery: t.Object({
    expand: t.Optional(t.String()),
    overrideSharePermissions: t.Optional(t.Boolean({ default: false })),
  }),
  getFavouriteFiltersQuery: t.Object({ expand: t.Optional(t.String()) }),
  getFavouriteFiltersResponse200: t.Array(FilterSchema),
  getMyFiltersQuery: t.Object({
    expand: t.Optional(t.String()),
    includeFavourites: t.Optional(t.Boolean({ default: false })),
  }),
  getMyFiltersResponse200: t.Array(FilterSchema),
  getFiltersPaginatedQuery: t.Object({
    filterName: t.Optional(t.String()),
    accountId: t.Optional(t.String({ minLength: 0, maxLength: 128 })),
    owner: t.Optional(t.String()),
    groupname: t.Optional(t.String()),
    groupId: t.Optional(t.String()),
    projectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    id: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(
        [
          'description',
          '-description',
          '+description',
          'favourite_count',
          '-favourite_count',
          '+favourite_count',
          'id',
          '-id',
          '+id',
          'is_favourite',
          '-is_favourite',
          '+is_favourite',
          'name',
          '-name',
          '+name',
          'owner',
          '-owner',
          '+owner',
          'is_shared',
          '-is_shared',
          '+is_shared',
        ],
        { default: 'name' },
      ),
    ),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    expand: t.Optional(t.String()),
    overrideSharePermissions: t.Optional(t.Boolean({ default: false })),
    isSubstringMatch: t.Optional(t.Boolean({ default: false })),
  }),
  getFilterParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getFilterQuery: t.Object({
    expand: t.Optional(t.String()),
    overrideSharePermissions: t.Optional(t.Boolean({ default: false })),
  }),
  updateFilterParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  updateFilterQuery: t.Object({
    expand: t.Optional(t.String()),
    overrideSharePermissions: t.Optional(t.Boolean({ default: false })),
  }),
  deleteFilterParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getColumnsParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getColumnsResponse200: t.Array(ColumnItemSchema),
  setColumnsParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  setColumnsResponse200: t.Unknown(),
  resetColumnsParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  setFavouriteForFilterParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  setFavouriteForFilterQuery: t.Object({ expand: t.Optional(t.String()) }),
  deleteFavouriteForFilterParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteFavouriteForFilterQuery: t.Object({ expand: t.Optional(t.String()) }),
  changeFilterOwnerParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  changeFilterOwnerResponse204: t.Unknown(),
  getSharePermissionsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSharePermissionsResponse200: t.Array(SharePermissionSchema),
  addSharePermissionParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addSharePermissionResponse201: t.Array(SharePermissionSchema),
  getSharePermissionParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    permissionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteSharePermissionParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    permissionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getGroupQuery: t.Object({
    groupname: t.Optional(t.String()),
    groupId: t.Optional(t.String()),
    expand: t.Optional(t.String()),
  }),
  removeGroupQuery: t.Object({
    groupname: t.Optional(t.String()),
    groupId: t.Optional(t.String()),
    swapGroup: t.Optional(t.String()),
    swapGroupId: t.Optional(t.String()),
  }),
  bulkGetGroupsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    groupId: t.Optional(
      t.Array(t.String({ example: '3571b9a7-348f-414a-9087-8e1ea03a7df8', default: '' }), {
        uniqueItems: true,
        example: '3571b9a7-348f-414a-9087-8e1ea03a7df8',
      }),
    ),
    groupName: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
    accessType: t.Optional(t.String()),
    applicationKey: t.Optional(t.String()),
  }),
  getUsersFromGroupQuery: t.Object({
    groupname: t.Optional(t.String()),
    groupId: t.Optional(t.String()),
    includeInactiveUsers: t.Optional(t.Boolean({ default: false })),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  addUserToGroupQuery: t.Object({
    groupname: t.Optional(t.String()),
    groupId: t.Optional(t.String()),
  }),
  removeUserFromGroupQuery: t.Object({
    groupname: t.Optional(t.String()),
    groupId: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' }),
  }),
  findGroupsQuery: t.Object({
    accountId: t.Optional(t.String()),
    query: t.Optional(t.String({ example: 'query' })),
    exclude: t.Optional(t.Array(t.String())),
    excludeId: t.Optional(t.Array(t.String())),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    caseInsensitive: t.Optional(t.Boolean({ default: false })),
    userName: t.Optional(t.String()),
  }),
  findUsersAndGroupsQuery: t.Object({
    query: t.String(),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    showAvatar: t.Optional(t.Boolean({ default: false })),
    fieldId: t.Optional(t.String()),
    projectId: t.Optional(t.Array(t.String())),
    issueTypeId: t.Optional(t.Array(t.String())),
    avatarSize: t.Optional(
      t.UnionEnum(
        [
          'xsmall',
          'xsmall@2x',
          'xsmall@3x',
          'small',
          'small@2x',
          'small@3x',
          'medium',
          'medium@2x',
          'medium@3x',
          'large',
          'large@2x',
          'large@3x',
          'xlarge',
          'xlarge@2x',
          'xlarge@3x',
          'xxlarge',
          'xxlarge@2x',
          'xxlarge@3x',
          'xxxlarge',
          'xxxlarge@2x',
          'xxxlarge@3x',
        ],
        { default: 'xsmall' },
      ),
    ),
    caseInsensitive: t.Optional(t.Boolean({ default: false })),
    excludeConnectAddons: t.Optional(t.Boolean({ default: false })),
    includeAiAgents: t.Optional(t.Boolean({ default: false })),
  }),
  getAuditEntriesQuery: t.Object({
    userAccountId: t.Optional(t.String()),
    nextPageToken: t.Optional(t.String()),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  createIssueQuery: t.Object({
    updateHistory: t.Optional(t.Boolean({ default: false })),
    preferFieldAssociatedErrors: t.Optional(t.Boolean({ default: false })),
  }),
  archiveIssuesAsyncResponse202: t.String(),
  getCreateIssueMetaQuery: t.Object({
    projectIds: t.Optional(t.Array(t.String())),
    projectKeys: t.Optional(t.Array(t.String())),
    issuetypeIds: t.Optional(t.Array(t.String())),
    issuetypeNames: t.Optional(t.Array(t.String())),
    expand: t.Optional(t.String()),
  }),
  getCreateIssueMetaIssueTypesParams: t.Object({ projectIdOrKey: t.String() }),
  getCreateIssueMetaIssueTypesQuery: t.Object({
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 200, default: 50 }),
    ),
  }),
  getCreateIssueMetaIssueTypeIdParams: t.Object({
    projectIdOrKey: t.String(),
    issueTypeId: t.String(),
  }),
  getCreateIssueMetaIssueTypeIdQuery: t.Object({
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 200, default: 50 }),
    ),
  }),
  getIssueAdfLimitReportQuery: t.Object({
    isReturningKeys: t.Optional(t.Boolean({ default: false })),
    fieldType: t.Optional(t.Array(t.String())),
  }),
  getIssueLimitReportQuery: t.Object({
    isReturningKeys: t.Optional(t.Boolean({ default: false })),
  }),
  getIssuePickerResourceQuery: t.Object({
    query: t.Optional(t.String({ example: 'query' })),
    currentJQL: t.Optional(t.String()),
    currentIssueKey: t.Optional(t.String()),
    currentProjectId: t.Optional(t.String()),
    showSubTasks: t.Optional(t.Boolean()),
    showSubTaskParent: t.Optional(t.Boolean()),
  }),
  bulkSetIssuePropertyParams: t.Object({ propertyKey: t.String() }),
  bulkDeleteIssuePropertyParams: t.Object({ propertyKey: t.String() }),
  getIssueParams: t.Object({ issueIdOrKey: t.String() }),
  getIssueQuery: t.Object({
    fields: t.Optional(t.Array(t.String({ default: '*all' }))),
    fieldsByKeys: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(t.String()),
    properties: t.Optional(t.Array(t.String({ default: 'null' }))),
    updateHistory: t.Optional(t.Boolean({ default: false })),
    failFast: t.Optional(t.Boolean({ default: false })),
  }),
  editIssueParams: t.Object({ issueIdOrKey: t.String() }),
  editIssueQuery: t.Object({
    notifyUsers: t.Optional(t.Boolean({ default: true })),
    overrideScreenSecurity: t.Optional(t.Boolean({ default: false })),
    overrideEditableFlag: t.Optional(t.Boolean({ default: false })),
    returnIssue: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(t.String({ default: '' })),
  }),
  editIssueResponse200: t.Unknown(),
  editIssueResponse204: t.Unknown(),
  deleteIssueParams: t.Object({ issueIdOrKey: t.String() }),
  deleteIssueQuery: t.Object({
    deleteSubtasks: t.Optional(t.UnionEnum(['true', 'false'], { default: 'false' })),
  }),
  assignIssueParams: t.Object({ issueIdOrKey: t.String() }),
  assignIssueResponse204: t.Unknown(),
  addAttachmentParams: t.Object({ issueIdOrKey: t.String() }),
  addAttachmentBody: t.ArrayQuery(MultipartFileSchema),
  addAttachmentResponse200: t.Array(AttachmentSchema),
  getChangeLogsParams: t.Object({ issueIdOrKey: t.String() }),
  getChangeLogsQuery: t.Object({
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
  }),
  getChangeLogsByIdsParams: t.Object({ issueIdOrKey: t.String() }),
  getCommentsParams: t.Object({ issueIdOrKey: t.String() }),
  getCommentsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    orderBy: t.Optional(t.UnionEnum(['created', '-created', '+created'], { default: undefined })),
    expand: t.Optional(t.String()),
  }),
  addCommentParams: t.Object({ issueIdOrKey: t.String() }),
  addCommentQuery: t.Object({ expand: t.Optional(t.String()) }),
  getCommentParams: t.Object({ issueIdOrKey: t.String(), id: t.String() }),
  getCommentQuery: t.Object({ expand: t.Optional(t.String()) }),
  updateCommentParams: t.Object({ issueIdOrKey: t.String(), id: t.String() }),
  updateCommentQuery: t.Object({
    notifyUsers: t.Optional(t.Boolean({ default: true })),
    overrideEditableFlag: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(t.String()),
  }),
  deleteCommentParams: t.Object({ issueIdOrKey: t.String(), id: t.String() }),
  getEditIssueMetaParams: t.Object({ issueIdOrKey: t.String() }),
  getEditIssueMetaQuery: t.Object({
    overrideScreenSecurity: t.Optional(t.Boolean({ default: false })),
    overrideEditableFlag: t.Optional(t.Boolean({ default: false })),
  }),
  notifyParams: t.Object({ issueIdOrKey: t.String() }),
  notifyResponse204: t.Unknown(),
  getIssuePropertyKeysParams: t.Object({ issueIdOrKey: t.String() }),
  getIssuePropertyParams: t.Object({ issueIdOrKey: t.String(), propertyKey: t.String() }),
  setIssuePropertyParams: t.Object({ issueIdOrKey: t.String(), propertyKey: t.String() }),
  setIssuePropertyBody: t.Unknown(),
  setIssuePropertyResponse200: t.Unknown(),
  setIssuePropertyResponse201: t.Unknown(),
  deleteIssuePropertyParams: t.Object({ issueIdOrKey: t.String(), propertyKey: t.String() }),
  getRemoteIssueLinksParams: t.Object({ issueIdOrKey: t.String({ example: '10000' }) }),
  getRemoteIssueLinksQuery: t.Object({ globalId: t.Optional(t.String()) }),
  getRemoteIssueLinksResponse200: t.Union([t.Array(RemoteIssueLinkSchema), RemoteIssueLinkSchema]),
  createOrUpdateRemoteIssueLinkParams: t.Object({ issueIdOrKey: t.String() }),
  deleteRemoteIssueLinkByGlobalIdParams: t.Object({ issueIdOrKey: t.String({ example: '10000' }) }),
  deleteRemoteIssueLinkByGlobalIdQuery: t.Object({
    globalId: t.String({ example: 'system=http://www.mycompany.com/support&id=1' }),
  }),
  getRemoteIssueLinkByIdParams: t.Object({ issueIdOrKey: t.String(), linkId: t.String() }),
  updateRemoteIssueLinkParams: t.Object({
    issueIdOrKey: t.String({ example: '10000' }),
    linkId: t.String({ example: '10000' }),
  }),
  updateRemoteIssueLinkResponse204: t.Unknown(),
  deleteRemoteIssueLinkByIdParams: t.Object({
    issueIdOrKey: t.String({ example: '10000' }),
    linkId: t.String({ example: '10000' }),
  }),
  getTransitionsParams: t.Object({ issueIdOrKey: t.String() }),
  getTransitionsQuery: t.Object({
    expand: t.Optional(t.String()),
    transitionId: t.Optional(t.String()),
    skipRemoteOnlyCondition: t.Optional(t.Boolean({ default: false })),
    includeUnavailableTransitions: t.Optional(t.Boolean({ default: false })),
    sortByOpsBarAndStatus: t.Optional(t.Boolean({ default: false })),
  }),
  doTransitionParams: t.Object({ issueIdOrKey: t.String() }),
  doTransitionQuery: t.Object({
    preferFieldAssociatedErrors: t.Optional(t.Boolean({ default: false })),
  }),
  doTransitionResponse204: t.Unknown(),
  getVotesParams: t.Object({ issueIdOrKey: t.String() }),
  addVoteParams: t.Object({ issueIdOrKey: t.String() }),
  addVoteResponse204: t.Unknown(),
  removeVoteParams: t.Object({ issueIdOrKey: t.String() }),
  getIssueWatchersParams: t.Object({ issueIdOrKey: t.String() }),
  addWatcherParams: t.Object({ issueIdOrKey: t.String() }),
  addWatcherBody: t.String(),
  addWatcherResponse204: t.Unknown(),
  removeWatcherParams: t.Object({ issueIdOrKey: t.String() }),
  removeWatcherQuery: t.Object({
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' })),
  }),
  getIssueWorklogParams: t.Object({ issueIdOrKey: t.String() }),
  getIssueWorklogQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 5000 }),
    ),
    startedAfter: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    startedBefore: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    expand: t.Optional(t.String({ default: '' })),
  }),
  addWorklogParams: t.Object({ issueIdOrKey: t.String() }),
  addWorklogQuery: t.Object({
    notifyUsers: t.Optional(t.Boolean({ default: true })),
    adjustEstimate: t.Optional(
      t.UnionEnum(['new', 'leave', 'manual', 'auto'], { default: 'auto' }),
    ),
    newEstimate: t.Optional(t.String()),
    reduceBy: t.Optional(t.String()),
    expand: t.Optional(t.String({ default: '' })),
    overrideEditableFlag: t.Optional(t.Boolean({ default: false })),
  }),
  bulkDeleteWorklogsParams: t.Object({ issueIdOrKey: t.String() }),
  bulkDeleteWorklogsQuery: t.Object({
    adjustEstimate: t.Optional(t.UnionEnum(['leave', 'auto'], { default: 'auto' })),
    overrideEditableFlag: t.Optional(t.Boolean({ default: false })),
  }),
  bulkMoveWorklogsParams: t.Object({ issueIdOrKey: t.String() }),
  bulkMoveWorklogsQuery: t.Object({
    adjustEstimate: t.Optional(t.UnionEnum(['leave', 'auto'], { default: 'auto' })),
    overrideEditableFlag: t.Optional(t.Boolean({ default: false })),
  }),
  getWorklogParams: t.Object({ issueIdOrKey: t.String(), worklogId: t.String() }),
  getWorklogQuery: t.Object({ expand: t.Optional(t.String({ default: '' })) }),
  updateWorklogParams: t.Object({ issueIdOrKey: t.String(), worklogId: t.String() }),
  updateWorklogQuery: t.Object({
    notifyUsers: t.Optional(t.Boolean({ default: true })),
    adjustEstimate: t.Optional(
      t.UnionEnum(['new', 'leave', 'manual', 'auto'], { default: 'auto' }),
    ),
    newEstimate: t.Optional(t.String()),
    expand: t.Optional(t.String({ default: '' })),
    overrideEditableFlag: t.Optional(t.Boolean({ default: false })),
  }),
  deleteWorklogParams: t.Object({ issueIdOrKey: t.String(), worklogId: t.String() }),
  deleteWorklogQuery: t.Object({
    notifyUsers: t.Optional(t.Boolean({ default: true })),
    adjustEstimate: t.Optional(
      t.UnionEnum(['new', 'leave', 'manual', 'auto'], { default: 'auto' }),
    ),
    newEstimate: t.Optional(t.String()),
    increaseBy: t.Optional(t.String()),
    overrideEditableFlag: t.Optional(t.Boolean({ default: false })),
  }),
  getWorklogPropertyKeysParams: t.Object({ issueIdOrKey: t.String(), worklogId: t.String() }),
  getWorklogPropertyParams: t.Object({
    issueIdOrKey: t.String(),
    worklogId: t.String(),
    propertyKey: t.String(),
  }),
  setWorklogPropertyParams: t.Object({
    issueIdOrKey: t.String(),
    worklogId: t.String(),
    propertyKey: t.String(),
  }),
  setWorklogPropertyBody: t.Unknown(),
  setWorklogPropertyResponse200: t.Unknown(),
  setWorklogPropertyResponse201: t.Unknown(),
  deleteWorklogPropertyParams: t.Object({
    issueIdOrKey: t.String(),
    worklogId: t.String(),
    propertyKey: t.String(),
  }),
  linkIssuesResponse201: t.Unknown(),
  getIssueLinkParams: t.Object({ linkId: t.String() }),
  deleteIssueLinkParams: t.Object({ linkId: t.String() }),
  getIssueLinkTypeParams: t.Object({ issueLinkTypeId: t.String() }),
  updateIssueLinkTypeParams: t.Object({ issueLinkTypeId: t.String() }),
  deleteIssueLinkTypeParams: t.Object({ issueLinkTypeId: t.String() }),
  getSecurityLevelsQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    id: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    schemeId: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    onlyDefault: t.Optional(t.Boolean({ default: false })),
  }),
  setDefaultLevelsResponse204: t.Unknown(),
  getSecurityLevelMembersQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    id: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    schemeId: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    levelId: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    expand: t.Optional(t.String()),
  }),
  searchProjectsUsingSecuritySchemesQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    issueSecuritySchemeId: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    projectId: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  }),
  searchSecuritySchemesQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    id: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    projectId: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  }),
  getIssueSecuritySchemeParams: t.Object({
    issueSecuritySchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateIssueSecuritySchemeParams: t.Object({ issueSecuritySchemeId: t.String() }),
  updateIssueSecuritySchemeResponse204: t.Unknown(),
  getIssueSecurityLevelMembersParams: t.Object({
    issueSecuritySchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getIssueSecurityLevelMembersQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    issueSecurityLevelId: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    expand: t.Optional(t.String()),
  }),
  deleteSecuritySchemeParams: t.Object({ issueSecuritySchemeId: t.String() }),
  deleteSecuritySchemeResponse204: t.Unknown(),
  addSecurityLevelParams: t.Object({ issueSecuritySchemeId: t.String() }),
  addSecurityLevelResponse204: t.Unknown(),
  updateSecurityLevelParams: t.Object({ issueSecuritySchemeId: t.String(), levelId: t.String() }),
  updateSecurityLevelResponse204: t.Unknown(),
  removeLevelParams: t.Object({ issueSecuritySchemeId: t.String(), levelId: t.String() }),
  removeLevelQuery: t.Object({ replaceWith: t.Optional(t.String()) }),
  addSecurityLevelMembersParams: t.Object({
    issueSecuritySchemeId: t.String(),
    levelId: t.String(),
  }),
  addSecurityLevelMembersResponse204: t.Unknown(),
  removeMemberFromSecurityLevelParams: t.Object({
    issueSecuritySchemeId: t.String(),
    levelId: t.String(),
    memberId: t.String(),
  }),
  removeMemberFromSecurityLevelResponse204: t.Unknown(),
  getIssueAllTypesResponse200: t.Array(IssueTypeDetailsSchema),
  getIssueTypesForProjectQuery: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    level: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getIssueTypesForProjectResponse200: t.Array(IssueTypeDetailsSchema),
  getIssueTypeParams: t.Object({ issueTypeId: t.String() }),
  updateIssueTypeParams: t.Object({ issueTypeId: t.String() }),
  deleteIssueTypeParams: t.Object({ issueTypeId: t.String() }),
  deleteIssueTypeQuery: t.Object({ alternativeIssueTypeId: t.Optional(t.String()) }),
  getAlternativeIssueTypesParams: t.Object({ issueTypeId: t.String() }),
  getAlternativeIssueTypesResponse200: t.Array(IssueTypeDetailsSchema),
  createIssueTypeAvatarParams: t.Object({ issueTypeId: t.String() }),
  createIssueTypeAvatarQuery: t.Object({
    x: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    y: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getIssueTypePropertyKeysParams: t.Object({ issueTypeId: t.String() }),
  getIssueTypePropertyParams: t.Object({ issueTypeId: t.String(), propertyKey: t.String() }),
  setIssueTypePropertyParams: t.Object({ issueTypeId: t.String(), propertyKey: t.String() }),
  setIssueTypePropertyBody: t.Unknown(),
  setIssueTypePropertyResponse200: t.Unknown(),
  setIssueTypePropertyResponse201: t.Unknown(),
  deleteIssueTypePropertyParams: t.Object({ issueTypeId: t.String(), propertyKey: t.String() }),
  getAllIssueTypeSchemesQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    id: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['name', '-name', '+name', 'id', '-id', '+id'], { default: 'id' }),
    ),
    expand: t.Optional(t.String({ default: '' })),
    queryString: t.Optional(t.String({ default: '' })),
  }),
  getIssueTypeSchemesMappingQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    issueTypeSchemeId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
  }),
  getIssueTypeSchemeForProjectsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    projectId: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      uniqueItems: true,
    }),
  }),
  assignIssueTypeSchemeToProjectResponse204: t.Unknown(),
  updateIssueTypeSchemeParams: t.Object({
    issueTypeSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateIssueTypeSchemeResponse204: t.Unknown(),
  deleteIssueTypeSchemeParams: t.Object({
    issueTypeSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteIssueTypeSchemeResponse204: t.Unknown(),
  addIssueTypesToIssueTypeSchemeParams: t.Object({
    issueTypeSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addIssueTypesToIssueTypeSchemeResponse204: t.Unknown(),
  reorderIssueTypesInIssueTypeSchemeParams: t.Object({
    issueTypeSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  reorderIssueTypesInIssueTypeSchemeResponse204: t.Unknown(),
  removeIssueTypeFromIssueTypeSchemeParams: t.Object({
    issueTypeSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    issueTypeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeIssueTypeFromIssueTypeSchemeResponse204: t.Unknown(),
  getIssueTypeScreenSchemesQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    id: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    queryString: t.Optional(t.String({ default: '' })),
    orderBy: t.Optional(
      t.UnionEnum(['name', '-name', '+name', 'id', '-id', '+id'], { default: 'id' }),
    ),
    expand: t.Optional(t.String({ default: '' })),
  }),
  getIssueTypeScreenSchemeMappingsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    issueTypeScreenSchemeId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
  }),
  getIssueTypeScreenSchemeProjectAssociationsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    projectId: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      uniqueItems: true,
    }),
  }),
  assignIssueTypeScreenSchemeToProjectResponse204: t.Unknown(),
  updateIssueTypeScreenSchemeParams: t.Object({ issueTypeScreenSchemeId: t.String() }),
  updateIssueTypeScreenSchemeResponse204: t.Unknown(),
  deleteIssueTypeScreenSchemeParams: t.Object({ issueTypeScreenSchemeId: t.String() }),
  deleteIssueTypeScreenSchemeResponse204: t.Unknown(),
  appendMappingsForIssueTypeScreenSchemeParams: t.Object({ issueTypeScreenSchemeId: t.String() }),
  appendMappingsForIssueTypeScreenSchemeResponse204: t.Unknown(),
  updateDefaultScreenSchemeParams: t.Object({ issueTypeScreenSchemeId: t.String() }),
  updateDefaultScreenSchemeResponse204: t.Unknown(),
  removeMappingsFromIssueTypeScreenSchemeParams: t.Object({ issueTypeScreenSchemeId: t.String() }),
  removeMappingsFromIssueTypeScreenSchemeResponse204: t.Unknown(),
  getProjectsForIssueTypeScreenSchemeParams: t.Object({
    issueTypeScreenSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectsForIssueTypeScreenSchemeQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    query: t.Optional(t.String({ default: '' })),
  }),
  getFieldAutoCompleteForQueryStringQuery: t.Object({
    fieldName: t.Optional(t.String({ example: 'reporter' })),
    fieldValue: t.Optional(t.String()),
    predicateName: t.Optional(t.String()),
    predicateValue: t.Optional(t.String()),
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'EXPERIMENTAL. A hint for the maximum number of suggestions to return. Capped at 50 and may be ignored, in which case the default of 15 is used.',
      }),
    ),
  }),
  getPrecomputationsQuery: t.Object({
    functionKey: t.Optional(t.Array(t.String({ default: '' }))),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    orderBy: t.Optional(t.String()),
  }),
  updatePrecomputationsQuery: t.Object({
    skipNotFoundPrecomputations: t.Optional(t.Boolean({ default: false })),
  }),
  updatePrecomputationsResponse204: t.Unknown(),
  getPrecomputationsByIDQuery: t.Object({ orderBy: t.Optional(t.String()) }),
  parseJqlQueriesQuery: t.Object({
    validation: t.UnionEnum(['strict', 'warn', 'none'], { default: 'strict' }),
  }),
  migrateQueriesResponse400: t.String(),
  migrateQueriesResponse401: t.String(),
  getAllLabelsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1000 }),
    ),
    query: t.Optional(t.String()),
    scope: t.Optional(t.String()),
  }),
  getApproximateApplicationLicenseCountParams: t.Object({
    applicationKey: t.UnionEnum(
      ['jira-core', 'jira-product-discovery', 'jira-software', 'jira-servicedesk'],
      { default: undefined },
    ),
  }),
  getMyPermissionsQuery: t.Object({
    projectKey: t.Optional(t.String()),
    projectId: t.Optional(t.String()),
    issueKey: t.Optional(t.String()),
    issueId: t.Optional(t.String()),
    permissions: t.Optional(t.String({ example: 'BROWSE_PROJECTS,EDIT_ISSUES' })),
    projectUuid: t.Optional(t.String()),
    projectConfigurationUuid: t.Optional(t.String()),
    commentId: t.Optional(t.String()),
  }),
  getPreferenceQuery: t.Object({ key: t.String() }),
  getPreferenceResponse200: t.String(),
  setPreferenceQuery: t.Object({ key: t.String() }),
  setPreferenceBody: t.String(),
  setPreferenceResponse204: t.Unknown(),
  removePreferenceQuery: t.Object({ key: t.String() }),
  setLocaleResponse204: t.Unknown(),
  getCurrentUserQuery: t.Object({ expand: t.Optional(t.String()) }),
  getNotificationSchemesQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    id: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
    projectId: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
    onlyDefault: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(t.String()),
  }),
  getNotificationSchemeToProjectMappingsQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    notificationSchemeId: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
    projectId: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
  }),
  getNotificationSchemeParams: t.Object({
    notificationSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getNotificationSchemeQuery: t.Object({ expand: t.Optional(t.String()) }),
  updateNotificationSchemeParams: t.Object({ notificationSchemeId: t.String() }),
  updateNotificationSchemeResponse204: t.Unknown(),
  addNotificationsParams: t.Object({ notificationSchemeId: t.String() }),
  addNotificationsResponse204: t.Unknown(),
  deleteNotificationSchemeParams: t.Object({ notificationSchemeId: t.String() }),
  deleteNotificationSchemeResponse204: t.Unknown(),
  removeNotificationFromNotificationSchemeParams: t.Object({
    notificationSchemeId: t.String(),
    notificationId: t.String(),
  }),
  removeNotificationFromNotificationSchemeResponse204: t.Unknown(),
  getAllPermissionSchemesQuery: t.Object({ expand: t.Optional(t.String()) }),
  createPermissionSchemeQuery: t.Object({ expand: t.Optional(t.String()) }),
  getPermissionSchemeParams: t.Object({
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPermissionSchemeQuery: t.Object({ expand: t.Optional(t.String()) }),
  updatePermissionSchemeParams: t.Object({
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updatePermissionSchemeQuery: t.Object({ expand: t.Optional(t.String()) }),
  deletePermissionSchemeParams: t.Object({
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPermissionSchemeGrantsParams: t.Object({
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPermissionSchemeGrantsQuery: t.Object({ expand: t.Optional(t.String()) }),
  createPermissionGrantParams: t.Object({
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createPermissionGrantQuery: t.Object({ expand: t.Optional(t.String()) }),
  getPermissionSchemeGrantParams: t.Object({
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    permissionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPermissionSchemeGrantQuery: t.Object({ expand: t.Optional(t.String()) }),
  deletePermissionSchemeEntityParams: t.Object({
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    permissionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPlansQuery: t.Object({
    includeTrashed: t.Optional(t.Boolean({ default: false })),
    includeArchived: t.Optional(t.Boolean({ default: false })),
    cursor: t.Optional(t.String({ default: '' })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  createPlanQuery: t.Object({ useGroupId: t.Optional(t.Boolean({ default: false })) }),
  createPlanResponse201: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  getPlanParams: t.Object({ planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getPlanQuery: t.Object({ useGroupId: t.Optional(t.Boolean({ default: false })) }),
  updatePlanParams: t.Object({ planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  updatePlanQuery: t.Object({ useGroupId: t.Optional(t.Boolean({ default: false })) }),
  updatePlanResponse204: t.Unknown(),
  archivePlanParams: t.Object({
    planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  archivePlanResponse204: t.Unknown(),
  duplicatePlanParams: t.Object({
    planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  duplicatePlanResponse201: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  getTeamsParams: t.Object({ planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getTeamsQuery: t.Object({
    cursor: t.Optional(t.String({ default: '' })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  addAtlassianTeamParams: t.Object({
    planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addAtlassianTeamResponse204: t.Unknown(),
  getAtlassianTeamParams: t.Object({
    planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    atlassianTeamId: t.String(),
  }),
  updateAtlassianTeamParams: t.Object({
    planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    atlassianTeamId: t.String(),
  }),
  updateAtlassianTeamResponse204: t.Unknown(),
  removeAtlassianTeamParams: t.Object({
    planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    atlassianTeamId: t.String(),
  }),
  removeAtlassianTeamResponse204: t.Unknown(),
  createPlanOnlyTeamParams: t.Object({
    planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createPlanOnlyTeamResponse201: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  getPlanOnlyTeamParams: t.Object({
    planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    planOnlyTeamId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updatePlanOnlyTeamParams: t.Object({
    planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    planOnlyTeamId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updatePlanOnlyTeamResponse204: t.Unknown(),
  deletePlanOnlyTeamParams: t.Object({
    planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    planOnlyTeamId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deletePlanOnlyTeamResponse204: t.Unknown(),
  trashPlanParams: t.Object({ planId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  trashPlanResponse204: t.Unknown(),
  listPoliciesQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    cursor: t.Optional(t.String()),
  }),
  getPolicyStateParams: t.Object({ projectIdOrKey: t.String() }),
  getPolicyStateResponse200: t.Array(StatePolicyDocumentSchema),
  setProjectPoliciesParams: t.Object({ projectIdOrKey: t.String() }),
  setProjectPoliciesResponse200: t.Unknown(),
  setProjectPoliciesResponse409: t.Array(PolicyApplicationViolationSchema),
  getProjectRulesParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectRulesQuery: t.Object({
    ruleTypeIds: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  }),
  getProjectRulesResponse200: t.Array(StatePolicyRuleSchema),
  validatePolicyApplicationParams: t.Object({ projectIdOrKey: t.String() }),
  validatePolicyApplicationResponse200: t.Unknown(),
  validatePolicyApplicationResponse409: t.Array(PolicyApplicationViolationSchema),
  addPolicyToProjectsParams: t.Object({ policyId: t.String() }),
  removePolicyFromProjectsParams: t.Object({ policyId: t.String() }),
  getPrioritiesResponse200: t.Array(PrioritySchema),
  setDefaultPriorityResponse204: t.Unknown(),
  movePrioritiesResponse204: t.Unknown(),
  searchPrioritiesQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    id: t.Optional(t.Array(t.String({ default: '' }))),
    projectId: t.Optional(t.Array(t.String({ default: '' }))),
    priorityName: t.Optional(t.String({ default: '' })),
    onlyDefault: t.Optional(t.Boolean({ default: false })),
    expand: t.Optional(t.String({ default: '' })),
  }),
  getPriorityParams: t.Object({ id: t.String() }),
  updatePriorityParams: t.Object({ id: t.String() }),
  updatePriorityResponse204: t.Unknown(),
  deletePriorityParams: t.Object({ id: t.String() }),
  getPrioritySchemesQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    priorityId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    schemeId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    schemeName: t.Optional(t.String({ default: '' })),
    onlyDefault: t.Optional(t.Boolean({ default: false })),
    orderBy: t.Optional(t.UnionEnum(['name', '+name', '-name'], { default: '+name' })),
    expand: t.Optional(t.String()),
  }),
  getAvailablePrioritiesByPrioritySchemeQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    query: t.Optional(t.String({ default: '' })),
    schemeId: t.String(),
    exclude: t.Optional(t.Array(t.String(), { uniqueItems: true })),
  }),
  updatePrioritySchemeParams: t.Object({
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deletePrioritySchemeParams: t.Object({
    schemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deletePrioritySchemeResponse204: t.Unknown(),
  getPrioritiesByPrioritySchemeParams: t.Object({ schemeId: t.String() }),
  getPrioritiesByPrioritySchemeQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
  }),
  getProjectsByPrioritySchemeParams: t.Object({ schemeId: t.String() }),
  getProjectsByPrioritySchemeQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    projectId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    query: t.Optional(t.String({ default: '' })),
  }),
  getAllProjectsQuery: t.Object({
    expand: t.Optional(t.String()),
    recent: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    properties: t.Optional(t.Array(t.String({ default: '' }))),
  }),
  getAllProjectsResponse200: t.Array(ProjectSchema),
  createProjectWithCustomTemplateResponse303: t.Unknown(),
  editTemplateResponse200: t.Unknown(),
  liveTemplateQuery: t.Object({
    projectId: t.Optional(t.String()),
    templateKey: t.Optional(t.String()),
  }),
  removeTemplateQuery: t.Object({ templateKey: t.String() }),
  removeTemplateResponse200: t.Unknown(),
  getRecentQuery: t.Object({
    expand: t.Optional(t.String()),
    properties: t.Optional(t.Array(StringListSchema)),
  }),
  getRecentResponse200: t.Array(ProjectSchema),
  searchProjectsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 100, default: 50 }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(
        [
          'category',
          '-category',
          '+category',
          'key',
          '-key',
          '+key',
          'name',
          '-name',
          '+name',
          'owner',
          '-owner',
          '+owner',
          'issueCount',
          '-issueCount',
          '+issueCount',
          'lastIssueUpdatedDate',
          '-lastIssueUpdatedDate',
          '+lastIssueUpdatedDate',
          'archivedDate',
          '+archivedDate',
          '-archivedDate',
          'deletedDate',
          '+deletedDate',
          '-deletedDate',
        ],
        { default: 'key' },
      ),
    ),
    id: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    keys: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
    query: t.Optional(t.String()),
    typeKey: t.Optional(t.String()),
    categoryId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    action: t.Optional(t.UnionEnum(['view', 'browse', 'edit', 'create'], { default: 'view' })),
    expand: t.Optional(t.String()),
    status: t.Optional(t.Array(t.UnionEnum(['live', 'archived', 'deleted'], { default: 'live' }))),
    properties: t.Optional(t.Array(StringListSchema)),
    propertyQuery: t.Optional(t.String()),
    nullsLast: t.Optional(
      t.Boolean({
        description:
          'EXPERIMENTAL. Sort projects without a last issue update last when ordering by lastIssueUpdatedTime. Ignored for other orderBy fields. Requires expand=insight.',
        default: false,
      }),
    ),
  }),
  getAllProjectTypesResponse200: t.Array(ProjectTypeSchema),
  getAllAccessibleProjectTypesResponse200: t.Array(ProjectTypeSchema),
  getProjectTypeByKeyParams: t.Object({
    projectTypeKey: t.UnionEnum(['software', 'service_desk', 'business', 'product_discovery'], {
      default: undefined,
    }),
  }),
  getAccessibleProjectTypeByKeyParams: t.Object({
    projectTypeKey: t.UnionEnum(['software', 'service_desk', 'business', 'product_discovery'], {
      default: undefined,
    }),
  }),
  getProjectParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectQuery: t.Object({
    expand: t.Optional(t.String()),
    properties: t.Optional(t.Array(t.String({ default: '' }))),
  }),
  updateProjectParams: t.Object({ projectIdOrKey: t.String({ example: '10001' }) }),
  updateProjectQuery: t.Object({ expand: t.Optional(t.String()) }),
  deleteProjectParams: t.Object({ projectIdOrKey: t.String({ example: '10001' }) }),
  deleteProjectQuery: t.Object({ enableUndo: t.Optional(t.Boolean({ default: true })) }),
  archiveProjectParams: t.Object({ projectIdOrKey: t.String() }),
  archiveProjectResponse204: t.Unknown(),
  updateProjectAvatarParams: t.Object({ projectIdOrKey: t.String() }),
  updateProjectAvatarResponse204: t.Unknown(),
  deleteProjectAvatarParams: t.Object({
    projectIdOrKey: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createProjectAvatarParams: t.Object({ projectIdOrKey: t.String() }),
  createProjectAvatarQuery: t.Object({
    x: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    y: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  getAllProjectAvatarsParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectClassificationConfigParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectClassificationConfigResponse200: t.Unknown(),
  getDefaultProjectClassificationParams: t.Object({ projectIdOrKey: t.String() }),
  getDefaultProjectClassificationResponse200: t.Unknown(),
  updateDefaultProjectClassificationParams: t.Object({ projectIdOrKey: t.String() }),
  updateDefaultProjectClassificationResponse204: t.Unknown(),
  removeDefaultProjectClassificationParams: t.Object({ projectIdOrKey: t.String() }),
  removeDefaultProjectClassificationResponse204: t.Unknown(),
  getProjectComponentsPaginatedParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectComponentsPaginatedQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(
        [
          'description',
          '-description',
          '+description',
          'issueCount',
          '-issueCount',
          '+issueCount',
          'lead',
          '-lead',
          '+lead',
          'name',
          '-name',
          '+name',
        ],
        { default: undefined },
      ),
    ),
    componentSource: t.Optional(t.UnionEnum(['jira', 'compass', 'auto'], { default: 'jira' })),
    query: t.Optional(t.String()),
  }),
  getProjectComponentsParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectComponentsQuery: t.Object({
    componentSource: t.Optional(t.UnionEnum(['jira', 'compass', 'auto'], { default: 'jira' })),
  }),
  getProjectComponentsResponse200: t.Array(ProjectComponentSchema),
  deleteProjectAsynchronouslyParams: t.Object({ projectIdOrKey: t.String() }),
  getFeaturesForProjectParams: t.Object({ projectIdOrKey: t.String() }),
  toggleFeatureForProjectParams: t.Object({ projectIdOrKey: t.String(), featureKey: t.String() }),
  getProjectPropertyKeysParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectPropertyParams: t.Object({ projectIdOrKey: t.String(), propertyKey: t.String() }),
  setProjectPropertyParams: t.Object({ projectIdOrKey: t.String(), propertyKey: t.String() }),
  setProjectPropertyBody: t.Unknown(),
  setProjectPropertyResponse200: t.Unknown(),
  setProjectPropertyResponse201: t.Unknown(),
  deleteProjectPropertyParams: t.Object({ projectIdOrKey: t.String(), propertyKey: t.String() }),
  restoreParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectRolesParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectRolesResponse200: t.Record(t.String(), t.String({ format: 'uri' })),
  getProjectRoleParams: t.Object({
    projectIdOrKey: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectRoleQuery: t.Object({
    excludeInactiveUsers: t.Optional(t.Boolean({ default: false })),
  }),
  setActorsParams: t.Object({
    projectIdOrKey: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addActorUsersParams: t.Object({
    projectIdOrKey: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteActorParams: t.Object({
    projectIdOrKey: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteActorQuery: t.Object({
    user: t.Optional(t.String({ example: '5b10ac8d82e05b22cc7d4ef5' })),
    group: t.Optional(t.String()),
    groupId: t.Optional(t.String()),
  }),
  getProjectRoleDetailsParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectRoleDetailsQuery: t.Object({
    currentMember: t.Optional(t.Boolean({ default: false })),
    excludeConnectAddons: t.Optional(t.Boolean({ default: false })),
    excludeOtherServiceRoles: t.Optional(t.Boolean({ default: false })),
  }),
  getProjectRoleDetailsResponse200: t.Array(ProjectRoleDetailsSchema),
  getAllStatusesParams: t.Object({ projectIdOrKey: t.String() }),
  getAllStatusesResponse200: t.Array(IssueTypeWithStatusSchema),
  getProjectVersionsPaginatedParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectVersionsPaginatedQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(
        [
          'description',
          '-description',
          '+description',
          'name',
          '-name',
          '+name',
          'releaseDate',
          '-releaseDate',
          '+releaseDate',
          'sequence',
          '-sequence',
          '+sequence',
          'startDate',
          '-startDate',
          '+startDate',
        ],
        { default: undefined },
      ),
    ),
    query: t.Optional(t.String()),
    status: t.Optional(t.String()),
    expand: t.Optional(t.String()),
  }),
  getProjectVersionsParams: t.Object({ projectIdOrKey: t.String() }),
  getProjectVersionsQuery: t.Object({ expand: t.Optional(t.String()) }),
  getProjectVersionsResponse200: t.Array(VersionSchema),
  getProjectEmailParams: t.Object({
    projectIdOrKey: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateProjectEmailParams: t.Object({
    projectIdOrKey: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateProjectEmailResponse204: t.Unknown(),
  getHierarchyParams: t.Object({
    projectIdOrKey: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectIssueSecuritySchemeParams: t.Object({ projectIdOrKey: t.String() }),
  getNotificationSchemeForProjectParams: t.Object({ projectIdOrKey: t.String() }),
  getNotificationSchemeForProjectQuery: t.Object({ expand: t.Optional(t.String()) }),
  getAssignedPermissionSchemeParams: t.Object({ projectIdOrKey: t.String() }),
  getAssignedPermissionSchemeQuery: t.Object({ expand: t.Optional(t.String()) }),
  assignPermissionSchemeParams: t.Object({ projectIdOrKey: t.String() }),
  assignPermissionSchemeQuery: t.Object({ expand: t.Optional(t.String()) }),
  getSecurityLevelsForProjectParams: t.Object({ projectIdOrKey: t.String() }),
  getAllProjectCategoriesResponse200: t.Array(ProjectCategorySchema),
  getProjectCategoryByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateProjectCategoryParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeProjectCategoryParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectFieldsQuery: t.Object({
    startAt: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The index of the first item to return in a page of results (page offset).',
        default: 0,
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of items to return per page.',
        default: 50,
      }),
    ),
    projectId: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The IDs of projects to return fields for.',
      }),
      { example: [10000, 10001], description: 'The IDs of projects to return fields for.' },
    ),
    workTypeId: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The IDs of work types (issue types) to return fields for.',
      }),
      {
        example: [10000, 10001],
        description: 'The IDs of work types (issue types) to return fields for.',
      },
    ),
    fieldId: t.Optional(
      t.Array(
        t.String({
          example: '["summary","description"]',
          description: 'The IDs of fields to return. If not provided, all fields are returned.',
        }),
        {
          example: ['summary', 'description'],
          description: 'The IDs of fields to return. If not provided, all fields are returned.',
        },
      ),
    ),
  }),
  validateProjectKeyQuery: t.Object({ key: t.Optional(t.String({ example: 'HSP' })) }),
  getValidProjectKeyQuery: t.Object({ key: t.Optional(t.String({ example: 'HSP' })) }),
  getValidProjectKeyResponse200: t.String(),
  getValidProjectNameQuery: t.Object({ name: t.String() }),
  getValidProjectNameResponse200: t.String(),
  redactResponse202: t.String({ format: 'uuid' }),
  getRedactionStatusParams: t.Object({ jobId: t.String() }),
  getResolutionsResponse200: t.Array(ResolutionSchema),
  setDefaultResolutionResponse204: t.Unknown(),
  moveResolutionsResponse204: t.Unknown(),
  searchResolutionsQuery: t.Object({
    startAt: t.Optional(t.String({ default: '0' })),
    maxResults: t.Optional(t.String({ default: '50' })),
    id: t.Optional(t.Array(t.String({ default: '' }))),
    onlyDefault: t.Optional(t.Boolean({ default: false })),
  }),
  getResolutionParams: t.Object({ id: t.String() }),
  updateResolutionParams: t.Object({ id: t.String() }),
  updateResolutionResponse204: t.Unknown(),
  deleteResolutionParams: t.Object({ id: t.String() }),
  deleteResolutionQuery: t.Object({ replaceWith: t.String({ default: '' }) }),
  getAllProjectRolesResponse200: t.Array(ProjectRoleSchema),
  getProjectRoleByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  fullyUpdateProjectRoleParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  partialUpdateProjectRoleParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteProjectRoleParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteProjectRoleQuery: t.Object({
    swap: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getProjectRoleActorsForRoleParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addProjectRoleActorsToRoleParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteProjectRoleActorsFromRoleParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteProjectRoleActorsFromRoleQuery: t.Object({
    user: t.Optional(t.String({ example: '5b10ac8d82e05b22cc7d4ef5' })),
    groupId: t.Optional(t.String()),
    group: t.Optional(t.String()),
  }),
  getScreensQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    id: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    queryString: t.Optional(t.String({ default: '' })),
    scope: t.Optional(
      t.Array(t.UnionEnum(['GLOBAL', 'TEMPLATE', 'PROJECT'], { default: '' }), {
        uniqueItems: true,
      }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['name', '-name', '+name', 'id', '-id', '+id'], { default: undefined }),
    ),
  }),
  addFieldToDefaultScreenParams: t.Object({ fieldId: t.String() }),
  addFieldToDefaultScreenResponse200: t.Unknown(),
  getBulkScreenTabsQuery: t.Object({
    screenId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    tabId: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResult: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
  }),
  updateScreenParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteScreenParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAvailableScreenFieldsParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAvailableScreenFieldsResponse200: t.Array(ScreenableFieldSchema),
  getAllScreenTabsParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAllScreenTabsQuery: t.Object({ projectKey: t.Optional(t.String()) }),
  getAllScreenTabsResponse200: t.Array(ScreenableTabSchema),
  addScreenTabParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  renameScreenTabParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tabId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteScreenTabParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tabId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAllScreenTabFieldsParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tabId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAllScreenTabFieldsQuery: t.Object({ projectKey: t.Optional(t.String()) }),
  getAllScreenTabFieldsResponse200: t.Array(ScreenableFieldSchema),
  addScreenTabFieldParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tabId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addScreenTabFieldQuery: t.Object({
    skipFieldAssociation: t.Optional(
      t.Boolean({
        description:
          'Whether to skip associating the added field with projects linked to this screen. By default, adding a field to a screen tab also updates the field configuration of associated projects, making the field visible in issue experiences. When set to true, the field is added to the screen tab only and will not be visible in experiences such as issue view for associated projects unless the field association is updated separately.',
        default: false,
      }),
    ),
  }),
  removeScreenTabFieldParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tabId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.String(),
  }),
  moveScreenTabFieldParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tabId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.String(),
  }),
  moveScreenTabFieldResponse204: t.Unknown(),
  moveScreenTabParams: t.Object({
    screenId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tabId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    pos: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  moveScreenTabResponse204: t.Unknown(),
  getScreenSchemesQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 25 }),
    ),
    id: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { uniqueItems: true }),
    ),
    expand: t.Optional(t.String({ default: '' })),
    queryString: t.Optional(t.String({ default: '' })),
    orderBy: t.Optional(
      t.UnionEnum(['name', '-name', '+name', 'id', '-id', '+id'], { default: undefined }),
    ),
  }),
  updateScreenSchemeParams: t.Object({ screenSchemeId: t.String() }),
  updateScreenSchemeResponse204: t.Unknown(),
  deleteScreenSchemeParams: t.Object({ screenSchemeId: t.String() }),
  searchForIssuesUsingJqlQuery: t.Object({
    jql: t.Optional(t.String({ example: 'project = HSP' })),
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    validateQuery: t.Optional(
      t.UnionEnum(['strict', 'warn', 'none', 'true', 'false'], { default: 'strict' }),
    ),
    fields: t.Optional(t.Array(t.String({ default: '*navigable' }))),
    expand: t.Optional(t.String()),
    properties: t.Optional(t.Array(t.String())),
    fieldsByKeys: t.Optional(t.Boolean({ default: false })),
    failFast: t.Optional(t.Boolean({ default: false })),
  }),
  searchAndReconsileIssuesUsingJqlQuery: t.Object({
    jql: t.Optional(t.String({ example: 'project = HSP' })),
    nextPageToken: t.Optional(t.String({ example: '<string>' })),
    maxResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 114,
        default: 50,
      }),
    ),
    fields: t.Optional(t.Array(t.String({ default: 'id' }))),
    expand: t.Optional(t.String({ example: '<string>' })),
    properties: t.Optional(t.Array(t.String())),
    fieldsByKeys: t.Optional(t.Boolean({ default: false })),
    failFast: t.Optional(t.Boolean({ default: false })),
    reconcileIssues: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    includeArchivedProjects: t.Optional(t.Boolean({ default: false })),
  }),
  getIssueSecurityLevelParams: t.Object({ id: t.String() }),
  getIssueNavigatorDefaultColumnsResponse200: t.Array(ColumnItemSchema),
  setIssueNavigatorDefaultColumnsBody: t.Form(
    { columns: t.Optional(t.ArrayQuery(t.String())) },
    { additionalProperties: false },
  ),
  getStatusesResponse200: t.Array(StatusDetailsSchema),
  getStatusParams: t.Object({ idOrName: t.String() }),
  getStatusCategoriesResponse200: t.Array(StatusCategorySchema),
  getStatusCategoryParams: t.Object({ idOrKey: t.String() }),
  getStatusesByIdQuery: t.Object({ id: t.Array(t.String()) }),
  getStatusesByIdResponse200: t.Array(JiraStatusSchema),
  updateStatusesResponse204: t.Unknown(),
  createStatusesResponse200: t.Array(JiraStatusSchema),
  deleteStatusesByIdQuery: t.Object({ id: t.Array(t.String()) }),
  deleteStatusesByIdResponse204: t.Unknown(),
  getStatusesByNameQuery: t.Object({
    name: t.Array(t.String()),
    projectId: t.Optional(t.String()),
  }),
  getStatusesByNameResponse200: t.Array(JiraStatusSchema),
  searchQuery: t.Object({
    projectId: t.Optional(t.String()),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 200 }),
    ),
    searchString: t.Optional(t.String({ maxLength: 255 })),
    statusCategory: t.Optional(t.String()),
    includeGlobalStatuses: t.Optional(t.Boolean()),
  }),
  getProjectIssueTypeUsagesForStatusParams: t.Object({
    statusId: t.String(),
    projectId: t.String(),
  }),
  getProjectIssueTypeUsagesForStatusQuery: t.Object({
    nextPageToken: t.Optional(t.String()),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getProjectUsagesForStatusParams: t.Object({ statusId: t.String() }),
  getProjectUsagesForStatusQuery: t.Object({
    nextPageToken: t.Optional(t.String()),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getWorkflowUsagesForStatusParams: t.Object({ statusId: t.String() }),
  getWorkflowUsagesForStatusQuery: t.Object({
    nextPageToken: t.Optional(t.String()),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getTaskParams: t.Object({ taskId: t.String() }),
  cancelTaskParams: t.Object({ taskId: t.String() }),
  cancelTaskResponse202: t.Unknown(),
  cancelTaskResponse400: t.Array(t.String()),
  cancelTaskResponse401: t.Array(t.String()),
  cancelTaskResponse403: t.Array(t.String()),
  cancelTaskResponse404: t.Array(t.String()),
  getUiModificationsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    expand: t.Optional(t.String()),
  }),
  updateUiModificationParams: t.Object({ uiModificationId: t.String() }),
  updateUiModificationResponse204: t.Unknown(),
  deleteUiModificationParams: t.Object({ uiModificationId: t.String() }),
  deleteUiModificationResponse204: t.Unknown(),
  getAvatarsParams: t.Object({
    type: t.UnionEnum(['project', 'issuetype', 'priority'], { default: undefined }),
    owningObjectId: t.String(),
  }),
  storeAvatarParams: t.Object({
    type: t.UnionEnum(['project', 'issuetype', 'priority'], { default: undefined }),
    owningObjectId: t.String(),
  }),
  storeAvatarQuery: t.Object({
    x: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    y: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
  }),
  deleteAvatarParams: t.Object({
    type: t.UnionEnum(['project', 'issuetype', 'priority'], { default: undefined }),
    owningObjectId: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAvatarImageByTypeParams: t.Object({
    type: t.UnionEnum(['issuetype', 'project', 'priority'], { default: undefined }),
  }),
  getAvatarImageByTypeQuery: t.Object({
    size: t.Optional(
      t.UnionEnum(['xsmall', 'small', 'medium', 'large', 'xlarge'], { default: undefined }),
    ),
    format: t.Optional(t.UnionEnum(['png', 'svg'], { default: undefined })),
  }),
  getAvatarImageByIDParams: t.Object({
    type: t.UnionEnum(['issuetype', 'project', 'priority'], { default: undefined }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAvatarImageByIDQuery: t.Object({
    size: t.Optional(
      t.UnionEnum(['xsmall', 'small', 'medium', 'large', 'xlarge'], { default: undefined }),
    ),
    format: t.Optional(t.UnionEnum(['png', 'svg'], { default: undefined })),
  }),
  getAvatarImageByOwnerParams: t.Object({
    type: t.UnionEnum(['issuetype', 'project', 'priority'], { default: undefined }),
    entityId: t.String(),
  }),
  getAvatarImageByOwnerQuery: t.Object({
    size: t.Optional(
      t.UnionEnum(['xsmall', 'small', 'medium', 'large', 'xlarge'], { default: undefined }),
    ),
    format: t.Optional(t.UnionEnum(['png', 'svg'], { default: undefined })),
  }),
  getUserQuery: t.Object({
    accountId: t.Optional(t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' })),
    username: t.Optional(t.String()),
    key: t.Optional(t.String()),
    expand: t.Optional(t.String()),
  }),
  removeUserQuery: t.Object({
    accountId: t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' }),
    username: t.Optional(t.String()),
    key: t.Optional(t.String()),
  }),
  findBulkAssignableUsersQuery: t.Object({
    query: t.Optional(t.String({ example: 'query' })),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String({ maxLength: 128 })),
    projectKeys: t.String(),
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  findBulkAssignableUsersResponse200: t.Array(UserSchema),
  findAssignableUsersQuery: t.Object({
    query: t.Optional(t.String({ example: 'query' })),
    sessionId: t.Optional(t.String()),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String({ maxLength: 128 })),
    project: t.Optional(t.String()),
    issueKey: t.Optional(t.String()),
    issueId: t.Optional(t.String()),
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    actionDescriptorId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    recommend: t.Optional(t.Boolean({ default: false })),
    accountType: t.Optional(t.Array(t.String())),
    appType: t.Optional(t.Array(t.String())),
  }),
  findAssignableUsersResponse200: t.Array(UserSchema),
  bulkGetUsersQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    username: t.Optional(t.Array(t.String())),
    key: t.Optional(t.Array(t.String())),
    accountId: t.Array(t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' }), {
      example: '5b10ac8d82e05b22cc7d4ef5',
    }),
  }),
  bulkGetUsersMigrationQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    username: t.Optional(t.Array(t.String())),
    key: t.Optional(t.Array(t.String())),
  }),
  bulkGetUsersMigrationResponse200: t.Array(UserMigrationBeanSchema),
  getUserDefaultColumnsQuery: t.Object({
    accountId: t.Optional(t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' })),
    username: t.Optional(t.String()),
  }),
  getUserDefaultColumnsResponse200: t.Array(ColumnItemSchema),
  setUserColumnsQuery: t.Object({
    accountId: t.Optional(t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' })),
  }),
  setUserColumnsBody: t.Form(
    { columns: t.Optional(t.ArrayQuery(t.String())) },
    { additionalProperties: false },
  ),
  setUserColumnsResponse200: t.Unknown(),
  resetUserColumnsQuery: t.Object({
    accountId: t.Optional(t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' })),
    username: t.Optional(t.String()),
  }),
  getUserEmailQuery: t.Object({ accountId: t.String({ maxLength: 128 }) }),
  getUserEmailBulkQuery: t.Object({ accountId: t.Array(t.String({ maxLength: 128 })) }),
  getUserGroupsQuery: t.Object({
    accountId: t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' }),
    username: t.Optional(t.String()),
    key: t.Optional(t.String()),
  }),
  getUserGroupsResponse200: t.Array(GroupNameSchema),
  findUsersWithAllPermissionsQuery: t.Object({
    query: t.Optional(t.String({ example: 'query' })),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String({ maxLength: 128 })),
    permissions: t.String(),
    issueKey: t.Optional(t.String()),
    projectKey: t.Optional(t.String()),
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  findUsersWithAllPermissionsResponse200: t.Array(UserSchema),
  findUsersForPickerQuery: t.Object({
    query: t.String(),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    showAvatar: t.Optional(t.Boolean({ default: false })),
    exclude: t.Optional(t.Array(t.String())),
    excludeAccountIds: t.Optional(t.Array(t.String())),
    avatarSize: t.Optional(t.String()),
    excludeConnectUsers: t.Optional(t.Boolean({ default: false })),
  }),
  getUserPropertyKeysQuery: t.Object({
    accountId: t.Optional(t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' })),
    userKey: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  getUserPropertyParams: t.Object({ propertyKey: t.String() }),
  getUserPropertyQuery: t.Object({
    accountId: t.Optional(t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' })),
    userKey: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  setUserPropertyParams: t.Object({ propertyKey: t.String() }),
  setUserPropertyQuery: t.Object({
    accountId: t.Optional(t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' })),
    userKey: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  setUserPropertyBody: t.Unknown(),
  setUserPropertyResponse200: t.Unknown(),
  setUserPropertyResponse201: t.Unknown(),
  deleteUserPropertyParams: t.Object({ propertyKey: t.String() }),
  deleteUserPropertyQuery: t.Object({
    accountId: t.Optional(t.String({ maxLength: 128, example: '5b10ac8d82e05b22cc7d4ef5' })),
    userKey: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  findUsersQuery: t.Object({
    query: t.Optional(t.String({ example: 'query' })),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String({ maxLength: 128 })),
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    property: t.Optional(t.String()),
  }),
  findUsersResponse200: t.Array(UserSchema),
  findUsersByQueryQuery: t.Object({
    query: t.String(),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
  }),
  findUserKeysByQueryQuery: t.Object({
    query: t.String(),
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResult: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
  }),
  findUsersWithBrowsePermissionQuery: t.Object({
    query: t.Optional(t.String({ example: 'query' })),
    username: t.Optional(t.String()),
    accountId: t.Optional(t.String({ maxLength: 128 })),
    issueKey: t.Optional(t.String()),
    projectKey: t.Optional(t.String()),
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  findUsersWithBrowsePermissionResponse200: t.Array(UserSchema),
  getAllUsersDefaultQuery: t.Object({
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    expand: t.Optional(t.String()),
  }),
  getAllUsersDefaultResponse200: t.Array(UserSchema),
  getAllUsersQuery: t.Object({
    startAt: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    expand: t.Optional(t.String()),
  }),
  getAllUsersResponse200: t.Array(UserSchema),
  getVersionParams: t.Object({ versionId: t.String() }),
  getVersionQuery: t.Object({ expand: t.Optional(t.String()) }),
  updateVersionParams: t.Object({ versionId: t.String() }),
  deleteVersionParams: t.Object({ versionId: t.String() }),
  deleteVersionQuery: t.Object({
    moveFixIssuesTo: t.Optional(t.String()),
    moveAffectedIssuesTo: t.Optional(t.String()),
  }),
  mergeVersionsParams: t.Object({ versionId: t.String(), moveIssuesTo: t.String() }),
  mergeVersionsResponse204: t.Unknown(),
  moveVersionParams: t.Object({ versionId: t.String() }),
  getVersionRelatedIssuesParams: t.Object({ versionId: t.String() }),
  getRelatedWorkParams: t.Object({ versionId: t.String() }),
  getRelatedWorkResponse200: t.Array(VersionRelatedWorkSchema),
  updateRelatedWorkParams: t.Object({ versionId: t.String() }),
  createRelatedWorkParams: t.Object({ versionId: t.String() }),
  deleteAndReplaceVersionParams: t.Object({ versionId: t.String() }),
  deleteAndReplaceVersionResponse204: t.Unknown(),
  getVersionUnresolvedIssuesParams: t.Object({ versionId: t.String() }),
  deleteRelatedWorkParams: t.Object({ versionId: t.String(), relatedWorkId: t.String() }),
  getDynamicWebhooksForAppQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
  }),
  getFailedWebhooksQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    after: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listWorkflowHistoryQuery: t.Object({ expand: t.Optional(t.String()) }),
  getWorkflowTransitionRuleConfigurationsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 50, default: 10 }),
    ),
    types: t.Array(t.UnionEnum(['postfunction', 'condition', 'validator'], { default: '' }), {
      uniqueItems: true,
    }),
    keys: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
    workflowNames: t.Optional(
      t.Array(t.String({ maxLength: 50, default: '' }), { uniqueItems: true }),
    ),
    withTags: t.Optional(t.Array(t.String({ maxLength: 20, default: '' }), { uniqueItems: true })),
    draft: t.Optional(t.Boolean()),
    expand: t.Optional(t.String()),
  }),
  getWorkflowsPaginatedQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    workflowName: t.Optional(t.Array(t.String({ default: '' }), { uniqueItems: true })),
    expand: t.Optional(t.String()),
    queryString: t.Optional(t.String()),
    orderBy: t.Optional(
      t.UnionEnum(
        [
          'name',
          '-name',
          '+name',
          'created',
          '-created',
          '+created',
          'updated',
          '+updated',
          '-updated',
        ],
        { default: undefined },
      ),
    ),
    isActive: t.Optional(t.Boolean()),
  }),
  deleteInactiveWorkflowParams: t.Object({ workflowId: t.String() }),
  getWorkflowProjectIssueTypeUsagesParams: t.Object({
    workflowId: t.String(),
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getWorkflowProjectIssueTypeUsagesQuery: t.Object({
    nextPageToken: t.Optional(t.String()),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getProjectUsagesForWorkflowParams: t.Object({ workflowId: t.String() }),
  getProjectUsagesForWorkflowQuery: t.Object({
    nextPageToken: t.Optional(t.String()),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getWorkflowSchemeUsagesForWorkflowParams: t.Object({ workflowId: t.String() }),
  getWorkflowSchemeUsagesForWorkflowQuery: t.Object({
    nextPageToken: t.Optional(t.String()),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  workflowCapabilitiesQuery: t.Object({
    workflowId: t.Optional(t.String()),
    projectId: t.Optional(t.String()),
    issueTypeId: t.Optional(t.String()),
  }),
  searchWorkflowsQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    expand: t.Optional(t.String()),
    queryString: t.Optional(t.String()),
    orderBy: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    isActive: t.Optional(t.Boolean()),
    projectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getAllWorkflowSchemesQuery: t.Object({
    startAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getWorkflowSchemeProjectAssociationsQuery: t.Object({
    projectId: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10010 }), {
      minItems: 1,
      maxItems: 100,
      uniqueItems: true,
    }),
  }),
  assignSchemeToProjectResponse204: t.Unknown(),
  readWorkflowSchemesResponse200: t.Array(WorkflowSchemeReadResponseSchema),
  updateSchemesResponse200: t.Unknown(),
  getWorkflowSchemeParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getWorkflowSchemeQuery: t.Object({
    returnDraftIfExists: t.Optional(t.Boolean({ default: false })),
  }),
  updateWorkflowSchemeParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteWorkflowSchemeParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteWorkflowSchemeResponse204: t.Unknown(),
  createWorkflowSchemeDraftFromParentParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getDefaultWorkflowParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getDefaultWorkflowQuery: t.Object({
    returnDraftIfExists: t.Optional(t.Boolean({ default: false })),
  }),
  updateDefaultWorkflowParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteDefaultWorkflowParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteDefaultWorkflowQuery: t.Object({ updateDraftIfNeeded: t.Optional(t.Boolean()) }),
  getWorkflowSchemeDraftParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateWorkflowSchemeDraftParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteWorkflowSchemeDraftParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getDraftDefaultWorkflowParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateDraftDefaultWorkflowParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteDraftDefaultWorkflowParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getWorkflowSchemeDraftIssueTypeParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    issueType: t.String(),
  }),
  setWorkflowSchemeDraftIssueTypeParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    issueType: t.String(),
  }),
  deleteWorkflowSchemeDraftIssueTypeParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    issueType: t.String(),
  }),
  publishDraftWorkflowSchemeParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  publishDraftWorkflowSchemeQuery: t.Object({
    validateOnly: t.Optional(t.Boolean({ default: false })),
  }),
  getDraftWorkflowParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getDraftWorkflowQuery: t.Object({ workflowName: t.Optional(t.String()) }),
  updateDraftWorkflowMappingParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateDraftWorkflowMappingQuery: t.Object({ workflowName: t.String() }),
  deleteDraftWorkflowMappingParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteDraftWorkflowMappingQuery: t.Object({ workflowName: t.String() }),
  getWorkflowSchemeIssueTypeParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    issueType: t.String(),
  }),
  getWorkflowSchemeIssueTypeQuery: t.Object({
    returnDraftIfExists: t.Optional(t.Boolean({ default: false })),
  }),
  setWorkflowSchemeIssueTypeParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    issueType: t.String(),
  }),
  deleteWorkflowSchemeIssueTypeParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    issueType: t.String(),
  }),
  deleteWorkflowSchemeIssueTypeQuery: t.Object({
    updateDraftIfNeeded: t.Optional(t.Boolean({ default: false })),
  }),
  getWorkflowParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getWorkflowQuery: t.Object({
    workflowName: t.Optional(t.String()),
    returnDraftIfExists: t.Optional(t.Boolean({ default: false })),
  }),
  updateWorkflowMappingParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateWorkflowMappingQuery: t.Object({ workflowName: t.String() }),
  deleteWorkflowMappingParams: t.Object({
    workflowSchemeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteWorkflowMappingQuery: t.Object({
    workflowName: t.String(),
    updateDraftIfNeeded: t.Optional(t.Boolean({ default: false })),
  }),
  getProjectUsagesForWorkflowSchemeParams: t.Object({ workflowSchemeId: t.String() }),
  getProjectUsagesForWorkflowSchemeQuery: t.Object({
    nextPageToken: t.Optional(t.String()),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getIdsOfWorklogsDeletedSinceQuery: t.Object({
    since: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
  getWorklogsForIdsQuery: t.Object({ expand: t.Optional(t.String({ default: '' })) }),
  getWorklogsForIdsResponse200: t.Array(WorklogSchema),
  getIdsOfWorklogsModifiedSinceQuery: t.Object({
    since: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    expand: t.Optional(t.String({ default: '' })),
  }),
  AddonPropertiesResourceGetAddonPropertiesGetParams: t.Object({ addonKey: t.String() }),
  AddonPropertiesResourceGetAddonPropertyGetParams: t.Object({
    addonKey: t.String(),
    propertyKey: t.String(),
  }),
  AddonPropertiesResourcePutAddonPropertyPutParams: t.Object({
    addonKey: t.String(),
    propertyKey: t.String(),
  }),
  AddonPropertiesResourcePutAddonPropertyPutBody: t.Unknown(),
  AddonPropertiesResourceDeleteAddonPropertyDeleteParams: t.Object({
    addonKey: t.String(),
    propertyKey: t.String(),
  }),
  DynamicModulesResourceRemoveModulesDeleteQuery: t.Object({
    moduleKey: t.Optional(t.Array(t.String())),
  }),
  AppIssueFieldValueUpdateResourceUpdateIssueFieldsPutHeaders: t.Object({
    'atlassian-transfer-id': t.String({ format: 'uuid' }),
  }),
  AppIssueFieldValueUpdateResourceUpdateIssueFieldsPutResponse200: t.Unknown(),
  MigrationResourceUpdateEntityPropertiesValuePutParams: t.Object({
    entityType: t.UnionEnum(
      [
        'IssueProperty',
        'CommentProperty',
        'DashboardItemProperty',
        'IssueTypeProperty',
        'ProjectProperty',
        'UserProperty',
        'WorklogProperty',
        'BoardProperty',
        'SprintProperty',
      ],
      { default: undefined },
    ),
  }),
  MigrationResourceUpdateEntityPropertiesValuePutHeaders: t.Object({
    'atlassian-transfer-id': t.String({ format: 'uuid' }),
  }),
  MigrationResourceUpdateEntityPropertiesValuePutBody: t.Array(EntityPropertyDetailsSchema, {
    minItems: 1,
    maxItems: 50,
  }),
  MigrationResourceWorkflowRuleSearchPostHeaders: t.Object({
    'atlassian-transfer-id': t.String({ format: 'uuid' }),
  }),
  ConnectToForgeMigrationFetchTaskResourceFetchMigrationTaskGetParams: t.Object({
    connectKey: t.String(),
    jiraIssueFieldsKey: t.String(),
  }),
  ConnectToForgeMigrationTaskSubmissionResourceSubmitTaskPostParams: t.Object({
    connectKey: t.String(),
    jiraIssueFieldsKey: t.String(),
  }),
  ConnectToForgeMigrationTaskSubmissionResourceSubmitTaskPostQuery: t.Object({
    retriggerCompletedMigration: t.Optional(t.Boolean({ default: false })),
  }),
  ServiceRegistryResourceServicesGetQuery: t.Object({
    serviceIds: t.Array(t.String(), { minItems: 1, maxItems: 20 }),
  }),
  ServiceRegistryResourceServicesGetResponse200: t.Array(ServiceRegistrySchema),
  getForgeAppPropertyKeysResponse200: t.Object({
    keys: t.Optional(
      t.Array(t.Object({ key: t.Optional(t.String()), self: t.Optional(t.String()) })),
    ),
  }),
  getForgeAppPropertyParams: t.Object({ propertyKey: t.String() }),
  getForgeAppPropertyResponse200: t.Object({
    key: t.Optional(t.String()),
    value: t.Optional(t.Unknown()),
  }),
  putForgeAppPropertyParams: t.Object({ propertyKey: t.String() }),
  putForgeAppPropertyBody: t.Unknown(),
  deleteForgeAppPropertyParams: t.Object({ propertyKey: t.String() }),
} as const

export type RestModel = { [k in keyof typeof RestModel]: UnwrapSchema<(typeof RestModel)[k]> }
