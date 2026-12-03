import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ActorInputBeanSchema,
  ActorsMapSchema,
  AddFieldBeanSchema,
  AddGroupBeanSchema,
  AddNotificationsDetailsSchema,
  AnnouncementBannerConfigurationUpdateSchema,
  AssociateFieldConfigurationsWithIssueTypesRequestSchema,
  AvatarSchema,
  BulkCustomFieldOptionCreateRequestSchema,
  BulkCustomFieldOptionUpdateRequestSchema,
  BulkIssuePropertyUpdateRequestSchema,
  BulkPermissionsRequestBeanSchema,
  ChangeFilterOwnerSchema,
  CommentSchema,
  ConnectCustomFieldValuesSchema,
  ConnectModulesSchema,
  ContainerForWebhookIDsSchema,
  CreateCustomFieldContextSchema,
  CreateNotificationSchemeDetailsSchema,
  CreatePriorityDetailsSchema,
  CreateProjectDetailsSchema,
  CreateResolutionDetailsSchema,
  CreateUiModificationDetailsSchema,
  CreateUpdateRoleRequestBeanSchema,
  CreateWorkflowDetailsSchema,
  CustomFieldConfigurationsSchema,
  CustomFieldContextDefaultValueUpdateSchema,
  CustomFieldContextUpdateDetailsSchema,
  CustomFieldDefinitionJsonBeanSchema,
  CustomFieldValueUpdateDetailsSchema,
  DashboardDetailsSchema,
  DashboardGadgetSettingsSchema,
  DashboardGadgetUpdateRequestSchema,
  DefaultShareScopeSchema,
  DefaultWorkflowSchema,
  DeleteAndReplaceVersionBeanSchema,
  EntityPropertyDetailsSchema,
  FieldConfigurationDetailsSchema,
  FieldConfigurationItemsDetailsSchema,
  FieldConfigurationSchemeProjectAssociationSchema,
  FilterSchema,
  IdBeanSchema,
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
  JQLPersonalDataMigrationRequestSchema,
  JiraExpressionEvalRequestBeanSchema,
  JiraExpressionForAnalysisSchema,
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
  PermissionGrantSchema,
  PermissionSchemeSchema,
  PermissionsKeysBeanSchema,
  ProjectCategorySchema,
  ProjectComponentSchema,
  ProjectEmailAddressSchema,
  ProjectFeatureStateSchema,
  ProjectIdsSchema,
  ProjectIssueTypeMappingsSchema,
  ProjectRoleActorsUpdateBeanSchema,
  PublishDraftWorkflowSchemeSchema,
  RemoteIssueLinkRequestSchema,
  ReorderIssuePrioritiesSchema,
  ReorderIssueResolutionsRequestSchema,
  ScreenDetailsSchema,
  ScreenSchemeDetailsSchema,
  ScreenableTabSchema,
  SearchAutoCompleteFilterSchema,
  SearchRequestBeanSchema,
  SetDefaultPriorityRequestSchema,
  SetDefaultResolutionRequestSchema,
  SharePermissionInputBeanSchema,
  SimpleApplicationPropertyBeanSchema,
  StatusCreateRequestSchema,
  StatusUpdateRequestSchema,
  StringListSchema,
  TimeTrackingConfigurationSchema,
  TimeTrackingProviderSchema,
  UpdateCustomFieldDetailsSchema,
  UpdateDefaultScreenSchemeSchema,
  UpdateFieldConfigurationSchemeDetailsSchema,
  UpdateNotificationSchemeDetailsSchema,
  UpdatePriorityDetailsSchema,
  UpdateProjectDetailsSchema,
  UpdateResolutionDetailsSchema,
  UpdateScreenDetailsSchema,
  UpdateScreenSchemeDetailsSchema,
  UpdateUiModificationDetailsSchema,
  UpdateUserToGroupBeanSchema,
  UserSchema,
  VersionSchema,
  VersionMoveBeanSchema,
  WebhookRegistrationDetailsSchema,
  WorkflowRulesSearchSchema,
  WorkflowSchemeSchema,
  WorkflowSchemeProjectAssociationSchema,
  WorkflowTransitionPropertySchema,
  WorkflowTransitionRulesUpdateSchema,
  WorkflowsWithTransitionRulesDetailsSchema,
  WorklogSchema,
  WorklogIdsRequestBeanSchema,
} from '../components'

