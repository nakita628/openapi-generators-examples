import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(AnnouncementBannerConfigurationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/app/field/value',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generateChangelog: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MultipleCustomFieldValuesUpdateDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          fieldContextId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          issueId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          projectKeyOrId: Schema.optionalKey(Schema.String),
          issueTypeId: Schema.optionalKey(Schema.String),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/app/field/:fieldIdOrKey/context/configuration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldIdOrKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldConfigurationsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/app/field/:fieldIdOrKey/value',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generateChangelog: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldValueUpdateDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/application-properties',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          permissionLevel: Schema.optionalKey(Schema.String),
          keyFilter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/application-properties/advanced-settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/application-properties/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SimpleApplicationPropertyBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/applicationrole', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/applicationrole/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['jira-software'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/content/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirect: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/attachment/meta', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/attachment/thumbnail/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirect: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          fallbackToDefault: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          width: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          height: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/attachment/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/:id/expand/human',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/attachment/:id/expand/raw',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/auditing/record',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          filter: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/avatar/:type/system',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['issuetype', 'project', 'user']).annotate({
            jsonSchemaExamples: ['project'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/comment/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueCommentListRequestBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/comment/:commentId/properties',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/comment/:commentId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/component',
    sValidator('json', Schema.toStandardSchemaV1(ProjectComponentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/component/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/component/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectComponentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/component/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ moveIssuesTo: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/component/:id/relatedIssueCounts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/configuration', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/configuration/timetracking', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/configuration/timetracking',
    sValidator('json', Schema.toStandardSchemaV1(TimeTrackingProviderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/configuration/timetracking/list', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/configuration/timetracking/options', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/configuration/timetracking/options',
    sValidator('json', Schema.toStandardSchemaV1(TimeTrackingConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/customFieldOption/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Literals(['my', 'favourite'])),
          startAt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/dashboard',
    sValidator('json', Schema.toStandardSchemaV1(DashboardDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/dashboard/gadgets', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/dashboard/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardName: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          owner: Schema.optionalKey(Schema.String),
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          orderBy: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          status: Schema.Literals(['active', 'archived', 'deleted']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('active')),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/gadget',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moduleKey: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          uri: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          gadgetId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DashboardGadgetSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          gadgetId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DashboardGadgetUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/gadget/:gadgetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          gadgetId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String, itemId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String,
          itemId: Schema.String,
          propertyKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String,
          itemId: Schema.String,
          propertyKey: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/dashboard/:dashboardId/items/:itemId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String,
          itemId: Schema.String,
          propertyKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/dashboard/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/dashboard/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DashboardDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/dashboard/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/dashboard/:id/copy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DashboardDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/events', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/expression/analyse',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check: Schema.Literals(['syntax', 'type', 'complexity']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('syntax')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JiraExpressionForAnalysisSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/expression/eval',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JiraExpressionEvalRequestBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/field', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/field',
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldDefinitionJsonBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['custom', 'system']))),
            ),
          ),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(
            Schema.Literals([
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
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/search/trashed',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Literals([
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
          orderBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateCustomFieldDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isAnyIssueType: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          isGlobalContext: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          contextId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateCustomFieldContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/defaultValue',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contextId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/defaultValue',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldContextDefaultValueUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/issuetypemapping',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contextId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ),
          ),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/mapping',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectIssueTypeMappingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/projectmapping',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contextId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldContextUpdateDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/issuetype/remove',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optionId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          onlyOptions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkCustomFieldOptionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/option',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkCustomFieldOptionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/option/move',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrderOfCustomFieldOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldId/context/:contextId/option/:optionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          optionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldId/context/:contextId/project',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldId/context/:contextId/project/remove',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/contexts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldId/screens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:fieldKey/option',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IssueFieldOptionCreateBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/suggestions/edit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          projectId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/suggestions/search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          projectId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldKey: Schema.String,
          optionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldKey: Schema.String,
          optionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueFieldOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldKey/option/:optionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldKey: Schema.String,
          optionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:fieldKey/option/:optionId/issue',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldKey: Schema.String,
          optionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replaceWith: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          jql: Schema.optionalKey(Schema.String),
          overrideScreenSecurity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          overrideEditableFlag: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/field/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:id/restore',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/field/:id/trash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfiguration',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          isDefault: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/fieldconfiguration',
    sValidator('json', Schema.toStandardSchemaV1(FieldConfigurationDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfiguration/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FieldConfigurationDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/fieldconfiguration/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfiguration/:id/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfiguration/:id/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FieldConfigurationItemsDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/fieldconfigurationscheme',
    sValidator('json', Schema.toStandardSchemaV1(UpdateFieldConfigurationSchemeDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme/mapping',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          fieldConfigurationSchemeId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ).annotate({ jsonSchemaExamples: [10020] }),
                ).check(Schema.isMinLength(1), Schema.isMaxLength(50), Schema.isUnique()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/fieldconfigurationscheme/project',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          projectId: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ).check(Schema.isUnique()),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/project',
    sValidator('json', Schema.toStandardSchemaV1(FieldConfigurationSchemeProjectAssociationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateFieldConfigurationSchemeDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/fieldconfigurationscheme/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/fieldconfigurationscheme/:id/mapping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AssociateFieldConfigurationsWithIssueTypesRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/fieldconfigurationscheme/:id/mapping/delete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeIdsToRemoveSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/filter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          overrideSharePermissions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/filter/defaultShareScope', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/filter/defaultShareScope',
    sValidator('json', Schema.toStandardSchemaV1(DefaultShareScopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/favourite',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/my',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          includeFavourites: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filterName: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          owner: Schema.optionalKey(Schema.String),
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          orderBy: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          expand: Schema.optionalKey(Schema.String),
          overrideSharePermissions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          overrideSharePermissions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          overrideSharePermissions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/columns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/columns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/columns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/favourite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/favourite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/filter/:id/owner',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeFilterOwnerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/permission',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/filter/:id/permission',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SharePermissionInputBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/filter/:id/permission/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          permissionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/filter/:id/permission/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          permissionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/group',
    sValidator('json', Schema.toStandardSchemaV1(AddGroupBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/group',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          swapGroup: Schema.optionalKey(Schema.String),
          swapGroupId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          groupId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'],
                  }),
                ).check(Schema.isUnique()),
              ),
            ).annotate({ jsonSchemaExamples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] }),
          ),
          groupName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          accessType: Schema.optionalKey(Schema.String),
          applicationKey: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/group/member',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          includeInactiveUsers: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/group/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserToGroupBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/group/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/groups/picker',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          exclude: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          excludeId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          caseInsensitive: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          userName: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/groupuserpicker',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          showAvatar: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          fieldId: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          issueTypeId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          avatarSize: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('xsmall'))),
          caseInsensitive: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          excludeConnectAddons: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/instance/license', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/issue',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updateHistory: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueUpdateDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/bulk',
    sValidator('json', Schema.toStandardSchemaV1(IssuesUpdateBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/createmeta',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          projectKeys: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          issuetypeIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          issuetypeNames: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/picker',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          currentJQL: Schema.optionalKey(Schema.String),
          currentIssueKey: Schema.optionalKey(Schema.String),
          currentProjectId: Schema.optionalKey(Schema.String),
          showSubTasks: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          showSubTaskParent: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/properties',
    sValidator('json', Schema.toStandardSchemaV1(IssueEntityPropertiesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/properties/multi',
    sValidator('json', Schema.toStandardSchemaV1(MultiIssueEntityPropertiesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/properties/:propertyKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ propertyKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BulkIssuePropertyUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/properties/:propertyKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ propertyKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IssueFilterForBulkPropertyDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/watching',
    sValidator('json', Schema.toStandardSchemaV1(IssueListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*all'))),
              ),
            ),
          ),
          fieldsByKeys: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          expand: Schema.optionalKey(Schema.String),
          properties: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('null'))),
              ),
            ),
          ),
          updateHistory: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notifyUsers: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          overrideScreenSecurity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          overrideEditableFlag: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueUpdateDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleteSubtasks: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/assignee',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/attachments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(Schema.instanceOf(File))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/changelog',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/changelog/list',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IssueChangelogIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/comment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
          orderBy: Schema.optionalKey(Schema.Literals(['created', '-created', '+created'])),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/comment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notifyUsers: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          overrideEditableFlag: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/comment/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/editmeta',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overrideScreenSecurity: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          overrideEditableFlag: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/notify',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(NotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/properties',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ globalId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RemoteIssueLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/remotelink',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          globalId: Schema.String.annotate({
            jsonSchemaExamples: ['system=http://www.mycompany.com/support&id=1'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String, linkId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }),
          linkId: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RemoteIssueLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/remotelink/:linkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }),
          linkId: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/transitions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          transitionId: Schema.optionalKey(Schema.String),
          skipRemoteOnlyCondition: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          includeUnavailableTransitions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          sortByOpsBarAndStatus: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/transitions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IssueUpdateDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/votes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/watchers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
          startedAfter: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          startedBefore: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          expand: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issue/:issueIdOrKey/worklog',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notifyUsers: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          adjustEstimate: Schema.Literals(['new', 'leave', 'manual', 'auto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('auto')),
          ),
          newEstimate: Schema.optionalKey(Schema.String),
          reduceBy: Schema.optionalKey(Schema.String),
          expand: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          overrideEditableFlag: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorklogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notifyUsers: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          adjustEstimate: Schema.Literals(['new', 'leave', 'manual', 'auto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('auto')),
          ),
          newEstimate: Schema.optionalKey(Schema.String),
          expand: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          overrideEditableFlag: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorklogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notifyUsers: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          adjustEstimate: Schema.Literals(['new', 'leave', 'manual', 'auto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('auto')),
          ),
          newEstimate: Schema.optionalKey(Schema.String),
          increaseBy: Schema.optionalKey(Schema.String),
          overrideEditableFlag: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String, worklogId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          worklogId: Schema.String,
          propertyKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          worklogId: Schema.String,
          propertyKey: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issue/:issueIdOrKey/worklog/:worklogId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          worklogId: Schema.String,
          propertyKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issueLink',
    sValidator('json', Schema.toStandardSchemaV1(LinkIssueRequestJsonBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issueLink/:linkId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issueLink/:linkId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issueLinkType', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/issueLinkType',
    sValidator('json', Schema.toStandardSchemaV1(IssueLinkTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueLinkTypeId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueLinkTypeId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueLinkTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issueLinkType/:issueLinkTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueLinkTypeId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issuesecurityschemes', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/issuesecurityschemes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuesecurityschemes/:issueSecuritySchemeId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueSecuritySchemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          issueSecurityLevelId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/issuetype', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/issuetype',
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeCreateBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/project',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          level: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetype/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeUpdateBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetype/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ alternativeIssueTypeId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:id/alternatives',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetype/:id/avatar2',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:issueTypeId/properties',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ issueTypeId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueTypeId: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueTypeId: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetype/:issueTypeId/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueTypeId: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescheme',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          orderBy: Schema.Literals(['name', '-name', '+name', 'id', '-id', '+id']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('id')),
          ),
          expand: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          queryString: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetypescheme',
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeSchemeDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescheme/mapping',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          issueTypeSchemeId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescheme/project',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          projectId: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ).check(Schema.isUnique()),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/project',
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeSchemeProjectAssociationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeSchemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeSchemeUpdateDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeSchemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeSchemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/move',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeSchemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrderOfIssueTypesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescheme/:issueTypeSchemeId/issuetype/:issueTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeSchemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issueTypeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          queryString: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          orderBy: Schema.Literals(['name', '-name', '+name', 'id', '-id', '+id']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('id')),
          ),
          expand: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetypescreenscheme',
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeScreenSchemeDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/mapping',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          issueTypeScreenSchemeId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/project',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          projectId: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ).check(Schema.isUnique()),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/project',
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeScreenSchemeProjectAssociationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueTypeScreenSchemeId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeScreenSchemeUpdateDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueTypeScreenSchemeId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueTypeScreenSchemeId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeScreenSchemeMappingDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueTypeScreenSchemeId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateDefaultScreenSchemeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/mapping/remove',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ issueTypeScreenSchemeId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/issuetypescreenscheme/:issueTypeScreenSchemeId/project',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeScreenSchemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/jql/autocompletedata', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/jql/autocompletedata',
    sValidator('json', Schema.toStandardSchemaV1(SearchAutoCompleteFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/jql/autocompletedata/suggestions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['reporter'] }),
          ),
          fieldValue: Schema.optionalKey(Schema.String),
          predicateName: Schema.optionalKey(Schema.String),
          predicateValue: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/jql/function/computation',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          functionKey: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5000))),
          orderBy: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/function/computation',
    sValidator('json', Schema.toStandardSchemaV1(JqlFunctionPrecomputationUpdateRequestBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/match',
    sValidator('json', Schema.toStandardSchemaV1(IssuesAndJQLQueriesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/parse',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validation: Schema.Literals(['strict', 'warn', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('strict')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JqlQueriesToParseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/pdcleaner',
    sValidator('json', Schema.toStandardSchemaV1(JQLPersonalDataMigrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/jql/sanitize',
    sValidator('json', Schema.toStandardSchemaV1(JqlQueriesToSanitizeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/label',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/license/approximateLicenseCount', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/license/approximateLicenseCount/product/:applicationKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ applicationKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/mypermissions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(Schema.String),
          issueKey: Schema.optionalKey(Schema.String),
          issueId: Schema.optionalKey(Schema.String),
          permissions: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['BROWSE_PROJECTS,EDIT_ISSUES'] }),
          ),
          projectUuid: Schema.optionalKey(Schema.String),
          projectConfigurationUuid: Schema.optionalKey(Schema.String),
          commentId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/mypreferences',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/mypreferences',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/mypreferences',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/mypreferences/locale', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/mypreferences/locale',
    sValidator('json', Schema.toStandardSchemaV1(LocaleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/rest/api/3/mypreferences/locale', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/myself',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          projectId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          onlyDefault: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/notificationscheme',
    sValidator('json', Schema.toStandardSchemaV1(CreateNotificationSchemeDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme/project',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          notificationSchemeId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          projectId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/notificationscheme/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/notificationscheme/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateNotificationSchemeDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/notificationscheme/:id/notification',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddNotificationsDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ notificationSchemeId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/notificationscheme/:notificationSchemeId/notification/:notificationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ notificationSchemeId: Schema.String, notificationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/permissions', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/permissions/check',
    sValidator('json', Schema.toStandardSchemaV1(BulkPermissionsRequestBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/permissions/project',
    sValidator('json', Schema.toStandardSchemaV1(PermissionsKeysBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/permissionscheme',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermissionSchemeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/permissionscheme/:schemeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermissionSchemeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/permissionscheme/:schemeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/permissionscheme/:schemeId/permission',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermissionGrantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          permissionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/permissionscheme/:schemeId/permission/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          permissionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/priority', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/priority',
    sValidator('json', Schema.toStandardSchemaV1(CreatePriorityDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/priority/default',
    sValidator('json', Schema.toStandardSchemaV1(SetDefaultPriorityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/priority/move',
    sValidator('json', Schema.toStandardSchemaV1(ReorderIssuePrioritiesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priority/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          onlyDefault: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/priority/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/priority/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePriorityDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/priority/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ replaceWith: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          recent: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project',
    sValidator('json', Schema.toStandardSchemaV1(CreateProjectDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/recent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(StringListSchema)),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          orderBy: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('key'))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          keys: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          typeKey: Schema.optionalKey(Schema.String),
          categoryId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          action: Schema.Literals(['view', 'browse', 'edit']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('view')),
          ),
          expand: Schema.optionalKey(Schema.String),
          status: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['live', 'archived', 'deleted']).pipe(
                  Schema.withDecodingDefaultType(Effect.succeed('live')),
                ),
              ),
            ),
          ),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(StringListSchema)),
            ),
          ),
          propertyQuery: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/project/type', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/project/type/accessible', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/project/type/:projectTypeKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectTypeKey: Schema.Literals([
            'software',
            'service_desk',
            'business',
            'product_discovery',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/type/:projectTypeKey/accessible',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectTypeKey: Schema.Literals([
            'software',
            'service_desk',
            'business',
            'product_discovery',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateProjectDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enableUndo: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/avatar',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AvatarSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/avatar/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/avatar2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/avatars',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/component',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          orderBy: Schema.optionalKey(
            Schema.Literals([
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
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/components',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/delete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/features',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/features/:featureKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectIdOrKey: Schema.String, featureKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectFeatureStateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/properties',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectIdOrKey: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectIdOrKey: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectIdOrKey: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/role',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          excludeInactiveUsers: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectRoleActorsUpdateBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ActorsMapSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/project/:projectIdOrKey/role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          group: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/roledetails',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentMember: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          excludeConnectAddons: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectIdOrKey/type/:newProjectTypeKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          newProjectTypeKey: Schema.Literals(['software', 'service_desk', 'business']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          orderBy: Schema.optionalKey(
            Schema.Literals([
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
          query: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectIdOrKey/versions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectId/email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectId/email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectEmailAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectId/hierarchy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/issuesecuritylevelscheme',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectKeyOrId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/notificationscheme',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectKeyOrId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/permissionscheme',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectKeyOrId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/project/:projectKeyOrId/permissionscheme',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectKeyOrId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/project/:projectKeyOrId/securitylevel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectKeyOrId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/projectCategory', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/projectCategory',
    sValidator('json', Schema.toStandardSchemaV1(ProjectCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectCategory/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/projectCategory/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/projectCategory/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HSP'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/validProjectKey',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HSP'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/projectvalidate/validProjectName',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/resolution', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/resolution',
    sValidator('json', Schema.toStandardSchemaV1(CreateResolutionDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/resolution/default',
    sValidator('json', Schema.toStandardSchemaV1(SetDefaultResolutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/resolution/move',
    sValidator('json', Schema.toStandardSchemaV1(ReorderIssueResolutionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/resolution/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          onlyDefault: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/resolution/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/resolution/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateResolutionDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/resolution/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ replaceWith: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/role', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/api/3/role',
    sValidator('json', Schema.toStandardSchemaV1(CreateUpdateRoleRequestBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateUpdateRoleRequestBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateUpdateRoleRequestBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/role/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          swap: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/role/:id/actors',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ActorInputBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/role/:id/actors',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          groupId: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          queryString: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          scope: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['GLOBAL', 'TEMPLATE', 'PROJECT'])).check(
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals(['name', '-name', '+name', 'id', '-id', '+id']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens',
    sValidator('json', Schema.toStandardSchemaV1(ScreenDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/addToDefault/:fieldId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/screens/:screenId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateScreenDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/availableFields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScreenableTabSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/screens/:screenId/tabs/:tabId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          tabId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScreenableTabSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId/tabs/:tabId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          tabId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          tabId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ projectKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          tabId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddFieldBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          tabId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/fields/:id/move',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          tabId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MoveFieldBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screens/:screenId/tabs/:tabId/move/:pos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          tabId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          pos: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/screenscheme',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          expand: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          queryString: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          orderBy: Schema.optionalKey(
            Schema.Literals(['name', '-name', '+name', 'id', '-id', '+id']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/screenscheme',
    sValidator('json', Schema.toStandardSchemaV1(ScreenSchemeDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/screenscheme/:screenSchemeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ screenSchemeId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateScreenSchemeDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/screenscheme/:screenSchemeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ screenSchemeId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jql: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['project = HSP'] }),
          ),
          startAt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          validateQuery: Schema.Literals(['strict', 'warn', 'none', 'true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('strict')),
          ),
          fields: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*navigable'))),
              ),
            ),
          ),
          expand: Schema.optionalKey(Schema.String),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          fieldsByKeys: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/search',
    sValidator('json', Schema.toStandardSchemaV1(SearchRequestBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/securitylevel/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/serverInfo', (c) => { throw new Error('Not implemented') })
  .get('/rest/api/3/settings/columns', (c) => { throw new Error('Not implemented') })
  .put(
    '/rest/api/3/settings/columns',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/status/:idOrName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/api/3/statuscategory', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/api/3/statuscategory/:idOrKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/statuses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/statuses',
    sValidator('json', Schema.toStandardSchemaV1(StatusUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/statuses',
    sValidator('json', Schema.toStandardSchemaV1(StatusCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/statuses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(Schema.String),
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
          searchString: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          statusCategory: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/task/:taskId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/task/:taskId/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/uiModifications',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/uiModifications',
    sValidator('json', Schema.toStandardSchemaV1(CreateUiModificationDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/uiModifications/:uiModificationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uiModificationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUiModificationDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/uiModifications/:uiModificationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uiModificationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literals(['project', 'issuetype']), entityId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/universal_avatar/type/:type/owner/:entityId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literals(['project', 'issuetype']), entityId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/universal_avatar/type/:type/owner/:owningObjectId/avatar/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['project', 'issuetype']),
          owningObjectId: Schema.String,
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['issuetype', 'project']) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.optionalKey(
            Schema.Literals(['xsmall', 'small', 'medium', 'large', 'xlarge']),
          ),
          format: Schema.optionalKey(Schema.Literals(['png', 'svg'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type/avatar/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['issuetype', 'project']),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.optionalKey(
            Schema.Literals(['xsmall', 'small', 'medium', 'large', 'xlarge']),
          ),
          format: Schema.optionalKey(Schema.Literals(['png', 'svg'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/universal_avatar/view/type/:type/owner/:entityId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literals(['issuetype', 'project']), entityId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          size: Schema.optionalKey(
            Schema.Literals(['xsmall', 'small', 'medium', 'large', 'xlarge']),
          ),
          format: Schema.optionalKey(Schema.Literals(['png', 'svg'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/user',
    sValidator('json', Schema.toStandardSchemaV1(NewUserDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          username: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/assignable/multiProjectSearch',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          projectKeys: Schema.String,
          startAt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/assignable/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          sessionId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          project: Schema.optionalKey(Schema.String),
          issueKey: Schema.optionalKey(Schema.String),
          startAt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          actionDescriptorId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          recommend: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          username: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          key: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          accountId: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 128, {
                    expected: 'a string of at most 128 characters',
                  }),
                ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
              ),
            ),
          ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/bulk/migration',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          username: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          key: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/columns',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/user/columns',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/user/columns',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/email',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/email/bulk',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 128, {
                    expected: 'a string of at most 128 characters',
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          username: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/permission/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          permissions: Schema.String,
          issueKey: Schema.optionalKey(Schema.String),
          projectKey: Schema.optionalKey(Schema.String),
          startAt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/picker',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          showAvatar: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          exclude: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          excludeAccountIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          avatarSize: Schema.optionalKey(Schema.String),
          excludeConnectUsers: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/properties',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/properties/:propertyKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ propertyKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/user/properties/:propertyKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ propertyKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/user/properties/:propertyKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ propertyKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          startAt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          property: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search/query',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/search/query/key',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/user/viewissue/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          issueKey: Schema.optionalKey(Schema.String),
          projectKey: Schema.optionalKey(Schema.String),
          startAt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/users/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version',
    sValidator('json', Schema.toStandardSchemaV1(VersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/version/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moveFixIssuesTo: Schema.optionalKey(Schema.String),
          moveAffectedIssuesTo: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/version/:id/mergeto/:moveIssuesTo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, moveIssuesTo: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/move',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VersionMoveBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/relatedIssueCounts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/version/:id/removeAndSwap',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeleteAndReplaceVersionBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/version/:id/unresolvedIssueCount',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/webhook',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/webhook',
    sValidator('json', Schema.toStandardSchemaV1(WebhookRegistrationDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/webhook',
    sValidator('json', Schema.toStandardSchemaV1(ContainerForWebhookIDsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/webhook/failed',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          after: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/webhook/refresh',
    sValidator('json', Schema.toStandardSchemaV1(ContainerForWebhookIDsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ workflowName: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflow',
    sValidator('json', Schema.toStandardSchemaV1(CreateWorkflowDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/rule/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.Literals(['postfunction', 'condition', 'validator'])).check(
                Schema.isUnique(),
              ),
            ),
          ),
          keys: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          workflowNames: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          withTags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 20, {
                      expected: 'a string of at most 20 characters',
                    }),
                  ),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          draft: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflow/rule/config',
    sValidator('json', Schema.toStandardSchemaV1(WorkflowTransitionRulesUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflow/rule/config/delete',
    sValidator('json', Schema.toStandardSchemaV1(WorkflowsWithTransitionRulesDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          workflowName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
          ),
          expand: Schema.optionalKey(Schema.String),
          queryString: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(
            Schema.Literals([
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
          isActive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflow/transitions/:transitionId/properties',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transitionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeReservedKeys: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          key: Schema.optionalKey(Schema.String),
          workflowName: Schema.String,
          workflowMode: Schema.Literals(['live', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('live')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflow/transitions/:transitionId/properties',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transitionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          workflowName: Schema.String,
          workflowMode: Schema.optionalKey(Schema.Literals(['live', 'draft'])),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowTransitionPropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflow/transitions/:transitionId/properties',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transitionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          workflowName: Schema.String,
          workflowMode: Schema.Literals(['live', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('live')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowTransitionPropertySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflow/transitions/:transitionId/properties',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transitionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          workflowName: Schema.String,
          workflowMode: Schema.optionalKey(Schema.Literals(['live', 'draft'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflow/:entityId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme',
    sValidator('json', Schema.toStandardSchemaV1(WorkflowSchemeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/project',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({ jsonSchemaExamples: [10010] }),
              ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/project',
    sValidator('json', Schema.toStandardSchemaV1(WorkflowSchemeProjectAssociationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          returnDraftIfExists: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowSchemeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/:id/createdraft',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          returnDraftIfExists: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DefaultWorkflowSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowSchemeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DefaultWorkflowSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issueType: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issueType: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeWorkflowMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/issuetype/:issueType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issueType: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/workflowscheme/:id/draft/publish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validateOnly: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublishDraftWorkflowSchemeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ workflowName: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ workflowName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypesWorkflowMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/draft/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ workflowName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issueType: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          returnDraftIfExists: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issueType: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypeWorkflowMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/issuetype/:issueType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          issueType: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowName: Schema.optionalKey(Schema.String),
          returnDraftIfExists: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/api/3/workflowscheme/:id/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ workflowName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IssueTypesWorkflowMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/api/3/workflowscheme/:id/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowName: Schema.String,
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/worklog/deleted',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/api/3/worklog/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorklogIdsRequestBeanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/api/3/worklog/updated',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          expand: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/addons/:addonKey/properties',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ addonKey: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ addonKey: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/atlassian-connect/1/addons/:addonKey/properties/:propertyKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ addonKey: Schema.String, propertyKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/atlassian-connect/1/app/module/dynamic', (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/atlassian-connect/1/app/module/dynamic',
    sValidator('json', Schema.toStandardSchemaV1(ConnectModulesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/atlassian-connect/1/app/module/dynamic',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moduleKey: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'atlassian-transfer-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConnectCustomFieldValuesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/atlassian-connect/1/migration/properties/:entityType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityType: Schema.Literals([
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
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'atlassian-transfer-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(EntityPropertyDetailsSchema).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(50),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/atlassian-connect/1/migration/workflow/rule/search',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'atlassian-transfer-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowRulesSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
