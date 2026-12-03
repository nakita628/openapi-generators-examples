import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ActorInputBeanSchema,
  ActorsMapSchema,
  AddAtlassianTeamRequestSchema,
  AddFieldBeanSchema,
  AddGroupBeanSchema,
  AddIssueTypesToContextSchema,
  AddNotificationsDetailsSchema,
  AddSecuritySchemeLevelsRequestBeanSchema,
  AnnouncementBannerConfigurationUpdateSchema,
  ArchiveIssueAsyncRequestSchema,
  ArchivedIssuesFilterRequestSchema,
  AssociateFieldConfigurationsWithIssueTypesRequestSchema,
  AssociateSecuritySchemeWithProjectDetailsSchema,
  AvatarSchema,
  BulkChangelogRequestBeanSchema,
  BulkCustomFieldOptionCreateRequestSchema,
  BulkCustomFieldOptionUpdateRequestSchema,
  BulkEditShareableEntityRequestSchema,
  BulkFetchIssueRequestBeanSchema,
  BulkIssuePropertyUpdateRequestSchema,
  BulkPermissionsRequestBeanSchema,
  BulkProjectPolicyRequestSchema,
  BulkRedactionRequestSchema,
  BulkStartAgentSessionsBatchRequestSchema,
  BulkStartUniformAgentSessionsRequestSchema,
  BulkWorklogKeyRequestBeanSchema,
  ChangeFilterOwnerSchema,
  ColumnRequestBodySchema,
  CommentSchema,
  ConfigurationsListParametersSchema,
  ConnectCustomFieldValuesSchema,
  ConnectModulesSchema,
  ContainerForWebhookIDsSchema,
  CreateCustomFieldContextSchema,
  CreateFieldAssociationSchemeRequestSchema,
  CreateIssueSecuritySchemeDetailsSchema,
  CreateNotificationSchemeDetailsSchema,
  CreatePlanOnlyTeamRequestSchema,
  CreatePlanRequestSchema,
  CreatePriorityDetailsSchema,
  CreatePrioritySchemeDetailsSchema,
  CreateProjectDetailsSchema,
  CreateResolutionDetailsSchema,
  CreateUiModificationDetailsSchema,
  CreateUpdateRoleRequestBeanSchema,
  CustomFieldConfigurationsSchema,
  CustomFieldContextDefaultValueUpdateSchema,
  CustomFieldContextDefaultValuesUpdateSchema,
  CustomFieldContextUpdateDetailsSchema,
  CustomFieldDefinitionJsonBeanSchema,
  CustomFieldValueUpdateDetailsSchema,
  DashboardDetailsSchema,
  DashboardGadgetSettingsSchema,
  DashboardGadgetUpdateRequestSchema,
  DefaultShareScopeSchema,
  DefaultWorkflowSchema,
  DeleteAndReplaceVersionBeanSchema,
  DuplicatePlanRequestSchema,
  EditTemplateRequestSchema,
  EntityPropertyDetailsSchema,
  FieldAssociationsRequestSchema,
  FieldConfigurationDetailsSchema,
  FieldConfigurationItemsDetailsSchema,
  FieldConfigurationSchemeProjectAssociationSchema,
  FieldSchemeToProjectsRequestSchema,
  FilterSchema,
  ForgePanelProjectPinRequestSchema,
  ForgePanelProjectPinStatusRequestSchema,
  IdBeanSchema,
  IssueArchivalSyncRequestSchema,
  IssueBulkDeletePayloadSchema,
  IssueBulkEditPayloadSchema,
  IssueBulkMovePayloadSchema,
  IssueBulkTransitionPayloadSchema,
  IssueBulkWatchOrUnwatchPayloadSchema,
  IssueChangelogIdsSchema,
  IssueCommentListRequestBeanSchema,
  IssueEntityPropertiesSchema,
  IssueFieldOptionSchema,
  IssueFieldOptionCreateBeanSchema,
  IssueFilterForBulkPropertyDeleteSchema,
  IssueLinkTypeSchema,
  IssueListSchema,
  IssueTypeCreateBeanSchema,
  IssueTypeIdsSchema,
  IssueTypeIdsToRemoveSchema,
  IssueTypeSchemeDetailsSchema,
  IssueTypeSchemeProjectAssociationSchema,
  IssueTypeSchemeUpdateDetailsSchema,
  IssueTypeScreenSchemeDetailsSchema,
  IssueTypeScreenSchemeMappingDetailsSchema,
  IssueTypeScreenSchemeProjectAssociationSchema,
  IssueTypeScreenSchemeUpdateDetailsSchema,
  IssueTypeUpdateBeanSchema,
  IssueTypeWorkflowMappingSchema,
  IssueTypesWorkflowMappingSchema,
  IssueUpdateDetailsSchema,
  IssuesAndJQLQueriesSchema,
  IssuesUpdateBeanSchema,
  JQLCountRequestBeanSchema,
  JQLPersonalDataMigrationRequestSchema,
  JiraExpressionEvalRequestBeanSchema,
  JiraExpressionEvaluateRequestBeanSchema,
  JiraExpressionForAnalysisSchema,
  JqlFunctionPrecomputationGetByIdRequestSchema,
  JqlFunctionPrecomputationUpdateRequestBeanSchema,
  JqlQueriesToParseSchema,
  JqlQueriesToSanitizeSchema,
  LinkIssueRequestJsonBeanSchema,
  LocaleSchema,
  MoveFieldBeanSchema,
  MultiIssueEntityPropertiesSchema,
  MultipleCustomFieldValuesUpdateDetailsSchema,
  NewUserDetailsSchema,
  NotificationSchema,
  OrderOfCustomFieldOptionsSchema,
  OrderOfIssueTypesSchema,
  ParameterRemovalDetailsSchema,
  PermissionGrantSchema,
  PermissionSchemeSchema,
  PermissionsKeysBeanSchema,
  ProjectCategorySchema,
  ProjectComponentSchema,
  ProjectCustomTemplateCreateRequestDTOSchema,
  ProjectEmailAddressSchema,
  ProjectFeatureStateSchema,
  ProjectIdsSchema,
  ProjectIssueTypeMappingsSchema,
  ProjectRoleActorsUpdateBeanSchema,
  PublishDraftWorkflowSchemeSchema,
  RemoteIssueLinkRequestSchema,
  RemoveFieldAssociationsRequestItemSchema,
  ReorderIssuePrioritiesSchema,
  ReorderIssueResolutionsRequestSchema,
  SaveTemplateRequestSchema,
  ScreenDetailsSchema,
  ScreenSchemeDetailsSchema,
  ScreenableTabSchema,
  SearchAndReconcileRequestBeanSchema,
  SearchAutoCompleteFilterSchema,
  SearchRequestBeanSchema,
  SecuritySchemeMembersRequestSchema,
  SetDefaultLevelsRequestSchema,
  SetDefaultPriorityRequestSchema,
  SetDefaultResolutionRequestSchema,
  SetProjectPoliciesRequestSchema,
  SharePermissionInputBeanSchema,
  SimpleApplicationPropertyBeanSchema,
  StatusCreateRequestSchema,
  StatusUpdateRequestSchema,
  StringListSchema,
  SuggestedMappingsRequestBeanSchema,
  TimeTrackingConfigurationSchema,
  TimeTrackingProviderSchema,
  UpdateCustomFieldDetailsSchema,
  UpdateDefaultProjectClassificationBeanSchema,
  UpdateDefaultScreenSchemeSchema,
  UpdateFieldAssociationSchemeRequestSchema,
  UpdateFieldAssociationsRequestItemSchema,
  UpdateFieldConfigurationSchemeDetailsSchema,
  UpdateFieldSchemeParametersRequestSchema,
  UpdateIssueSecurityLevelDetailsSchema,
  UpdateIssueSecuritySchemeRequestBeanSchema,
  UpdateNotificationSchemeDetailsSchema,
  UpdatePriorityDetailsSchema,
  UpdatePrioritySchemeRequestBeanSchema,
  UpdateProjectDetailsSchema,
  UpdateResolutionDetailsSchema,
  UpdateScreenDetailsSchema,
  UpdateScreenSchemeDetailsSchema,
  UpdateUiModificationDetailsSchema,
  UpdateUserToGroupBeanSchema,
  UserSchema,
  ValidatePolicyRequestSchema,
  VersionSchema,
  VersionMoveBeanSchema,
  VersionRelatedWorkSchema,
  WebhookRegistrationDetailsSchema,
  WorkflowCopyRequestSchema,
  WorkflowCreateRequestSchema,
  WorkflowCreateValidateRequestSchema,
  WorkflowHistoryListRequestSchema,
  WorkflowHistoryReadRequestSchema,
  WorkflowPreviewRequestSchema,
  WorkflowReadRequestSchema,
  WorkflowRulesSearchSchema,
  WorkflowSchemeSchema,
  WorkflowSchemeProjectAssociationSchema,
  WorkflowSchemeProjectSwitchBeanSchema,
  WorkflowSchemeReadRequestSchema,
  WorkflowSchemeUpdateRequestSchema,
  WorkflowSchemeUpdateRequiredMappingsRequestSchema,
  WorkflowTransitionRulesUpdateSchema,
  WorkflowUpdateRequestSchema,
  WorkflowUpdateValidateRequestBeanSchema,
  WorkflowsWithTransitionRulesDetailsSchema,
  WorklogSchema,
  WorklogIdsRequestBeanSchema,
  WorklogsMoveRequestBeanSchema,
} from '../components'