export const restHandler = new Hono()
  .get('/rest/api/3/announcementBanner', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/announcementBanner',
    sValidator('json', AnnouncementBannerConfigurationUpdateSchema),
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
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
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
          v.picklist(['issuetype', 'project', 'user']),
          v.metadata({ examples: ['project'] }),
        ),
      }),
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
  .post('/rest/api/3/dashboard', sValidator('json', DashboardDetailsSchema), (c) => { throw new Error('Not implemented') })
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
            v.array(v.string()),
          ),
          uri: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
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
    sValidator('json', DashboardDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rest/api/3/dashboard/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/dashboard/:id/copy',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', DashboardDetailsSchema),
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
  .get('/rest/api/3/field', (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/field', sValidator('json', CustomFieldDefinitionJsonBeanSchema), (c) => { throw new Error('Not implemented') })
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
            v.array(v.string()),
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
            v.array(v.string()),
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
    sValidator('json', IssueTypeIdsSchema),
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
  .get(
    '/rest/api/3/filter',
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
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
    sValidator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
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
                  v.string(),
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
            v.array(v.string()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/instance/license', (c) => { throw new Error('Not implemented') })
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
      }),
    ),
    sValidator('json', IssueUpdateDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/issue/bulk', sValidator('json', IssuesUpdateBeanSchema), (c) => { throw new Error('Not implemented') })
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
    sValidator('form', v.file()),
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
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
  .get('/rest/api/3/issuesecurityschemes', (c) => { throw new Error('Not implemented') })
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
        expand: v.optional(v.string()),
      }),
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
            '5000',
          ),
          v.metadata({ default: 5000 }),
        ),
        orderBy: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/function/computation',
    sValidator('json', JqlFunctionPrecomputationUpdateRequestBeanSchema),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/license/approximateLicenseCount', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/license/approximateLicenseCount/product/:applicationKey',
    sValidator('param', v.object({ applicationKey: v.string() })),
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
  .delete('/rest/api/3/mypreferences/locale', (c) => { throw new Error('Not implemented') })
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
            v.array(v.string()),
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
  .get('/rest/api/3/priority/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/priority/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdatePriorityDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/priority/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ replaceWith: v.string() })),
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
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/project', sValidator('json', CreateProjectDetailsSchema), (c) => { throw new Error('Not implemented') })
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
            v.array(v.string()),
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
        action: v.optional(v.picklist(['view', 'browse', 'edit']), 'view'),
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
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    sValidator('json', UpdateProjectDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    sValidator(
      'query',
      v.object({
        enableUndo: v.optional(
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
        size: v.optional(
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
  .get(
    '/rest/api/3/project/:projectIdOrKey/avatars',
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
        query: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/components',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/statuses',
    sValidator('param', v.object({ projectIdOrKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/type/:newProjectTypeKey',
    sValidator(
      'param',
      v.object({
        projectIdOrKey: v.string(),
        newProjectTypeKey: v.picklist(['software', 'service_desk', 'business']),
      }),
    ),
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
            v.array(v.string()),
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
    sValidator('query', v.object({ replaceWith: v.string() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/search', sValidator('json', SearchRequestBeanSchema), (c) => { throw new Error('Not implemented') })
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
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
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
      v.partial(
        v.object({
          expand: v.string(),
          id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/rest/api/3/statuses', sValidator('json', StatusUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/rest/api/3/statuses', sValidator('json', StatusCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/rest/api/3/statuses',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses/search',
    sValidator(
      'query',
      v.object({
        expand: v.optional(v.string()),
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
      v.object({ type: v.picklist(['project', 'issuetype']), entityId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    sValidator(
      'param',
      v.object({ type: v.picklist(['project', 'issuetype']), entityId: v.string() }),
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
  .delete(
    '/rest/api/3/universal_avatar/type/:type/owner/:owningObjectId/avatar/:id',
    sValidator(
      'param',
      v.object({
        type: v.picklist(['project', 'issuetype']),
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
    sValidator('param', v.object({ type: v.picklist(['issuetype', 'project']) })),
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
        type: v.picklist(['issuetype', 'project']),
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
      v.object({ type: v.picklist(['issuetype', 'project']), entityId: v.string() }),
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
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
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
  .get(
    '/rest/api/3/workflow',
    sValidator('query', v.partial(v.object({ workflowName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/api/3/workflow', sValidator('json', CreateWorkflowDetailsSchema), (c) => { throw new Error('Not implemented') })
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
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        workflowNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(50))),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        withTags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(20))),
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
            v.array(v.string()),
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
  .get(
    '/rest/api/3/workflow/transitions/:transitionId/properties',
    sValidator(
      'param',
      v.object({
        transitionId: v.pipe(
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
        includeReservedKeys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        key: v.optional(v.string()),
        workflowName: v.string(),
        workflowMode: v.optional(v.picklist(['live', 'draft']), 'live'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflow/transitions/:transitionId/properties',
    sValidator(
      'param',
      v.object({
        transitionId: v.pipe(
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
        key: v.string(),
        workflowName: v.string(),
        workflowMode: v.optional(v.picklist(['live', 'draft'])),
      }),
    ),
    sValidator('json', WorkflowTransitionPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflow/transitions/:transitionId/properties',
    sValidator(
      'param',
      v.object({
        transitionId: v.pipe(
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
        key: v.string(),
        workflowName: v.string(),
        workflowMode: v.optional(v.picklist(['live', 'draft']), 'live'),
      }),
    ),
    sValidator('json', WorkflowTransitionPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflow/transitions/:transitionId/properties',
    sValidator(
      'param',
      v.object({
        transitionId: v.pipe(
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
        key: v.string(),
        workflowName: v.string(),
        workflowMode: v.optional(v.picklist(['live', 'draft'])),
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
