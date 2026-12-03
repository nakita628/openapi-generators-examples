import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        fieldContextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        issueId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        projectKeyOrId: v.optional(v.string()),
        issueTypeId: v.optional(v.string()),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    sValidator('json', ConfigurationsListParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/app/field/value',
    sValidator(
      'query',
      v.object({
        generateChangelog: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        generateAppEvents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('json', MultipleCustomFieldValuesUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration',
    sValidator('param', v.object({ fieldIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        fieldContextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        issueId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        projectKeyOrId: v.optional(v.string()),
        issueTypeId: v.optional(v.string()),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration',
    sValidator('param', v.object({ fieldIdOrKey: v.string() })),
    sValidator('json', CustomFieldConfigurationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/app/field/:fieldIdOrKey/value',
    sValidator('param', v.object({ fieldIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        generateChangelog: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        generateAppEvents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('json', CustomFieldValueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/application-properties',
    sValidator(
      'query',
      v.partial(v.object({ key: v.string(), permissionLevel: v.string(), keyFilter: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/application-properties/advanced-settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/application-properties/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SimpleApplicationPropertyBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/applicationrole', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/applicationrole/:key',
    sValidator(
      'param',
      v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['jira-software'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/content/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        redirect: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/attachment/meta', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/attachment/thumbnail/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        redirect: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        fallbackToDefault: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/attachment/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/attachment/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/:id/expand/human',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/:id/expand/raw',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/auditing/record',
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        filter: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/avatar/:type/system',
    sValidator(
      'param',
      v.object({
        type: v.pipe(
          v.picklist(['issuetype', 'project', 'user', 'priority']),
          v.metadata({ examples: ['project'] }),
        ),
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
      v.object({
        issueIdsOrKeys: v.string(),
        searchText: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        startingAfter: v.optional(v.string()),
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
      v.object({
        issueIdsOrKeys: v.string(),
        endingBefore: v.optional(v.string()),
        startingAfter: v.optional(v.string()),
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
    sValidator('param', v.object({ taskId: v.string() })),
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
      v.partial(
        v.object({
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist(['PUBLISHED', 'ARCHIVED', 'DRAFT']),
                v.description('The status of the project classification.'),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          orderBy: v.picklist(['rank', '-rank', '+rank']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/comment/list',
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('json', IssueCommentListRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/comment/:commentId/properties',
    sValidator('param', v.object({ commentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    sValidator('param', v.object({ commentId: v.string(), propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    sValidator('param', v.object({ commentId: v.string(), propertyKey: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    sValidator('param', v.object({ commentId: v.string(), propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/component',
    sValidator(
      'query',
      v.object({
        projectIdsOrKeys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        orderBy: v.optional(
          v.picklist(['description', '-description', '+description', 'name', '-name', '+name']),
        ),
        query: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/component', sValidator('json', ProjectComponentSchema), (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/component/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/component/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ProjectComponentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/component/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ moveIssuesTo: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/component/:id/relatedIssueCounts',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes',
    sValidator(
      'query',
      v.object({
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        query: v.optional(v.string()),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
    sValidator('json', v.record(v.string(), v.array(UpdateFieldAssociationsRequestItemSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/config/fieldschemes/fields',
    sValidator('json', v.record(v.string(), RemoveFieldAssociationsRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/fields/parameters',
    sValidator('json', v.record(v.string(), v.array(UpdateFieldSchemeParametersRequestSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/config/fieldschemes/fields/parameters',
    sValidator('json', v.record(v.string(), v.array(ParameterRemovalDetailsSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/projects',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        projectId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/projects',
    sValidator('json', v.record(v.string(), FieldSchemeToProjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdateFieldAssociationSchemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/config/fieldschemes/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/config/fieldschemes/:id/clone',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CreateFieldAssociationSchemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/fields',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        fieldId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/fields/:fieldId/parameters',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fieldId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/projects',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filters results to projects whose name, key or id contains the query, ignoring case.',
            ),
          ),
        ),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard',
    sValidator(
      'query',
      v.object({
        filter: v.optional(v.picklist(['my', 'favourite'])),
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/dashboard',
    sValidator(
      'query',
      v.object({
        extendAdminPermissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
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
      v.object({
        dashboardName: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        owner: v.optional(v.string()),
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        orderBy: v.optional(
          v.picklist([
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
          ]),
          'name',
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        status: v.optional(v.picklist(['active', 'archived', 'deleted']), 'active'),
        expand: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/gadget',
    sValidator(
      'param',
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          moduleKey: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
          uri: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
          gadgetId: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/dashboard/:dashboardId/gadget',
    sValidator(
      'param',
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DashboardGadgetSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId',
    sValidator(
      'param',
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        gadgetId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DashboardGadgetUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId',
    sValidator(
      'param',
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        gadgetId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties',
    sValidator('param', v.object({ dashboardId: v.string(), itemId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    sValidator(
      'param',
      v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    sValidator(
      'param',
      v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }),
    ),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    sValidator(
      'param',
      v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/dashboard/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/dashboard/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        extendAdminPermissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', DashboardDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rest/api/3/dashboard/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/dashboard/:id/copy',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        extendAdminPermissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', DashboardDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/data-policy', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/data-policy/project',
    sValidator(
      'query',
      v.partial(
        v.object({
          ids: v.pipe(
            v.string(),
            v.description(
              'A list of up to 50 project identifiers. This parameter accepts a comma-separated list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/events', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/expression/analyse',
    sValidator(
      'query',
      v.object({ check: v.optional(v.picklist(['syntax', 'type', 'complexity']), 'syntax') }),
    ),
    sValidator('json', JiraExpressionForAnalysisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/expression/eval',
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('json', JiraExpressionEvalRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/expression/evaluate',
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['custom', 'system'])),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        query: v.optional(v.string()),
        orderBy: v.optional(
          v.picklist([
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
          ]),
        ),
        expand: v.optional(v.string()),
        projectIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/search/trashed',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        query: v.optional(v.string()),
        expand: v.optional(
          v.picklist([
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
          ]),
        ),
        orderBy: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator('json', UpdateCustomFieldDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/association/project',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator(
      'query',
      v.object({
        isAnyIssueType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isGlobalContext: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator('json', CreateCustomFieldContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/defaultValue',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator(
      'query',
      v.object({
        contextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/defaultValue',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator('json', CustomFieldContextDefaultValueUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/defaultValues',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator(
      'query',
      v.object({
        contextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        issueTypeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/defaultValues',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator('json', CustomFieldContextDefaultValuesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/issuetypemapping',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator(
      'query',
      v.object({
        contextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/mapping',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    sValidator('json', ProjectIssueTypeMappingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/projectmapping',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator(
      'query',
      v.object({
        contextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CustomFieldContextUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AddIssueTypesToContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype/remove',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', IssueTypeIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        optionId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        query: v.optional(v.string()),
        onlyOptions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', BulkCustomFieldOptionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', BulkCustomFieldOptionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/option/move',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', OrderOfCustomFieldOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId/issue',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          replaceWith: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          jql: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/project',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ProjectIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/project/remove',
    sValidator(
      'param',
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ProjectIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/contexts',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/screens',
    sValidator('param', v.object({ fieldId: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        expand: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option',
    sValidator('param', v.object({ fieldKey: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldKey/option',
    sValidator('param', v.object({ fieldKey: v.string() })),
    sValidator('json', IssueFieldOptionCreateBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/suggestions/edit',
    sValidator('param', v.object({ fieldKey: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/suggestions/search',
    sValidator('param', v.object({ fieldKey: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    sValidator(
      'param',
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    sValidator(
      'param',
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', IssueFieldOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    sValidator(
      'param',
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldKey/option/:optionId/issue',
    sValidator(
      'param',
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        replaceWith: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        jql: v.optional(v.string()),
        overrideScreenSecurity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        overrideEditableFlag: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rest/api/3/field/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/field/:id/restore',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/field/:id/trash', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/fieldconfiguration',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        isDefault: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        query: v.optional(v.string(), ''),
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
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', FieldConfigurationDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/fieldconfiguration/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfiguration/:id/fields',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfiguration/:id/fields',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', FieldConfigurationItemsDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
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
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        fieldConfigurationSchemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.metadata({ examples: [10020] }),
              ),
            ),
            v.minLength(1),
            v.maxLength(50),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme/project',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        projectId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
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
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdateFieldConfigurationSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/fieldconfigurationscheme/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/:id/mapping',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AssociateFieldConfigurationsWithIssueTypesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/fieldconfigurationscheme/:id/mapping/delete',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', IssueTypeIdsToRemoveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/filter',
    sValidator(
      'query',
      v.object({
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/my',
    sValidator(
      'query',
      v.object({
        expand: v.optional(v.string()),
        includeFavourites: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/search',
    sValidator(
      'query',
      v.object({
        filterName: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
        owner: v.optional(v.string()),
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        orderBy: v.optional(
          v.picklist([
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
          ]),
          'name',
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        isSubstringMatch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/columns',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/columns',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ColumnRequestBodySchema),
    sValidator(
      'form',
      v.partial(
        v.strictObject({
          columns: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/columns',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/favourite',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/favourite',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/owner',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ChangeFilterOwnerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/permission',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/filter/:id/permission',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', SharePermissionInputBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/permission/:permissionId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/permission/:permissionId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
      v.partial(v.object({ groupname: v.string(), groupId: v.string(), expand: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/group', sValidator('json', AddGroupBeanSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/group',
    sValidator(
      'query',
      v.partial(
        v.object({
          groupname: v.string(),
          groupId: v.string(),
          swapGroup: v.string(),
          swapGroupId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group/bulk',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        groupId: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.optional(v.string(), ''),
                  v.metadata({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.metadata({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] }),
          ),
        ),
        groupName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        accessType: v.optional(v.string()),
        applicationKey: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group/member',
    sValidator(
      'query',
      v.object({
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        includeInactiveUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/group/user',
    sValidator('query', v.partial(v.object({ groupname: v.string(), groupId: v.string() }))),
    sValidator('json', UpdateUserToGroupBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/group/user',
    sValidator(
      'query',
      v.object({
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/groups/picker',
    sValidator(
      'query',
      v.object({
        accountId: v.optional(v.string()),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        excludeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        caseInsensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        userName: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/groupuserpicker',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        showAvatar: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fieldId: v.optional(v.string()),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        issueTypeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        avatarSize: v.optional(
          v.picklist([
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
          ]),
          'xsmall',
        ),
        caseInsensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        excludeConnectAddons: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeAiAgents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/instance/license', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/invalid-jqls-access-log',
    sValidator(
      'query',
      v.partial(
        v.object({
          userAccountId: v.string(),
          nextPageToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue',
    sValidator(
      'query',
      v.object({
        updateHistory: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        preferFieldAssociatedErrors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      v.partial(
        v.object({
          projectIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          projectKeys: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          issuetypeIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          issuetypeNames: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          expand: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes/:issueTypeId',
    sValidator('param', v.object({ projectIdOrKey: v.string(), issueTypeId: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/limit/adf/report',
    sValidator(
      'query',
      v.object({
        isReturningKeys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fieldType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/limit/report',
    sValidator(
      'query',
      v.object({
        isReturningKeys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/picker',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.metadata({ examples: ['query'] })),
          currentJQL: v.string(),
          currentIssueKey: v.string(),
          currentProjectId: v.string(),
          showSubTasks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          showSubTaskParent: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    sValidator('param', v.object({ propertyKey: v.string() })),
    sValidator('json', BulkIssuePropertyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/properties/:propertyKey',
    sValidator('param', v.object({ propertyKey: v.string() })),
    sValidator('json', IssueFilterForBulkPropertyDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/issue/unarchive', sValidator('json', IssueArchivalSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issue/watching', sValidator('json', IssueListSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issue/:issueIdOrKey',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '*all')),
          ),
        ),
        fieldsByKeys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand: v.optional(v.string()),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), 'null')),
          ),
        ),
        updateHistory: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        failFast: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        notifyUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        overrideScreenSecurity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        overrideEditableFlag: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        returnIssue: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand: v.optional(v.string(), ''),
      }),
    ),
    sValidator('json', IssueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({ deleteSubtasks: v.optional(v.picklist(['true', 'false']), 'false') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/assignee',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/attachments',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.strictObject({
              bytes: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              contentType: v.string(),
              empty: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              inputStream: v.object({}),
              name: v.string(),
              originalFilename: v.string(),
              resource: v.partial(
                v.strictObject({
                  contentAsByteArray: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  description: v.string(),
                  file: v.file(),
                  filename: v.string(),
                  inputStream: v.object({}),
                  open: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  readable: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  uri: v.pipe(v.string(), v.url()),
                  url: v.pipe(v.string(), v.url()),
                }),
              ),
              size: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            }),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/changelog',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/changelog/list',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator('json', IssueChangelogIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/comment',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        orderBy: v.optional(v.picklist(['created', '-created', '+created'])),
        expand: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/comment',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    sValidator('param', v.object({ issueIdOrKey: v.string(), id: v.string() })),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    sValidator('param', v.object({ issueIdOrKey: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        notifyUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        overrideEditableFlag: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand: v.optional(v.string()),
      }),
    ),
    sValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    sValidator('param', v.object({ issueIdOrKey: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/editmeta',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        overrideScreenSecurity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        overrideEditableFlag: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/notify',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/properties',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    sValidator('param', v.object({ issueIdOrKey: v.string(), propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    sValidator('param', v.object({ issueIdOrKey: v.string(), propertyKey: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    sValidator('param', v.object({ issueIdOrKey: v.string(), propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    sValidator(
      'param',
      v.object({ issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })) }),
    ),
    sValidator('query', v.partial(v.object({ globalId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator('json', RemoteIssueLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    sValidator(
      'param',
      v.object({ issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        globalId: v.pipe(
          v.string(),
          v.metadata({ examples: ['system=http://www.mycompany.com/support&id=1'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    sValidator('param', v.object({ issueIdOrKey: v.string(), linkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    sValidator(
      'param',
      v.object({
        issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        linkId: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
      }),
    ),
    sValidator('json', RemoteIssueLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    sValidator(
      'param',
      v.object({
        issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        linkId: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/transitions',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        expand: v.optional(v.string()),
        transitionId: v.optional(v.string()),
        skipRemoteOnlyCondition: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeUnavailableTransitions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        sortByOpsBarAndStatus: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/transitions',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        preferFieldAssociatedErrors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', IssueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          username: v.string(),
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
        startedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        expand: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        notifyUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        adjustEstimate: v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
        newEstimate: v.optional(v.string()),
        reduceBy: v.optional(v.string()),
        expand: v.optional(v.string(), ''),
        overrideEditableFlag: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', WorklogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        adjustEstimate: v.optional(v.picklist(['leave', 'auto']), 'auto'),
        overrideEditableFlag: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', WorklogIdsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/worklog/move',
    sValidator('param', v.object({ issueIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        adjustEstimate: v.optional(v.picklist(['leave', 'auto']), 'auto'),
        overrideEditableFlag: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', WorklogsMoveRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    sValidator('param', v.object({ issueIdOrKey: v.string(), id: v.string() })),
    sValidator('query', v.object({ expand: v.optional(v.string(), '') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    sValidator('param', v.object({ issueIdOrKey: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        notifyUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        adjustEstimate: v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
        newEstimate: v.optional(v.string()),
        expand: v.optional(v.string(), ''),
        overrideEditableFlag: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', WorklogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    sValidator('param', v.object({ issueIdOrKey: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        notifyUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        adjustEstimate: v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
        newEstimate: v.optional(v.string()),
        increaseBy: v.optional(v.string()),
        overrideEditableFlag: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties',
    sValidator('param', v.object({ issueIdOrKey: v.string(), worklogId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    sValidator(
      'param',
      v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    sValidator(
      'param',
      v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() }),
    ),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    sValidator(
      'param',
      v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/issueLink', sValidator('json', LinkIssueRequestJsonBeanSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issueLink/:linkId',
    sValidator('param', v.object({ linkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issueLink/:linkId',
    sValidator('param', v.object({ linkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issueLinkType', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issueLinkType', sValidator('json', IssueLinkTypeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    sValidator('param', v.object({ issueLinkTypeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    sValidator('param', v.object({ issueLinkTypeId: v.string() })),
    sValidator('json', IssueLinkTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    sValidator('param', v.object({ issueLinkTypeId: v.string() })),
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
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        onlyDefault: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        levelId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/project',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        issueSecuritySchemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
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
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateIssueSecuritySchemeRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/members',
    sValidator(
      'param',
      v.object({
        issueSecuritySchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        issueSecurityLevelId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId',
    sValidator('param', v.object({ schemeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level',
    sValidator('param', v.object({ schemeId: v.string() })),
    sValidator('json', AddSecuritySchemeLevelsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId',
    sValidator('param', v.object({ schemeId: v.string(), levelId: v.string() })),
    sValidator('json', UpdateIssueSecurityLevelDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId',
    sValidator('param', v.object({ schemeId: v.string(), levelId: v.string() })),
    sValidator('query', v.partial(v.object({ replaceWith: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId/member',
    sValidator('param', v.object({ schemeId: v.string(), levelId: v.string() })),
    sValidator('json', SecuritySchemeMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId/member/:memberId',
    sValidator(
      'param',
      v.object({ schemeId: v.string(), levelId: v.string(), memberId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issuetype', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issuetype', sValidator('json', IssueTypeCreateBeanSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issuetype/project',
    sValidator(
      'query',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        level: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issuetype/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/issuetype/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', IssueTypeUpdateBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetype/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ alternativeIssueTypeId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:id/alternatives',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetype/:id/avatar2',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        x: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        y: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:issueTypeId/properties',
    sValidator('param', v.object({ issueTypeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    sValidator('param', v.object({ issueTypeId: v.string(), propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    sValidator('param', v.object({ issueTypeId: v.string(), propertyKey: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    sValidator('param', v.object({ issueTypeId: v.string(), propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescheme',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id']), 'id'),
        expand: v.optional(v.string(), ''),
        queryString: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/issuetypescheme', sValidator('json', IssueTypeSchemeDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issuetypescheme/mapping',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        issueTypeSchemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescheme/project',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        projectId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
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
    sValidator(
      'param',
      v.object({
        issueTypeSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', IssueTypeSchemeUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId',
    sValidator(
      'param',
      v.object({
        issueTypeSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype',
    sValidator(
      'param',
      v.object({
        issueTypeSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', IssueTypeIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/move',
    sValidator(
      'param',
      v.object({
        issueTypeSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', OrderOfIssueTypesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/:issueTypeId',
    sValidator(
      'param',
      v.object({
        issueTypeSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueTypeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        queryString: v.optional(v.string(), ''),
        orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id']), 'id'),
        expand: v.optional(v.string(), ''),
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
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        issueTypeScreenSchemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/project',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        projectId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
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
    sValidator('param', v.object({ issueTypeScreenSchemeId: v.string() })),
    sValidator('json', IssueTypeScreenSchemeUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId',
    sValidator('param', v.object({ issueTypeScreenSchemeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping',
    sValidator('param', v.object({ issueTypeScreenSchemeId: v.string() })),
    sValidator('json', IssueTypeScreenSchemeMappingDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/default',
    sValidator('param', v.object({ issueTypeScreenSchemeId: v.string() })),
    sValidator('json', UpdateDefaultScreenSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/remove',
    sValidator('param', v.object({ issueTypeScreenSchemeId: v.string() })),
    sValidator('json', IssueTypeIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/project',
    sValidator(
      'param',
      v.object({
        issueTypeScreenSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        query: v.optional(v.string(), ''),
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
      v.partial(
        v.object({
          fieldName: v.pipe(v.string(), v.metadata({ examples: ['reporter'] })),
          fieldValue: v.string(),
          predicateName: v.string(),
          predicateValue: v.string(),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'EXPERIMENTAL. A hint for the maximum number of suggestions to return. Capped at 50 and may be ignored, in which case the default of 15 is used.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/jql/function/computation',
    sValidator(
      'query',
      v.object({
        functionKey: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        orderBy: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/function/computation',
    sValidator(
      'query',
      v.object({
        skipNotFoundPrecomputations: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', JqlFunctionPrecomputationUpdateRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/function/computation/search',
    sValidator('query', v.partial(v.object({ orderBy: v.string() }))),
    sValidator('json', JqlFunctionPrecomputationGetByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/jql/match', sValidator('json', IssuesAndJQLQueriesSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/jql/parse',
    sValidator(
      'query',
      v.object({ validation: v.optional(v.picklist(['strict', 'warn', 'none']), 'strict') }),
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
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        query: v.optional(v.string()),
        scope: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/license/approximateLicenseCount', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/license/approximateLicenseCount/product/:applicationKey',
    sValidator(
      'param',
      v.object({
        applicationKey: v.picklist([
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
      v.partial(
        v.object({
          projectKey: v.string(),
          projectId: v.string(),
          issueKey: v.string(),
          issueId: v.string(),
          permissions: v.pipe(
            v.string(),
            v.metadata({ examples: ['BROWSE_PROJECTS,EDIT_ISSUES'] }),
          ),
          projectUuid: v.string(),
          projectConfigurationUuid: v.string(),
          commentId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/mypreferences', sValidator('query', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/mypreferences',
    sValidator('query', v.object({ key: v.string() })),
    sValidator('json', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/mypreferences',
    sValidator('query', v.object({ key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/mypreferences/locale', (c) => { throw new Error('Not implemented') })
  .put('/rest/api/3/mypreferences/locale', sValidator('json', LocaleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/myself',
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        onlyDefault: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand: v.optional(v.string()),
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
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        notificationSchemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/notificationscheme/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateNotificationSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/notificationscheme/:id/notification',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AddNotificationsDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId',
    sValidator('param', v.object({ notificationSchemeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId/notification/:notificationId',
    sValidator('param', v.object({ notificationSchemeId: v.string(), notificationId: v.string() })),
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
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/permissionscheme',
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('json', PermissionSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId',
    sValidator(
      'param',
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/permissionscheme/:schemeId',
    sValidator(
      'param',
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('json', PermissionSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/permissionscheme/:schemeId',
    sValidator(
      'param',
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission',
    sValidator(
      'param',
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/permissionscheme/:schemeId/permission',
    sValidator(
      'param',
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('json', PermissionGrantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    sValidator(
      'param',
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    sValidator(
      'param',
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan',
    sValidator(
      'query',
      v.object({
        includeTrashed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeArchived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.string(), ''),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan',
    sValidator(
      'query',
      v.object({
        useGroupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', CreatePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        useGroupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        useGroupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/archive',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan/:planId/duplicate',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DuplicatePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string(), ''),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan/:planId/team/atlassian',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AddAtlassianTeamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        atlassianTeamId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        atlassianTeamId: v.string(),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        atlassianTeamId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan/:planId/team/planonly',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CreatePlanOnlyTeamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        planOnlyTeamId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        planOnlyTeamId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        planOnlyTeamId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/trash',
    sValidator(
      'param',
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/policies',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/policies/project/:projectIdOrKey',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/policies/project/:projectIdOrKey/policies',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator('json', SetProjectPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/policies/project/:projectIdOrKey/rules',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          ruleTypeIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/policies/project/:projectIdOrKey/validate',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator('json', ValidatePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/policies/:policyId/apply',
    sValidator('param', v.object({ policyId: v.string() })),
    sValidator('json', BulkProjectPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/policies/:policyId/remove',
    sValidator('param', v.object({ policyId: v.string() })),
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
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
        priorityName: v.optional(v.string(), ''),
        onlyDefault: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        expand: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/priority/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/priority/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdatePriorityDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rest/api/3/priority/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/priorityscheme',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        priorityId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeName: v.optional(v.string(), ''),
        onlyDefault: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        orderBy: v.optional(v.picklist(['name', '+name', '-name']), '+name'),
        expand: v.optional(v.string()),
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
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        query: v.optional(v.string(), ''),
        schemeId: v.string(),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/priorityscheme/:schemeId',
    sValidator(
      'param',
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdatePrioritySchemeRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/priorityscheme/:schemeId',
    sValidator(
      'param',
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priorityscheme/:schemeId/priorities',
    sValidator('param', v.object({ schemeId: v.string() })),
    sValidator(
      'query',
      v.object({ startAt: v.optional(v.string(), '0'), maxResults: v.optional(v.string(), '50') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priorityscheme/:schemeId/projects',
    sValidator('param', v.object({ schemeId: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        query: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project',
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.string(),
          recent: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          properties: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        }),
      ),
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
    sValidator('query', v.partial(v.object({ projectId: v.string(), templateKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project-template/remove-template',
    sValidator('query', v.object({ templateKey: v.string() })),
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
      v.partial(
        v.object({
          expand: v.string(),
          properties: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringListSchema),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/search',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        orderBy: v.optional(
          v.picklist([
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
          ]),
          'key',
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        keys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        query: v.optional(v.string()),
        typeKey: v.optional(v.string()),
        categoryId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        action: v.optional(v.picklist(['view', 'browse', 'edit', 'create']), 'view'),
        expand: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.picklist(['live', 'archived', 'deleted']), 'live')),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringListSchema),
          ),
        ),
        propertyQuery: v.optional(v.string()),
        nullsLast: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'EXPERIMENTAL. Sort projects without a last issue update last when ordering by lastIssueUpdatedTime. Ignored for other orderBy fields. Requires expand=insight.',
          ),
        ),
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
      v.object({
        projectTypeKey: v.picklist(['software', 'service_desk', 'business', 'product_discovery']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/type/:projectTypeKey/accessible',
    sValidator(
      'param',
      v.object({
        projectTypeKey: v.picklist(['software', 'service_desk', 'business', 'product_discovery']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.string(),
          properties: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey',
    sValidator(
      'param',
      v.object({ projectIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10001'] })) }),
    ),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('json', UpdateProjectDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey',
    sValidator(
      'param',
      v.object({ projectIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10001'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        enableUndo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/archive',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/avatar',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator('json', AvatarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/avatar/:id',
    sValidator(
      'param',
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/avatar2',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        x: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        y: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/avatars',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/classification-config',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator('json', UpdateDefaultProjectClassificationBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/component',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        orderBy: v.optional(
          v.picklist([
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
          ]),
        ),
        componentSource: v.optional(v.picklist(['jira', 'compass', 'auto']), 'jira'),
        query: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/components',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({ componentSource: v.optional(v.picklist(['jira', 'compass', 'auto']), 'jira') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/delete',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/features',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/features/:featureKey',
    sValidator('param', v.object({ projectIdOrKey: v.string(), featureKey: v.string() })),
    sValidator('json', ProjectFeatureStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/properties',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    sValidator('param', v.object({ projectIdOrKey: v.string(), propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    sValidator('param', v.object({ projectIdOrKey: v.string(), propertyKey: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    sValidator('param', v.object({ projectIdOrKey: v.string(), propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/restore',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/role',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        excludeInactiveUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ProjectRoleActorsUpdateBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ActorsMapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          user: v.pipe(v.string(), v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })),
          group: v.string(),
          groupId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/roledetails',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        currentMember: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        excludeConnectAddons: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        excludeOtherServiceRoles: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/statuses',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/version',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        orderBy: v.optional(
          v.picklist([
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
          ]),
        ),
        query: v.optional(v.string()),
        status: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/versions',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectId/email',
    sValidator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectId/email',
    sValidator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ProjectEmailAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectId/hierarchy',
    sValidator(
      'param',
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/issuesecuritylevelscheme',
    sValidator('param', v.object({ projectKeyOrId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/notificationscheme',
    sValidator('param', v.object({ projectKeyOrId: v.string() })),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/permissionscheme',
    sValidator('param', v.object({ projectKeyOrId: v.string() })),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectKeyOrId/permissionscheme',
    sValidator('param', v.object({ projectKeyOrId: v.string() })),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('json', IdBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/securitylevel',
    sValidator('param', v.object({ projectKeyOrId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/projectCategory', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/projectCategory', sValidator('json', ProjectCategorySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/projectCategory/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/projectCategory/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ProjectCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/projectCategory/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projects/fields',
    sValidator(
      'query',
      v.object({
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            '0',
          ),
          v.description(
            'The index of the first item to return in a page of results (page offset).',
          ),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.description('The maximum number of items to return per page.'),
          v.metadata({ default: 50 }),
        ),
        projectId: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The IDs of projects to return fields for.'),
              ),
            ),
          ),
          v.description('The IDs of projects to return fields for.'),
          v.metadata({ examples: [[10000, 10001]] }),
        ),
        workTypeId: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The IDs of work types (issue types) to return fields for.'),
              ),
            ),
          ),
          v.description('The IDs of work types (issue types) to return fields for.'),
          v.metadata({ examples: [[10000, 10001]] }),
        ),
        fieldId: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.description(
                    'The IDs of fields to return. If not provided, all fields are returned.',
                  ),
                  v.metadata({ examples: ['["summary","description"]'] }),
                ),
              ),
            ),
            v.description('The IDs of fields to return. If not provided, all fields are returned.'),
            v.metadata({ examples: [['summary', 'description']] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/key',
    sValidator(
      'query',
      v.partial(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['HSP'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/validProjectKey',
    sValidator(
      'query',
      v.partial(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['HSP'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/validProjectName',
    sValidator('query', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/redact', sValidator('json', BulkRedactionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/redact/status/:jobId',
    sValidator('param', v.object({ jobId: v.string() })),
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
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
        onlyDefault: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/resolution/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/resolution/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateResolutionDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/resolution/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ replaceWith: v.optional(v.string(), '') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/role', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/role', sValidator('json', CreateUpdateRoleRequestBeanSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/role/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/role/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CreateUpdateRoleRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/role/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', CreateUpdateRoleRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/role/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          swap: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/role/:id/actors',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/role/:id/actors',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ActorInputBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/role/:id/actors',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          user: v.pipe(v.string(), v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })),
          groupId: v.string(),
          group: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        queryString: v.optional(v.string(), ''),
        scope: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['GLOBAL', 'TEMPLATE', 'PROJECT'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/screens', sValidator('json', ScreenDetailsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/screens/addToDefault/:fieldId',
    sValidator('param', v.object({ fieldId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/tabs',
    sValidator(
      'query',
      v.object({
        screenId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tabId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResult: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/screens/:screenId',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', UpdateScreenDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/availableFields',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/tabs',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ projectKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ScreenableTabSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/screens/:screenId/tabs/:tabId',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ScreenableTabSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId/tabs/:tabId',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ projectKey: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        skipFieldAssociation: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Whether to skip associating the added field with projects linked to this screen. By default, adding a field to a screen tab also updates the field configuration of associated projects, making the field visible in issue experiences. When set to true, the field is added to the screen tab only and will not be visible in experiences such as issue view for associated projects unless the field association is updated separately.',
          ),
        ),
      }),
    ),
    sValidator('json', AddFieldBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id/move',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.string(),
      }),
    ),
    sValidator('json', MoveFieldBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/move/:pos',
    sValidator(
      'param',
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pos: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screenscheme',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.string(), ''),
        queryString: v.optional(v.string(), ''),
        orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/screenscheme', sValidator('json', ScreenSchemeDetailsSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/screenscheme/:screenSchemeId',
    sValidator('param', v.object({ screenSchemeId: v.string() })),
    sValidator('json', UpdateScreenSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screenscheme/:screenSchemeId',
    sValidator('param', v.object({ screenSchemeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/search',
    sValidator(
      'query',
      v.object({
        jql: v.optional(v.pipe(v.string(), v.metadata({ examples: ['project = HSP'] }))),
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        validateQuery: v.optional(
          v.picklist(['strict', 'warn', 'none', 'true', 'false']),
          'strict',
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '*navigable')),
          ),
        ),
        expand: v.optional(v.string()),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fieldsByKeys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        failFast: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      v.object({
        jql: v.optional(v.pipe(v.string(), v.metadata({ examples: ['project = HSP'] }))),
        nextPageToken: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<string>'] }))),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ examples: [114], default: 50 }),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), 'id')),
          ),
        ),
        expand: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<string>'] }))),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fieldsByKeys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        failFast: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        reconcileIssues: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        includeArchivedProjects: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/serverInfo', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/settings/columns', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/settings/columns',
    sValidator(
      'form',
      v.partial(
        v.strictObject({
          columns: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/status/:idOrName',
    sValidator('param', v.object({ idOrName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/statuscategory', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/statuscategory/:idOrKey',
    sValidator('param', v.object({ idOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses',
    sValidator(
      'query',
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/byNames',
    sValidator(
      'query',
      v.object({
        name: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        projectId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/search',
    sValidator(
      'query',
      v.object({
        projectId: v.optional(v.string()),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        searchString: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        statusCategory: v.optional(v.string()),
        includeGlobalStatuses: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/:statusId/project/:projectId/issueTypeUsages',
    sValidator('param', v.object({ statusId: v.string(), projectId: v.string() })),
    sValidator(
      'query',
      v.object({
        nextPageToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/:statusId/projectUsages',
    sValidator('param', v.object({ statusId: v.string() })),
    sValidator(
      'query',
      v.object({
        nextPageToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/:statusId/workflowUsages',
    sValidator('param', v.object({ statusId: v.string() })),
    sValidator(
      'query',
      v.object({
        nextPageToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/task/:taskId', sValidator('param', v.object({ taskId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/task/:taskId/cancel',
    sValidator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/uiModifications',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        expand: v.optional(v.string()),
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
    sValidator('param', v.object({ uiModificationId: v.string() })),
    sValidator('json', UpdateUiModificationDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/uiModifications/:uiModificationId',
    sValidator('param', v.object({ uiModificationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    sValidator(
      'param',
      v.object({ type: v.picklist(['project', 'issuetype', 'priority']), entityId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    sValidator(
      'param',
      v.object({ type: v.picklist(['project', 'issuetype', 'priority']), entityId: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        x: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        y: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/universal_avatar/type/:type/owner/:owningObjectId/avatar/:id',
    sValidator(
      'param',
      v.object({
        type: v.picklist(['project', 'issuetype', 'priority']),
        owningObjectId: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type',
    sValidator('param', v.object({ type: v.picklist(['issuetype', 'project', 'priority']) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          size: v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge']),
          format: v.picklist(['png', 'svg']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type/avatar/:id',
    sValidator(
      'param',
      v.object({
        type: v.picklist(['issuetype', 'project', 'priority']),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          size: v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge']),
          format: v.picklist(['png', 'svg']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type/owner/:entityId',
    sValidator(
      'param',
      v.object({ type: v.picklist(['issuetype', 'project', 'priority']), entityId: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          size: v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge']),
          format: v.picklist(['png', 'svg']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user',
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: v.string(),
          key: v.string(),
          expand: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/user', sValidator('json', NewUserDetailsSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/user',
    sValidator(
      'query',
      v.object({
        accountId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        username: v.optional(v.string()),
        key: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/assignable/multiProjectSearch',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        projectKeys: v.string(),
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/assignable/search',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        sessionId: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        project: v.optional(v.string()),
        issueKey: v.optional(v.string()),
        issueId: v.optional(v.string()),
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        actionDescriptorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        recommend: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        accountType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        appType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/bulk',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        username: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        accountId: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(128)),
                v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
              ),
            ),
          ),
          v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/bulk/migration',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        username: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/columns',
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/user/columns',
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.strictObject({
          columns: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/user/columns',
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/email',
    sValidator('query', v.object({ accountId: v.pipe(v.string(), v.maxCodePoints(128)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/email/bulk',
    sValidator(
      'query',
      v.object({
        accountId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(128))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/groups',
    sValidator(
      'query',
      v.object({
        accountId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        username: v.optional(v.string()),
        key: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/permission/search',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        permissions: v.string(),
        issueKey: v.optional(v.string()),
        projectKey: v.optional(v.string()),
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/picker',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        showAvatar: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        excludeAccountIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        avatarSize: v.optional(v.string()),
        excludeConnectUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/properties',
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: v.string(),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/properties/:propertyKey',
    sValidator('param', v.object({ propertyKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: v.string(),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/user/properties/:propertyKey',
    sValidator('param', v.object({ propertyKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: v.string(),
          username: v.string(),
        }),
      ),
    ),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/user/properties/:propertyKey',
    sValidator('param', v.object({ propertyKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: v.string(),
          username: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        property: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search/query',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search/query/key',
    sValidator(
      'query',
      v.object({
        query: v.string(),
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResult: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/viewissue/search',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        issueKey: v.optional(v.string()),
        projectKey: v.optional(v.string()),
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/users',
    sValidator(
      'query',
      v.object({
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        expand: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/users/search',
    sValidator(
      'query',
      v.object({
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        expand: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/version', sValidator('json', VersionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/version/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/version/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ moveFixIssuesTo: v.string(), moveAffectedIssuesTo: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id/mergeto/:moveIssuesTo',
    sValidator('param', v.object({ id: v.string(), moveIssuesTo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/move',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', VersionMoveBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/relatedIssueCounts',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/relatedwork',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id/relatedwork',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', VersionRelatedWorkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/relatedwork',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', VersionRelatedWorkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/removeAndSwap',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', DeleteAndReplaceVersionBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/unresolvedIssueCount',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/version/:versionId/relatedwork/:relatedWorkId',
    sValidator('param', v.object({ versionId: v.string(), relatedWorkId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/webhook',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          after: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('json', WorkflowHistoryListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/rule/config',
    sValidator(
      'query',
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['postfunction', 'condition', 'validator'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        keys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        workflowNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.pipe(v.string(), v.maxCodePoints(50)), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        withTags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.pipe(v.string(), v.maxCodePoints(20)), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(v.string()),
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
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        workflowName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.string()),
        queryString: v.optional(v.string()),
        orderBy: v.optional(
          v.picklist([
            'name',
            '-name',
            '+name',
            'created',
            '-created',
            '+created',
            'updated',
            '+updated',
            '-updated',
          ]),
        ),
        isActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflow/:entityId',
    sValidator('param', v.object({ entityId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/:workflowId/project/:projectId/issueTypeUsages',
    sValidator(
      'param',
      v.object({
        workflowId: v.string(),
        projectId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        nextPageToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/:workflowId/projectUsages',
    sValidator('param', v.object({ workflowId: v.string() })),
    sValidator(
      'query',
      v.object({
        nextPageToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/:workflowId/workflowSchemes',
    sValidator('param', v.object({ workflowId: v.string() })),
    sValidator(
      'query',
      v.object({
        nextPageToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflows', sValidator('json', WorkflowReadRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/workflows/capabilities',
    sValidator(
      'query',
      v.partial(
        v.object({ workflowId: v.string(), projectId: v.string(), issueTypeId: v.string() }),
      ),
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
      v.partial(
        v.object({
          startAt: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          expand: v.string(),
          queryString: v.string(),
          orderBy: v.string(),
          scope: v.string(),
          isActive: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          projectId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflowscheme', sValidator('json', WorkflowSchemeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/workflowscheme/project',
    sValidator(
      'query',
      v.object({
        projectId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: [10010] }),
            ),
          ),
          v.minLength(1),
          v.maxLength(100),
          v.check((input) => new Set(input).size === input.length),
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
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        returnDraftIfExists: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', WorkflowSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/:id/createdraft',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/default',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        returnDraftIfExists: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/default',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DefaultWorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/default',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          updateDraftIfNeeded: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', WorkflowSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/default',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/default',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', DefaultWorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/default',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
      }),
    ),
    sValidator('json', IssueTypeWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/:id/draft/publish',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator('json', PublishDraftWorkflowSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ workflowName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.object({ workflowName: v.string() })),
    sValidator('json', IssueTypesWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.object({ workflowName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        returnDraftIfExists: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
      }),
    ),
    sValidator('json', IssueTypeWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/workflow',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        workflowName: v.optional(v.string()),
        returnDraftIfExists: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/workflow',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.object({ workflowName: v.string() })),
    sValidator('json', IssueTypesWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/workflow',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        workflowName: v.string(),
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:workflowSchemeId/projectUsages',
    sValidator('param', v.object({ workflowSchemeId: v.string() })),
    sValidator(
      'query',
      v.object({
        nextPageToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/worklog/deleted',
    sValidator(
      'query',
      v.object({
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/worklog/list',
    sValidator('query', v.object({ expand: v.optional(v.string(), '') })),
    sValidator('json', WorklogIdsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/worklog/updated',
    sValidator(
      'query',
      v.object({
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        expand: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/addons/:addonKey/properties',
    sValidator('param', v.object({ addonKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    sValidator('param', v.object({ addonKey: v.string(), propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    sValidator('param', v.object({ addonKey: v.string(), propertyKey: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    sValidator('param', v.object({ addonKey: v.string(), propertyKey: v.string() })),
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
      v.partial(
        v.object({
          moduleKey: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/migration/field',
    sValidator(
      'header',
      v.object({
        'atlassian-transfer-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', ConnectCustomFieldValuesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/migration/properties/:entityType',
    sValidator(
      'param',
      v.object({
        entityType: v.picklist([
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
    sValidator(
      'header',
      v.object({
        'atlassian-transfer-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(v.array(EntityPropertyDetailsSchema), v.minLength(1), v.maxLength(50)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/atlassian-connect/1/migration/workflow/rule/search',
    sValidator(
      'header',
      v.object({
        'atlassian-transfer-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', WorkflowRulesSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task',
    sValidator('param', v.object({ connectKey: v.string(), jiraIssueFieldsKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task',
    sValidator('param', v.object({ connectKey: v.string(), jiraIssueFieldsKey: v.string() })),
    sValidator(
      'query',
      v.object({
        retriggerCompletedMigration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/service-registry',
    sValidator(
      'query',
      v.object({
        serviceIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(20),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/forge/1/app/properties', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/forge/1/app/properties/:propertyKey',
    sValidator('param', v.object({ propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/forge/1/app/properties/:propertyKey',
    sValidator('param', v.object({ propertyKey: v.string() })),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/forge/1/app/properties/:propertyKey',
    sValidator('param', v.object({ propertyKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/internal/api/latest/worklog/bulk',
    sValidator('json', BulkWorklogKeyRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
