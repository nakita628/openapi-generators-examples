import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  UserColumnRequestBodySchema,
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
    tbValidator('json', BulkStartAgentSessionsBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/agents/bulk/invoke/uniform',
    tbValidator('json', BulkStartUniformAgentSessionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/announcementBanner', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/announcementBanner',
    tbValidator('json', AnnouncementBannerConfigurationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/app/field/context/configuration/list',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        fieldContextId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        issueId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectKeyOrId: Type.Optional(Type.String()),
        issueTypeId: Type.Optional(Type.String()),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', ConfigurationsListParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/app/field/value',
    tbValidator(
      'query',
      Type.Object({
        generateChangelog: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        generateAppEvents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', MultipleCustomFieldValuesUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration',
    tbValidator('param', Type.Object({ fieldIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        fieldContextId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        issueId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectKeyOrId: Type.Optional(Type.String()),
        issueTypeId: Type.Optional(Type.String()),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration',
    tbValidator('param', Type.Object({ fieldIdOrKey: Type.String() })),
    tbValidator('json', CustomFieldConfigurationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/app/field/:fieldIdOrKey/value',
    tbValidator('param', Type.Object({ fieldIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        generateChangelog: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        generateAppEvents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', CustomFieldValueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/application-properties',
    tbValidator(
      'query',
      Type.Object({
        key: Type.Optional(Type.String()),
        permissionLevel: Type.Optional(Type.String()),
        keyFilter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/application-properties/advanced-settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/application-properties/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SimpleApplicationPropertyBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/applicationrole', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/applicationrole/:key',
    tbValidator('param', Type.Object({ key: Type.String({ examples: ['jira-software'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/content/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        redirect: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/attachment/meta', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/attachment/thumbnail/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        redirect: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fallbackToDefault: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/attachment/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/:id/expand/human',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/:id/expand/raw',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/auditing/record',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        from: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/avatar/:type/system',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union(
          [
            Type.Literal('issuetype'),
            Type.Literal('project'),
            Type.Literal('user'),
            Type.Literal('priority'),
          ],
          { examples: ['project'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/bulk/issues/delete',
    tbValidator('json', IssueBulkDeletePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/bulk/issues/fields',
    tbValidator(
      'query',
      Type.Object({
        issueIdsOrKeys: Type.String(),
        searchText: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        startingAfter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/bulk/issues/fields',
    tbValidator('json', IssueBulkEditPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/bulk/issues/move', tbValidator('json', IssueBulkMovePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/bulk/issues/transition',
    tbValidator(
      'query',
      Type.Object({
        issueIdsOrKeys: Type.String(),
        endingBefore: Type.Optional(Type.String()),
        startingAfter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/bulk/issues/transition',
    tbValidator('json', IssueBulkTransitionPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/bulk/issues/unwatch',
    tbValidator('json', IssueBulkWatchOrUnwatchPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/bulk/issues/watch',
    tbValidator('json', IssueBulkWatchOrUnwatchPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/bulk/queue/:taskId',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/changelog/bulkfetch',
    tbValidator('json', BulkChangelogRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/classification-levels',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Array(
            Type.Union(
              [Type.Literal('PUBLISHED'), Type.Literal('ARCHIVED'), Type.Literal('DRAFT')],
              { description: 'The status of the project classification.' },
            ),
            { uniqueItems: true },
          ),
        ),
        orderBy: Type.Optional(
          Type.Union([Type.Literal('rank'), Type.Literal('-rank'), Type.Literal('+rank')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/comment/list',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('json', IssueCommentListRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/comment/:commentId/properties',
    tbValidator('param', Type.Object({ commentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    tbValidator('param', Type.Object({ commentId: Type.String(), propertyKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    tbValidator('param', Type.Object({ commentId: Type.String(), propertyKey: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    tbValidator('param', Type.Object({ commentId: Type.String(), propertyKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/component',
    tbValidator(
      'query',
      Type.Object({
        projectIdsOrKeys: Type.Optional(Type.Array(Type.String())),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orderBy: Type.Optional(
          Type.Union([
            Type.Literal('description'),
            Type.Literal('-description'),
            Type.Literal('+description'),
            Type.Literal('name'),
            Type.Literal('-name'),
            Type.Literal('+name'),
          ]),
        ),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/component', tbValidator('json', ProjectComponentSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/component/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/component/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ProjectComponentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/component/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ moveIssuesTo: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/component/:id/relatedIssueCounts',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        query: Type.Optional(Type.String()),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/config/fieldschemes',
    tbValidator('json', CreateFieldAssociationSchemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/fields',
    tbValidator(
      'json',
      Type.Record(Type.String(), Type.Array(UpdateFieldAssociationsRequestItemSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/config/fieldschemes/fields',
    tbValidator('json', Type.Record(Type.String(), RemoveFieldAssociationsRequestItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/fields/parameters',
    tbValidator(
      'json',
      Type.Record(Type.String(), Type.Array(UpdateFieldSchemeParametersRequestSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/config/fieldschemes/fields/parameters',
    tbValidator('json', Type.Record(Type.String(), Type.Array(ParameterRemovalDetailsSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/projects',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectId: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/projects',
    tbValidator('json', Type.Record(Type.String(), FieldSchemeToProjectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/config/fieldschemes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateFieldAssociationSchemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/config/fieldschemes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/config/fieldschemes/:id/clone',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreateFieldAssociationSchemeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/fields',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fieldId: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/fields/:fieldId/parameters',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        fieldId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/config/fieldschemes/:id/projects',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        query: Type.Optional(
          Type.String({
            description:
              'Filters results to projects whose name, key or id contains the query, ignoring case.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/configuration', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/configuration/timetracking', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/configuration/timetracking',
    tbValidator('json', TimeTrackingProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/configuration/timetracking/list', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/configuration/timetracking/options', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/configuration/timetracking/options',
    tbValidator('json', TimeTrackingConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/customFieldOption/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.Union([Type.Literal('my'), Type.Literal('favourite')])),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/dashboard',
    tbValidator(
      'query',
      Type.Object({
        extendAdminPermissions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', DashboardDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/bulk/edit',
    tbValidator('json', BulkEditShareableEntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/dashboard/gadgets', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/dashboard/search',
    tbValidator(
      'query',
      Type.Object({
        dashboardName: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String({ maxLength: 128 })),
        owner: Type.Optional(Type.String()),
        groupname: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
        projectId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orderBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('description'),
              Type.Literal('-description'),
              Type.Literal('+description'),
              Type.Literal('favorite_count'),
              Type.Literal('-favorite_count'),
              Type.Literal('+favorite_count'),
              Type.Literal('id'),
              Type.Literal('-id'),
              Type.Literal('+id'),
              Type.Literal('is_favorite'),
              Type.Literal('-is_favorite'),
              Type.Literal('+is_favorite'),
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('+name'),
              Type.Literal('owner'),
              Type.Literal('-owner'),
              Type.Literal('+owner'),
            ],
            { default: 'name' },
          ),
        ),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('archived'), Type.Literal('deleted')], {
            default: 'active',
          }),
        ),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/gadget',
    tbValidator(
      'param',
      Type.Object({
        dashboardId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        moduleKey: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
        uri: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
        gadgetId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/dashboard/:dashboardId/gadget',
    tbValidator(
      'param',
      Type.Object({
        dashboardId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DashboardGadgetSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId',
    tbValidator(
      'param',
      Type.Object({
        dashboardId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        gadgetId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DashboardGadgetUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId',
    tbValidator(
      'param',
      Type.Object({
        dashboardId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        gadgetId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties',
    tbValidator('param', Type.Object({ dashboardId: Type.String(), itemId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    tbValidator(
      'param',
      Type.Object({
        dashboardId: Type.String(),
        itemId: Type.String(),
        propertyKey: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    tbValidator(
      'param',
      Type.Object({
        dashboardId: Type.String(),
        itemId: Type.String(),
        propertyKey: Type.String(),
      }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    tbValidator(
      'param',
      Type.Object({
        dashboardId: Type.String(),
        itemId: Type.String(),
        propertyKey: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        extendAdminPermissions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', DashboardDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/dashboard/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/dashboard/:id/copy',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        extendAdminPermissions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', DashboardDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/data-policy', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/data-policy/project',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.String({
            description:
              'A list of up to 50 project identifiers. This parameter accepts a comma-separated list.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/events', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/expression/analyse',
    tbValidator(
      'query',
      Type.Object({
        check: Type.Optional(
          Type.Union([Type.Literal('syntax'), Type.Literal('type'), Type.Literal('complexity')], {
            default: 'syntax',
          }),
        ),
      }),
    ),
    tbValidator('json', JiraExpressionForAnalysisSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/expression/eval',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('json', JiraExpressionEvalRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/expression/evaluate',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('json', JiraExpressionEvaluateRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/field', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/field', tbValidator('json', CustomFieldDefinitionJsonBeanSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/field/association',
    tbValidator('json', FieldAssociationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/association',
    tbValidator('json', FieldAssociationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/search',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(
          Type.Array(Type.Union([Type.Literal('custom'), Type.Literal('system')])),
        ),
        id: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
        query: Type.Optional(Type.String()),
        orderBy: Type.Optional(
          Type.Union([
            Type.Literal('contextsCount'),
            Type.Literal('-contextsCount'),
            Type.Literal('+contextsCount'),
            Type.Literal('lastUsed'),
            Type.Literal('-lastUsed'),
            Type.Literal('+lastUsed'),
            Type.Literal('name'),
            Type.Literal('-name'),
            Type.Literal('+name'),
            Type.Literal('screensCount'),
            Type.Literal('-screensCount'),
            Type.Literal('+screensCount'),
            Type.Literal('projectsCount'),
            Type.Literal('-projectsCount'),
            Type.Literal('+projectsCount'),
          ]),
        ),
        expand: Type.Optional(Type.String()),
        projectIds: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/search/trashed',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
        query: Type.Optional(Type.String()),
        expand: Type.Optional(
          Type.Union([
            Type.Literal('name'),
            Type.Literal('-name'),
            Type.Literal('+name'),
            Type.Literal('trashDate'),
            Type.Literal('-trashDate'),
            Type.Literal('+trashDate'),
            Type.Literal('plannedDeletionDate'),
            Type.Literal('-plannedDeletionDate'),
            Type.Literal('+plannedDeletionDate'),
            Type.Literal('projectsCount'),
            Type.Literal('-projectsCount'),
            Type.Literal('+projectsCount'),
          ]),
        ),
        orderBy: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator('json', UpdateCustomFieldDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/association/project',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        isAnyIssueType: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        isGlobalContext: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        contextId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator('json', CreateCustomFieldContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/defaultValue',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        contextId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/defaultValue',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator('json', CustomFieldContextDefaultValueUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/defaultValues',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        contextId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        issueTypeId: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/defaultValues',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator('json', CustomFieldContextDefaultValuesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/issuetypemapping',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        contextId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/mapping',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', ProjectIssueTypeMappingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/projectmapping',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        contextId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CustomFieldContextUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AddIssueTypesToContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype/remove',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', IssueTypeIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        optionId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        onlyOptions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', BulkCustomFieldOptionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', BulkCustomFieldOptionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/option/move',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', OrderOfCustomFieldOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId/issue',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        replaceWith: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        jql: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/project',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ProjectIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/project/remove',
    tbValidator(
      'param',
      Type.Object({
        fieldId: Type.String(),
        contextId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ProjectIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/contexts',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/screens',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option',
    tbValidator('param', Type.Object({ fieldKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldKey/option',
    tbValidator('param', Type.Object({ fieldKey: Type.String() })),
    tbValidator('json', IssueFieldOptionCreateBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/suggestions/edit',
    tbValidator('param', Type.Object({ fieldKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/suggestions/search',
    tbValidator('param', Type.Object({ fieldKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    tbValidator(
      'param',
      Type.Object({
        fieldKey: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    tbValidator(
      'param',
      Type.Object({
        fieldKey: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', IssueFieldOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    tbValidator(
      'param',
      Type.Object({
        fieldKey: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldKey/option/:optionId/issue',
    tbValidator(
      'param',
      Type.Object({
        fieldKey: Type.String(),
        optionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        replaceWith: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        jql: Type.Optional(Type.String()),
        overrideScreenSecurity: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        overrideEditableFlag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:id/restore',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:id/trash',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfiguration',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        isDefault: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        query: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/fieldconfiguration',
    tbValidator('json', FieldConfigurationDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfiguration/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', FieldConfigurationDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/fieldconfiguration/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfiguration/:id/fields',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfiguration/:id/fields',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', FieldConfigurationItemsDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/fieldconfigurationscheme',
    tbValidator('json', UpdateFieldConfigurationSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme/mapping',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fieldConfigurationSchemeId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { minItems: 1, maxItems: 50, uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme/project',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectId: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          { uniqueItems: true },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/project',
    tbValidator('json', FieldConfigurationSchemeProjectAssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateFieldConfigurationSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/fieldconfigurationscheme/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/:id/mapping',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AssociateFieldConfigurationsWithIssueTypesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/fieldconfigurationscheme/:id/mapping/delete',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', IssueTypeIdsToRemoveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/filter',
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.String()),
        overrideSharePermissions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/filter/defaultShareScope', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/filter/defaultShareScope',
    tbValidator('json', DefaultShareScopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/favourite',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/my',
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.String()),
        includeFavourites: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/search',
    tbValidator(
      'query',
      Type.Object({
        filterName: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String({ minLength: 0, maxLength: 128 })),
        owner: Type.Optional(Type.String()),
        groupname: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
        projectId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        orderBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('description'),
              Type.Literal('-description'),
              Type.Literal('+description'),
              Type.Literal('favourite_count'),
              Type.Literal('-favourite_count'),
              Type.Literal('+favourite_count'),
              Type.Literal('id'),
              Type.Literal('-id'),
              Type.Literal('+id'),
              Type.Literal('is_favourite'),
              Type.Literal('-is_favourite'),
              Type.Literal('+is_favourite'),
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('+name'),
              Type.Literal('owner'),
              Type.Literal('-owner'),
              Type.Literal('+owner'),
              Type.Literal('is_shared'),
              Type.Literal('-is_shared'),
              Type.Literal('+is_shared'),
            ],
            { default: 'name' },
          ),
        ),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.String()),
        overrideSharePermissions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        isSubstringMatch: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.String()),
        overrideSharePermissions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.String()),
        overrideSharePermissions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', FilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/columns',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/columns',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ColumnRequestBodySchema),
    tbValidator('form', ColumnRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/columns',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/favourite',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/favourite',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/owner',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ChangeFilterOwnerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/permission',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/filter/:id/permission',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SharePermissionInputBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/permission/:permissionId',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        permissionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/permission/:permissionId',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        permissionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/forge/panel/action/bulk/async',
    tbValidator('json', ForgePanelProjectPinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/forge/panel/action/bulk/status',
    tbValidator('json', ForgePanelProjectPinStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group',
    tbValidator(
      'query',
      Type.Object({
        groupname: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/group', tbValidator('json', AddGroupBeanSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/group',
    tbValidator(
      'query',
      Type.Object({
        groupname: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
        swapGroup: Type.Optional(Type.String()),
        swapGroupId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group/bulk',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        groupId: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.String({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'], default: '' }),
            ),
            { uniqueItems: true, examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] },
          ),
        ),
        groupName: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
        accessType: Type.Optional(Type.String()),
        applicationKey: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group/member',
    tbValidator(
      'query',
      Type.Object({
        groupname: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
        includeInactiveUsers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/group/user',
    tbValidator(
      'query',
      Type.Object({
        groupname: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateUserToGroupBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/group/user',
    tbValidator(
      'query',
      Type.Object({
        groupname: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/groups/picker',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(Type.String()),
        query: Type.Optional(Type.String({ examples: ['query'] })),
        exclude: Type.Optional(Type.Array(Type.String())),
        excludeId: Type.Optional(Type.Array(Type.String())),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        caseInsensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        userName: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/groupuserpicker',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        showAvatar: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fieldId: Type.Optional(Type.String()),
        projectId: Type.Optional(Type.Array(Type.String())),
        issueTypeId: Type.Optional(Type.Array(Type.String())),
        avatarSize: Type.Optional(
          Type.Union(
            [
              Type.Literal('xsmall'),
              Type.Literal('xsmall@2x'),
              Type.Literal('xsmall@3x'),
              Type.Literal('small'),
              Type.Literal('small@2x'),
              Type.Literal('small@3x'),
              Type.Literal('medium'),
              Type.Literal('medium@2x'),
              Type.Literal('medium@3x'),
              Type.Literal('large'),
              Type.Literal('large@2x'),
              Type.Literal('large@3x'),
              Type.Literal('xlarge'),
              Type.Literal('xlarge@2x'),
              Type.Literal('xlarge@3x'),
              Type.Literal('xxlarge'),
              Type.Literal('xxlarge@2x'),
              Type.Literal('xxlarge@3x'),
              Type.Literal('xxxlarge'),
              Type.Literal('xxxlarge@2x'),
              Type.Literal('xxxlarge@3x'),
            ],
            { default: 'xsmall' },
          ),
        ),
        caseInsensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        excludeConnectAddons: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeAiAgents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/instance/license', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/invalid-jqls-access-log',
    tbValidator(
      'query',
      Type.Object({
        userAccountId: Type.Optional(Type.String()),
        nextPageToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue',
    tbValidator(
      'query',
      Type.Object({
        updateHistory: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        preferFieldAssociatedErrors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', IssueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/issue/archive', tbValidator('json', IssueArchivalSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issue/archive', tbValidator('json', ArchiveIssueAsyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issue/bulk', tbValidator('json', IssuesUpdateBeanSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/issue/bulkfetch',
    tbValidator('json', BulkFetchIssueRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/createmeta',
    tbValidator(
      'query',
      Type.Object({
        projectIds: Type.Optional(Type.Array(Type.String())),
        projectKeys: Type.Optional(Type.Array(Type.String())),
        issuetypeIds: Type.Optional(Type.Array(Type.String())),
        issuetypeNames: Type.Optional(Type.Array(Type.String())),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/createmeta/:projectIdOrKey/issuetypes/:issueTypeId',
    tbValidator(
      'param',
      Type.Object({ projectIdOrKey: Type.String(), issueTypeId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/limit/adf/report',
    tbValidator(
      'query',
      Type.Object({
        isReturningKeys: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fieldType: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/limit/report',
    tbValidator(
      'query',
      Type.Object({
        isReturningKeys: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/picker',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['query'] })),
        currentJQL: Type.Optional(Type.String()),
        currentIssueKey: Type.Optional(Type.String()),
        currentProjectId: Type.Optional(Type.String()),
        showSubTasks: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        showSubTaskParent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/issue/properties', tbValidator('json', IssueEntityPropertiesSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/issue/properties/multi',
    tbValidator('json', MultiIssueEntityPropertiesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/properties/:propertyKey',
    tbValidator('param', Type.Object({ propertyKey: Type.String() })),
    tbValidator('json', BulkIssuePropertyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/properties/:propertyKey',
    tbValidator('param', Type.Object({ propertyKey: Type.String() })),
    tbValidator('json', IssueFilterForBulkPropertyDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/unarchive',
    tbValidator('json', IssueArchivalSyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/issue/watching', tbValidator('json', IssueListSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issue/:issueIdOrKey',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '*all' })))),
        fieldsByKeys: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(Type.String()),
        properties: Type.Optional(Type.Array(Type.Optional(Type.String({ default: 'null' })))),
        updateHistory: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        failFast: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        notifyUsers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        overrideScreenSecurity: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        overrideEditableFlag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        returnIssue: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    tbValidator('json', IssueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        deleteSubtasks: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/assignee',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/attachments',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'form',
      Type.Array(
        Type.Object(
          {
            bytes: Type.Optional(Type.Array(Type.String())),
            contentType: Type.Optional(Type.String()),
            empty: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            inputStream: Type.Optional(Type.Object({})),
            name: Type.Optional(Type.String()),
            originalFilename: Type.Optional(Type.String()),
            resource: Type.Optional(
              Type.Object(
                {
                  contentAsByteArray: Type.Optional(Type.Array(Type.String())),
                  description: Type.Optional(Type.String()),
                  file: Type.Optional(Type.String()),
                  filename: Type.Optional(Type.String()),
                  inputStream: Type.Optional(Type.Object({})),
                  open: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  readable: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  uri: Type.Optional(Type.String({ format: 'uri' })),
                  url: Type.Optional(Type.String()),
                },
                { additionalProperties: false },
              ),
            ),
            size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/changelog',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/changelog/list',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator('json', IssueChangelogIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/comment',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orderBy: Type.Optional(
          Type.Union([Type.Literal('created'), Type.Literal('-created'), Type.Literal('+created')]),
        ),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/comment',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), id: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        notifyUsers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        overrideEditableFlag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/editmeta',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        overrideScreenSecurity: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        overrideEditableFlag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/notify',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator('json', NotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/properties',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), propertyKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), propertyKey: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), propertyKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String({ examples: ['10000'] }) })),
    tbValidator('query', Type.Object({ globalId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator('json', RemoteIssueLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String({ examples: ['10000'] }) })),
    tbValidator(
      'query',
      Type.Object({
        globalId: Type.String({ examples: ['system=http://www.mycompany.com/support&id=1'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), linkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    tbValidator(
      'param',
      Type.Object({
        issueIdOrKey: Type.String({ examples: ['10000'] }),
        linkId: Type.String({ examples: ['10000'] }),
      }),
    ),
    tbValidator('json', RemoteIssueLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    tbValidator(
      'param',
      Type.Object({
        issueIdOrKey: Type.String({ examples: ['10000'] }),
        linkId: Type.String({ examples: ['10000'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/transitions',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.String()),
        transitionId: Type.Optional(Type.String()),
        skipRemoteOnlyCondition: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeUnavailableTransitions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sortByOpsBarAndStatus: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/transitions',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        preferFieldAssociatedErrors: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', IssueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(
          Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5000' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startedAfter: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startedBefore: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        notifyUsers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        adjustEstimate: Type.Optional(
          Type.Union(
            [
              Type.Literal('new'),
              Type.Literal('leave'),
              Type.Literal('manual'),
              Type.Literal('auto'),
            ],
            { default: 'auto' },
          ),
        ),
        newEstimate: Type.Optional(Type.String()),
        reduceBy: Type.Optional(Type.String()),
        expand: Type.Optional(Type.String({ default: '' })),
        overrideEditableFlag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', WorklogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        adjustEstimate: Type.Optional(
          Type.Union([Type.Literal('leave'), Type.Literal('auto')], { default: 'auto' }),
        ),
        overrideEditableFlag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', WorklogIdsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/worklog/move',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        adjustEstimate: Type.Optional(
          Type.Union([Type.Literal('leave'), Type.Literal('auto')], { default: 'auto' }),
        ),
        overrideEditableFlag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', WorklogsMoveRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), id: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String({ default: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        notifyUsers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        adjustEstimate: Type.Optional(
          Type.Union(
            [
              Type.Literal('new'),
              Type.Literal('leave'),
              Type.Literal('manual'),
              Type.Literal('auto'),
            ],
            { default: 'auto' },
          ),
        ),
        newEstimate: Type.Optional(Type.String()),
        expand: Type.Optional(Type.String({ default: '' })),
        overrideEditableFlag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', WorklogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        notifyUsers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        adjustEstimate: Type.Optional(
          Type.Union(
            [
              Type.Literal('new'),
              Type.Literal('leave'),
              Type.Literal('manual'),
              Type.Literal('auto'),
            ],
            { default: 'auto' },
          ),
        ),
        newEstimate: Type.Optional(Type.String()),
        increaseBy: Type.Optional(Type.String()),
        overrideEditableFlag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties',
    tbValidator('param', Type.Object({ issueIdOrKey: Type.String(), worklogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    tbValidator(
      'param',
      Type.Object({
        issueIdOrKey: Type.String(),
        worklogId: Type.String(),
        propertyKey: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    tbValidator(
      'param',
      Type.Object({
        issueIdOrKey: Type.String(),
        worklogId: Type.String(),
        propertyKey: Type.String(),
      }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    tbValidator(
      'param',
      Type.Object({
        issueIdOrKey: Type.String(),
        worklogId: Type.String(),
        propertyKey: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/issueLink', tbValidator('json', LinkIssueRequestJsonBeanSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issueLink/:linkId',
    tbValidator('param', Type.Object({ linkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issueLink/:linkId',
    tbValidator('param', Type.Object({ linkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issueLinkType', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issueLinkType', tbValidator('json', IssueLinkTypeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    tbValidator('param', Type.Object({ issueLinkTypeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    tbValidator('param', Type.Object({ issueLinkTypeId: Type.String() })),
    tbValidator('json', IssueLinkTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    tbValidator('param', Type.Object({ issueLinkTypeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issues/archive/export',
    tbValidator('json', ArchivedIssuesFilterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issuesecurityschemes', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/issuesecurityschemes',
    tbValidator('json', CreateIssueSecuritySchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/level',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        id: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        schemeId: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        onlyDefault: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/level/default',
    tbValidator('json', SetDefaultLevelsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/level/member',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        id: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        schemeId: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        levelId: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/project',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        issueSecuritySchemeId: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        projectId: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/project',
    tbValidator('json', AssociateSecuritySchemeWithProjectDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/search',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        id: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        projectId: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateIssueSecuritySchemeRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/members',
    tbValidator(
      'param',
      Type.Object({
        issueSecuritySchemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        issueSecurityLevelId: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId',
    tbValidator('param', Type.Object({ schemeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level',
    tbValidator('param', Type.Object({ schemeId: Type.String() })),
    tbValidator('json', AddSecuritySchemeLevelsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId',
    tbValidator('param', Type.Object({ schemeId: Type.String(), levelId: Type.String() })),
    tbValidator('json', UpdateIssueSecurityLevelDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId',
    tbValidator('param', Type.Object({ schemeId: Type.String(), levelId: Type.String() })),
    tbValidator('query', Type.Object({ replaceWith: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId/member',
    tbValidator('param', Type.Object({ schemeId: Type.String(), levelId: Type.String() })),
    tbValidator('json', SecuritySchemeMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuesecurityschemes/:schemeId/level/:levelId/member/:memberId',
    tbValidator(
      'param',
      Type.Object({ schemeId: Type.String(), levelId: Type.String(), memberId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issuetype', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/issuetype', tbValidator('json', IssueTypeCreateBeanSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issuetype/project',
    tbValidator(
      'query',
      Type.Object({
        projectId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        level: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetype/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', IssueTypeUpdateBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetype/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ alternativeIssueTypeId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:id/alternatives',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetype/:id/avatar2',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        x: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        y: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:issueTypeId/properties',
    tbValidator('param', Type.Object({ issueTypeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    tbValidator('param', Type.Object({ issueTypeId: Type.String(), propertyKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    tbValidator('param', Type.Object({ issueTypeId: Type.String(), propertyKey: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    tbValidator('param', Type.Object({ issueTypeId: Type.String(), propertyKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescheme',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        orderBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('+name'),
              Type.Literal('id'),
              Type.Literal('-id'),
              Type.Literal('+id'),
            ],
            { default: 'id' },
          ),
        ),
        expand: Type.Optional(Type.String({ default: '' })),
        queryString: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/issuetypescheme', tbValidator('json', IssueTypeSchemeDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issuetypescheme/mapping',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        issueTypeSchemeId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescheme/project',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectId: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          { uniqueItems: true },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/project',
    tbValidator('json', IssueTypeSchemeProjectAssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId',
    tbValidator(
      'param',
      Type.Object({
        issueTypeSchemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', IssueTypeSchemeUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId',
    tbValidator(
      'param',
      Type.Object({
        issueTypeSchemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype',
    tbValidator(
      'param',
      Type.Object({
        issueTypeSchemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', IssueTypeIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/move',
    tbValidator(
      'param',
      Type.Object({
        issueTypeSchemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', OrderOfIssueTypesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/:issueTypeId',
    tbValidator(
      'param',
      Type.Object({
        issueTypeSchemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        issueTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        queryString: Type.Optional(Type.String({ default: '' })),
        orderBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('+name'),
              Type.Literal('id'),
              Type.Literal('-id'),
              Type.Literal('+id'),
            ],
            { default: 'id' },
          ),
        ),
        expand: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetypescreenscheme',
    tbValidator('json', IssueTypeScreenSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/mapping',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        issueTypeScreenSchemeId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/project',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectId: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          { uniqueItems: true },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/project',
    tbValidator('json', IssueTypeScreenSchemeProjectAssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId',
    tbValidator('param', Type.Object({ issueTypeScreenSchemeId: Type.String() })),
    tbValidator('json', IssueTypeScreenSchemeUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId',
    tbValidator('param', Type.Object({ issueTypeScreenSchemeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping',
    tbValidator('param', Type.Object({ issueTypeScreenSchemeId: Type.String() })),
    tbValidator('json', IssueTypeScreenSchemeMappingDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/default',
    tbValidator('param', Type.Object({ issueTypeScreenSchemeId: Type.String() })),
    tbValidator('json', UpdateDefaultScreenSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/remove',
    tbValidator('param', Type.Object({ issueTypeScreenSchemeId: Type.String() })),
    tbValidator('json', IssueTypeIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/project',
    tbValidator(
      'param',
      Type.Object({
        issueTypeScreenSchemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/jql/autocompletedata', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/jql/autocompletedata',
    tbValidator('json', SearchAutoCompleteFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/jql/autocompletedata/suggestions',
    tbValidator(
      'query',
      Type.Object({
        fieldName: Type.Optional(Type.String({ examples: ['reporter'] })),
        fieldValue: Type.Optional(Type.String()),
        predicateName: Type.Optional(Type.String()),
        predicateValue: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/jql/function/computation',
    tbValidator(
      'query',
      Type.Object({
        functionKey: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orderBy: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/function/computation',
    tbValidator(
      'query',
      Type.Object({
        skipNotFoundPrecomputations: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', JqlFunctionPrecomputationUpdateRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/function/computation/search',
    tbValidator('query', Type.Object({ orderBy: Type.Optional(Type.String()) })),
    tbValidator('json', JqlFunctionPrecomputationGetByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/jql/match', tbValidator('json', IssuesAndJQLQueriesSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/jql/parse',
    tbValidator(
      'query',
      Type.Object({
        validation: Type.Optional(
          Type.Union([Type.Literal('strict'), Type.Literal('warn'), Type.Literal('none')], {
            default: 'strict',
          }),
        ),
      }),
    ),
    tbValidator('json', JqlQueriesToParseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/pdcleaner',
    tbValidator('json', JQLPersonalDataMigrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/jql/sanitize', tbValidator('json', JqlQueriesToSanitizeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/label',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        scope: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/license/approximateLicenseCount', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/license/approximateLicenseCount/product/:applicationKey',
    tbValidator(
      'param',
      Type.Object({
        applicationKey: Type.Union([
          Type.Literal('jira-core'),
          Type.Literal('jira-product-discovery'),
          Type.Literal('jira-software'),
          Type.Literal('jira-servicedesk'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/mypermissions',
    tbValidator(
      'query',
      Type.Object({
        projectKey: Type.Optional(Type.String()),
        projectId: Type.Optional(Type.String()),
        issueKey: Type.Optional(Type.String()),
        issueId: Type.Optional(Type.String()),
        permissions: Type.Optional(Type.String({ examples: ['BROWSE_PROJECTS,EDIT_ISSUES'] })),
        projectUuid: Type.Optional(Type.String()),
        projectConfigurationUuid: Type.Optional(Type.String()),
        commentId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/mypreferences',
    tbValidator('query', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/mypreferences',
    tbValidator('query', Type.Object({ key: Type.String() })),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/mypreferences',
    tbValidator('query', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/mypreferences/locale', (c) => { throw new Error('Not implemented') })
  .put('/rest/api/3/mypreferences/locale', tbValidator('json', LocaleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/myself',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        id: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
        projectId: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
        onlyDefault: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/notificationscheme',
    tbValidator('json', CreateNotificationSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme/project',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        notificationSchemeId: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
        projectId: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/notificationscheme/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateNotificationSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/notificationscheme/:id/notification',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AddNotificationsDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId',
    tbValidator('param', Type.Object({ notificationSchemeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId/notification/:notificationId',
    tbValidator(
      'param',
      Type.Object({ notificationSchemeId: Type.String(), notificationId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/permissions', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/permissions/check',
    tbValidator('json', BulkPermissionsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/permissions/project',
    tbValidator('json', PermissionsKeysBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/permissionscheme',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('json', PermissionSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId',
    tbValidator(
      'param',
      Type.Object({
        schemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/permissionscheme/:schemeId',
    tbValidator(
      'param',
      Type.Object({
        schemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('json', PermissionSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/permissionscheme/:schemeId',
    tbValidator(
      'param',
      Type.Object({
        schemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission',
    tbValidator(
      'param',
      Type.Object({
        schemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/permissionscheme/:schemeId/permission',
    tbValidator(
      'param',
      Type.Object({
        schemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('json', PermissionGrantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    tbValidator(
      'param',
      Type.Object({
        schemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        permissionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    tbValidator(
      'param',
      Type.Object({
        schemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        permissionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan',
    tbValidator(
      'query',
      Type.Object({
        includeTrashed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeArchived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        cursor: Type.Optional(Type.String({ default: '' })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan',
    tbValidator(
      'query',
      Type.Object({
        useGroupId: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', CreatePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        useGroupId: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        useGroupId: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/archive',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan/:planId/duplicate',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DuplicatePlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String({ default: '' })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan/:planId/team/atlassian',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AddAtlassianTeamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        atlassianTeamId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        atlassianTeamId: Type.String(),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/plans/plan/:planId/team/atlassian/:atlassianTeamId',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        atlassianTeamId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/plans/plan/:planId/team/planonly',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreatePlanOnlyTeamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        planOnlyTeamId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        planOnlyTeamId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/plans/plan/:planId/team/planonly/:planOnlyTeamId',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        planOnlyTeamId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/plans/plan/:planId/trash',
    tbValidator(
      'param',
      Type.Object({
        planId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/policies',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/policies/project/:projectIdOrKey',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/policies/project/:projectIdOrKey/policies',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator('json', SetProjectPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/policies/project/:projectIdOrKey/rules',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ ruleTypeIds: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/policies/project/:projectIdOrKey/validate',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator('json', ValidatePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/policies/:policyId/apply',
    tbValidator('param', Type.Object({ policyId: Type.String() })),
    tbValidator('json', BulkProjectPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/policies/:policyId/remove',
    tbValidator('param', Type.Object({ policyId: Type.String() })),
    tbValidator('json', BulkProjectPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/priority', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/priority', tbValidator('json', CreatePriorityDetailsSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/priority/default',
    tbValidator('json', SetDefaultPriorityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/priority/move', tbValidator('json', ReorderIssuePrioritiesSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/priority/search',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        id: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
        projectId: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
        priorityName: Type.Optional(Type.String({ default: '' })),
        onlyDefault: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priority/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/priority/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdatePriorityDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/priority/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priorityscheme',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        priorityId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        schemeId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        schemeName: Type.Optional(Type.String({ default: '' })),
        onlyDefault: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        orderBy: Type.Optional(
          Type.Union([Type.Literal('name'), Type.Literal('+name'), Type.Literal('-name')], {
            default: '+name',
          }),
        ),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/priorityscheme',
    tbValidator('json', CreatePrioritySchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/priorityscheme/mappings',
    tbValidator('json', SuggestedMappingsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priorityscheme/priorities/available',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        query: Type.Optional(Type.String({ default: '' })),
        schemeId: Type.String(),
        exclude: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/priorityscheme/:schemeId',
    tbValidator(
      'param',
      Type.Object({
        schemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdatePrioritySchemeRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/priorityscheme/:schemeId',
    tbValidator(
      'param',
      Type.Object({
        schemeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priorityscheme/:schemeId/priorities',
    tbValidator('param', Type.Object({ schemeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priorityscheme/:schemeId/projects',
    tbValidator('param', Type.Object({ schemeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        projectId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        query: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project',
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.String()),
        recent: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        properties: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/project', tbValidator('json', CreateProjectDetailsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/project-template',
    tbValidator('json', ProjectCustomTemplateCreateRequestDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project-template/edit-template',
    tbValidator('json', EditTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project-template/live-template',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(Type.String()),
        templateKey: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project-template/remove-template',
    tbValidator('query', Type.Object({ templateKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project-template/save-template',
    tbValidator('json', SaveTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/recent',
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.String()),
        properties: Type.Optional(Type.Array(StringListSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/search',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orderBy: Type.Optional(
          Type.Union(
            [
              Type.Literal('category'),
              Type.Literal('-category'),
              Type.Literal('+category'),
              Type.Literal('key'),
              Type.Literal('-key'),
              Type.Literal('+key'),
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('+name'),
              Type.Literal('owner'),
              Type.Literal('-owner'),
              Type.Literal('+owner'),
              Type.Literal('issueCount'),
              Type.Literal('-issueCount'),
              Type.Literal('+issueCount'),
              Type.Literal('lastIssueUpdatedDate'),
              Type.Literal('-lastIssueUpdatedDate'),
              Type.Literal('+lastIssueUpdatedDate'),
              Type.Literal('archivedDate'),
              Type.Literal('+archivedDate'),
              Type.Literal('-archivedDate'),
              Type.Literal('deletedDate'),
              Type.Literal('+deletedDate'),
              Type.Literal('-deletedDate'),
            ],
            { default: 'key' },
          ),
        ),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        keys: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
        query: Type.Optional(Type.String()),
        typeKey: Type.Optional(Type.String()),
        categoryId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        action: Type.Optional(
          Type.Union(
            [
              Type.Literal('view'),
              Type.Literal('browse'),
              Type.Literal('edit'),
              Type.Literal('create'),
            ],
            { default: 'view' },
          ),
        ),
        expand: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.Union(
                [Type.Literal('live'), Type.Literal('archived'), Type.Literal('deleted')],
                { default: 'live' },
              ),
            ),
          ),
        ),
        properties: Type.Optional(Type.Array(StringListSchema)),
        propertyQuery: Type.Optional(Type.String()),
        nullsLast: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/project/type', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/project/type/accessible', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/project/type/:projectTypeKey',
    tbValidator(
      'param',
      Type.Object({
        projectTypeKey: Type.Union([
          Type.Literal('software'),
          Type.Literal('service_desk'),
          Type.Literal('business'),
          Type.Literal('product_discovery'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/type/:projectTypeKey/accessible',
    tbValidator(
      'param',
      Type.Object({
        projectTypeKey: Type.Union([
          Type.Literal('software'),
          Type.Literal('service_desk'),
          Type.Literal('business'),
          Type.Literal('product_discovery'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.String()),
        properties: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String({ examples: ['10001'] }) })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('json', UpdateProjectDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String({ examples: ['10001'] }) })),
    tbValidator(
      'query',
      Type.Object({
        enableUndo: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/archive',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/avatar',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator('json', AvatarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/avatar/:id',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrKey: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/avatar2',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        x: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        y: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/avatars',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/classification-config',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator('json', UpdateDefaultProjectClassificationBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/classification-level/default',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/component',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orderBy: Type.Optional(
          Type.Union([
            Type.Literal('description'),
            Type.Literal('-description'),
            Type.Literal('+description'),
            Type.Literal('issueCount'),
            Type.Literal('-issueCount'),
            Type.Literal('+issueCount'),
            Type.Literal('lead'),
            Type.Literal('-lead'),
            Type.Literal('+lead'),
            Type.Literal('name'),
            Type.Literal('-name'),
            Type.Literal('+name'),
          ]),
        ),
        componentSource: Type.Optional(
          Type.Union([Type.Literal('jira'), Type.Literal('compass'), Type.Literal('auto')], {
            default: 'jira',
          }),
        ),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/components',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        componentSource: Type.Optional(
          Type.Union([Type.Literal('jira'), Type.Literal('compass'), Type.Literal('auto')], {
            default: 'jira',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/delete',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/features',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/features/:featureKey',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String(), featureKey: Type.String() })),
    tbValidator('json', ProjectFeatureStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/properties',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    tbValidator(
      'param',
      Type.Object({ projectIdOrKey: Type.String(), propertyKey: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    tbValidator(
      'param',
      Type.Object({ projectIdOrKey: Type.String(), propertyKey: Type.String() }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    tbValidator(
      'param',
      Type.Object({ projectIdOrKey: Type.String(), propertyKey: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/restore',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/role',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrKey: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        excludeInactiveUsers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrKey: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ProjectRoleActorsUpdateBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrKey: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ActorsMapSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    tbValidator(
      'param',
      Type.Object({
        projectIdOrKey: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        user: Type.Optional(Type.String({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })),
        group: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/roledetails',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        currentMember: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        excludeConnectAddons: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        excludeOtherServiceRoles: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/statuses',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/version',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orderBy: Type.Optional(
          Type.Union([
            Type.Literal('description'),
            Type.Literal('-description'),
            Type.Literal('+description'),
            Type.Literal('name'),
            Type.Literal('-name'),
            Type.Literal('+name'),
            Type.Literal('releaseDate'),
            Type.Literal('-releaseDate'),
            Type.Literal('+releaseDate'),
            Type.Literal('sequence'),
            Type.Literal('-sequence'),
            Type.Literal('+sequence'),
            Type.Literal('startDate'),
            Type.Literal('-startDate'),
            Type.Literal('+startDate'),
          ]),
        ),
        query: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/versions',
    tbValidator('param', Type.Object({ projectIdOrKey: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectId/email',
    tbValidator(
      'param',
      Type.Object({
        projectId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectId/email',
    tbValidator(
      'param',
      Type.Object({
        projectId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ProjectEmailAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectId/hierarchy',
    tbValidator(
      'param',
      Type.Object({
        projectId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/issuesecuritylevelscheme',
    tbValidator('param', Type.Object({ projectKeyOrId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/notificationscheme',
    tbValidator('param', Type.Object({ projectKeyOrId: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/permissionscheme',
    tbValidator('param', Type.Object({ projectKeyOrId: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectKeyOrId/permissionscheme',
    tbValidator('param', Type.Object({ projectKeyOrId: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('json', IdBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/securitylevel',
    tbValidator('param', Type.Object({ projectKeyOrId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/projectCategory', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/projectCategory', tbValidator('json', ProjectCategorySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/projectCategory/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/projectCategory/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ProjectCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/projectCategory/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projects/fields',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectId: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          { description: 'The IDs of projects to return fields for.', examples: [[10000, 10001]] },
        ),
        workTypeId: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          {
            description: 'The IDs of work types (issue types) to return fields for.',
            examples: [[10000, 10001]],
          },
        ),
        fieldId: Type.Optional(
          Type.Array(
            Type.String({
              description: 'The IDs of fields to return. If not provided, all fields are returned.',
              examples: ['["summary","description"]'],
            }),
            {
              description: 'The IDs of fields to return. If not provided, all fields are returned.',
              examples: [['summary', 'description']],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/key',
    tbValidator('query', Type.Object({ key: Type.Optional(Type.String({ examples: ['HSP'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/validProjectKey',
    tbValidator('query', Type.Object({ key: Type.Optional(Type.String({ examples: ['HSP'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/validProjectName',
    tbValidator('query', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/redact', tbValidator('json', BulkRedactionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/redact/status/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/resolution', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/resolution', tbValidator('json', CreateResolutionDetailsSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/resolution/default',
    tbValidator('json', SetDefaultResolutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/resolution/move',
    tbValidator('json', ReorderIssueResolutionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/resolution/search',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(Type.String({ default: '0' })),
        maxResults: Type.Optional(Type.String({ default: '50' })),
        id: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '' })))),
        onlyDefault: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/resolution/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/resolution/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateResolutionDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/resolution/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ replaceWith: Type.Optional(Type.String({ default: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/role', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/role', tbValidator('json', CreateUpdateRoleRequestBeanSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/role/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/role/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreateUpdateRoleRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/role/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreateUpdateRoleRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/role/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        swap: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/role/:id/actors',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/role/:id/actors',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ActorInputBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/role/:id/actors',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        user: Type.Optional(Type.String({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })),
        groupId: Type.Optional(Type.String()),
        group: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        queryString: Type.Optional(Type.String({ default: '' })),
        scope: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('GLOBAL'), Type.Literal('TEMPLATE'), Type.Literal('PROJECT')]),
            { uniqueItems: true },
          ),
        ),
        orderBy: Type.Optional(
          Type.Union([
            Type.Literal('name'),
            Type.Literal('-name'),
            Type.Literal('+name'),
            Type.Literal('id'),
            Type.Literal('-id'),
            Type.Literal('+id'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/screens', tbValidator('json', ScreenDetailsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/screens/addToDefault/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/tabs',
    tbValidator(
      'query',
      Type.Object({
        screenId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        tabId: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResult: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/screens/:screenId',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateScreenDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/availableFields',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/tabs',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ projectKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ScreenableTabSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/screens/:screenId/tabs/:tabId',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        tabId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ScreenableTabSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId/tabs/:tabId',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        tabId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        tabId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ projectKey: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        tabId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        skipFieldAssociation: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', AddFieldBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        tabId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id/move',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        tabId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        id: Type.String(),
      }),
    ),
    tbValidator('json', MoveFieldBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/move/:pos',
    tbValidator(
      'param',
      Type.Object({
        screenId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        tabId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        pos: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screenscheme',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { uniqueItems: true },
          ),
        ),
        expand: Type.Optional(Type.String({ default: '' })),
        queryString: Type.Optional(Type.String({ default: '' })),
        orderBy: Type.Optional(
          Type.Union([
            Type.Literal('name'),
            Type.Literal('-name'),
            Type.Literal('+name'),
            Type.Literal('id'),
            Type.Literal('-id'),
            Type.Literal('+id'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/screenscheme', tbValidator('json', ScreenSchemeDetailsSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/screenscheme/:screenSchemeId',
    tbValidator('param', Type.Object({ screenSchemeId: Type.String() })),
    tbValidator('json', UpdateScreenSchemeDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screenscheme/:screenSchemeId',
    tbValidator('param', Type.Object({ screenSchemeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/search',
    tbValidator(
      'query',
      Type.Object({
        jql: Type.Optional(Type.String({ examples: ['project = HSP'] })),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        validateQuery: Type.Optional(
          Type.Union(
            [
              Type.Literal('strict'),
              Type.Literal('warn'),
              Type.Literal('none'),
              Type.Literal('true'),
              Type.Literal('false'),
            ],
            { default: 'strict' },
          ),
        ),
        fields: Type.Optional(Type.Array(Type.Optional(Type.String({ default: '*navigable' })))),
        expand: Type.Optional(Type.String()),
        properties: Type.Optional(Type.Array(Type.String())),
        fieldsByKeys: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        failFast: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/search', tbValidator('json', SearchRequestBeanSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/search/approximate-count',
    tbValidator('json', JQLCountRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/search/jql',
    tbValidator(
      'query',
      Type.Object({
        jql: Type.Optional(Type.String({ examples: ['project = HSP'] })),
        nextPageToken: Type.Optional(Type.String({ examples: ['<string>'] })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fields: Type.Optional(Type.Array(Type.Optional(Type.String({ default: 'id' })))),
        expand: Type.Optional(Type.String({ examples: ['<string>'] })),
        properties: Type.Optional(Type.Array(Type.String())),
        fieldsByKeys: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        failFast: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        reconcileIssues: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        includeArchivedProjects: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/search/jql',
    tbValidator('json', SearchAndReconcileRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/securitylevel/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/serverInfo', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/settings/columns', (c) => { throw new Error('Not implemented') })
  .put('/rest/api/3/settings/columns', tbValidator('form', ColumnRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/status/:idOrName',
    tbValidator('param', Type.Object({ idOrName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/statuscategory', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/statuscategory/:idOrKey',
    tbValidator('param', Type.Object({ idOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses',
    tbValidator('query', Type.Object({ id: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/statuses', tbValidator('json', StatusUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/statuses', tbValidator('json', StatusCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/statuses',
    tbValidator('query', Type.Object({ id: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/byNames',
    tbValidator(
      'query',
      Type.Object({ name: Type.Array(Type.String()), projectId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/search',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(Type.String()),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        searchString: Type.Optional(Type.String({ maxLength: 255 })),
        statusCategory: Type.Optional(Type.String()),
        includeGlobalStatuses: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/:statusId/project/:projectId/issueTypeUsages',
    tbValidator('param', Type.Object({ statusId: Type.String(), projectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nextPageToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/:statusId/projectUsages',
    tbValidator('param', Type.Object({ statusId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nextPageToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/:statusId/workflowUsages',
    tbValidator('param', Type.Object({ statusId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nextPageToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/task/:taskId',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/task/:taskId/cancel',
    tbValidator('param', Type.Object({ taskId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/uiModifications',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/uiModifications',
    tbValidator('json', CreateUiModificationDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/uiModifications/:uiModificationId',
    tbValidator('param', Type.Object({ uiModificationId: Type.String() })),
    tbValidator('json', UpdateUiModificationDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/uiModifications/:uiModificationId',
    tbValidator('param', Type.Object({ uiModificationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union([
          Type.Literal('project'),
          Type.Literal('issuetype'),
          Type.Literal('priority'),
        ]),
        entityId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union([
          Type.Literal('project'),
          Type.Literal('issuetype'),
          Type.Literal('priority'),
        ]),
        entityId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        x: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        y: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/universal_avatar/type/:type/owner/:owningObjectId/avatar/:id',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union([
          Type.Literal('project'),
          Type.Literal('issuetype'),
          Type.Literal('priority'),
        ]),
        owningObjectId: Type.String(),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union([
          Type.Literal('issuetype'),
          Type.Literal('project'),
          Type.Literal('priority'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        size: Type.Optional(
          Type.Union([
            Type.Literal('xsmall'),
            Type.Literal('small'),
            Type.Literal('medium'),
            Type.Literal('large'),
            Type.Literal('xlarge'),
          ]),
        ),
        format: Type.Optional(Type.Union([Type.Literal('png'), Type.Literal('svg')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type/avatar/:id',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union([
          Type.Literal('issuetype'),
          Type.Literal('project'),
          Type.Literal('priority'),
        ]),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        size: Type.Optional(
          Type.Union([
            Type.Literal('xsmall'),
            Type.Literal('small'),
            Type.Literal('medium'),
            Type.Literal('large'),
            Type.Literal('xlarge'),
          ]),
        ),
        format: Type.Optional(Type.Union([Type.Literal('png'), Type.Literal('svg')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type/owner/:entityId',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union([
          Type.Literal('issuetype'),
          Type.Literal('project'),
          Type.Literal('priority'),
        ]),
        entityId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        size: Type.Optional(
          Type.Union([
            Type.Literal('xsmall'),
            Type.Literal('small'),
            Type.Literal('medium'),
            Type.Literal('large'),
            Type.Literal('xlarge'),
          ]),
        ),
        format: Type.Optional(Type.Union([Type.Literal('png'), Type.Literal('svg')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(
          Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        username: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/user', tbValidator('json', NewUserDetailsSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/user',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        username: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/assignable/multiProjectSearch',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['query'] })),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String({ maxLength: 128 })),
        projectKeys: Type.String(),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/assignable/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['query'] })),
        sessionId: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String({ maxLength: 128 })),
        project: Type.Optional(Type.String()),
        issueKey: Type.Optional(Type.String()),
        issueId: Type.Optional(Type.String()),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        actionDescriptorId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        recommend: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        accountType: Type.Optional(Type.Array(Type.String())),
        appType: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/bulk',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        username: Type.Optional(Type.Array(Type.String())),
        key: Type.Optional(Type.Array(Type.String())),
        accountId: Type.Array(
          Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          { examples: ['5b10ac8d82e05b22cc7d4ef5'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/bulk/migration',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        username: Type.Optional(Type.Array(Type.String())),
        key: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/columns',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(
          Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/user/columns',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(
          Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
      }),
    ),
    tbValidator('form', UserColumnRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/user/columns',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(
          Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/email',
    tbValidator('query', Type.Object({ accountId: Type.String({ maxLength: 128 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/email/bulk',
    tbValidator('query', Type.Object({ accountId: Type.Array(Type.String({ maxLength: 128 })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/groups',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        username: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/permission/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['query'] })),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String({ maxLength: 128 })),
        permissions: Type.String(),
        issueKey: Type.Optional(Type.String()),
        projectKey: Type.Optional(Type.String()),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/picker',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        showAvatar: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude: Type.Optional(Type.Array(Type.String())),
        excludeAccountIds: Type.Optional(Type.Array(Type.String())),
        avatarSize: Type.Optional(Type.String()),
        excludeConnectUsers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/properties',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(
          Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        userKey: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/properties/:propertyKey',
    tbValidator('param', Type.Object({ propertyKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(
          Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        userKey: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/user/properties/:propertyKey',
    tbValidator('param', Type.Object({ propertyKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(
          Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        userKey: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/user/properties/:propertyKey',
    tbValidator('param', Type.Object({ propertyKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(
          Type.String({ maxLength: 128, examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        userKey: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['query'] })),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String({ maxLength: 128 })),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        property: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search/query',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search/query/key',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResult: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/viewissue/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['query'] })),
        username: Type.Optional(Type.String()),
        accountId: Type.Optional(Type.String({ maxLength: 128 })),
        issueKey: Type.Optional(Type.String()),
        projectKey: Type.Optional(Type.String()),
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/users',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/users/search',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/version', tbValidator('json', VersionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/version/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/version/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        moveFixIssuesTo: Type.Optional(Type.String()),
        moveAffectedIssuesTo: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id/mergeto/:moveIssuesTo',
    tbValidator('param', Type.Object({ id: Type.String(), moveIssuesTo: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/move',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', VersionMoveBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/relatedIssueCounts',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/relatedwork',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id/relatedwork',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', VersionRelatedWorkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/relatedwork',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', VersionRelatedWorkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/removeAndSwap',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', DeleteAndReplaceVersionBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/unresolvedIssueCount',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/version/:versionId/relatedwork/:relatedWorkId',
    tbValidator('param', Type.Object({ versionId: Type.String(), relatedWorkId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/webhook',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/webhook', tbValidator('json', WebhookRegistrationDetailsSchema), (c) => { throw new Error('Not implemented') })
  .delete('/rest/api/3/webhook', tbValidator('json', ContainerForWebhookIDsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/webhook/failed',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/webhook/refresh', tbValidator('json', ContainerForWebhookIDsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/workflow/history',
    tbValidator('json', WorkflowHistoryReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflow/history/list',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    tbValidator('json', WorkflowHistoryListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/rule/config',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        types: Type.Array(
          Type.Union([
            Type.Literal('postfunction'),
            Type.Literal('condition'),
            Type.Literal('validator'),
          ]),
          { uniqueItems: true },
        ),
        keys: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
        workflowNames: Type.Optional(
          Type.Array(Type.Optional(Type.String({ maxLength: 50, default: '' })), {
            uniqueItems: true,
          }),
        ),
        withTags: Type.Optional(
          Type.Array(Type.Optional(Type.String({ maxLength: 20, default: '' })), {
            uniqueItems: true,
          }),
        ),
        draft: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflow/rule/config',
    tbValidator('json', WorkflowTransitionRulesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflow/rule/config/delete',
    tbValidator('json', WorkflowsWithTransitionRulesDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/search',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        workflowName: Type.Optional(
          Type.Array(Type.Optional(Type.String({ default: '' })), { uniqueItems: true }),
        ),
        expand: Type.Optional(Type.String()),
        queryString: Type.Optional(Type.String()),
        orderBy: Type.Optional(
          Type.Union([
            Type.Literal('name'),
            Type.Literal('-name'),
            Type.Literal('+name'),
            Type.Literal('created'),
            Type.Literal('-created'),
            Type.Literal('+created'),
            Type.Literal('updated'),
            Type.Literal('+updated'),
            Type.Literal('-updated'),
          ]),
        ),
        isActive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflow/:entityId',
    tbValidator('param', Type.Object({ entityId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/:workflowId/project/:projectId/issueTypeUsages',
    tbValidator(
      'param',
      Type.Object({
        workflowId: Type.String(),
        projectId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextPageToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/:workflowId/projectUsages',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nextPageToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/:workflowId/workflowSchemes',
    tbValidator('param', Type.Object({ workflowId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nextPageToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflows', tbValidator('json', WorkflowReadRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/workflows/capabilities',
    tbValidator(
      'query',
      Type.Object({
        workflowId: Type.Optional(Type.String()),
        projectId: Type.Optional(Type.String()),
        issueTypeId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflows/copy', tbValidator('json', WorkflowCopyRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/workflows/create', tbValidator('json', WorkflowCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/workflows/create/validation',
    tbValidator('json', WorkflowCreateValidateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/workflows/defaultEditor', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/workflows/preview',
    tbValidator('json', WorkflowPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflows/search',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.String()),
        queryString: Type.Optional(Type.String()),
        orderBy: Type.Optional(Type.String()),
        scope: Type.Optional(Type.String()),
        isActive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        projectId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflows/update', tbValidator('json', WorkflowUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/workflows/update/validation',
    tbValidator('json', WorkflowUpdateValidateRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme',
    tbValidator(
      'query',
      Type.Object({
        startAt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflowscheme', tbValidator('json', WorkflowSchemeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/workflowscheme/project',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          { minItems: 1, maxItems: 100, uniqueItems: true },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/project',
    tbValidator('json', WorkflowSchemeProjectAssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/project/switch',
    tbValidator('json', WorkflowSchemeProjectSwitchBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/read',
    tbValidator('json', WorkflowSchemeReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/update',
    tbValidator('json', WorkflowSchemeUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/update/mappings',
    tbValidator('json', WorkflowSchemeUpdateRequiredMappingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        returnDraftIfExists: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WorkflowSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/:id/createdraft',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/default',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        returnDraftIfExists: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/default',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DefaultWorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/default',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        updateDraftIfNeeded: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WorkflowSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/default',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/default',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DefaultWorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/default',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        issueType: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        issueType: Type.String(),
      }),
    ),
    tbValidator('json', IssueTypeWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        issueType: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/:id/draft/publish',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        validateOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', PublishDraftWorkflowSchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ workflowName: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ workflowName: Type.String() })),
    tbValidator('json', IssueTypesWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ workflowName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        issueType: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        returnDraftIfExists: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        issueType: Type.String(),
      }),
    ),
    tbValidator('json', IssueTypeWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        issueType: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        updateDraftIfNeeded: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/workflow',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        workflowName: Type.Optional(Type.String()),
        returnDraftIfExists: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/workflow',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ workflowName: Type.String() })),
    tbValidator('json', IssueTypesWorkflowMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/workflow',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        workflowName: Type.String(),
        updateDraftIfNeeded: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:workflowSchemeId/projectUsages',
    tbValidator('param', Type.Object({ workflowSchemeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nextPageToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/worklog/deleted',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/worklog/list',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String({ default: '' })) })),
    tbValidator('json', WorklogIdsRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/worklog/updated',
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        expand: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/addons/:addonKey/properties',
    tbValidator('param', Type.Object({ addonKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    tbValidator('param', Type.Object({ addonKey: Type.String(), propertyKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    tbValidator('param', Type.Object({ addonKey: Type.String(), propertyKey: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    tbValidator('param', Type.Object({ addonKey: Type.String(), propertyKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/atlassian-connect/1/app/module/dynamic', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/atlassian-connect/1/app/module/dynamic',
    tbValidator('json', ConnectModulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/atlassian-connect/1/app/module/dynamic',
    tbValidator('query', Type.Object({ moduleKey: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/migration/field',
    tbValidator(
      'header',
      Type.Object({ 'atlassian-transfer-id': Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', ConnectCustomFieldValuesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/migration/properties/:entityType',
    tbValidator(
      'param',
      Type.Object({
        entityType: Type.Union([
          Type.Literal('IssueProperty'),
          Type.Literal('CommentProperty'),
          Type.Literal('DashboardItemProperty'),
          Type.Literal('IssueTypeProperty'),
          Type.Literal('ProjectProperty'),
          Type.Literal('UserProperty'),
          Type.Literal('WorklogProperty'),
          Type.Literal('BoardProperty'),
          Type.Literal('SprintProperty'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'atlassian-transfer-id': Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', Type.Array(EntityPropertyDetailsSchema, { minItems: 1, maxItems: 50 })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/atlassian-connect/1/migration/workflow/rule/search',
    tbValidator(
      'header',
      Type.Object({ 'atlassian-transfer-id': Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', WorkflowRulesSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task',
    tbValidator(
      'param',
      Type.Object({ connectKey: Type.String(), jiraIssueFieldsKey: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/atlassian-connect/1/migration/:connectKey/:jiraIssueFieldsKey/task',
    tbValidator(
      'param',
      Type.Object({ connectKey: Type.String(), jiraIssueFieldsKey: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        retriggerCompletedMigration: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/service-registry',
    tbValidator(
      'query',
      Type.Object({ serviceIds: Type.Array(Type.String(), { minItems: 1, maxItems: 20 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/forge/1/app/properties', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/forge/1/app/properties/:propertyKey',
    tbValidator('param', Type.Object({ propertyKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/forge/1/app/properties/:propertyKey',
    tbValidator('param', Type.Object({ propertyKey: Type.String() })),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/forge/1/app/properties/:propertyKey',
    tbValidator('param', Type.Object({ propertyKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/internal/api/latest/worklog/bulk',
    tbValidator('json', BulkWorklogKeyRequestBeanSchema),
    (c) => { throw new Error('Not implemented') },
  )