export const restHandler = new Hono()
  .post(
    '/rest/api/3/agents/bulk/invoke/batch',
    sValidator('json', BulkStartAgentSessionsBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/agents/bulk/invoke/uniform',
    sValidator('json', BulkStartUniformAgentSessionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/announcementBanner', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/announcementBanner',
    sValidator('json', AnnouncementBannerConfigurationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/app/field/context/configuration/list',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        fieldContextId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        issueId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        projectKeyOrId: z.string().exactOptional(),
        issueTypeId: z.string().exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('json', ConfigurationsListParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/app/field/value',
    sValidator(
      'query',
      z.object({
        generateChangelog: z.stringbool().default(true).exactOptional(),
        generateAppEvents: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('json', MultipleCustomFieldValuesUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration',
    sValidator('param', z.object({ fieldIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        fieldContextId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        issueId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        projectKeyOrId: z.string().exactOptional(),
        issueTypeId: z.string().exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration',
    sValidator('param', z.object({ fieldIdOrKey: z.string() })),
    sValidator('json', CustomFieldConfigurationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/app/field/:fieldIdOrKey/value',
    sValidator('param', z.object({ fieldIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        generateChangelog: z.stringbool().default(true).exactOptional(),
        generateAppEvents: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('json', CustomFieldValueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/application-properties',
    sValidator(
      'query',
      z.object({
        key: z.string().exactOptional(),
        permissionLevel: z.string().exactOptional(),
        keyFilter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/application-properties/advanced-settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/application-properties/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SimpleApplicationPropertyBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/applicationrole', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/applicationrole/:key',
    sValidator('param', z.object({ key: z.string().meta({ examples: ['jira-software'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/content/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ redirect: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/attachment/meta', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/attachment/thumbnail/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        redirect: z.stringbool().default(true).exactOptional(),
        fallbackToDefault: z.stringbool().default(true).exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/attachment/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/attachment/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/:id/expand/human',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/:id/expand/raw',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/auditing/record',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1000)
          .exactOptional(),
        filter: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/avatar/:type/system',
    sValidator(
      'param',
      z.object({
        type: z.enum(['issuetype', 'project', 'user', 'priority']).meta({ examples: ['project'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/bulk/issues/delete',
    sValidator('json', IssueBulkDeletePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/bulk/issues/fields',
    sValidator(
      'query',
      z.object({
        issueIdsOrKeys: z.string(),
        searchText: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        startingAfter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/bulk/issues/fields', sValidator('json', IssueBulkEditPayloadSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/bulk/issues/move', sValidator('json', IssueBulkMovePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/bulk/issues/transition',
    sValidator(
      'query',
      z.object({
        issueIdsOrKeys: z.string(),
        endingBefore: z.string().exactOptional(),
        startingAfter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/bulk/issues/transition',
    sValidator('json', IssueBulkTransitionPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/bulk/issues/unwatch',
    sValidator('json', IssueBulkWatchOrUnwatchPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/bulk/issues/watch',
    sValidator('json', IssueBulkWatchOrUnwatchPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/bulk/queue/:taskId',
    sValidator('param', z.object({ taskId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/changelog/bulkfetch',
    sValidator('json', BulkChangelogRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/classification-levels',
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum(['PUBLISHED', 'ARCHIVED', 'DRAFT'])
                  .meta({ description: 'The status of the project classification.' }),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        orderBy: z.enum(['rank', '-rank', '+rank']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/comment/list',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('json', IssueCommentListRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/comment/:commentId/properties',
    sValidator('param', z.object({ commentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    sValidator('param', z.object({ commentId: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    sValidator('param', z.object({ commentId: z.string(), propertyKey: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    sValidator('param', z.object({ commentId: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/component',
    sValidator(
      'query',
      z.object({
        projectIdsOrKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        orderBy: z
          .enum(['description', '-description', '+description', 'name', '-name', '+name'])
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/component', sValidator('json', ProjectComponentSchema), (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/component/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/component/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ProjectComponentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/component/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ moveIssuesTo: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/component/:id/relatedIssueCounts',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes',
    sValidator(
      'query',
      z.object({
        projectId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(100),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/config/fieldschemes',
    sValidator('json', CreateFieldAssociationSchemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/fields',
    sValidator('json', z.record(z.string(), z.array(UpdateFieldAssociationsRequestItemSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/config/fieldschemes/fields',
    sValidator('json', z.record(z.string(), RemoveFieldAssociationsRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/fields/parameters',
    sValidator('json', z.record(z.string(), z.array(UpdateFieldSchemeParametersRequestSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/config/fieldschemes/fields/parameters',
    sValidator('json', z.record(z.string(), z.array(ParameterRemovalDetailsSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/projects',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(100),
          )
          .default(50)
          .exactOptional(),
        projectId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.coerce.bigint().pipe(z.int64())),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/projects',
    sValidator('json', z.record(z.string(), FieldSchemeToProjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdateFieldAssociationSchemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/config/fieldschemes/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/config/fieldschemes/:id/clone',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateFieldAssociationSchemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/fields',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(100),
          )
          .default(50)
          .exactOptional(),
        fieldId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/fields/:fieldId/parameters',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), fieldId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/projects',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(100),
          )
          .default(50)
          .exactOptional(),
        projectId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'Filters results to projects whose name, key or id contains the query, ignoring case.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/configuration', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/configuration/timetracking', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/configuration/timetracking',
    sValidator('json', TimeTrackingProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/configuration/timetracking/list', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/configuration/timetracking/options', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/configuration/timetracking/options',
    sValidator('json', TimeTrackingConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/customFieldOption/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard',
    sValidator(
      'query',
      z.object({
        filter: z.enum(['my', 'favourite']).exactOptional(),
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/dashboard',
    sValidator(
      'query',
      z.object({ extendAdminPermissions: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', DashboardDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/bulk/edit',
    sValidator('json', BulkEditShareableEntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/dashboard/gadgets', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/dashboard/search',
    sValidator(
      'query',
      z.object({
        dashboardName: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        owner: z.string().exactOptional(),
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        projectId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .default('name')
          .exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        status: z.enum(['active', 'archived', 'deleted']).default('active').exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/gadget',
    sValidator('param', z.object({ dashboardId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        moduleKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        uri: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        gadgetId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/dashboard/:dashboardId/gadget',
    sValidator('param', z.object({ dashboardId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DashboardGadgetSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId',
    sValidator(
      'param',
      z.object({
        dashboardId: z.coerce.bigint().pipe(z.int64()),
        gadgetId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', DashboardGadgetUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId',
    sValidator(
      'param',
      z.object({
        dashboardId: z.coerce.bigint().pipe(z.int64()),
        gadgetId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties',
    sValidator('param', z.object({ dashboardId: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    sValidator(
      'param',
      z.object({ dashboardId: z.string(), itemId: z.string(), propertyKey: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    sValidator(
      'param',
      z.object({ dashboardId: z.string(), itemId: z.string(), propertyKey: z.string() }),
    ),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    sValidator(
      'param',
      z.object({ dashboardId: z.string(), itemId: z.string(), propertyKey: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/dashboard/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/dashboard/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ extendAdminPermissions: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', DashboardDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rest/api/3/dashboard/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/dashboard/:id/copy',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ extendAdminPermissions: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', DashboardDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/data-policy', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/data-policy/project',
    sValidator(
      'query',
      z.object({
        ids: z
          .string()
          .meta({
            description:
              'A list of up to 50 project identifiers. This parameter accepts a comma-separated list.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/events', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/expression/analyse',
    sValidator(
      'query',
      z.object({
        check: z.enum(['syntax', 'type', 'complexity']).default('syntax').exactOptional(),
      }),
    ),
    sValidator('json', JiraExpressionForAnalysisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/expression/eval',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('json', JiraExpressionEvalRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/expression/evaluate',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('json', JiraExpressionEvaluateRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/field', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/field', sValidator('json', CustomFieldDefinitionJsonBeanSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/field/association',
    sValidator('json', FieldAssociationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/association',
    sValidator('json', FieldAssociationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/search',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['custom', 'system'])),
          )
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .exactOptional(),
        expand: z.string().exactOptional(),
        projectIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/search/trashed',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        expand: z
          .enum([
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
          ])
          .exactOptional(),
        orderBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator('json', UpdateCustomFieldDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/association/project',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator(
      'query',
      z.object({
        isAnyIssueType: z.stringbool().exactOptional(),
        isGlobalContext: z.stringbool().exactOptional(),
        contextId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator('json', CreateCustomFieldContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/defaultValue',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator(
      'query',
      z.object({
        contextId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/defaultValue',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator('json', CustomFieldContextDefaultValueUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/defaultValues',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator(
      'query',
      z.object({
        contextId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        issueTypeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/defaultValues',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator('json', CustomFieldContextDefaultValuesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/issuetypemapping',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator(
      'query',
      z.object({
        contextId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/mapping',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    sValidator('json', ProjectIssueTypeMappingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/projectmapping',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator(
      'query',
      z.object({
        contextId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId',
    sValidator(
      'param',
      z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', CustomFieldContextUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId',
    sValidator(
      'param',
      z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype',
    sValidator(
      'param',
      z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', AddIssueTypesToContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype/remove',
    sValidator(
      'param',
      z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', IssueTypeIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    sValidator(
      'param',
      z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        optionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        query: z.string().exactOptional(),
        onlyOptions: z.stringbool().default(false).exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    sValidator(
      'param',
      z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', BulkCustomFieldOptionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    sValidator(
      'param',
      z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', BulkCustomFieldOptionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/option/move',
    sValidator(
      'param',
      z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', OrderOfCustomFieldOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId',
    sValidator(
      'param',
      z.object({
        fieldId: z.string(),
        contextId: z.coerce.bigint().pipe(z.int64()),
        optionId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId/issue',
    sValidator(
      'param',
      z.object({
        fieldId: z.string(),
        optionId: z.coerce.bigint().pipe(z.int64()),
        contextId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'query',
      z.object({
        replaceWith: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        jql: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/project',
    sValidator(
      'param',
      z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', ProjectIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/project/remove',
    sValidator(
      'param',
      z.object({ fieldId: z.string(), contextId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', ProjectIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/contexts',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/screens',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option',
    sValidator('param', z.object({ fieldKey: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldKey/option',
    sValidator('param', z.object({ fieldKey: z.string() })),
    sValidator('json', IssueFieldOptionCreateBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/suggestions/edit',
    sValidator('param', z.object({ fieldKey: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        projectId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/suggestions/search',
    sValidator('param', z.object({ fieldKey: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        projectId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    sValidator(
      'param',
      z.object({ fieldKey: z.string(), optionId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    sValidator(
      'param',
      z.object({ fieldKey: z.string(), optionId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', IssueFieldOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    sValidator(
      'param',
      z.object({ fieldKey: z.string(), optionId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldKey/option/:optionId/issue',
    sValidator(
      'param',
      z.object({ fieldKey: z.string(), optionId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        replaceWith: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        jql: z.string().exactOptional(),
        overrideScreenSecurity: z.stringbool().default(false).exactOptional(),
        overrideEditableFlag: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rest/api/3/field/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/field/:id/restore',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/field/:id/trash', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/fieldconfiguration',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        isDefault: z.stringbool().default(false).exactOptional(),
        query: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/fieldconfiguration',
    sValidator('json', FieldConfigurationDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfiguration/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', FieldConfigurationDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/fieldconfiguration/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfiguration/:id/fields',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfiguration/:id/fields',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', FieldConfigurationItemsDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/fieldconfigurationscheme',
    sValidator('json', UpdateFieldConfigurationSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme/mapping',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        fieldConfigurationSchemeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ examples: [10020] }),
              )
              .min(1)
              .max(50)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme/project',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        projectId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.coerce.bigint().pipe(z.int64()))
            .refine((val) => new Set(val).size === val.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/project',
    sValidator('json', FieldConfigurationSchemeProjectAssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdateFieldConfigurationSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/fieldconfigurationscheme/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/:id/mapping',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AssociateFieldConfigurationsWithIssueTypesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/fieldconfigurationscheme/:id/mapping/delete',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', IssueTypeIdsToRemoveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/filter',
    sValidator(
      'query',
      z.object({
        expand: z.string().exactOptional(),
        overrideSharePermissions: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/filter/defaultShareScope', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/filter/defaultShareScope',
    sValidator('json', DefaultShareScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/favourite',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/my',
    sValidator(
      'query',
      z.object({
        expand: z.string().exactOptional(),
        includeFavourites: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/search',
    sValidator(
      'query',
      z.object({
        filterName: z.string().exactOptional(),
        accountId: z.string().min(0).max(128).exactOptional(),
        owner: z.string().exactOptional(),
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        projectId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .default('name')
          .exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        expand: z.string().exactOptional(),
        overrideSharePermissions: z.stringbool().default(false).exactOptional(),
        isSubstringMatch: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        expand: z.string().exactOptional(),
        overrideSharePermissions: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        expand: z.string().exactOptional(),
        overrideSharePermissions: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/columns',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/columns',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ColumnRequestBodySchema),
    sValidator(
      'form',
      z.strictObject({
        columns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/columns',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/favourite',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/favourite',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/owner',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ChangeFilterOwnerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/permission',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/filter/:id/permission',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SharePermissionInputBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/permission/:permissionId',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        permissionId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/permission/:permissionId',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        permissionId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/forge/panel/action/bulk/async',
    sValidator('json', ForgePanelProjectPinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/forge/panel/action/bulk/status',
    sValidator('json', ForgePanelProjectPinStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group',
    sValidator(
      'query',
      z.object({
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/group', sValidator('json', AddGroupBeanSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/group',
    sValidator(
      'query',
      z.object({
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        swapGroup: z.string().exactOptional(),
        swapGroupId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group/bulk',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .string()
                  .default('')
                  .meta({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] }),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] })
          .exactOptional(),
        groupName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        accessType: z.string().exactOptional(),
        applicationKey: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group/member',
    sValidator(
      'query',
      z.object({
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        includeInactiveUsers: z.stringbool().default(false).exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/group/user',
    sValidator(
      'query',
      z.object({ groupname: z.string().exactOptional(), groupId: z.string().exactOptional() }),
    ),
    sValidator('json', UpdateUserToGroupBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/group/user',
    sValidator(
      'query',
      z.object({
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/groups/picker',
    sValidator(
      'query',
      z.object({
        accountId: z.string().exactOptional(),
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        excludeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        caseInsensitive: z.stringbool().default(false).exactOptional(),
        userName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/groupuserpicker',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        showAvatar: z.stringbool().default(false).exactOptional(),
        fieldId: z.string().exactOptional(),
        projectId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        issueTypeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        avatarSize: z
          .enum([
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
          ])
          .default('xsmall')
          .exactOptional(),
        caseInsensitive: z.stringbool().default(false).exactOptional(),
        excludeConnectAddons: z.stringbool().default(false).exactOptional(),
        includeAiAgents: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/instance/license', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/invalid-jqls-access-log',
    sValidator(
      'query',
      z.object({
        userAccountId: z.string().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue',
    sValidator(
      'query',
      z.object({
        updateHistory: z.stringbool().default(false).exactOptional(),
        preferFieldAssociatedErrors: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', IssueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/issue/archive', sValidator('json', IssueArchivalSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issue/archive', sValidator('json', ArchiveIssueAsyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issue/bulk', sValidator('json', IssuesUpdateBeanSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/issue/bulkfetch',
    sValidator('json', BulkFetchIssueRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/createmeta',
    sValidator(
      'query',
      z.object({
        projectIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        projectKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        issuetypeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        issuetypeNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(200),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes/:issueTypeId',
    sValidator('param', z.object({ projectIdOrKey: z.string(), issueTypeId: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(200),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/limit/adf/report',
    sValidator(
      'query',
      z.object({
        isReturningKeys: z.stringbool().default(false).exactOptional(),
        fieldType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/limit/report',
    sValidator(
      'query',
      z.object({ isReturningKeys: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/picker',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        currentJQL: z.string().exactOptional(),
        currentIssueKey: z.string().exactOptional(),
        currentProjectId: z.string().exactOptional(),
        showSubTasks: z.stringbool().exactOptional(),
        showSubTaskParent: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/issue/properties', sValidator('json', IssueEntityPropertiesSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/issue/properties/multi',
    sValidator('json', MultiIssueEntityPropertiesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/properties/:propertyKey',
    sValidator('param', z.object({ propertyKey: z.string() })),
    sValidator('json', BulkIssuePropertyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/properties/:propertyKey',
    sValidator('param', z.object({ propertyKey: z.string() })),
    sValidator('json', IssueFilterForBulkPropertyDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/issue/unarchive', sValidator('json', IssueArchivalSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issue/watching', sValidator('json', IssueListSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issue/:issueIdOrKey',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('*all')),
          )
          .exactOptional(),
        fieldsByKeys: z.stringbool().default(false).exactOptional(),
        expand: z.string().exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('null')),
          )
          .exactOptional(),
        updateHistory: z.stringbool().default(false).exactOptional(),
        failFast: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        notifyUsers: z.stringbool().default(true).exactOptional(),
        overrideScreenSecurity: z.stringbool().default(false).exactOptional(),
        overrideEditableFlag: z.stringbool().default(false).exactOptional(),
        returnIssue: z.stringbool().default(false).exactOptional(),
        expand: z.string().default('').exactOptional(),
      }),
    ),
    sValidator('json', IssueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({ deleteSubtasks: z.enum(['true', 'false']).default('false').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/assignee',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/attachments',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.strictObject({
            bytes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            contentType: z.string().exactOptional(),
            empty: z.stringbool().exactOptional(),
            inputStream: z.object({}).exactOptional(),
            name: z.string().exactOptional(),
            originalFilename: z.string().exactOptional(),
            resource: z
              .strictObject({
                contentAsByteArray: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                description: z.string().exactOptional(),
                file: z.file().exactOptional(),
                filename: z.string().exactOptional(),
                inputStream: z.object({}).exactOptional(),
                open: z.stringbool().exactOptional(),
                readable: z.stringbool().exactOptional(),
                uri: z.url().exactOptional(),
                url: z.url().exactOptional(),
              })
              .exactOptional(),
            size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/changelog',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/changelog/list',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('json', IssueChangelogIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/comment',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        orderBy: z.enum(['created', '-created', '+created']).exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/comment',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    sValidator('param', z.object({ issueIdOrKey: z.string(), id: z.string() })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    sValidator('param', z.object({ issueIdOrKey: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        notifyUsers: z.stringbool().default(true).exactOptional(),
        overrideEditableFlag: z.stringbool().default(false).exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    sValidator('param', z.object({ issueIdOrKey: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/editmeta',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        overrideScreenSecurity: z.stringbool().default(false).exactOptional(),
        overrideEditableFlag: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/notify',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/properties',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    sValidator('param', z.object({ issueIdOrKey: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    sValidator('param', z.object({ issueIdOrKey: z.string(), propertyKey: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    sValidator('param', z.object({ issueIdOrKey: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    sValidator('param', z.object({ issueIdOrKey: z.string().meta({ examples: ['10000'] }) })),
    sValidator('query', z.object({ globalId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('json', RemoteIssueLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    sValidator('param', z.object({ issueIdOrKey: z.string().meta({ examples: ['10000'] }) })),
    sValidator(
      'query',
      z.object({
        globalId: z.string().meta({ examples: ['system=http://www.mycompany.com/support&id=1'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    sValidator('param', z.object({ issueIdOrKey: z.string(), linkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    sValidator(
      'param',
      z.object({
        issueIdOrKey: z.string().meta({ examples: ['10000'] }),
        linkId: z.string().meta({ examples: ['10000'] }),
      }),
    ),
    sValidator('json', RemoteIssueLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    sValidator(
      'param',
      z.object({
        issueIdOrKey: z.string().meta({ examples: ['10000'] }),
        linkId: z.string().meta({ examples: ['10000'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/transitions',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z.string().exactOptional(),
        transitionId: z.string().exactOptional(),
        skipRemoteOnlyCondition: z.stringbool().default(false).exactOptional(),
        includeUnavailableTransitions: z.stringbool().default(false).exactOptional(),
        sortByOpsBarAndStatus: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/transitions',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({ preferFieldAssociatedErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', IssueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        username: z.string().exactOptional(),
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5000)
          .exactOptional(),
        startedAfter: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        startedBefore: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        expand: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        notifyUsers: z.stringbool().default(true).exactOptional(),
        adjustEstimate: z.enum(['new', 'leave', 'manual', 'auto']).default('auto').exactOptional(),
        newEstimate: z.string().exactOptional(),
        reduceBy: z.string().exactOptional(),
        expand: z.string().default('').exactOptional(),
        overrideEditableFlag: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', WorklogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        adjustEstimate: z.enum(['leave', 'auto']).default('auto').exactOptional(),
        overrideEditableFlag: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', WorklogIdsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/worklog/move',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        adjustEstimate: z.enum(['leave', 'auto']).default('auto').exactOptional(),
        overrideEditableFlag: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', WorklogsMoveRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    sValidator('param', z.object({ issueIdOrKey: z.string(), id: z.string() })),
    sValidator('query', z.object({ expand: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    sValidator('param', z.object({ issueIdOrKey: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        notifyUsers: z.stringbool().default(true).exactOptional(),
        adjustEstimate: z.enum(['new', 'leave', 'manual', 'auto']).default('auto').exactOptional(),
        newEstimate: z.string().exactOptional(),
        expand: z.string().default('').exactOptional(),
        overrideEditableFlag: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', WorklogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    sValidator('param', z.object({ issueIdOrKey: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        notifyUsers: z.stringbool().default(true).exactOptional(),
        adjustEstimate: z.enum(['new', 'leave', 'manual', 'auto']).default('auto').exactOptional(),
        newEstimate: z.string().exactOptional(),
        increaseBy: z.string().exactOptional(),
        overrideEditableFlag: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties',
    sValidator('param', z.object({ issueIdOrKey: z.string(), worklogId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    sValidator(
      'param',
      z.object({ issueIdOrKey: z.string(), worklogId: z.string(), propertyKey: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    sValidator(
      'param',
      z.object({ issueIdOrKey: z.string(), worklogId: z.string(), propertyKey: z.string() }),
    ),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    sValidator(
      'param',
      z.object({ issueIdOrKey: z.string(), worklogId: z.string(), propertyKey: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/issueLink', sValidator('json', LinkIssueRequestJsonBeanSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issueLink/:linkId',
    sValidator('param', z.object({ linkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issueLink/:linkId',
    sValidator('param', z.object({ linkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issueLinkType', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issueLinkType', sValidator('json', IssueLinkTypeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    sValidator('param', z.object({ issueLinkTypeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    sValidator('param', z.object({ issueLinkTypeId: z.string() })),
    sValidator('json', IssueLinkTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    sValidator('param', z.object({ issueLinkTypeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issues/archive/export',
    sValidator('json', ArchivedIssuesFilterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issuesecurityschemes', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/issuesecurityschemes',
    sValidator('json', CreateIssueSecuritySchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/level',
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        schemeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        onlyDefault: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/level/default',
    sValidator('json', SetDefaultLevelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/level/member',
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        schemeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        levelId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/project',
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        issueSecuritySchemeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        projectId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/project',
    sValidator('json', AssociateSecuritySchemeWithProjectDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/search',
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        projectId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateIssueSecuritySchemeRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/members',
    sValidator('param', z.object({ issueSecuritySchemeId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        issueSecurityLevelId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId',
    sValidator('param', z.object({ schemeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level',
    sValidator('param', z.object({ schemeId: z.string() })),
    sValidator('json', AddSecuritySchemeLevelsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId',
    sValidator('param', z.object({ schemeId: z.string(), levelId: z.string() })),
    sValidator('json', UpdateIssueSecurityLevelDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId',
    sValidator('param', z.object({ schemeId: z.string(), levelId: z.string() })),
    sValidator('query', z.object({ replaceWith: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId/member',
    sValidator('param', z.object({ schemeId: z.string(), levelId: z.string() })),
    sValidator('json', SecuritySchemeMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId/member/:memberId',
    sValidator(
      'param',
      z.object({ schemeId: z.string(), levelId: z.string(), memberId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issuetype', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issuetype', sValidator('json', IssueTypeCreateBeanSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issuetype/project',
    sValidator(
      'query',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issuetype/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/issuetype/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', IssueTypeUpdateBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetype/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ alternativeIssueTypeId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:id/alternatives',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetype/:id/avatar2',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        x: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        y: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        size: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:issueTypeId/properties',
    sValidator('param', z.object({ issueTypeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    sValidator('param', z.object({ issueTypeId: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    sValidator('param', z.object({ issueTypeId: z.string(), propertyKey: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    sValidator('param', z.object({ issueTypeId: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescheme',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        orderBy: z
          .enum(['name', '-name', '+name', 'id', '-id', '+id'])
          .default('id')
          .exactOptional(),
        expand: z.string().default('').exactOptional(),
        queryString: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/issuetypescheme', sValidator('json', IssueTypeSchemeDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issuetypescheme/mapping',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        issueTypeSchemeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescheme/project',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        projectId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.coerce.bigint().pipe(z.int64()))
            .refine((val) => new Set(val).size === val.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/project',
    sValidator('json', IssueTypeSchemeProjectAssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId',
    sValidator('param', z.object({ issueTypeSchemeId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', IssueTypeSchemeUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId',
    sValidator('param', z.object({ issueTypeSchemeId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype',
    sValidator('param', z.object({ issueTypeSchemeId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', IssueTypeIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/move',
    sValidator('param', z.object({ issueTypeSchemeId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', OrderOfIssueTypesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/:issueTypeId',
    sValidator(
      'param',
      z.object({
        issueTypeSchemeId: z.coerce.bigint().pipe(z.int64()),
        issueTypeId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        queryString: z.string().default('').exactOptional(),
        orderBy: z
          .enum(['name', '-name', '+name', 'id', '-id', '+id'])
          .default('id')
          .exactOptional(),
        expand: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetypescreenscheme',
    sValidator('json', IssueTypeScreenSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/mapping',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        issueTypeScreenSchemeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/project',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        projectId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.coerce.bigint().pipe(z.int64()))
            .refine((val) => new Set(val).size === val.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/project',
    sValidator('json', IssueTypeScreenSchemeProjectAssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId',
    sValidator('param', z.object({ issueTypeScreenSchemeId: z.string() })),
    sValidator('json', IssueTypeScreenSchemeUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId',
    sValidator('param', z.object({ issueTypeScreenSchemeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping',
    sValidator('param', z.object({ issueTypeScreenSchemeId: z.string() })),
    sValidator('json', IssueTypeScreenSchemeMappingDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/default',
    sValidator('param', z.object({ issueTypeScreenSchemeId: z.string() })),
    sValidator('json', UpdateDefaultScreenSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/remove',
    sValidator('param', z.object({ issueTypeScreenSchemeId: z.string() })),
    sValidator('json', IssueTypeIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/project',
    sValidator('param', z.object({ issueTypeScreenSchemeId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        query: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/jql/autocompletedata', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/jql/autocompletedata',
    sValidator('json', SearchAutoCompleteFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/jql/autocompletedata/suggestions',
    sValidator(
      'query',
      z.object({
        fieldName: z
          .string()
          .meta({ examples: ['reporter'] })
          .exactOptional(),
        fieldValue: z.string().exactOptional(),
        predicateName: z.string().exactOptional(),
        predicateValue: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'EXPERIMENTAL. A hint for the maximum number of suggestions to return. Capped at 50 and may be ignored, in which case the default of 15 is used.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/jql/function/computation',
    sValidator(
      'query',
      z.object({
        functionKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        orderBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/function/computation',
    sValidator(
      'query',
      z.object({ skipNotFoundPrecomputations: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', JqlFunctionPrecomputationUpdateRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/function/computation/search',
    sValidator('query', z.object({ orderBy: z.string().exactOptional() })),
    sValidator('json', JqlFunctionPrecomputationGetByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/jql/match', sValidator('json', IssuesAndJQLQueriesSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/jql/parse',
    sValidator(
      'query',
      z.object({ validation: z.enum(['strict', 'warn', 'none']).default('strict') }),
    ),
    sValidator('json', JqlQueriesToParseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/pdcleaner',
    sValidator('json', JQLPersonalDataMigrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/jql/sanitize', sValidator('json', JqlQueriesToSanitizeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/label',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1000)
          .exactOptional(),
        query: z.string().exactOptional(),
        scope: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/license/approximateLicenseCount', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/license/approximateLicenseCount/product/:applicationKey',
    sValidator(
      'param',
      z.object({
        applicationKey: z.enum([
          'jira-core',
          'jira-product-discovery',
          'jira-software',
          'jira-servicedesk',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/mypermissions',
    sValidator(
      'query',
      z.object({
        projectKey: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        issueKey: z.string().exactOptional(),
        issueId: z.string().exactOptional(),
        permissions: z
          .string()
          .meta({ examples: ['BROWSE_PROJECTS,EDIT_ISSUES'] })
          .exactOptional(),
        projectUuid: z.string().exactOptional(),
        projectConfigurationUuid: z.string().exactOptional(),
        commentId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/mypreferences', sValidator('query', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/mypreferences',
    sValidator('query', z.object({ key: z.string() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/mypreferences',
    sValidator('query', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/mypreferences/locale', (c) => { throw new Error('Not implemented') })
  .put('/rest/api/3/mypreferences/locale', sValidator('json', LocaleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/myself',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme',
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        projectId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        onlyDefault: z.stringbool().default(false).exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/notificationscheme',
    sValidator('json', CreateNotificationSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme/project',
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        notificationSchemeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        projectId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/notificationscheme/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateNotificationSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/notificationscheme/:id/notification',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AddNotificationsDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId',
    sValidator('param', z.object({ notificationSchemeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId/notification/:notificationId',
    sValidator('param', z.object({ notificationSchemeId: z.string(), notificationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/permissions', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/permissions/check',
    sValidator('json', BulkPermissionsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/permissions/project', sValidator('json', PermissionsKeysBeanSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/permissionscheme',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/permissionscheme',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('json', PermissionSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId',
    sValidator('param', z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/permissionscheme/:schemeId',
    sValidator('param', z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('json', PermissionSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/permissionscheme/:schemeId',
    sValidator('param', z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission',
    sValidator('param', z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/permissionscheme/:schemeId/permission',
    sValidator('param', z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('json', PermissionGrantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    sValidator(
      'param',
      z.object({
        schemeId: z.coerce.bigint().pipe(z.int64()),
        permissionId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    sValidator(
      'param',
      z.object({
        schemeId: z.coerce.bigint().pipe(z.int64()),
        permissionId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan',
    sValidator(
      'query',
      z.object({
        includeTrashed: z.stringbool().default(false).exactOptional(),
        includeArchived: z.stringbool().default(false).exactOptional(),
        cursor: z.string().default('').exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan',
    sValidator('query', z.object({ useGroupId: z.stringbool().default(false).exactOptional() })),
    sValidator('json', CreatePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId',
    sValidator('param', z.object({ planId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ useGroupId: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId',
    sValidator('param', z.object({ planId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ useGroupId: z.stringbool().default(false).exactOptional() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/archive',
    sValidator('param', z.object({ planId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan/:planId/duplicate',
    sValidator('param', z.object({ planId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DuplicatePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team',
    sValidator('param', z.object({ planId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().default('').exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan/:planId/team/atlassian',
    sValidator('param', z.object({ planId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AddAtlassianTeamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    sValidator(
      'param',
      z.object({ planId: z.coerce.bigint().pipe(z.int64()), atlassianTeamId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    sValidator(
      'param',
      z.object({ planId: z.coerce.bigint().pipe(z.int64()), atlassianTeamId: z.string() }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    sValidator(
      'param',
      z.object({ planId: z.coerce.bigint().pipe(z.int64()), atlassianTeamId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan/:planId/team/planonly',
    sValidator('param', z.object({ planId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreatePlanOnlyTeamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    sValidator(
      'param',
      z.object({
        planId: z.coerce.bigint().pipe(z.int64()),
        planOnlyTeamId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    sValidator(
      'param',
      z.object({
        planId: z.coerce.bigint().pipe(z.int64()),
        planOnlyTeamId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    sValidator(
      'param',
      z.object({
        planId: z.coerce.bigint().pipe(z.int64()),
        planOnlyTeamId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/trash',
    sValidator('param', z.object({ planId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/policies',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/policies/project/:projectIdOrKey',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/policies/project/:projectIdOrKey/policies',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator('json', SetProjectPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/policies/project/:projectIdOrKey/rules',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        ruleTypeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/policies/project/:projectIdOrKey/validate',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator('json', ValidatePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/policies/:policyId/apply',
    sValidator('param', z.object({ policyId: z.string() })),
    sValidator('json', BulkProjectPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/policies/:policyId/remove',
    sValidator('param', z.object({ policyId: z.string() })),
    sValidator('json', BulkProjectPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/priority', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/priority', sValidator('json', CreatePriorityDetailsSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/priority/default',
    sValidator('json', SetDefaultPriorityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/priority/move', sValidator('json', ReorderIssuePrioritiesSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/priority/search',
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        projectId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        priorityName: z.string().default('').exactOptional(),
        onlyDefault: z.stringbool().default(false).exactOptional(),
        expand: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/priority/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/priority/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdatePriorityDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rest/api/3/priority/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/priorityscheme',
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        priorityId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        schemeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        schemeName: z.string().default('').exactOptional(),
        onlyDefault: z.stringbool().default(false).exactOptional(),
        orderBy: z.enum(['name', '+name', '-name']).default('+name').exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/priorityscheme',
    sValidator('json', CreatePrioritySchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/priorityscheme/mappings',
    sValidator('json', SuggestedMappingsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priorityscheme/priorities/available',
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        query: z.string().default('').exactOptional(),
        schemeId: z.string(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/priorityscheme/:schemeId',
    sValidator('param', z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdatePrioritySchemeRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/priorityscheme/:schemeId',
    sValidator('param', z.object({ schemeId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priorityscheme/:schemeId/priorities',
    sValidator('param', z.object({ schemeId: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priorityscheme/:schemeId/projects',
    sValidator('param', z.object({ schemeId: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        projectId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        query: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project',
    sValidator(
      'query',
      z.object({
        expand: z.string().exactOptional(),
        recent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/project', sValidator('json', CreateProjectDetailsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/project-template',
    sValidator('json', ProjectCustomTemplateCreateRequestDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project-template/edit-template',
    sValidator('json', EditTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project-template/live-template',
    sValidator(
      'query',
      z.object({ projectId: z.string().exactOptional(), templateKey: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project-template/remove-template',
    sValidator('query', z.object({ templateKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project-template/save-template',
    sValidator('json', SaveTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/recent',
    sValidator(
      'query',
      z.object({
        expand: z.string().exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringListSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/search',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(100),
          )
          .default(50)
          .exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .default('key')
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        keys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        typeKey: z.string().exactOptional(),
        categoryId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        action: z.enum(['view', 'browse', 'edit', 'create']).default('view').exactOptional(),
        expand: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['live', 'archived', 'deleted']).default('live')),
          )
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringListSchema),
          )
          .exactOptional(),
        propertyQuery: z.string().exactOptional(),
        nullsLast: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'EXPERIMENTAL. Sort projects without a last issue update last when ordering by lastIssueUpdatedTime. Ignored for other orderBy fields. Requires expand=insight.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/project/type', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/project/type/accessible', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/project/type/:projectTypeKey',
    sValidator(
      'param',
      z.object({
        projectTypeKey: z.enum(['software', 'service_desk', 'business', 'product_discovery']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/type/:projectTypeKey/accessible',
    sValidator(
      'param',
      z.object({
        projectTypeKey: z.enum(['software', 'service_desk', 'business', 'product_discovery']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z.string().exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey',
    sValidator('param', z.object({ projectIdOrKey: z.string().meta({ examples: ['10001'] }) })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('json', UpdateProjectDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey',
    sValidator('param', z.object({ projectIdOrKey: z.string().meta({ examples: ['10001'] }) })),
    sValidator('query', z.object({ enableUndo: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/archive',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/avatar',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator('json', AvatarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/avatar/:id',
    sValidator(
      'param',
      z.object({ projectIdOrKey: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/avatar2',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        x: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        y: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/avatars',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/classification-config',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator('json', UpdateDefaultProjectClassificationBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/component',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .exactOptional(),
        componentSource: z.enum(['jira', 'compass', 'auto']).default('jira').exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/components',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        componentSource: z.enum(['jira', 'compass', 'auto']).default('jira').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/delete',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/features',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/features/:featureKey',
    sValidator('param', z.object({ projectIdOrKey: z.string(), featureKey: z.string() })),
    sValidator('json', ProjectFeatureStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/properties',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    sValidator('param', z.object({ projectIdOrKey: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    sValidator('param', z.object({ projectIdOrKey: z.string(), propertyKey: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    sValidator('param', z.object({ projectIdOrKey: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/restore',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/role',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      z.object({ projectIdOrKey: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({ excludeInactiveUsers: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      z.object({ projectIdOrKey: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', ProjectRoleActorsUpdateBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      z.object({ projectIdOrKey: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', ActorsMapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      z.object({ projectIdOrKey: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        user: z
          .string()
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        group: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/roledetails',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        currentMember: z.stringbool().default(false).exactOptional(),
        excludeConnectAddons: z.stringbool().default(false).exactOptional(),
        excludeOtherServiceRoles: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/statuses',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/version',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .exactOptional(),
        query: z.string().exactOptional(),
        status: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/versions',
    sValidator('param', z.object({ projectIdOrKey: z.string() })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectId/email',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectId/email',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ProjectEmailAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectId/hierarchy',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/issuesecuritylevelscheme',
    sValidator('param', z.object({ projectKeyOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/notificationscheme',
    sValidator('param', z.object({ projectKeyOrId: z.string() })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/permissionscheme',
    sValidator('param', z.object({ projectKeyOrId: z.string() })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectKeyOrId/permissionscheme',
    sValidator('param', z.object({ projectKeyOrId: z.string() })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('json', IdBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/securitylevel',
    sValidator('param', z.object({ projectKeyOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/projectCategory', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/projectCategory', sValidator('json', ProjectCategorySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/projectCategory/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/projectCategory/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ProjectCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/projectCategory/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projects/fields',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({
            description:
              'The index of the first item to return in a page of results (page offset).',
          })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'The maximum number of items to return per page.' })
          .exactOptional(),
        projectId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: 'The IDs of projects to return fields for.' }),
            ),
          )
          .meta({
            description: 'The IDs of projects to return fields for.',
            examples: [[10000, 10001]],
          }),
        workTypeId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: 'The IDs of work types (issue types) to return fields for.' }),
            ),
          )
          .meta({
            description: 'The IDs of work types (issue types) to return fields for.',
            examples: [[10000, 10001]],
          }),
        fieldId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .meta({
                  description:
                    'The IDs of fields to return. If not provided, all fields are returned.',
                  examples: ['["summary","description"]'],
                }),
            ),
          )
          .meta({
            description: 'The IDs of fields to return. If not provided, all fields are returned.',
            examples: [['summary', 'description']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/key',
    sValidator(
      'query',
      z.object({
        key: z
          .string()
          .meta({ examples: ['HSP'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/validProjectKey',
    sValidator(
      'query',
      z.object({
        key: z
          .string()
          .meta({ examples: ['HSP'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/validProjectName',
    sValidator('query', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/redact', sValidator('json', BulkRedactionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/redact/status/:jobId',
    sValidator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/resolution', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/resolution', sValidator('json', CreateResolutionDetailsSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/resolution/default',
    sValidator('json', SetDefaultResolutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/resolution/move',
    sValidator('json', ReorderIssueResolutionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/resolution/search',
    sValidator(
      'query',
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        onlyDefault: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/resolution/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/resolution/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateResolutionDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/resolution/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ replaceWith: z.string().default('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/role', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/role', sValidator('json', CreateUpdateRoleRequestBeanSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/role/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/role/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateUpdateRoleRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/role/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateUpdateRoleRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/role/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ swap: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/role/:id/actors',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/role/:id/actors',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ActorInputBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/role/:id/actors',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        user: z
          .string()
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        groupId: z.string().exactOptional(),
        group: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        queryString: z.string().default('').exactOptional(),
        scope: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['GLOBAL', 'TEMPLATE', 'PROJECT']))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        orderBy: z.enum(['name', '-name', '+name', 'id', '-id', '+id']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/screens', sValidator('json', ScreenDetailsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/screens/addToDefault/:fieldId',
    sValidator('param', z.object({ fieldId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/tabs',
    sValidator(
      'query',
      z.object({
        screenId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        tabId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResult: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/screens/:screenId',
    sValidator('param', z.object({ screenId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UpdateScreenDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId',
    sValidator('param', z.object({ screenId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/availableFields',
    sValidator('param', z.object({ screenId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/tabs',
    sValidator('param', z.object({ screenId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ projectKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs',
    sValidator('param', z.object({ screenId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ScreenableTabSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/screens/:screenId/tabs/:tabId',
    sValidator(
      'param',
      z.object({
        screenId: z.coerce.bigint().pipe(z.int64()),
        tabId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', ScreenableTabSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId/tabs/:tabId',
    sValidator(
      'param',
      z.object({
        screenId: z.coerce.bigint().pipe(z.int64()),
        tabId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields',
    sValidator(
      'param',
      z.object({
        screenId: z.coerce.bigint().pipe(z.int64()),
        tabId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ projectKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields',
    sValidator(
      'param',
      z.object({
        screenId: z.coerce.bigint().pipe(z.int64()),
        tabId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'query',
      z.object({
        skipFieldAssociation: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to skip associating the added field with projects linked to this screen. By default, adding a field to a screen tab also updates the field configuration of associated projects, making the field visible in issue experiences. When set to true, the field is added to the screen tab only and will not be visible in experiences such as issue view for associated projects unless the field association is updated separately.',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AddFieldBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id',
    sValidator(
      'param',
      z.object({
        screenId: z.coerce.bigint().pipe(z.int64()),
        tabId: z.coerce.bigint().pipe(z.int64()),
        id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id/move',
    sValidator(
      'param',
      z.object({
        screenId: z.coerce.bigint().pipe(z.int64()),
        tabId: z.coerce.bigint().pipe(z.int64()),
        id: z.string(),
      }),
    ),
    sValidator('json', MoveFieldBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/move/:pos',
    sValidator(
      'param',
      z.object({
        screenId: z.coerce.bigint().pipe(z.int64()),
        tabId: z.coerce.bigint().pipe(z.int64()),
        pos: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screenscheme',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64()))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expand: z.string().default('').exactOptional(),
        queryString: z.string().default('').exactOptional(),
        orderBy: z.enum(['name', '-name', '+name', 'id', '-id', '+id']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/screenscheme', sValidator('json', ScreenSchemeDetailsSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/screenscheme/:screenSchemeId',
    sValidator('param', z.object({ screenSchemeId: z.string() })),
    sValidator('json', UpdateScreenSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screenscheme/:screenSchemeId',
    sValidator('param', z.object({ screenSchemeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/search',
    sValidator(
      'query',
      z.object({
        jql: z
          .string()
          .meta({ examples: ['project = HSP'] })
          .exactOptional(),
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        validateQuery: z
          .enum(['strict', 'warn', 'none', 'true', 'false'])
          .default('strict')
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('*navigable')),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fieldsByKeys: z.stringbool().default(false).exactOptional(),
        failFast: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/search', sValidator('json', SearchRequestBeanSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/search/approximate-count',
    sValidator('json', JQLCountRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/search/jql',
    sValidator(
      'query',
      z.object({
        jql: z
          .string()
          .meta({ examples: ['project = HSP'] })
          .exactOptional(),
        nextPageToken: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .meta({ examples: [114] })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('id')),
          )
          .exactOptional(),
        expand: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fieldsByKeys: z.stringbool().default(false).exactOptional(),
        failFast: z.stringbool().default(false).exactOptional(),
        reconcileIssues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        includeArchivedProjects: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/search/jql',
    sValidator('json', SearchAndReconcileRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/securitylevel/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/serverInfo', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/settings/columns', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/settings/columns',
    sValidator(
      'form',
      z.strictObject({
        columns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/status/:idOrName',
    sValidator('param', z.object({ idOrName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/statuscategory', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/statuscategory/:idOrKey',
    sValidator('param', z.object({ idOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/statuses', sValidator('json', StatusUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/statuses', sValidator('json', StatusCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/statuses',
    sValidator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/byNames',
    sValidator(
      'query',
      z.object({
        name: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        projectId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/search',
    sValidator(
      'query',
      z.object({
        projectId: z.string().exactOptional(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(200)
          .exactOptional(),
        searchString: z.string().max(255).exactOptional(),
        statusCategory: z.string().exactOptional(),
        includeGlobalStatuses: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/:statusId/project/:projectId/issueTypeUsages',
    sValidator('param', z.object({ statusId: z.string(), projectId: z.string() })),
    sValidator(
      'query',
      z.object({
        nextPageToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/:statusId/projectUsages',
    sValidator('param', z.object({ statusId: z.string() })),
    sValidator(
      'query',
      z.object({
        nextPageToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/:statusId/workflowUsages',
    sValidator('param', z.object({ statusId: z.string() })),
    sValidator(
      'query',
      z.object({
        nextPageToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/task/:taskId', sValidator('param', z.object({ taskId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/task/:taskId/cancel',
    sValidator('param', z.object({ taskId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/uiModifications',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/uiModifications',
    sValidator('json', CreateUiModificationDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/uiModifications/:uiModificationId',
    sValidator('param', z.object({ uiModificationId: z.string() })),
    sValidator('json', UpdateUiModificationDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/uiModifications/:uiModificationId',
    sValidator('param', z.object({ uiModificationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    sValidator(
      'param',
      z.object({ type: z.enum(['project', 'issuetype', 'priority']), entityId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    sValidator(
      'param',
      z.object({ type: z.enum(['project', 'issuetype', 'priority']), entityId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        x: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        y: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/universal_avatar/type/:type/owner/:owningObjectId/avatar/:id',
    sValidator(
      'param',
      z.object({
        type: z.enum(['project', 'issuetype', 'priority']),
        owningObjectId: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type',
    sValidator('param', z.object({ type: z.enum(['issuetype', 'project', 'priority']) })),
    sValidator(
      'query',
      z.object({
        size: z.enum(['xsmall', 'small', 'medium', 'large', 'xlarge']).exactOptional(),
        format: z.enum(['png', 'svg']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type/avatar/:id',
    sValidator(
      'param',
      z.object({
        type: z.enum(['issuetype', 'project', 'priority']),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'query',
      z.object({
        size: z.enum(['xsmall', 'small', 'medium', 'large', 'xlarge']).exactOptional(),
        format: z.enum(['png', 'svg']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type/owner/:entityId',
    sValidator(
      'param',
      z.object({ type: z.enum(['issuetype', 'project', 'priority']), entityId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        size: z.enum(['xsmall', 'small', 'medium', 'large', 'xlarge']).exactOptional(),
        format: z.enum(['png', 'svg']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user',
    sValidator(
      'query',
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        key: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/user', sValidator('json', NewUserDetailsSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/user',
    sValidator(
      'query',
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        username: z.string().exactOptional(),
        key: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/assignable/multiProjectSearch',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        projectKeys: z.string(),
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/assignable/search',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        sessionId: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        project: z.string().exactOptional(),
        issueKey: z.string().exactOptional(),
        issueId: z.string().exactOptional(),
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        actionDescriptorId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        recommend: z.stringbool().default(false).exactOptional(),
        accountType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        appType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/bulk',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        username: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        key: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        accountId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(128)
                .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
            ),
          )
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/bulk/migration',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        username: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        key: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/columns',
    sValidator(
      'query',
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/user/columns',
    sValidator(
      'query',
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.strictObject({
        columns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/user/columns',
    sValidator(
      'query',
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/email',
    sValidator('query', z.object({ accountId: z.string().max(128) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/email/bulk',
    sValidator(
      'query',
      z.object({
        accountId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(128)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/groups',
    sValidator(
      'query',
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        username: z.string().exactOptional(),
        key: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/permission/search',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        permissions: z.string(),
        issueKey: z.string().exactOptional(),
        projectKey: z.string().exactOptional(),
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/picker',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        showAvatar: z.stringbool().default(false).exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        excludeAccountIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        avatarSize: z.string().exactOptional(),
        excludeConnectUsers: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/properties',
    sValidator(
      'query',
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        userKey: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/properties/:propertyKey',
    sValidator('param', z.object({ propertyKey: z.string() })),
    sValidator(
      'query',
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        userKey: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/user/properties/:propertyKey',
    sValidator('param', z.object({ propertyKey: z.string() })),
    sValidator(
      'query',
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        userKey: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/user/properties/:propertyKey',
    sValidator('param', z.object({ propertyKey: z.string() })),
    sValidator(
      'query',
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        userKey: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        property: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search/query',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search/query/key',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResult: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/viewissue/search',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        issueKey: z.string().exactOptional(),
        projectKey: z.string().exactOptional(),
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/users',
    sValidator(
      'query',
      z.object({
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/users/search',
    sValidator(
      'query',
      z.object({
        startAt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/version', sValidator('json', VersionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/version/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/version/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        moveFixIssuesTo: z.string().exactOptional(),
        moveAffectedIssuesTo: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id/mergeto/:moveIssuesTo',
    sValidator('param', z.object({ id: z.string(), moveIssuesTo: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/move',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', VersionMoveBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/relatedIssueCounts',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/relatedwork',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id/relatedwork',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', VersionRelatedWorkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/relatedwork',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', VersionRelatedWorkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/removeAndSwap',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', DeleteAndReplaceVersionBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/unresolvedIssueCount',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/version/:versionId/relatedwork/:relatedWorkId',
    sValidator('param', z.object({ versionId: z.string(), relatedWorkId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/webhook',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/webhook', sValidator('json', WebhookRegistrationDetailsSchema), (c) => { throw new Error('Not implemented') })
  .delete('/rest/api/3/webhook', sValidator('json', ContainerForWebhookIDsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/webhook/failed',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/webhook/refresh', sValidator('json', ContainerForWebhookIDsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/workflow/history',
    sValidator('json', WorkflowHistoryReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflow/history/list',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('json', WorkflowHistoryListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/rule/config',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(50),
          )
          .default(10)
          .exactOptional(),
        types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.enum(['postfunction', 'condition', 'validator']))
            .refine((val) => new Set(val).size === val.length),
        ),
        keys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        workflowNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.string().max(50).default(''))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        withTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.string().max(20).default(''))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        draft: z.stringbool().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflow/rule/config',
    sValidator('json', WorkflowTransitionRulesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflow/rule/config/delete',
    sValidator('json', WorkflowsWithTransitionRulesDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/search',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        workflowName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
        queryString: z.string().exactOptional(),
        orderBy: z
          .enum([
            'name',
            '-name',
            '+name',
            'created',
            '-created',
            '+created',
            'updated',
            '+updated',
            '-updated',
          ])
          .exactOptional(),
        isActive: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflow/:entityId',
    sValidator('param', z.object({ entityId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/:workflowId/project/:projectId/issueTypeUsages',
    sValidator(
      'param',
      z.object({ workflowId: z.string(), projectId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        nextPageToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/:workflowId/projectUsages',
    sValidator('param', z.object({ workflowId: z.string() })),
    sValidator(
      'query',
      z.object({
        nextPageToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/:workflowId/workflowSchemes',
    sValidator('param', z.object({ workflowId: z.string() })),
    sValidator(
      'query',
      z.object({
        nextPageToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflows', sValidator('json', WorkflowReadRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/workflows/capabilities',
    sValidator(
      'query',
      z.object({
        workflowId: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        issueTypeId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflows/copy', sValidator('json', WorkflowCopyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/workflows/create', sValidator('json', WorkflowCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/workflows/create/validation',
    sValidator('json', WorkflowCreateValidateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/workflows/defaultEditor', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/workflows/preview',
    sValidator('json', WorkflowPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflows/search',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        expand: z.string().exactOptional(),
        queryString: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        isActive: z.stringbool().exactOptional(),
        projectId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflows/update', sValidator('json', WorkflowUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/workflows/update/validation',
    sValidator('json', WorkflowUpdateValidateRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme',
    sValidator(
      'query',
      z.object({
        startAt: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflowscheme', sValidator('json', WorkflowSchemeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/workflowscheme/project',
    sValidator(
      'query',
      z.object({
        projectId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [10010] }),
            )
            .min(1)
            .max(100)
            .refine((val) => new Set(val).size === val.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/project',
    sValidator('json', WorkflowSchemeProjectAssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/project/switch',
    sValidator('json', WorkflowSchemeProjectSwitchBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/read',
    sValidator('json', WorkflowSchemeReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/update',
    sValidator('json', WorkflowSchemeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/update/mappings',
    sValidator('json', WorkflowSchemeUpdateRequiredMappingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({ returnDraftIfExists: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', WorkflowSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/:id/createdraft',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/default',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({ returnDraftIfExists: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/default',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DefaultWorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/default',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ updateDraftIfNeeded: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', WorkflowSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/default',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/default',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DefaultWorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/default',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() })),
    sValidator('json', IssueTypeWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/:id/draft/publish',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ validateOnly: z.stringbool().default(false).exactOptional() })),
    sValidator('json', PublishDraftWorkflowSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ workflowName: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ workflowName: z.string() })),
    sValidator('json', IssueTypesWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ workflowName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() })),
    sValidator(
      'query',
      z.object({ returnDraftIfExists: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() })),
    sValidator('json', IssueTypeWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), issueType: z.string() })),
    sValidator(
      'query',
      z.object({ updateDraftIfNeeded: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/workflow',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        workflowName: z.string().exactOptional(),
        returnDraftIfExists: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/workflow',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ workflowName: z.string() })),
    sValidator('json', IssueTypesWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/workflow',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        workflowName: z.string(),
        updateDraftIfNeeded: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:workflowSchemeId/projectUsages',
    sValidator('param', z.object({ workflowSchemeId: z.string() })),
    sValidator(
      'query',
      z.object({
        nextPageToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/worklog/deleted',
    sValidator(
      'query',
      z.object({ since: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/worklog/list',
    sValidator('query', z.object({ expand: z.string().default('').exactOptional() })),
    sValidator('json', WorklogIdsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/worklog/updated',
    sValidator(
      'query',
      z.object({
        since: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        expand: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/addons/:addonKey/properties',
    sValidator('param', z.object({ addonKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    sValidator('param', z.object({ addonKey: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    sValidator('param', z.object({ addonKey: z.string(), propertyKey: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    sValidator('param', z.object({ addonKey: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/atlassian-connect/1/app/module/dynamic', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/atlassian-connect/1/app/module/dynamic',
    sValidator('json', ConnectModulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/atlassian-connect/1/app/module/dynamic',
    sValidator(
      'query',
      z.object({
        moduleKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/migration/field',
    sValidator('header', z.object({ 'atlassian-transfer-id': z.uuid() })),
    sValidator('json', ConnectCustomFieldValuesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/migration/properties/:entityType',
    sValidator(
      'param',
      z.object({
        entityType: z.enum([
          'IssueProperty',
          'CommentProperty',
          'DashboardItemProperty',
          'IssueTypeProperty',
          'ProjectProperty',
          'UserProperty',
          'WorklogProperty',
          'BoardProperty',
          'SprintProperty',
        ]),
      }),
    ),
    sValidator('header', z.object({ 'atlassian-transfer-id': z.uuid() })),
    sValidator('json', z.array(EntityPropertyDetailsSchema).min(1).max(50)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/atlassian-connect/1/migration/workflow/rule/search',
    sValidator('header', z.object({ 'atlassian-transfer-id': z.uuid() })),
    sValidator('json', WorkflowRulesSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task',
    sValidator('param', z.object({ connectKey: z.string(), jiraIssueFieldsKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task',
    sValidator('param', z.object({ connectKey: z.string(), jiraIssueFieldsKey: z.string() })),
    sValidator(
      'query',
      z.object({ retriggerCompletedMigration: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/service-registry',
    sValidator(
      'query',
      z.object({
        serviceIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(20),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/forge/1/app/properties', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/forge/1/app/properties/:propertyKey',
    sValidator('param', z.object({ propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/forge/1/app/properties/:propertyKey',
    sValidator('param', z.object({ propertyKey: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/forge/1/app/properties/:propertyKey',
    sValidator('param', z.object({ propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/internal/api/latest/worklog/bulk',
    sValidator('json', BulkWorklogKeyRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
