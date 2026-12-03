import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AppAclGetRightSchema,
  AppAclPutRightSchema,
  AppActionsGetActionSchema,
  AppCustomizeGetFileContentFormSchema,
  AppCustomizeGetUrlContentFormSchema,
  AppFormFieldsGetCalcFieldFormSchema,
  AppFormFieldsGetCategoryFieldFormSchema,
  AppFormFieldsGetDateFieldFormSchema,
  AppFormFieldsGetDatetimeFieldFormSchema,
  AppFormFieldsGetDecimalFieldFormSchema,
  AppFormFieldsGetEditorFieldFormSchema,
  AppFormFieldsGetFileFieldFormSchema,
  AppFormFieldsGetGroupFieldFormSchema,
  AppFormFieldsGetGroupSelectFieldFormSchema,
  AppFormFieldsGetLinkFieldFormSchema,
  AppFormFieldsGetLookupFieldFormSchema,
  AppFormFieldsGetModifiedAtFieldFormSchema,
  AppFormFieldsGetModifierFieldFormSchema,
  AppFormFieldsGetMultipleCheckFieldFormSchema,
  AppFormFieldsGetMultipleLineTextFieldFormSchema,
  AppFormFieldsGetMultipleSelectFieldFormSchema,
  AppFormFieldsGetOrganizationSelectFieldFormSchema,
  AppFormFieldsGetRecordIdFieldFormSchema,
  AppFormFieldsGetReferenceTableFieldFormSchema,
  AppFormFieldsGetSingleCheckFieldFormSchema,
  AppFormFieldsGetSingleLineTextFieldFormSchema,
  AppFormFieldsGetSingleSelectFieldFormSchema,
  AppFormFieldsGetStatusAssigneeFieldFormSchema,
  AppFormFieldsGetStatusFieldFormSchema,
  AppFormFieldsGetTableFormSchema,
  AppFormFieldsGetTimeFieldFormSchema,
  AppFormFieldsGetUserSelectFieldFormSchema,
  AppFormLayoutGetGroupRowSchema,
  AppFormLayoutGetRowSchema,
  AppFormLayoutGetSubtableRowSchema,
  AppNotificationsGeneralGetNotificationSchema,
  AppNotificationsPerRecordGetNotificationSchema,
  AppNotificationsReminderGetNotificationSchema,
  AppPluginsGetPluginFormSchema,
  AppReportsGetReportSchema,
  AppReportsGetReportWithChartModeSchema,
  AppSettingsGetIconFileFormSchema,
  AppSettingsGetIconPresetFormSchema,
  AppSettingsGetNumberPrecisionSchema,
  AppSettingsGetTitleFieldSchema,
  AppsGetAppWithSpaceIdFormSchema,
  AppsStatisticsGetAppFormSchema,
  AppStatusGetActionFormSchema,
  AppStatusGetStateFormSchema,
  AppViewsGetBuiltinCalendarViewOutputFormSchema,
  AppViewsGetBuiltinListViewOutputFormSchema,
  AppViewsGetCalendarViewOutputFormSchema,
  AppViewsGetCustomViewOutputFormSchema,
  AppViewsGetListViewOutputFormSchema,
  BulkRequestPostRecordAssigneesPutOutputFormSchema,
  BulkRequestPostRecordPostOutputFormSchema,
  BulkRequestPostRecordPutOutputFormSchema,
  BulkRequestPostRecordsDeleteOutputFormSchema,
  BulkRequestPostRecordsPostOutputFormSchema,
  BulkRequestPostRecordsPutOutputFormSchema,
  BulkRequestPostRecordsStatusPutOutputFormSchema,
  BulkRequestPostRecordStatusPutOutputFormSchema,
  BulkRequestPostRequestFormSchema,
  FieldAclGetRightSchema,
  FieldAclPutRightSchema,
  FormGetBultinPropertiesSchema,
  FormGetCalcSimplePropertiesSchema,
  FormGetDateSimplePropertiesSchema,
  FormGetDatetimeSimplePropertiesSchema,
  FormGetDecimalSimplePropertiesSchema,
  FormGetEditorSimplePropertiesSchema,
  FormGetFileSimplePropertiesSchema,
  FormGetGroupSelectSimplePropertiesSchema,
  FormGetLabelPropertiesSchema,
  FormGetLayoutPropertiesSchema,
  FormGetLinkSimplePropertiesSchema,
  FormGetLookupSimplePropertiesSchema,
  FormGetMultipleLineTextSimplePropertiesSchema,
  FormGetMultipleSelectSimplePropertiesSchema,
  FormGetOrganizationSelectSimplePropertiesSchema,
  FormGetReferenceTableLayoutPropertiesSchema,
  FormGetSingleLineTextSimplePropertiesSchema,
  FormGetSingleSelectSimplePropertiesSchema,
  FormGetSpacerPropertiesSchema,
  FormGetSubTableLayoutPropertiesSchema,
  FormGetTimeSimplePropertiesSchema,
  FormGetUserSelectSimplePropertiesSchema,
  GuestsPostGuestUserFormSchema,
  PluginAppsGetAppDtoSchema,
  PluginsGetPluginDtoSchema,
  PluginsRequiredGetPluginDtoSchema,
  PreviewAppAclGetRightSchema,
  PreviewAppAclPutRightSchema,
  PreviewAppActionsGetActionSchema,
  PreviewAppActionsPutActionSchema,
  PreviewAppActionsPutActionResultSchema,
  PreviewAppCustomizeGetFileContentFormSchema,
  PreviewAppCustomizeGetUrlContentFormSchema,
  PreviewAppCustomizePutFileContentFormSchema,
  PreviewAppCustomizePutUrlContentFormSchema,
  PreviewAppDeployGetAppFormSchema,
  PreviewAppDeployPostAppFormSchema,
  PreviewAppFormFieldsGetCalcFieldFormSchema,
  PreviewAppFormFieldsGetCategoryFieldFormSchema,
  PreviewAppFormFieldsGetDateFieldFormSchema,
  PreviewAppFormFieldsGetDatetimeFieldFormSchema,
  PreviewAppFormFieldsGetDecimalFieldFormSchema,
  PreviewAppFormFieldsGetEditorFieldFormSchema,
  PreviewAppFormFieldsGetFileFieldFormSchema,
  PreviewAppFormFieldsGetGroupFieldFormSchema,
  PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
  PreviewAppFormFieldsGetLinkFieldFormSchema,
  PreviewAppFormFieldsGetLookupFieldFormSchema,
  PreviewAppFormFieldsGetModifiedAtFieldFormSchema,
  PreviewAppFormFieldsGetModifierFieldFormSchema,
  PreviewAppFormFieldsGetMultipleCheckFieldFormSchema,
  PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema,
  PreviewAppFormFieldsGetMultipleSelectFieldFormSchema,
  PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema,
  PreviewAppFormFieldsGetRecordIdFieldFormSchema,
  PreviewAppFormFieldsGetReferenceTableFieldFormSchema,
  PreviewAppFormFieldsGetSingleCheckFieldFormSchema,
  PreviewAppFormFieldsGetSingleLineTextFieldFormSchema,
  PreviewAppFormFieldsGetSingleSelectFieldFormSchema,
  PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema,
  PreviewAppFormFieldsGetStatusFieldFormSchema,
  PreviewAppFormFieldsGetTableFormSchema,
  PreviewAppFormFieldsGetTimeFieldFormSchema,
  PreviewAppFormFieldsGetUserSelectFieldFormSchema,
  PreviewAppFormFieldsPostCalcFieldFormSchema,
  PreviewAppFormFieldsPostCategoryFieldFormSchema,
  PreviewAppFormFieldsPostDateFieldFormSchema,
  PreviewAppFormFieldsPostDatetimeFieldFormSchema,
  PreviewAppFormFieldsPostDecimalFieldFormSchema,
  PreviewAppFormFieldsPostEditorFieldFormSchema,
  PreviewAppFormFieldsPostFileFieldFormSchema,
  PreviewAppFormFieldsPostGroupFieldFormSchema,
  PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
  PreviewAppFormFieldsPostLinkFieldFormSchema,
  PreviewAppFormFieldsPostLookupFieldFormSchema,
  PreviewAppFormFieldsPostModifiedAtFieldFormSchema,
  PreviewAppFormFieldsPostModifierFieldFormSchema,
  PreviewAppFormFieldsPostMultipleCheckFieldFormSchema,
  PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema,
  PreviewAppFormFieldsPostMultipleSelectFieldFormSchema,
  PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema,
  PreviewAppFormFieldsPostRecordIdFieldFormSchema,
  PreviewAppFormFieldsPostReferenceTableFieldFormSchema,
  PreviewAppFormFieldsPostSingleCheckFieldFormSchema,
  PreviewAppFormFieldsPostSingleLineTextFieldFormSchema,
  PreviewAppFormFieldsPostSingleSelectFieldFormSchema,
  PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema,
  PreviewAppFormFieldsPostStatusFieldFormSchema,
  PreviewAppFormFieldsPostTableFormSchema,
  PreviewAppFormFieldsPostTimeFieldFormSchema,
  PreviewAppFormFieldsPostUserSelectFieldFormSchema,
  PreviewAppFormFieldsPutCalcFieldFormSchema,
  PreviewAppFormFieldsPutCategoryFieldFormSchema,
  PreviewAppFormFieldsPutDateFieldFormSchema,
  PreviewAppFormFieldsPutDatetimeFieldFormSchema,
  PreviewAppFormFieldsPutDecimalFieldFormSchema,
  PreviewAppFormFieldsPutEditorFieldFormSchema,
  PreviewAppFormFieldsPutFileFieldFormSchema,
  PreviewAppFormFieldsPutGroupFieldFormSchema,
  PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
  PreviewAppFormFieldsPutLinkFieldFormSchema,
  PreviewAppFormFieldsPutLookupFieldFormSchema,
  PreviewAppFormFieldsPutModifiedAtFieldFormSchema,
  PreviewAppFormFieldsPutModifierFieldFormSchema,
  PreviewAppFormFieldsPutMultipleCheckFieldFormSchema,
  PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema,
  PreviewAppFormFieldsPutMultipleSelectFieldFormSchema,
  PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema,
  PreviewAppFormFieldsPutRecordIdFieldFormSchema,
  PreviewAppFormFieldsPutReferenceTableFieldFormSchema,
  PreviewAppFormFieldsPutSingleCheckFieldFormSchema,
  PreviewAppFormFieldsPutSingleLineTextFieldFormSchema,
  PreviewAppFormFieldsPutSingleSelectFieldFormSchema,
  PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema,
  PreviewAppFormFieldsPutStatusFieldFormSchema,
  PreviewAppFormFieldsPutTableFormSchema,
  PreviewAppFormFieldsPutTimeFieldFormSchema,
  PreviewAppFormFieldsPutUserSelectFieldFormSchema,
  PreviewAppFormLayoutGetGroupRowSchema,
  PreviewAppFormLayoutGetRowSchema,
  PreviewAppFormLayoutGetSubtableRowSchema,
  PreviewAppFormLayoutPutGroupRowSchema,
  PreviewAppFormLayoutPutRowSchema,
  PreviewAppFormLayoutPutSubtableRowSchema,
  PreviewAppNotificationsGeneralGetNotificationSchema,
  PreviewAppNotificationsGeneralPutNotificationSchema,
  PreviewAppNotificationsPerRecordGetNotificationSchema,
  PreviewAppNotificationsPerRecordPutNotificationSchema,
  PreviewAppNotificationsReminderGetNotificationSchema,
  PreviewAppNotificationsReminderPutNotificationSchema,
  PreviewAppPluginsGetPluginFormSchema,
  PreviewAppReportsGetReportSchema,
  PreviewAppReportsGetReportWithChartModeSchema,
  PreviewAppReportsPutReportSchema,
  PreviewAppReportsPutReportResultSchema,
  PreviewAppReportsPutReportWithChartModeSchema,
  PreviewAppSettingsGetIconFileFormSchema,
  PreviewAppSettingsGetIconPresetFormSchema,
  PreviewAppSettingsGetNumberPrecisionSchema,
  PreviewAppSettingsGetTitleFieldSchema,
  PreviewAppSettingsPutIconFileFormSchema,
  PreviewAppSettingsPutIconPresetFormSchema,
  PreviewAppSettingsPutNumberPrecisionSchema,
  PreviewAppSettingsPutTitleFieldSchema,
  PreviewAppStatusGetActionFormSchema,
  PreviewAppStatusGetStateFormSchema,
  PreviewAppStatusPutActionFormSchema,
  PreviewAppStatusPutStateFormSchema,
  PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
  PreviewAppViewsGetBuiltinListViewOutputFormSchema,
  PreviewAppViewsGetCalendarViewOutputFormSchema,
  PreviewAppViewsGetCustomViewOutputFormSchema,
  PreviewAppViewsGetListViewOutputFormSchema,
  PreviewAppViewsPutCalendarViewFormSchema,
  PreviewAppViewsPutCustomViewFormSchema,
  PreviewAppViewsPutListViewFormSchema,
  PreviewAppViewsPutResultSchema,
  PreviewFieldAclGetRightSchema,
  PreviewFieldAclPutRightSchema,
  PreviewFormGetBultinPropertiesSchema,
  PreviewFormGetCalcSimplePropertiesSchema,
  PreviewFormGetDateSimplePropertiesSchema,
  PreviewFormGetDatetimeSimplePropertiesSchema,
  PreviewFormGetDecimalSimplePropertiesSchema,
  PreviewFormGetEditorSimplePropertiesSchema,
  PreviewFormGetFileSimplePropertiesSchema,
  PreviewFormGetGroupSelectSimplePropertiesSchema,
  PreviewFormGetLabelPropertiesSchema,
  PreviewFormGetLayoutPropertiesSchema,
  PreviewFormGetLinkSimplePropertiesSchema,
  PreviewFormGetLookupSimplePropertiesSchema,
  PreviewFormGetMultipleLineTextSimplePropertiesSchema,
  PreviewFormGetMultipleSelectSimplePropertiesSchema,
  PreviewFormGetOrganizationSelectSimplePropertiesSchema,
  PreviewFormGetReferenceTableLayoutPropertiesSchema,
  PreviewFormGetSingleLineTextSimplePropertiesSchema,
  PreviewFormGetSingleSelectSimplePropertiesSchema,
  PreviewFormGetSpacerPropertiesSchema,
  PreviewFormGetSubTableLayoutPropertiesSchema,
  PreviewFormGetTimeSimplePropertiesSchema,
  PreviewFormGetUserSelectSimplePropertiesSchema,
  PreviewRecordAclGetRightSchema,
  PreviewRecordAclPutRightFormSchema,
  RecordAclGetRightSchema,
  RecordAclPutRightFormSchema,
  RecordCommentPostMentionFormSchema,
  RecordCommentsGetCommentOutputFormSchema,
  RecordObjectSchema,
  RecordPutUpdateKeySchema,
  RecordsAclEvaluateGetRightSchema,
  RecordsPutRecordBeanSchema,
  RecordsPutRecordFormSchema,
  RecordsPutUpsertRecordBeanSchema,
  RecordsStatusPutRecordsStatusPutFormRecordSchema,
  RecordsStatusPutRecordsStatusPutOutputFormRecordSchema,
  RecordWritableObjectSchema,
  SearchPostHitSchema,
  SearchPostQueryFormSchema,
  SearchPostScopeFormSchema,
  SpaceGetAttachedAppSchema,
  SpaceMembersGetGroupBeanSchema,
  SpaceMembersGetOrganizationBeanSchema,
  SpaceMembersGetUserBeanSchema,
  SpaceMembersPutMemberFormSchema,
  SpacesStatisticsGetSpaceFormSchema,
  SpaceThreadCommentPostFileFormSchema,
  SpaceThreadCommentPostMentionFormSchema,
  TemplateSpacePostMemberFormSchema,
  ErrorResponse,
} from '../components'

export const kHandler = new Hono()
  .get(
    '/k/guest/:guestSpaceId/v1/app.json',
    describeRoute({
      operationId: 'getAppForGuestSpace',
      summary: 'Get app (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  threadId: 'string | null',
                  spaceId: 'string | null',
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  creator: type({ 'code?': 'string', 'name?': 'string' }),
                  code: 'string',
                  modifiedAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  appId: 'string',
                  modifier: type({ 'code?': 'string', 'name?': 'string' }),
                  name: 'string',
                  description: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Gets general information of an App, including the name, description, related Space, creator and updater information.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/acl.json',
    describeRoute({
      operationId: 'getAppAclForGuestSpace',
      summary: 'Get app acl (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({ rights: type(AppAclGetRightSchema).array(), 'revision?': 'string' }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the App permissions of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/app/acl.json',
    describeRoute({
      operationId: 'putAppAclForGuestSpace',
      summary: 'Put app acl (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of app/acl/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the App permissions of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(AppAclPutRightSchema)
          .array()
          .describe(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/actions.json',
    describeRoute({
      operationId: 'getAppActionsForGuestSpace',
      summary: 'Get app actions (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/actions/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  actions: type({ '[string]': AppActionsGetActionSchema }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Action settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/adminNotes.json',
    describeRoute({
      operationId: 'getAppAdminNotesForGuestSpace',
      summary: 'Get app admin notes (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of app/adminNotes/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  content: 'string',
                  'includeInTemplateAndDuplicates?': 'boolean',
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets notes for app administrator and their settings.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ app: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/customize.json',
    describeRoute({
      operationId: 'getAppCustomizeForGuestSpace',
      summary: 'Get app customize (guest space)',
      tags: ['APPS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/customize/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'desktop?': type({
                    'css?': type(
                      type(AppCustomizeGetUrlContentFormSchema).or(
                        AppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                    'js?': type(
                      type(AppCustomizeGetUrlContentFormSchema).or(
                        AppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                  }),
                  'scope?': "'ALL' | 'ADMIN' | 'NONE'",
                  'mobile?': type({
                    'css?': type(
                      type(AppCustomizeGetUrlContentFormSchema).or(
                        AppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                    'js?': type(
                      type(AppCustomizeGetUrlContentFormSchema).or(
                        AppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                  }),
                  revision: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/form/fields.json',
    describeRoute({
      operationId: 'getAppFormFieldsForGuestSpace',
      summary: 'Get app form fields (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/form/fields/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  properties: type({
                    '[string]': type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        AppFormFieldsGetCalcFieldFormSchema,
                                                                      ).or(
                                                                        AppFormFieldsGetCategoryFieldFormSchema,
                                                                      ),
                                                                    ).or(
                                                                      AppFormFieldsGetDateFieldFormSchema,
                                                                    ),
                                                                  ).or(
                                                                    AppFormFieldsGetDatetimeFieldFormSchema,
                                                                  ),
                                                                ).or(
                                                                  AppFormFieldsGetDecimalFieldFormSchema,
                                                                ),
                                                              ).or(
                                                                AppFormFieldsGetEditorFieldFormSchema,
                                                              ),
                                                            ).or(
                                                              AppFormFieldsGetFileFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            AppFormFieldsGetGroupFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          AppFormFieldsGetGroupSelectFieldFormSchema,
                                                        ),
                                                      ).or(AppFormFieldsGetLinkFieldFormSchema),
                                                    ).or(AppFormFieldsGetLookupFieldFormSchema),
                                                  ).or(AppFormFieldsGetModifiedAtFieldFormSchema),
                                                ).or(AppFormFieldsGetModifierFieldFormSchema),
                                              ).or(AppFormFieldsGetMultipleCheckFieldFormSchema),
                                            ).or(AppFormFieldsGetMultipleLineTextFieldFormSchema),
                                          ).or(AppFormFieldsGetMultipleSelectFieldFormSchema),
                                        ).or(AppFormFieldsGetOrganizationSelectFieldFormSchema),
                                      ).or(AppFormFieldsGetRecordIdFieldFormSchema),
                                    ).or(AppFormFieldsGetReferenceTableFieldFormSchema),
                                  ).or(AppFormFieldsGetSingleCheckFieldFormSchema),
                                ).or(AppFormFieldsGetSingleLineTextFieldFormSchema),
                              ).or(AppFormFieldsGetSingleSelectFieldFormSchema),
                            ).or(AppFormFieldsGetStatusAssigneeFieldFormSchema),
                          ).or(AppFormFieldsGetStatusFieldFormSchema),
                        ).or(AppFormFieldsGetTableFormSchema),
                      ).or(AppFormFieldsGetTimeFieldFormSchema),
                    ).or(AppFormFieldsGetUserSelectFieldFormSchema),
                  }),
                  revision: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of fields and field settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/form/layout.json',
    describeRoute({
      operationId: 'getAppFormLayoutForGuestSpace',
      summary: 'Get app form layout (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/form/layout/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  layout: type(
                    type(type(AppFormLayoutGetRowSchema).or(AppFormLayoutGetGroupRowSchema)).or(
                      AppFormLayoutGetSubtableRowSchema,
                    ),
                  ).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the field layout info of a form in an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/app/move.json',
    describeRoute({
      operationId: 'postAppMoveForGuestSpace',
      summary: 'Post app move (guest space)',
      tags: ['APPS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of app/move/post',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Changes the Space where an App belongs to.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'space?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/notifications/general.json',
    describeRoute({
      operationId: 'getAppNotificationsGeneralForGuestSpace',
      summary: 'Get app notifications general (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/notifications/general/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'notifyToCommenter?': 'boolean',
                  notifications: type(AppNotificationsGeneralGetNotificationSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the General Notification settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/notifications/perRecord.json',
    describeRoute({
      operationId: 'getAppNotificationsPerRecordForGuestSpace',
      summary: 'Get app notifications per record (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/notifications/perRecord/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  notifications: type(AppNotificationsPerRecordGetNotificationSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Per Record Notification settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/notifications/reminder.json',
    describeRoute({
      operationId: 'getAppNotificationsReminderForGuestSpace',
      summary: 'Get app notifications reminder (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/notifications/reminder/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'timezone?': 'string | null',
                  notifications: type(AppNotificationsReminderGetNotificationSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Reminder Notification settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/plugins.json',
    describeRoute({
      operationId: 'getAppPluginsForGuestSpace',
      summary: 'Get app plugins (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of app/plugins/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'plugins?': type(AppPluginsGetPluginFormSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of Plug-ins added to an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'JA' | 'EN' | 'ZH' | 'ES'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/reports.json',
    describeRoute({
      operationId: 'getAppReportsForGuestSpace',
      summary: 'Get app reports (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/reports/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  reports: type({
                    '[string]': type(AppReportsGetReportSchema).or(
                      AppReportsGetReportWithChartModeSchema,
                    ),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Graph settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/settings.json',
    describeRoute({
      operationId: 'getAppSettingsForGuestSpace',
      summary: 'Get app settings (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/settings/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  enableComments: 'boolean',
                  titleField: AppSettingsGetTitleFieldSchema,
                  icon: type(AppSettingsGetIconPresetFormSchema).or(
                    AppSettingsGetIconFileFormSchema,
                  ),
                  description: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                  ),
                  enableThumbnails: 'boolean',
                  enableDuplicateRecord: 'boolean',
                  revision: 'string',
                  enableInlineRecordEditing: 'boolean',
                  enableBulkDeletion: 'boolean',
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    ),
                  theme:
                    "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
                  numberPrecision: AppSettingsGetNumberPrecisionSchema,
                  firstMonthOfFiscalYear: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the description, name, icon, revision and color theme of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/status.json',
    describeRoute({
      operationId: 'getAppStatusForGuestSpace',
      summary: 'Get app status (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/status/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'enable?': 'boolean',
                  'actions?': type(type(AppStatusGetActionFormSchema).array()).or('null'),
                  'states?': type(type({ '[string]': AppStatusGetStateFormSchema })).or('null'),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the process management settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/views.json',
    describeRoute({
      operationId: 'getAppViewsForGuestSpace',
      summary: 'Get app views (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/views/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  views: type({
                    '[string]': type(
                      type(
                        type(
                          type(AppViewsGetBuiltinListViewOutputFormSchema).or(
                            AppViewsGetBuiltinCalendarViewOutputFormSchema,
                          ),
                        ).or(AppViewsGetListViewOutputFormSchema),
                      ).or(AppViewsGetCalendarViewOutputFormSchema),
                    ).or(AppViewsGetCustomViewOutputFormSchema),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the View settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/apps.json',
    describeRoute({
      operationId: 'getAppsForGuestSpace',
      summary: 'Get apps (guest space)',
      tags: ['APPS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of apps/get',
          content: {
            'application/json': {
              schema: resolver(type({ apps: type(AppsGetAppWithSpaceIdFormSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Gets general information of multiple Apps, including the name, description, related Space, creator and updater information.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'codes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'spaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/apps/statistics.json',
    describeRoute({
      operationId: 'getAppsStatisticsForGuestSpace',
      summary: 'Get apps statistics (guest space)',
      tags: ['APPS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of apps/statistics/get',
          content: {
            'application/json': {
              schema: resolver(type({ 'apps?': type(AppsStatisticsGetAppFormSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ 'offset?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/bulkRequest.json',
    describeRoute({
      operationId: 'postBulkRequestForGuestSpace',
      summary: 'Post bulk request (guest space)',
      tags: ['BULKREQUESTS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of bulkRequest/post',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  results: type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(BulkRequestPostRecordPostOutputFormSchema).or(
                                  BulkRequestPostRecordPutOutputFormSchema,
                                ),
                              ).or(BulkRequestPostRecordStatusPutOutputFormSchema),
                            ).or(BulkRequestPostRecordAssigneesPutOutputFormSchema),
                          ).or(BulkRequestPostRecordsDeleteOutputFormSchema),
                        ).or(BulkRequestPostRecordsPostOutputFormSchema),
                      ).or(BulkRequestPostRecordsPutOutputFormSchema),
                    ).or(BulkRequestPostRecordsStatusPutOutputFormSchema),
                  ).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Runs multiple API requests sequentially to multiple Apps.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        requests: type(BulkRequestPostRequestFormSchema)
          .array()
          .describe('An array of requests. The maximum number of requests is 20.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/field/acl.json',
    describeRoute({
      operationId: 'getFieldAclForGuestSpace',
      summary: 'Get field acl (guest space)',
      tags: ['FIELDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of field/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({ rights: type(FieldAclGetRightSchema).array(), 'revision?': 'string' }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Field permission settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/field/acl.json',
    describeRoute({
      operationId: 'putFieldAclForGuestSpace',
      summary: 'Put field acl (guest space)',
      tags: ['FIELDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of field/acl/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Field permission settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(FieldAclPutRightSchema)
          .array()
          .describe('An array listing data of field permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/file.json',
    describeRoute({
      operationId: 'downloadFileForGuestSpace',
      summary: 'Download file (guest space)',
      tags: ['FILES'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:file:read'] }],
      responses: {
        '200': {
          description: 'success case of file/get',
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Downloads files from an attachment field in an app.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ fileKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/file.json',
    describeRoute({
      operationId: 'uploadFileForGuestSpace',
      summary: 'Upload file (guest space)',
      tags: ['FILES'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:file:write'] }],
      responses: {
        '200': {
          description: 'success case of file/post',
          content: { 'application/json': { schema: resolver(type({ fileKey: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Uploads a file to Kintone.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('form', type({ file: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/form.json',
    describeRoute({
      operationId: 'getFormForGuestSpace',
      summary: 'Get form (guest space)',
      tags: ['FORMS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of form/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'properties?': type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(FormGetLayoutPropertiesSchema).or(
                                                              FormGetLabelPropertiesSchema,
                                                            ),
                                                          ).or(FormGetBultinPropertiesSchema),
                                                        ).or(FormGetCalcSimplePropertiesSchema),
                                                      ).or(FormGetDateSimplePropertiesSchema),
                                                    ).or(FormGetDatetimeSimplePropertiesSchema),
                                                  ).or(FormGetDecimalSimplePropertiesSchema),
                                                ).or(FormGetEditorSimplePropertiesSchema),
                                              ).or(FormGetFileSimplePropertiesSchema),
                                            ).or(FormGetLinkSimplePropertiesSchema),
                                          ).or(FormGetMultipleLineTextSimplePropertiesSchema),
                                        ).or(FormGetMultipleSelectSimplePropertiesSchema),
                                      ).or(FormGetSingleLineTextSimplePropertiesSchema),
                                    ).or(FormGetSingleSelectSimplePropertiesSchema),
                                  ).or(FormGetTimeSimplePropertiesSchema),
                                ).or(FormGetUserSelectSimplePropertiesSchema),
                              ).or(FormGetOrganizationSelectSimplePropertiesSchema),
                            ).or(FormGetGroupSelectSimplePropertiesSchema),
                          ).or(FormGetLookupSimplePropertiesSchema),
                        ).or(FormGetReferenceTableLayoutPropertiesSchema),
                      ).or(FormGetSubTableLayoutPropertiesSchema),
                    ).or(FormGetSpacerPropertiesSchema),
                  ).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Retrieves the form details of an app.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/guests.json',
    describeRoute({
      operationId: 'postGuestsForGuestSpace',
      summary: 'Post guests (guest space)',
      tags: ['GUESTS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of guests/post',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds Guest users to Kintone.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        guests: type(GuestsPostGuestUserFormSchema).array().describe('A list of Guest user data.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/guests.json',
    describeRoute({
      operationId: 'deleteGuestsForGuestSpace',
      summary: 'Delete guests (guest space)',
      tags: ['GUESTS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of guests/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a Guest user from Kintone.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        guests: type('string.email[]').describe(
          'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/plugin.json',
    describeRoute({
      operationId: 'putPluginForGuestSpace',
      summary: 'Put plugin (guest space)',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugin/put',
          content: {
            'application/json': {
              schema: resolver(type({ 'id?': 'string', 'version?': 'string' })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates an imported plug-in in Kintone.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
        id: type('string').describe('The ID of the plug-in to be updated.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/plugin.json',
    describeRoute({
      operationId: 'installPluginForGuestSpace',
      summary: 'Install plugin (guest space)',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugin/post',
          content: {
            'application/json': {
              schema: resolver(type({ 'id?': 'string', 'version?': 'string' })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Imports a plug-in into Kintone.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/plugin.json',
    describeRoute({
      operationId: 'uninstallPluginForGuestSpace',
      summary: 'Uninstall plugin (guest space)',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugin/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Uninstalls a plug-in from the Kintone environment.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', type({ id: type('string').describe('The ID of the plug-in.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugin/apps.json',
    describeRoute({
      operationId: 'getPluginAppsForGuestSpace',
      summary: 'Get plugin apps (guest space)',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugin/apps/get',
          content: {
            'application/json': {
              schema: resolver(type({ 'apps?': type(PluginAppsGetAppDtoSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets Apps that have the specified plug-In added.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ 'offset?': 'string', 'limit?': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugins.json',
    describeRoute({
      operationId: 'getPluginsForGuestSpace',
      summary: 'Get plugins (guest space)',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugins/get',
          content: {
            'application/json': {
              schema: resolver(type({ 'plugins?': type(PluginsGetPluginDtoSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of plug-ins imported into Kintone.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'offset?': 'string',
        'limit?': 'string',
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugins/required.json',
    describeRoute({
      operationId: 'getPluginsRequiredForGuestSpace',
      summary: 'Get plugins required (guest space)',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugins/required/get',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'plugins?': type(PluginsRequiredGetPluginDtoSchema).array() }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ 'offset?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app.json',
    describeRoute({
      operationId: 'postPreviewAppForGuestSpace',
      summary: 'Post preview app (guest space)',
      tags: ['PREVIEWS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/post',
          content: {
            'application/json': {
              schema: resolver(type({ 'app?': 'string', 'revision?': 'string' })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Creates a preview App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        name: type('string').describe('The App name.\nThe maximum length is 64 characters.'),
        'thread?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
          ),
        'space?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID of where the App will be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/acl.json',
    describeRoute({
      operationId: 'getPreviewAppAclForGuestSpace',
      summary: 'Get preview app acl (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'rights?': type(PreviewAppAclGetRightSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the App permissions of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/acl.json',
    describeRoute({
      operationId: 'putPreviewAppAclForGuestSpace',
      summary: 'Put preview app acl (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/acl/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the App permissions of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewAppAclPutRightSchema)
          .array()
          .describe(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/actions.json',
    describeRoute({
      operationId: 'getPreviewAppActionsForGuestSpace',
      summary: 'Get preview app actions (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/actions/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'actions?': type({ '[string]': PreviewAppActionsGetActionSchema }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Action settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/actions.json',
    describeRoute({
      operationId: 'putPreviewAppActionsForGuestSpace',
      summary: 'Put preview app actions (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/actions/put',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'actions?': type({ '[string]': PreviewAppActionsPutActionResultSchema }),
                  revision: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Action settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        actions: type({ '[string]': PreviewAppActionsPutActionSchema }).describe(
          "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/adminNotes.json',
    describeRoute({
      operationId: 'getPreviewAppAdminNotesForGuestSpace',
      summary: 'Get preview app admin notes (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of preview/app/adminNotes/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'content?': 'string',
                  'includeInTemplateAndDuplicates?': 'boolean',
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets notes for app administrator and their settings.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ app: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/adminNotes.json',
    describeRoute({
      operationId: 'putPreviewAppAdminNotesForGuestSpace',
      summary: 'Put preview app admin notes (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of preview/app/adminNotes/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Update the notes for App administrators and their settings.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
        'includeInTemplateAndDuplicates?': type('string').describe(
          'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/customize.json',
    describeRoute({
      operationId: 'getPreviewAppCustomizeForGuestSpace',
      summary: 'Get preview app customize (guest space)',
      tags: ['PREVIEWS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/customize/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'desktop?': type({
                    'css?': type(
                      type(PreviewAppCustomizeGetUrlContentFormSchema).or(
                        PreviewAppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                    'js?': type(
                      type(PreviewAppCustomizeGetUrlContentFormSchema).or(
                        PreviewAppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                  }),
                  'scope?': "'ALL' | 'ADMIN' | 'NONE'",
                  'mobile?': type({
                    'css?': type(
                      type(PreviewAppCustomizeGetUrlContentFormSchema).or(
                        PreviewAppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                    'js?': type(
                      type(PreviewAppCustomizeGetUrlContentFormSchema).or(
                        PreviewAppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/customize.json',
    describeRoute({
      operationId: 'putPreviewAppCustomizeForGuestSpace',
      summary: 'Put preview app customize (guest space)',
      tags: ['PREVIEWS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/customize/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the JavaScript and CSS Customization settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'desktop?': type({
          'css?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of CSS files for desktop.'),
          'js?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of JavaScript files.'),
        }).describe('An object containing data of JavaScript and CSS files for the desktop.'),
        'scope?': type("'ALL' | 'ADMIN' | 'NONE'").describe(
          'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
        ),
        'mobile?': type({
          'css?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of CSS files for mobile.'),
          'js?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of JavaScript files.'),
        }).describe('An object containing data of JavaScript and CSS files for the mobile.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/deploy.json',
    describeRoute({
      operationId: 'getPreviewAppDeployForGuestSpace',
      summary: 'Get preview app deploy (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/deploy/get',
          content: {
            'application/json': {
              schema: resolver(type({ apps: type(PreviewAppDeployGetAppFormSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the deployment status of the App settings for multiple Apps.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        apps: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app/deploy.json',
    describeRoute({
      operationId: 'deployAppForGuestSpace',
      summary: 'Deploy app (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/deploy/post',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the settings of a pre-live App to the live App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'revert?': type('boolean').describe(
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
        ),
        apps: type(PreviewAppDeployPostAppFormSchema)
          .array()
          .describe(
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    describeRoute({
      operationId: 'getPreviewAppFormFieldsForGuestSpace',
      summary: 'Get preview app form fields (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/fields/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'properties?': type({
                    '[string]': type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        PreviewAppFormFieldsGetCalcFieldFormSchema,
                                                                      ).or(
                                                                        PreviewAppFormFieldsGetCategoryFieldFormSchema,
                                                                      ),
                                                                    ).or(
                                                                      PreviewAppFormFieldsGetDateFieldFormSchema,
                                                                    ),
                                                                  ).or(
                                                                    PreviewAppFormFieldsGetDatetimeFieldFormSchema,
                                                                  ),
                                                                ).or(
                                                                  PreviewAppFormFieldsGetDecimalFieldFormSchema,
                                                                ),
                                                              ).or(
                                                                PreviewAppFormFieldsGetEditorFieldFormSchema,
                                                              ),
                                                            ).or(
                                                              PreviewAppFormFieldsGetFileFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsGetGroupFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsGetLinkFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsGetLookupFieldFormSchema,
                                                    ),
                                                  ).or(
                                                    PreviewAppFormFieldsGetModifiedAtFieldFormSchema,
                                                  ),
                                                ).or(
                                                  PreviewAppFormFieldsGetModifierFieldFormSchema,
                                                ),
                                              ).or(
                                                PreviewAppFormFieldsGetMultipleCheckFieldFormSchema,
                                              ),
                                            ).or(
                                              PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema,
                                            ),
                                          ).or(
                                            PreviewAppFormFieldsGetMultipleSelectFieldFormSchema,
                                          ),
                                        ).or(
                                          PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema,
                                        ),
                                      ).or(PreviewAppFormFieldsGetRecordIdFieldFormSchema),
                                    ).or(PreviewAppFormFieldsGetReferenceTableFieldFormSchema),
                                  ).or(PreviewAppFormFieldsGetSingleCheckFieldFormSchema),
                                ).or(PreviewAppFormFieldsGetSingleLineTextFieldFormSchema),
                              ).or(PreviewAppFormFieldsGetSingleSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema),
                          ).or(PreviewAppFormFieldsGetStatusFieldFormSchema),
                        ).or(PreviewAppFormFieldsGetTableFormSchema),
                      ).or(PreviewAppFormFieldsGetTimeFieldFormSchema),
                    ).or(PreviewAppFormFieldsGetUserSelectFieldFormSchema),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of fields and field settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    describeRoute({
      operationId: 'putPreviewAppFormFieldsForGuestSpace',
      summary: 'Put preview app form fields (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/fields/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the field settings of fields in a form of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        properties: type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewAppFormFieldsPutCalcFieldFormSchema,
                                                            ).or(
                                                              PreviewAppFormFieldsPutCategoryFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsPutDateFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsPutDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsPutDecimalFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsPutEditorFieldFormSchema,
                                                    ),
                                                  ).or(PreviewAppFormFieldsPutFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsPutGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsPutLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsPutLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsPutModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsPutModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsPutMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsPutMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsPutRecordIdFieldFormSchema),
                          ).or(PreviewAppFormFieldsPutReferenceTableFieldFormSchema),
                        ).or(PreviewAppFormFieldsPutSingleCheckFieldFormSchema),
                      ).or(PreviewAppFormFieldsPutSingleLineTextFieldFormSchema),
                    ).or(PreviewAppFormFieldsPutSingleSelectFieldFormSchema),
                  ).or(PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema),
                ).or(PreviewAppFormFieldsPutStatusFieldFormSchema),
              ).or(PreviewAppFormFieldsPutTableFormSchema),
            ).or(PreviewAppFormFieldsPutTimeFieldFormSchema),
          )
            .or(PreviewAppFormFieldsPutUserSelectFieldFormSchema)
            .describe(
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
            ),
        }).describe('An object with data of the field settings.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    describeRoute({
      operationId: 'postPreviewAppFormFieldsForGuestSpace',
      summary: 'Post preview app form fields (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/fields/post',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds fields to a form of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        properties: type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewAppFormFieldsPostCalcFieldFormSchema,
                                                            ).or(
                                                              PreviewAppFormFieldsPostCategoryFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsPostDateFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsPostDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsPostDecimalFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsPostEditorFieldFormSchema,
                                                    ),
                                                  ).or(PreviewAppFormFieldsPostFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsPostGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsPostLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsPostLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsPostModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsPostModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsPostMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsPostMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsPostRecordIdFieldFormSchema),
                          ).or(PreviewAppFormFieldsPostReferenceTableFieldFormSchema),
                        ).or(PreviewAppFormFieldsPostSingleCheckFieldFormSchema),
                      ).or(PreviewAppFormFieldsPostSingleLineTextFieldFormSchema),
                    ).or(PreviewAppFormFieldsPostSingleSelectFieldFormSchema),
                  ).or(PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema),
                ).or(PreviewAppFormFieldsPostStatusFieldFormSchema),
              ).or(PreviewAppFormFieldsPostTableFormSchema),
            ).or(PreviewAppFormFieldsPostTimeFieldFormSchema),
          )
            .or(PreviewAppFormFieldsPostUserSelectFieldFormSchema)
            .describe(
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
            ),
        }).describe('An object with data of the field settings.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    describeRoute({
      operationId: 'deletePreviewAppFormFieldsForGuestSpace',
      summary: 'Delete preview app form fields (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/fields/delete',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes fields from a form of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        fields: type('string[]').describe(
          'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/form/layout.json',
    describeRoute({
      operationId: 'getPreviewAppFormLayoutForGuestSpace',
      summary: 'Get preview app form layout (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/layout/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'layout?': type(
                    type(
                      type(PreviewAppFormLayoutGetRowSchema).or(
                        PreviewAppFormLayoutGetGroupRowSchema,
                      ),
                    ).or(PreviewAppFormLayoutGetSubtableRowSchema),
                  ).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the field layout info of a form in an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/form/layout.json',
    describeRoute({
      operationId: 'putPreviewAppFormLayoutForGuestSpace',
      summary: 'Put preview app form layout (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/layout/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the field layout info of a form in an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        layout: type(
          type(type(PreviewAppFormLayoutPutRowSchema).or(PreviewAppFormLayoutPutGroupRowSchema)).or(
            PreviewAppFormLayoutPutSubtableRowSchema,
          ),
        )
          .array()
          .describe('A list of field layouts for each row.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/general.json',
    describeRoute({
      operationId: 'getPreviewAppNotificationsGeneralForGuestSpace',
      summary: 'Get preview app notifications general (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/general/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'notifyToCommenter?': 'boolean',
                  'notifications?': type(
                    PreviewAppNotificationsGeneralGetNotificationSchema,
                  ).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the General Notification settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/general.json',
    describeRoute({
      operationId: 'putPreviewAppNotificationsGeneralForGuestSpace',
      summary: 'Put preview app notifications general (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/general/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the General Notification settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'notifyToCommenter?': type('boolean').describe(
          'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
        ),
        'notifications?': type(PreviewAppNotificationsGeneralPutNotificationSchema)
          .array()
          .describe(
            'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/perRecord.json',
    describeRoute({
      operationId: 'getPreviewAppNotificationsPerRecordForGuestSpace',
      summary: 'Get preview app notifications per record (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/perRecord/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'notifications?': type(
                    PreviewAppNotificationsPerRecordGetNotificationSchema,
                  ).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Per Record Notification settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/perRecord.json',
    describeRoute({
      operationId: 'putPreviewAppNotificationsPerRecordForGuestSpace',
      summary: 'Put preview app notifications per record (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/perRecord/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Per Record Notification settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        notifications: type(PreviewAppNotificationsPerRecordPutNotificationSchema)
          .array()
          .describe(
            'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/reminder.json',
    describeRoute({
      operationId: 'getPreviewAppNotificationsReminderForGuestSpace',
      summary: 'Get preview app notifications reminder (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/reminder/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'timezone?': 'string | null',
                  'notifications?': type(
                    PreviewAppNotificationsReminderGetNotificationSchema,
                  ).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Reminder Notification settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/reminder.json',
    describeRoute({
      operationId: 'putPreviewAppNotificationsReminderForGuestSpace',
      summary: 'Put preview app notifications reminder (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/reminder/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Reminder Notification settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'timezone?': type('string').describe(
          "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
        ),
        'notifications?': type(PreviewAppNotificationsReminderPutNotificationSchema)
          .array()
          .describe(
            'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/plugins.json',
    describeRoute({
      operationId: 'getPreviewAppPluginsForGuestSpace',
      summary: 'Get preview app plugins (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of preview/app/plugins/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'plugins?': type(PreviewAppPluginsGetPluginFormSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of Plug-ins added to an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'JA' | 'EN' | 'ZH' | 'ES'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app/plugins.json',
    describeRoute({
      operationId: 'postPreviewAppPluginsForGuestSpace',
      summary: 'Post preview app plugins (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of preview/app/plugins/post',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds Plug-ins to an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        ids: type('string[]').describe('The Plug-in IDs that will be added to the App.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/reports.json',
    describeRoute({
      operationId: 'getPreviewAppReportsForGuestSpace',
      summary: 'Get preview app reports (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/reports/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'reports?': type({
                    '[string]': type(PreviewAppReportsGetReportSchema).or(
                      PreviewAppReportsGetReportWithChartModeSchema,
                    ),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Graph settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/reports.json',
    describeRoute({
      operationId: 'putPreviewAppReportsForGuestSpace',
      summary: 'Put preview app reports (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/reports/put',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'reports?': type({ '[string]': PreviewAppReportsPutReportResultSchema }),
                  revision: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Graph settings of the App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        reports: type({
          '[string]': type(PreviewAppReportsPutReportSchema)
            .or(PreviewAppReportsPutReportWithChartModeSchema)
            .describe(
              'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
            ),
        }).describe(
          "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/settings.json',
    describeRoute({
      operationId: 'getPreviewAppSettingsForGuestSpace',
      summary: 'Get preview app settings (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/settings/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'enableComments?': 'boolean',
                  'titleField?': PreviewAppSettingsGetTitleFieldSchema,
                  'icon?': type(PreviewAppSettingsGetIconPresetFormSchema).or(
                    PreviewAppSettingsGetIconFileFormSchema,
                  ),
                  'description?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                  ),
                  'enableThumbnails?': 'boolean',
                  'enableDuplicateRecord?': 'boolean',
                  'revision?': 'string',
                  'enableInlineRecordEditing?': 'boolean',
                  'enableBulkDeletion?': 'boolean',
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    ),
                  'theme?':
                    "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
                  'numberPrecision?': PreviewAppSettingsGetNumberPrecisionSchema,
                  'firstMonthOfFiscalYear?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the description, name, icon, revision and color theme of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/settings.json',
    describeRoute({
      operationId: 'putPreviewAppSettingsForGuestSpace',
      summary: 'Put preview app settings (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/settings/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the description, name, icon, revision and color theme of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'enableComments?': type('string').describe('The **Enable comments** setting.'),
        'titleField?': PreviewAppSettingsPutTitleFieldSchema.describe('The record title.'),
        'icon?': type(PreviewAppSettingsPutIconPresetFormSchema)
          .or(PreviewAppSettingsPutIconFileFormSchema)
          .describe('An object containing information of the App icon.'),
        'description?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'The App description. The maximum character limit is 10,000. HTML tags can be used.',
          ),
        'enableThumbnails?': type('string').describe('The **Show thumbnails** setting.'),
        'enableDuplicateRecord?': type('string').describe(
          'The **Enable the feature to "duplicate record"** setting.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
        'enableInlineRecordEditing?': type('string').describe(
          'The **Enable inline record editing** setting.',
        ),
        'enableBulkDeletion?': type('string').describe(
          'The **Enable bulk deletion of records** setting.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The App name. The maximum character limit is 64.'),
        'theme?': type(
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        ).describe(
          'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
        ),
        'numberPrecision?': PreviewAppSettingsPutNumberPrecisionSchema.describe(
          'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
        ),
        'firstMonthOfFiscalYear?': type('string').describe(
          'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/status.json',
    describeRoute({
      operationId: 'getPreviewAppStatusForGuestSpace',
      summary: 'Get preview app status (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/status/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'enable?': 'boolean',
                  'actions?': type(type(PreviewAppStatusGetActionFormSchema).array()).or('null'),
                  'states?': type(type({ '[string]': PreviewAppStatusGetStateFormSchema })).or(
                    'null',
                  ),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the process management settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/status.json',
    describeRoute({
      operationId: 'putPreviewAppStatusForGuestSpace',
      summary: 'Put preview app status (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/status/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the process management settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'enable?': type('boolean').describe(
          'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
        ),
        'actions?': type(PreviewAppStatusPutActionFormSchema)
          .array()
          .describe('An array containing data of the Actions.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
          ),
        'states?': type({ '[string]': PreviewAppStatusPutStateFormSchema }).describe(
          'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/views.json',
    describeRoute({
      operationId: 'getPreviewAppViewsForGuestSpace',
      summary: 'Get preview app views (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/views/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'views?': type({
                    '[string]': type(
                      type(
                        type(
                          type(PreviewAppViewsGetBuiltinListViewOutputFormSchema).or(
                            PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
                          ),
                        ).or(PreviewAppViewsGetListViewOutputFormSchema),
                      ).or(PreviewAppViewsGetCalendarViewOutputFormSchema),
                    ).or(PreviewAppViewsGetCustomViewOutputFormSchema),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the View settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/views.json',
    describeRoute({
      operationId: 'putPreviewAppViewsForGuestSpace',
      summary: 'Put preview app views (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/views/put',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'views?': type({ '[string]': PreviewAppViewsPutResultSchema }),
                  revision: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the View settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        views: type({
          '[string]': type(
            type(PreviewAppViewsPutListViewFormSchema).or(PreviewAppViewsPutCalendarViewFormSchema),
          )
            .or(PreviewAppViewsPutCustomViewFormSchema)
            .describe(
              'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
            ),
        }).describe(
          'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/field/acl.json',
    describeRoute({
      operationId: 'getPreviewFieldAclForGuestSpace',
      summary: 'Get preview field acl (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/field/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'rights?': type(PreviewFieldAclGetRightSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Field permission settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/field/acl.json',
    describeRoute({
      operationId: 'putPreviewFieldAclForGuestSpace',
      summary: 'Put preview field acl (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/field/acl/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Field permission settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewFieldAclPutRightSchema)
          .array()
          .describe('An array listing data of field permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/form.json',
    describeRoute({
      operationId: 'getPreviewFormForGuestSpace',
      summary: 'Get preview form (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/form/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'properties?': type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewFormGetLayoutPropertiesSchema,
                                                            ).or(
                                                              PreviewFormGetLabelPropertiesSchema,
                                                            ),
                                                          ).or(
                                                            PreviewFormGetBultinPropertiesSchema,
                                                          ),
                                                        ).or(
                                                          PreviewFormGetCalcSimplePropertiesSchema,
                                                        ),
                                                      ).or(
                                                        PreviewFormGetDateSimplePropertiesSchema,
                                                      ),
                                                    ).or(
                                                      PreviewFormGetDatetimeSimplePropertiesSchema,
                                                    ),
                                                  ).or(PreviewFormGetDecimalSimplePropertiesSchema),
                                                ).or(PreviewFormGetEditorSimplePropertiesSchema),
                                              ).or(PreviewFormGetFileSimplePropertiesSchema),
                                            ).or(PreviewFormGetLinkSimplePropertiesSchema),
                                          ).or(
                                            PreviewFormGetMultipleLineTextSimplePropertiesSchema,
                                          ),
                                        ).or(PreviewFormGetMultipleSelectSimplePropertiesSchema),
                                      ).or(PreviewFormGetSingleLineTextSimplePropertiesSchema),
                                    ).or(PreviewFormGetSingleSelectSimplePropertiesSchema),
                                  ).or(PreviewFormGetTimeSimplePropertiesSchema),
                                ).or(PreviewFormGetUserSelectSimplePropertiesSchema),
                              ).or(PreviewFormGetOrganizationSelectSimplePropertiesSchema),
                            ).or(PreviewFormGetGroupSelectSimplePropertiesSchema),
                          ).or(PreviewFormGetLookupSimplePropertiesSchema),
                        ).or(PreviewFormGetReferenceTableLayoutPropertiesSchema),
                      ).or(PreviewFormGetSubTableLayoutPropertiesSchema),
                    ).or(PreviewFormGetSpacerPropertiesSchema),
                  ).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Retrieves the form details of an app.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/record/acl.json',
    describeRoute({
      operationId: 'getPreviewRecordAclForGuestSpace',
      summary: 'Get preview record acl (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/record/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'rights?': type(PreviewRecordAclGetRightSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Record permission settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/record/acl.json',
    describeRoute({
      operationId: 'putPreviewRecordAclForGuestSpace',
      summary: 'Put preview record acl (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/record/acl/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Record permission settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewRecordAclPutRightFormSchema)
          .array()
          .describe('An array listing data of record permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/record.json',
    describeRoute({
      operationId: 'getRecordForGuestSpace',
      summary: 'Get record (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
      responses: {
        '200': {
          description: 'success case of record/get',
          content: {
            'application/json': {
              schema: resolver(type({ record: type({ '[string]': RecordObjectSchema }) })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Retrieves details of 1 record from an App by specifying the App ID and Record ID.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record.json',
    describeRoute({
      operationId: 'putRecordForGuestSpace',
      summary: 'Put record (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates details of 1 record in an App by specifying its record number, or a different unique key.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'updateKey?': RecordPutUpdateKeySchema.describe(
          'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
        ),
        'record?': type({ '[string]': RecordWritableObjectSchema }).describe(
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/record.json',
    describeRoute({
      operationId: 'postRecordForGuestSpace',
      summary: 'Post record (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/post',
          content: {
            'application/json': { schema: resolver(type({ id: 'string', revision: 'string' })) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds 1 record to an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type({ '[string]': RecordWritableObjectSchema }).describe(
          "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/record/acl.json',
    describeRoute({
      operationId: 'getRecordAclForGuestSpace',
      summary: 'Get record acl (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of record/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({ rights: type(RecordAclGetRightSchema).array(), 'revision?': 'string' }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Record permission settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record/acl.json',
    describeRoute({
      operationId: 'putRecordAclForGuestSpace',
      summary: 'Put record acl (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of record/acl/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Record permission settings of an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(RecordAclPutRightFormSchema)
          .array()
          .describe('An array listing data of record permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record/assignees.json',
    describeRoute({
      operationId: 'putRecordAssigneesForGuestSpace',
      summary: 'Put record assignees (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/assignees/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates the Assignees of a Record status, that was set with the Process Management feature.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        assignees: type('string[]').describe(
          'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/record/comment.json',
    describeRoute({
      operationId: 'postRecordCommentForGuestSpace',
      summary: 'Post record comment (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/comment/post',
          content: { 'application/json': { schema: resolver(type({ id: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Add a comment to a record in an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        comment: type({
          'mentions?': type(RecordCommentPostMentionFormSchema)
            .array()
            .describe('An array including information to mention other users.'),
          text: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
            )
            .describe('The comment text.\nThe maximum length is 65,535 characters.'),
        }).describe('An object including comment details.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/record/comment.json',
    describeRoute({
      operationId: 'deleteRecordCommentForGuestSpace',
      summary: 'Delete record comment (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/comment/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Delete a comment in a record in an app.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        comment: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Comment ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/record/comments.json',
    describeRoute({
      operationId: 'getRecordCommentsForGuestSpace',
      summary: 'Get record comments (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
      responses: {
        '200': {
          description: 'success case of record/comments/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  newer: 'boolean',
                  comments: type(RecordCommentsGetCommentOutputFormSchema).array(),
                  older: 'boolean',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Retrieves multiple comments from a record in an app.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        record: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record/status.json',
    describeRoute({
      operationId: 'putRecordStatusForGuestSpace',
      summary: 'Put record status (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/status/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates the Status of a record of an App, that was set with the Process Management feature.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        action: type('string').describe(
          'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The record ID.'),
        'assignee?': type('string').describe(
          'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/records.json',
    describeRoute({
      operationId: 'getRecordsForGuestSpace',
      summary: 'Get records (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
      responses: {
        '200': {
          description: 'success case of records/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  records: type(type({ '[string]': RecordObjectSchema })).array(),
                  'totalCount?': 'string | null',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Retrieves details of multiple records from an App by specifying the App ID and a query string.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'query?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'totalCount?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/records.json',
    describeRoute({
      operationId: 'putRecordsForGuestSpace',
      summary: 'Put records (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of records/put',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  records: type(type(RecordsPutRecordBeanSchema).array()).or(
                    type(RecordsPutUpsertRecordBeanSchema).array(),
                  ),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates details of multiple records in an App, by specifying their record numbers, or their unique keys.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(RecordsPutRecordFormSchema)
          .array()
          .describe(
            'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
          ),
        'upsert?': type('boolean').describe(
          'A mode where adding and updating records can be processed at the same time.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/records.json',
    describeRoute({
      operationId: 'postRecordsForGuestSpace',
      summary: 'Post records (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of records/post',
          content: {
            'application/json': {
              schema: resolver(type({ ids: 'string[]', revisions: 'string[]' })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds multiple records to an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(type({ '[string]': RecordWritableObjectSchema }))
          .array()
          .describe(
            'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/records.json',
    describeRoute({
      operationId: 'deleteRecordsForGuestSpace',
      summary: 'Delete records (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of records/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes multiple records in an app.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The app ID.'),
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
          ),
        'revisions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/records/acl/evaluate.json',
    describeRoute({
      operationId: 'getRecordsAclEvaluateForGuestSpace',
      summary: 'Get records acl evaluate (guest space)',
      tags: ['RECORDS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of records/acl/evaluate/get',
          content: {
            'application/json': {
              schema: resolver(type({ 'rights?': type(RecordsAclEvaluateGetRightSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: "Evaluates the API users permission's for records and fields within an App.",
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/records/cursor.json',
    describeRoute({
      operationId: 'getRecordsCursorForGuestSpace',
      summary: 'Get records cursor (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of records/cursor/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  next: 'boolean',
                  records: type(type({ '[string]': RecordObjectSchema })).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Retrieves multiple records from an App by specifying the cursor ID.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/records/cursor.json',
    describeRoute({
      operationId: 'postRecordsCursorForGuestSpace',
      summary: 'Post records cursor (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of records/cursor/post',
          content: {
            'application/json': { schema: resolver(type({ id: 'string', totalCount: 'string' })) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a cursor so that large amount of records can be obtained from an App.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
          ),
        'query?': type('string').describe(
          "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
        ),
        'fields?': type('string[]').describe(
          'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/records/cursor.json',
    describeRoute({
      operationId: 'deleteRecordsCursorForGuestSpace',
      summary: 'Delete records cursor (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of records/cursor/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a cursor by specifying the cursor ID.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', type({ id: type('string').describe('The cursor ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/records/status.json',
    describeRoute({
      operationId: 'putRecordsStatusForGuestSpace',
      summary: 'Put records status (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of records/status/put',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'records?': type(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates the Statuses of Multiple records of an App, that were set with the Process Management feature.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(RecordsStatusPutRecordsStatusPutFormRecordSchema)
          .array()
          .describe(
            'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/search.json',
    describeRoute({
      operationId: 'postSearchForGuestSpace',
      summary: 'Post search (guest space)',
      tags: ['SEARCHS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of search/post',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'hits?': type(SearchPostHitSchema).array(),
                  'nextPageToken?': 'string | null',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Searches across Kintone, including App records and Thread posts.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'types?': type(
          "'RECORD' | 'RECORD_COMMENT' | 'SPACE' | 'THREAD' | 'THREAD_COMMENT' | 'PEOPLE_COMMENT' | 'MESSAGE_COMMENT' | 'ATTACHMENT'",
        )
          .array()
          .describe(
            'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
          ),
        'excludeScopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          ),
        'creators?': type('string[]').describe(
          'The log in names of the creators.\nThe maximum limit is 20 log in names.',
        ),
        'includeSynonyms?': type('boolean').describe(
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
        ),
        query: type(SearchPostQueryFormSchema)
          .array()
          .describe(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          ),
        'scopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
        'sort?': type({
          'by?': type("'RELEVANCE' | 'CREATED_AT'").describe(
            'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
          ),
          'order?': type("'ASC' | 'DESC'").describe(
            'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
          ),
        }).describe('The sort conditions.'),
        'pageToken?': type('string').describe(
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/space.json',
    describeRoute({
      operationId: 'getSpaceForGuestSpace',
      summary: 'Get space (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'coverKey?': 'string',
                  'creator?': type({ 'code?': 'string', 'name?': 'string' }),
                  'isGuest?': 'boolean',
                  'modifier?': type({ 'code?': 'string', 'name?': 'string' }),
                  'memberCount?': 'string',
                  'attachedApps?': type(SpaceGetAttachedAppSchema).array(),
                  'isPrivate?': 'boolean',
                  'body?': 'string | null',
                  'showAppList?': 'boolean | null',
                  'coverUrl?': 'string',
                  'coverType?': "'BLOB' | 'PRESET'",
                  'fixedMember?': 'boolean',
                  'permissions?': type({ 'createApp?': "'EVERYONE' | 'ADMIN'" }),
                  'name?': 'string',
                  'useMultiThread?': 'boolean',
                  'showMemberList?': 'boolean | null',
                  'showRelatedLinkList?': 'boolean | null',
                  'id?': 'string',
                  'showAnnouncement?': 'boolean | null',
                  'showThreadList?': 'boolean | null',
                  'defaultThread?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets information of a Space.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space.json',
    describeRoute({
      operationId: 'putSpaceForGuestSpace',
      summary: 'Put space (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/put',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the settings of a Space.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'fixedMember?': type('boolean').describe(
          'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
        ),
        'permissions?': type({
          'createApp?': type("'EVERYONE' | 'ADMIN'").describe(
            'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
          ),
        }).describe("An object containing information of the space's permission settings."),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Space.'),
        'useMultiThread?': type('boolean').describe(
          'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
        ),
        'showMemberList?': type('boolean').describe(
          'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
        ),
        'showRelatedLinkList?': type('boolean').describe(
          'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
        'isPrivate?': type('boolean').describe(
          'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
        ),
        'showAnnouncement?': type('boolean').describe(
          'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
        ),
        'showThreadList?': type('boolean').describe(
          'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
        ),
        'showAppList?': type('boolean').describe(
          'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/space.json',
    describeRoute({
      operationId: 'deleteSpaceForGuestSpace',
      summary: 'Delete space (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a Space.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/body.json',
    describeRoute({
      operationId: 'putSpaceBodyForGuestSpace',
      summary: 'Put space body (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/body/put',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the body of a Space.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
        body: type('string').describe(
          'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/guests.json',
    describeRoute({
      operationId: 'putSpaceGuestsForGuestSpace',
      summary: 'Put space guests (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/guests/put',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        guests: 'string.email[]',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/space/members.json',
    describeRoute({
      operationId: 'getSpaceMembersForGuestSpace',
      summary: 'Get space members (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/members/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'members?': type(
                    type(
                      type(SpaceMembersGetUserBeanSchema).or(SpaceMembersGetOrganizationBeanSchema),
                    ).or(SpaceMembersGetGroupBeanSchema),
                  ).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of Space Members of a Space.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/members.json',
    describeRoute({
      operationId: 'putSpaceMembersForGuestSpace',
      summary: 'Put space members (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/members/put',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Members of a Space.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'members?': type(SpaceMembersPutMemberFormSchema)
          .array()
          .describe(
            'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/thread.json',
    describeRoute({
      operationId: 'putSpaceThreadForGuestSpace',
      summary: 'Put space thread (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/thread/put',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates a Thread of a Space.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
          ),
        'body?': type('string').describe(
          'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/space/thread.json',
    describeRoute({
      operationId: 'postSpaceThreadForGuestSpace',
      summary: 'Post space thread (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/thread/post',
          content: { 'application/json': { schema: resolver(type({ 'id?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a Thread in a Space.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Thread.\nMust be between 1 - 128 characters.'),
        space: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/space/thread/comment.json',
    describeRoute({
      operationId: 'postSpaceThreadCommentForGuestSpace',
      summary: 'Post space thread comment (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/thread/comment/post',
          content: { 'application/json': { schema: resolver(type({ 'id?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a comment to a Thread of a Space.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        comment: type({
          'mentions?': type(SpaceThreadCommentPostMentionFormSchema)
            .array()
            .describe('An array including mentions, that notify other Kintone users.'),
          'files?': type(SpaceThreadCommentPostFileFormSchema)
            .array()
            .describe(
              'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
            ),
          'text?': type('string').describe(
            'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
          ),
        }).describe('An object including comment details.'),
        thread: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Thread ID.'),
        space: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/spaces/statistics.json',
    describeRoute({
      operationId: 'getSpacesStatisticsForGuestSpace',
      summary: 'Get spaces statistics (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of spaces/statistics/get',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'spaces?': type(SpacesStatisticsGetSpaceFormSchema).array() }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ 'offset?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/template/space.json',
    describeRoute({
      operationId: 'postTemplateSpaceForGuestSpace',
      summary: 'Post template space (guest space)',
      tags: ['TEMPLATES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of template/space/post',
          content: { 'application/json': { schema: resolver(type({ 'id?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Creates a Space from a Space template.',
    }),
    validator(
      'param',
      type({
        guestSpaceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'fixedMember?': type('boolean').describe(
          'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
        ),
        'isGuest?': type('boolean').describe(
          'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
        ),
        'members?': type(TemplateSpacePostMemberFormSchema)
          .array()
          .describe(
            'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Space.'),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
          ),
        'isPrivate?': type('boolean').describe(
          'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/v1/search.json',
    describeRoute({
      operationId: 'postSearchForGuest',
      summary: 'Post search (all participating guest spaces)',
      tags: ['SEARCHS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of search/post',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'hits?': type(SearchPostHitSchema).array(),
                  'nextPageToken?': 'string | null',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Searches across Kintone, including App records and Thread posts.',
    }),
    validator(
      'json',
      type({
        'types?': type(
          "'RECORD' | 'RECORD_COMMENT' | 'SPACE' | 'THREAD' | 'THREAD_COMMENT' | 'PEOPLE_COMMENT' | 'MESSAGE_COMMENT' | 'ATTACHMENT'",
        )
          .array()
          .describe(
            'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
          ),
        'excludeScopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          ),
        'creators?': type('string[]').describe(
          'The log in names of the creators.\nThe maximum limit is 20 log in names.',
        ),
        'includeSynonyms?': type('boolean').describe(
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
        ),
        query: type(SearchPostQueryFormSchema)
          .array()
          .describe(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          ),
        'scopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
        'sort?': type({
          'by?': type("'RELEVANCE' | 'CREATED_AT'").describe(
            'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
          ),
          'order?': type("'ASC' | 'DESC'").describe(
            'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
          ),
        }).describe('The sort conditions.'),
        'pageToken?': type('string').describe(
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app.json',
    describeRoute({
      operationId: 'getApp',
      summary: 'Get app',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  threadId: 'string | null',
                  spaceId: 'string | null',
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  creator: type({ 'code?': 'string', 'name?': 'string' }),
                  code: 'string',
                  modifiedAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  appId: 'string',
                  modifier: type({ 'code?': 'string', 'name?': 'string' }),
                  name: 'string',
                  description: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Gets general information of an App, including the name, description, related Space, creator and updater information.',
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/acl.json',
    describeRoute({
      operationId: 'getAppAcl',
      summary: 'Get app acl',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({ rights: type(AppAclGetRightSchema).array(), 'revision?': 'string' }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the App permissions of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/app/acl.json',
    describeRoute({
      operationId: 'putAppAcl',
      summary: 'Put app acl',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of app/acl/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the App permissions of an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(AppAclPutRightSchema)
          .array()
          .describe(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/actions.json',
    describeRoute({
      operationId: 'getAppActions',
      summary: 'Get app actions',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/actions/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  actions: type({ '[string]': AppActionsGetActionSchema }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Action settings of the App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/adminNotes.json',
    describeRoute({
      operationId: 'getAppAdminNotes',
      summary: 'Get app admin notes',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of app/adminNotes/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  content: 'string',
                  'includeInTemplateAndDuplicates?': 'boolean',
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets notes for app administrator and their settings.',
    }),
    validator('query', type({ app: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/customize.json',
    describeRoute({
      operationId: 'getAppCustomize',
      summary: 'Get app customize',
      tags: ['APPS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/customize/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'desktop?': type({
                    'css?': type(
                      type(AppCustomizeGetUrlContentFormSchema).or(
                        AppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                    'js?': type(
                      type(AppCustomizeGetUrlContentFormSchema).or(
                        AppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                  }),
                  'scope?': "'ALL' | 'ADMIN' | 'NONE'",
                  'mobile?': type({
                    'css?': type(
                      type(AppCustomizeGetUrlContentFormSchema).or(
                        AppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                    'js?': type(
                      type(AppCustomizeGetUrlContentFormSchema).or(
                        AppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                  }),
                  revision: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/form/fields.json',
    describeRoute({
      operationId: 'getAppFormFields',
      summary: 'Get app form fields',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/form/fields/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  properties: type({
                    '[string]': type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        AppFormFieldsGetCalcFieldFormSchema,
                                                                      ).or(
                                                                        AppFormFieldsGetCategoryFieldFormSchema,
                                                                      ),
                                                                    ).or(
                                                                      AppFormFieldsGetDateFieldFormSchema,
                                                                    ),
                                                                  ).or(
                                                                    AppFormFieldsGetDatetimeFieldFormSchema,
                                                                  ),
                                                                ).or(
                                                                  AppFormFieldsGetDecimalFieldFormSchema,
                                                                ),
                                                              ).or(
                                                                AppFormFieldsGetEditorFieldFormSchema,
                                                              ),
                                                            ).or(
                                                              AppFormFieldsGetFileFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            AppFormFieldsGetGroupFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          AppFormFieldsGetGroupSelectFieldFormSchema,
                                                        ),
                                                      ).or(AppFormFieldsGetLinkFieldFormSchema),
                                                    ).or(AppFormFieldsGetLookupFieldFormSchema),
                                                  ).or(AppFormFieldsGetModifiedAtFieldFormSchema),
                                                ).or(AppFormFieldsGetModifierFieldFormSchema),
                                              ).or(AppFormFieldsGetMultipleCheckFieldFormSchema),
                                            ).or(AppFormFieldsGetMultipleLineTextFieldFormSchema),
                                          ).or(AppFormFieldsGetMultipleSelectFieldFormSchema),
                                        ).or(AppFormFieldsGetOrganizationSelectFieldFormSchema),
                                      ).or(AppFormFieldsGetRecordIdFieldFormSchema),
                                    ).or(AppFormFieldsGetReferenceTableFieldFormSchema),
                                  ).or(AppFormFieldsGetSingleCheckFieldFormSchema),
                                ).or(AppFormFieldsGetSingleLineTextFieldFormSchema),
                              ).or(AppFormFieldsGetSingleSelectFieldFormSchema),
                            ).or(AppFormFieldsGetStatusAssigneeFieldFormSchema),
                          ).or(AppFormFieldsGetStatusFieldFormSchema),
                        ).or(AppFormFieldsGetTableFormSchema),
                      ).or(AppFormFieldsGetTimeFieldFormSchema),
                    ).or(AppFormFieldsGetUserSelectFieldFormSchema),
                  }),
                  revision: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of fields and field settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/form/layout.json',
    describeRoute({
      operationId: 'getAppFormLayout',
      summary: 'Get app form layout',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/form/layout/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  layout: type(
                    type(type(AppFormLayoutGetRowSchema).or(AppFormLayoutGetGroupRowSchema)).or(
                      AppFormLayoutGetSubtableRowSchema,
                    ),
                  ).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the field layout info of a form in an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/app/move.json',
    describeRoute({
      operationId: 'postAppMove',
      summary: 'Post app move',
      tags: ['APPS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of app/move/post',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Changes the Space where an App belongs to.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'space?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/notifications/general.json',
    describeRoute({
      operationId: 'getAppNotificationsGeneral',
      summary: 'Get app notifications general',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/notifications/general/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'notifyToCommenter?': 'boolean',
                  notifications: type(AppNotificationsGeneralGetNotificationSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the General Notification settings of the App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/notifications/perRecord.json',
    describeRoute({
      operationId: 'getAppNotificationsPerRecord',
      summary: 'Get app notifications per record',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/notifications/perRecord/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  notifications: type(AppNotificationsPerRecordGetNotificationSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Per Record Notification settings of the App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/notifications/reminder.json',
    describeRoute({
      operationId: 'getAppNotificationsReminder',
      summary: 'Get app notifications reminder',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/notifications/reminder/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'timezone?': 'string | null',
                  notifications: type(AppNotificationsReminderGetNotificationSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Reminder Notification settings of the App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/plugins.json',
    describeRoute({
      operationId: 'getAppPlugins',
      summary: 'Get app plugins',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of app/plugins/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'plugins?': type(AppPluginsGetPluginFormSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of Plug-ins added to an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'JA' | 'EN' | 'ZH' | 'ES'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/reports.json',
    describeRoute({
      operationId: 'getAppReports',
      summary: 'Get app reports',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/reports/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  reports: type({
                    '[string]': type(AppReportsGetReportSchema).or(
                      AppReportsGetReportWithChartModeSchema,
                    ),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Graph settings of the App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/settings.json',
    describeRoute({
      operationId: 'getAppSettings',
      summary: 'Get app settings',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/settings/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  enableComments: 'boolean',
                  titleField: AppSettingsGetTitleFieldSchema,
                  icon: type(AppSettingsGetIconPresetFormSchema).or(
                    AppSettingsGetIconFileFormSchema,
                  ),
                  description: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                  ),
                  enableThumbnails: 'boolean',
                  enableDuplicateRecord: 'boolean',
                  revision: 'string',
                  enableInlineRecordEditing: 'boolean',
                  enableBulkDeletion: 'boolean',
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    ),
                  theme:
                    "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
                  numberPrecision: AppSettingsGetNumberPrecisionSchema,
                  firstMonthOfFiscalYear: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the description, name, icon, revision and color theme of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/status.json',
    describeRoute({
      operationId: 'getAppStatus',
      summary: 'Get app status',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/status/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'enable?': 'boolean',
                  'actions?': type(type(AppStatusGetActionFormSchema).array()).or('null'),
                  'states?': type(type({ '[string]': AppStatusGetStateFormSchema })).or('null'),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the process management settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/views.json',
    describeRoute({
      operationId: 'getAppViews',
      summary: 'Get app views',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of app/views/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  views: type({
                    '[string]': type(
                      type(
                        type(
                          type(AppViewsGetBuiltinListViewOutputFormSchema).or(
                            AppViewsGetBuiltinCalendarViewOutputFormSchema,
                          ),
                        ).or(AppViewsGetListViewOutputFormSchema),
                      ).or(AppViewsGetCalendarViewOutputFormSchema),
                    ).or(AppViewsGetCustomViewOutputFormSchema),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the View settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/apps.json',
    describeRoute({
      operationId: 'getApps',
      summary: 'Get apps',
      tags: ['APPS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of apps/get',
          content: {
            'application/json': {
              schema: resolver(type({ apps: type(AppsGetAppWithSpaceIdFormSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Gets general information of multiple Apps, including the name, description, related Space, creator and updater information.',
    }),
    validator(
      'query',
      type({
        'codes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'spaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/apps/statistics.json',
    describeRoute({
      operationId: 'getAppsStatistics',
      summary: 'Get apps statistics',
      tags: ['APPS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of apps/statistics/get',
          content: {
            'application/json': {
              schema: resolver(type({ 'apps?': type(AppsStatisticsGetAppFormSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator('query', type({ 'offset?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/bulkRequest.json',
    describeRoute({
      operationId: 'postBulkRequest',
      summary: 'Post bulk request',
      tags: ['BULKREQUESTS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of bulkRequest/post',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  results: type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(BulkRequestPostRecordPostOutputFormSchema).or(
                                  BulkRequestPostRecordPutOutputFormSchema,
                                ),
                              ).or(BulkRequestPostRecordStatusPutOutputFormSchema),
                            ).or(BulkRequestPostRecordAssigneesPutOutputFormSchema),
                          ).or(BulkRequestPostRecordsDeleteOutputFormSchema),
                        ).or(BulkRequestPostRecordsPostOutputFormSchema),
                      ).or(BulkRequestPostRecordsPutOutputFormSchema),
                    ).or(BulkRequestPostRecordsStatusPutOutputFormSchema),
                  ).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Runs multiple API requests sequentially to multiple Apps.',
    }),
    validator(
      'json',
      type({
        requests: type(BulkRequestPostRequestFormSchema)
          .array()
          .describe('An array of requests. The maximum number of requests is 20.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/field/acl.json',
    describeRoute({
      operationId: 'getFieldAcl',
      summary: 'Get field acl',
      tags: ['FIELDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of field/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({ rights: type(FieldAclGetRightSchema).array(), 'revision?': 'string' }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Field permission settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/field/acl.json',
    describeRoute({
      operationId: 'putFieldAcl',
      summary: 'Put field acl',
      tags: ['FIELDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of field/acl/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Field permission settings of an App.',
    }),
    validator(
      'json',
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(FieldAclPutRightSchema)
          .array()
          .describe('An array listing data of field permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/file.json',
    describeRoute({
      operationId: 'downloadFile',
      summary: 'Download file',
      tags: ['FILES'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:file:read'] }],
      responses: {
        '200': {
          description: 'success case of file/get',
          content: { '*/*': { schema: resolver(type('File')) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Downloads files from an attachment field in an app.',
    }),
    validator('query', type({ fileKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/file.json',
    describeRoute({
      operationId: 'uploadFile',
      summary: 'Upload file',
      tags: ['FILES'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:file:write'] }],
      responses: {
        '200': {
          description: 'success case of file/post',
          content: { 'application/json': { schema: resolver(type({ fileKey: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Uploads a file to Kintone.',
    }),
    validator('form', type({ file: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/form.json',
    describeRoute({
      operationId: 'getForm',
      summary: 'Get form',
      tags: ['FORMS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of form/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'properties?': type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(FormGetLayoutPropertiesSchema).or(
                                                              FormGetLabelPropertiesSchema,
                                                            ),
                                                          ).or(FormGetBultinPropertiesSchema),
                                                        ).or(FormGetCalcSimplePropertiesSchema),
                                                      ).or(FormGetDateSimplePropertiesSchema),
                                                    ).or(FormGetDatetimeSimplePropertiesSchema),
                                                  ).or(FormGetDecimalSimplePropertiesSchema),
                                                ).or(FormGetEditorSimplePropertiesSchema),
                                              ).or(FormGetFileSimplePropertiesSchema),
                                            ).or(FormGetLinkSimplePropertiesSchema),
                                          ).or(FormGetMultipleLineTextSimplePropertiesSchema),
                                        ).or(FormGetMultipleSelectSimplePropertiesSchema),
                                      ).or(FormGetSingleLineTextSimplePropertiesSchema),
                                    ).or(FormGetSingleSelectSimplePropertiesSchema),
                                  ).or(FormGetTimeSimplePropertiesSchema),
                                ).or(FormGetUserSelectSimplePropertiesSchema),
                              ).or(FormGetOrganizationSelectSimplePropertiesSchema),
                            ).or(FormGetGroupSelectSimplePropertiesSchema),
                          ).or(FormGetLookupSimplePropertiesSchema),
                        ).or(FormGetReferenceTableLayoutPropertiesSchema),
                      ).or(FormGetSubTableLayoutPropertiesSchema),
                    ).or(FormGetSpacerPropertiesSchema),
                  ).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Retrieves the form details of an app.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/guests.json',
    describeRoute({
      operationId: 'postGuests',
      summary: 'Post guests',
      tags: ['GUESTS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of guests/post',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds Guest users to Kintone.',
    }),
    validator(
      'json',
      type({
        guests: type(GuestsPostGuestUserFormSchema).array().describe('A list of Guest user data.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/guests.json',
    describeRoute({
      operationId: 'deleteGuests',
      summary: 'Delete guests',
      tags: ['GUESTS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of guests/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a Guest user from Kintone.',
    }),
    validator(
      'json',
      type({
        guests: type('string.email[]').describe(
          'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/plugin.json',
    describeRoute({
      operationId: 'putPlugin',
      summary: 'Put plugin',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugin/put',
          content: {
            'application/json': {
              schema: resolver(type({ 'id?': 'string', 'version?': 'string' })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates an imported plug-in in Kintone.',
    }),
    validator(
      'json',
      type({
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
        id: type('string').describe('The ID of the plug-in to be updated.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/plugin.json',
    describeRoute({
      operationId: 'installPlugin',
      summary: 'Install plugin',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugin/post',
          content: {
            'application/json': {
              schema: resolver(type({ 'id?': 'string', 'version?': 'string' })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Imports a plug-in into Kintone.',
    }),
    validator(
      'json',
      type({
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/plugin.json',
    describeRoute({
      operationId: 'uninstallPlugin',
      summary: 'Uninstall plugin',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugin/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Uninstalls a plug-in from the Kintone environment.',
    }),
    validator('json', type({ id: type('string').describe('The ID of the plug-in.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/plugin/apps.json',
    describeRoute({
      operationId: 'getPluginApps',
      summary: 'Get plugin apps',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugin/apps/get',
          content: {
            'application/json': {
              schema: resolver(type({ 'apps?': type(PluginAppsGetAppDtoSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets Apps that have the specified plug-In added.',
    }),
    validator('query', type({ 'offset?': 'string', 'limit?': 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/plugins.json',
    describeRoute({
      operationId: 'getPlugins',
      summary: 'Get plugins',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugins/get',
          content: {
            'application/json': {
              schema: resolver(type({ 'plugins?': type(PluginsGetPluginDtoSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of plug-ins imported into Kintone.',
    }),
    validator(
      'query',
      type({
        'offset?': 'string',
        'limit?': 'string',
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/plugins/required.json',
    describeRoute({
      operationId: 'getPluginsRequired',
      summary: 'Get plugins required',
      tags: ['PLUGINS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of plugins/required/get',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'plugins?': type(PluginsRequiredGetPluginDtoSchema).array() }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps.',
    }),
    validator('query', type({ 'offset?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/preview/app.json',
    describeRoute({
      operationId: 'postPreviewApp',
      summary: 'Post preview app',
      tags: ['PREVIEWS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/post',
          content: {
            'application/json': {
              schema: resolver(type({ 'app?': 'string', 'revision?': 'string' })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Creates a preview App.',
    }),
    validator(
      'json',
      type({
        name: type('string').describe('The App name.\nThe maximum length is 64 characters.'),
        'thread?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
          ),
        'space?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID of where the App will be created.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/acl.json',
    describeRoute({
      operationId: 'getPreviewAppAcl',
      summary: 'Get preview app acl',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'rights?': type(PreviewAppAclGetRightSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the App permissions of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/acl.json',
    describeRoute({
      operationId: 'putPreviewAppAcl',
      summary: 'Put preview app acl',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/acl/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the App permissions of an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewAppAclPutRightSchema)
          .array()
          .describe(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/actions.json',
    describeRoute({
      operationId: 'getPreviewAppActions',
      summary: 'Get preview app actions',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/actions/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'actions?': type({ '[string]': PreviewAppActionsGetActionSchema }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Action settings of the App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/actions.json',
    describeRoute({
      operationId: 'putPreviewAppActions',
      summary: 'Put preview app actions',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/actions/put',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'actions?': type({ '[string]': PreviewAppActionsPutActionResultSchema }),
                  revision: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Action settings of the App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        actions: type({ '[string]': PreviewAppActionsPutActionSchema }).describe(
          "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/adminNotes.json',
    describeRoute({
      operationId: 'getPreviewAppAdminNotes',
      summary: 'Get preview app admin notes',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of preview/app/adminNotes/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'content?': 'string',
                  'includeInTemplateAndDuplicates?': 'boolean',
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets notes for app administrator and their settings.',
    }),
    validator('query', type({ app: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/adminNotes.json',
    describeRoute({
      operationId: 'putPreviewAppAdminNotes',
      summary: 'Put preview app admin notes',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of preview/app/adminNotes/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Update the notes for App administrators and their settings.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
        'includeInTemplateAndDuplicates?': type('string').describe(
          'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/customize.json',
    describeRoute({
      operationId: 'getPreviewAppCustomize',
      summary: 'Get preview app customize',
      tags: ['PREVIEWS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/customize/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'desktop?': type({
                    'css?': type(
                      type(PreviewAppCustomizeGetUrlContentFormSchema).or(
                        PreviewAppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                    'js?': type(
                      type(PreviewAppCustomizeGetUrlContentFormSchema).or(
                        PreviewAppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                  }),
                  'scope?': "'ALL' | 'ADMIN' | 'NONE'",
                  'mobile?': type({
                    'css?': type(
                      type(PreviewAppCustomizeGetUrlContentFormSchema).or(
                        PreviewAppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                    'js?': type(
                      type(PreviewAppCustomizeGetUrlContentFormSchema).or(
                        PreviewAppCustomizeGetFileContentFormSchema,
                      ),
                    ).array(),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/customize.json',
    describeRoute({
      operationId: 'putPreviewAppCustomize',
      summary: 'Put preview app customize',
      tags: ['PREVIEWS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/customize/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the JavaScript and CSS Customization settings of an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'desktop?': type({
          'css?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of CSS files for desktop.'),
          'js?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of JavaScript files.'),
        }).describe('An object containing data of JavaScript and CSS files for the desktop.'),
        'scope?': type("'ALL' | 'ADMIN' | 'NONE'").describe(
          'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
        ),
        'mobile?': type({
          'css?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of CSS files for mobile.'),
          'js?': type(
            type(PreviewAppCustomizePutUrlContentFormSchema).or(
              PreviewAppCustomizePutFileContentFormSchema,
            ),
          )
            .array()
            .describe('An array listing data of JavaScript files.'),
        }).describe('An object containing data of JavaScript and CSS files for the mobile.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/deploy.json',
    describeRoute({
      operationId: 'getPreviewAppDeploy',
      summary: 'Get preview app deploy',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/deploy/get',
          content: {
            'application/json': {
              schema: resolver(type({ apps: type(PreviewAppDeployGetAppFormSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the deployment status of the App settings for multiple Apps.',
    }),
    validator(
      'query',
      type({
        apps: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/preview/app/deploy.json',
    describeRoute({
      operationId: 'deployApp',
      summary: 'Deploy app',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/deploy/post',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the settings of a pre-live App to the live App.',
    }),
    validator(
      'json',
      type({
        'revert?': type('boolean').describe(
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
        ),
        apps: type(PreviewAppDeployPostAppFormSchema)
          .array()
          .describe(
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/form/fields.json',
    describeRoute({
      operationId: 'getPreviewAppFormFields',
      summary: 'Get preview app form fields',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/fields/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'properties?': type({
                    '[string]': type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        PreviewAppFormFieldsGetCalcFieldFormSchema,
                                                                      ).or(
                                                                        PreviewAppFormFieldsGetCategoryFieldFormSchema,
                                                                      ),
                                                                    ).or(
                                                                      PreviewAppFormFieldsGetDateFieldFormSchema,
                                                                    ),
                                                                  ).or(
                                                                    PreviewAppFormFieldsGetDatetimeFieldFormSchema,
                                                                  ),
                                                                ).or(
                                                                  PreviewAppFormFieldsGetDecimalFieldFormSchema,
                                                                ),
                                                              ).or(
                                                                PreviewAppFormFieldsGetEditorFieldFormSchema,
                                                              ),
                                                            ).or(
                                                              PreviewAppFormFieldsGetFileFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsGetGroupFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsGetLinkFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsGetLookupFieldFormSchema,
                                                    ),
                                                  ).or(
                                                    PreviewAppFormFieldsGetModifiedAtFieldFormSchema,
                                                  ),
                                                ).or(
                                                  PreviewAppFormFieldsGetModifierFieldFormSchema,
                                                ),
                                              ).or(
                                                PreviewAppFormFieldsGetMultipleCheckFieldFormSchema,
                                              ),
                                            ).or(
                                              PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema,
                                            ),
                                          ).or(
                                            PreviewAppFormFieldsGetMultipleSelectFieldFormSchema,
                                          ),
                                        ).or(
                                          PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema,
                                        ),
                                      ).or(PreviewAppFormFieldsGetRecordIdFieldFormSchema),
                                    ).or(PreviewAppFormFieldsGetReferenceTableFieldFormSchema),
                                  ).or(PreviewAppFormFieldsGetSingleCheckFieldFormSchema),
                                ).or(PreviewAppFormFieldsGetSingleLineTextFieldFormSchema),
                              ).or(PreviewAppFormFieldsGetSingleSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema),
                          ).or(PreviewAppFormFieldsGetStatusFieldFormSchema),
                        ).or(PreviewAppFormFieldsGetTableFormSchema),
                      ).or(PreviewAppFormFieldsGetTimeFieldFormSchema),
                    ).or(PreviewAppFormFieldsGetUserSelectFieldFormSchema),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of fields and field settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/form/fields.json',
    describeRoute({
      operationId: 'putPreviewAppFormFields',
      summary: 'Put preview app form fields',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/fields/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the field settings of fields in a form of an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        properties: type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewAppFormFieldsPutCalcFieldFormSchema,
                                                            ).or(
                                                              PreviewAppFormFieldsPutCategoryFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsPutDateFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsPutDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsPutDecimalFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsPutEditorFieldFormSchema,
                                                    ),
                                                  ).or(PreviewAppFormFieldsPutFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsPutGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsPutLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsPutLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsPutModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsPutModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsPutMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsPutMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsPutRecordIdFieldFormSchema),
                          ).or(PreviewAppFormFieldsPutReferenceTableFieldFormSchema),
                        ).or(PreviewAppFormFieldsPutSingleCheckFieldFormSchema),
                      ).or(PreviewAppFormFieldsPutSingleLineTextFieldFormSchema),
                    ).or(PreviewAppFormFieldsPutSingleSelectFieldFormSchema),
                  ).or(PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema),
                ).or(PreviewAppFormFieldsPutStatusFieldFormSchema),
              ).or(PreviewAppFormFieldsPutTableFormSchema),
            ).or(PreviewAppFormFieldsPutTimeFieldFormSchema),
          )
            .or(PreviewAppFormFieldsPutUserSelectFieldFormSchema)
            .describe(
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
            ),
        }).describe('An object with data of the field settings.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/preview/app/form/fields.json',
    describeRoute({
      operationId: 'postPreviewAppFormFields',
      summary: 'Post preview app form fields',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/fields/post',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds fields to a form of an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        properties: type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewAppFormFieldsPostCalcFieldFormSchema,
                                                            ).or(
                                                              PreviewAppFormFieldsPostCategoryFieldFormSchema,
                                                            ),
                                                          ).or(
                                                            PreviewAppFormFieldsPostDateFieldFormSchema,
                                                          ),
                                                        ).or(
                                                          PreviewAppFormFieldsPostDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(
                                                        PreviewAppFormFieldsPostDecimalFieldFormSchema,
                                                      ),
                                                    ).or(
                                                      PreviewAppFormFieldsPostEditorFieldFormSchema,
                                                    ),
                                                  ).or(PreviewAppFormFieldsPostFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsPostGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsPostLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsPostLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsPostModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsPostModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsPostMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsPostMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema),
                            ).or(PreviewAppFormFieldsPostRecordIdFieldFormSchema),
                          ).or(PreviewAppFormFieldsPostReferenceTableFieldFormSchema),
                        ).or(PreviewAppFormFieldsPostSingleCheckFieldFormSchema),
                      ).or(PreviewAppFormFieldsPostSingleLineTextFieldFormSchema),
                    ).or(PreviewAppFormFieldsPostSingleSelectFieldFormSchema),
                  ).or(PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema),
                ).or(PreviewAppFormFieldsPostStatusFieldFormSchema),
              ).or(PreviewAppFormFieldsPostTableFormSchema),
            ).or(PreviewAppFormFieldsPostTimeFieldFormSchema),
          )
            .or(PreviewAppFormFieldsPostUserSelectFieldFormSchema)
            .describe(
              'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
            ),
        }).describe('An object with data of the field settings.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/preview/app/form/fields.json',
    describeRoute({
      operationId: 'deletePreviewAppFormFields',
      summary: 'Delete preview app form fields',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/fields/delete',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes fields from a form of an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        fields: type('string[]').describe(
          'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/form/layout.json',
    describeRoute({
      operationId: 'getPreviewAppFormLayout',
      summary: 'Get preview app form layout',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/layout/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'layout?': type(
                    type(
                      type(PreviewAppFormLayoutGetRowSchema).or(
                        PreviewAppFormLayoutGetGroupRowSchema,
                      ),
                    ).or(PreviewAppFormLayoutGetSubtableRowSchema),
                  ).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the field layout info of a form in an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/form/layout.json',
    describeRoute({
      operationId: 'putPreviewAppFormLayout',
      summary: 'Put preview app form layout',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/layout/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the field layout info of a form in an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        layout: type(
          type(type(PreviewAppFormLayoutPutRowSchema).or(PreviewAppFormLayoutPutGroupRowSchema)).or(
            PreviewAppFormLayoutPutSubtableRowSchema,
          ),
        )
          .array()
          .describe('A list of field layouts for each row.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/notifications/general.json',
    describeRoute({
      operationId: 'getPreviewAppNotificationsGeneral',
      summary: 'Get preview app notifications general',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/general/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'notifyToCommenter?': 'boolean',
                  'notifications?': type(
                    PreviewAppNotificationsGeneralGetNotificationSchema,
                  ).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the General Notification settings of the App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/notifications/general.json',
    describeRoute({
      operationId: 'putPreviewAppNotificationsGeneral',
      summary: 'Put preview app notifications general',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/general/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the General Notification settings of the App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'notifyToCommenter?': type('boolean').describe(
          'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
        ),
        'notifications?': type(PreviewAppNotificationsGeneralPutNotificationSchema)
          .array()
          .describe(
            'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/notifications/perRecord.json',
    describeRoute({
      operationId: 'getPreviewAppNotificationsPerRecord',
      summary: 'Get preview app notifications per record',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/perRecord/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'notifications?': type(
                    PreviewAppNotificationsPerRecordGetNotificationSchema,
                  ).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Per Record Notification settings of the App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/notifications/perRecord.json',
    describeRoute({
      operationId: 'putPreviewAppNotificationsPerRecord',
      summary: 'Put preview app notifications per record',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/perRecord/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Per Record Notification settings of the App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        notifications: type(PreviewAppNotificationsPerRecordPutNotificationSchema)
          .array()
          .describe(
            'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/notifications/reminder.json',
    describeRoute({
      operationId: 'getPreviewAppNotificationsReminder',
      summary: 'Get preview app notifications reminder',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/reminder/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'timezone?': 'string | null',
                  'notifications?': type(
                    PreviewAppNotificationsReminderGetNotificationSchema,
                  ).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Reminder Notification settings of the App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/notifications/reminder.json',
    describeRoute({
      operationId: 'putPreviewAppNotificationsReminder',
      summary: 'Put preview app notifications reminder',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/reminder/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Reminder Notification settings of the App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'timezone?': type('string').describe(
          "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
        ),
        'notifications?': type(PreviewAppNotificationsReminderPutNotificationSchema)
          .array()
          .describe(
            'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/plugins.json',
    describeRoute({
      operationId: 'getPreviewAppPlugins',
      summary: 'Get preview app plugins',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of preview/app/plugins/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'plugins?': type(PreviewAppPluginsGetPluginFormSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of Plug-ins added to an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'JA' | 'EN' | 'ZH' | 'ES'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/preview/app/plugins.json',
    describeRoute({
      operationId: 'postPreviewAppPlugins',
      summary: 'Post preview app plugins',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of preview/app/plugins/post',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds Plug-ins to an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        ids: type('string[]').describe('The Plug-in IDs that will be added to the App.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/reports.json',
    describeRoute({
      operationId: 'getPreviewAppReports',
      summary: 'Get preview app reports',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/reports/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'reports?': type({
                    '[string]': type(PreviewAppReportsGetReportSchema).or(
                      PreviewAppReportsGetReportWithChartModeSchema,
                    ),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Graph settings of the App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/reports.json',
    describeRoute({
      operationId: 'putPreviewAppReports',
      summary: 'Put preview app reports',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/reports/put',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'reports?': type({ '[string]': PreviewAppReportsPutReportResultSchema }),
                  revision: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Graph settings of the App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        reports: type({
          '[string]': type(PreviewAppReportsPutReportSchema)
            .or(PreviewAppReportsPutReportWithChartModeSchema)
            .describe(
              'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
            ),
        }).describe(
          "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/settings.json',
    describeRoute({
      operationId: 'getPreviewAppSettings',
      summary: 'Get preview app settings',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/settings/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'enableComments?': 'boolean',
                  'titleField?': PreviewAppSettingsGetTitleFieldSchema,
                  'icon?': type(PreviewAppSettingsGetIconPresetFormSchema).or(
                    PreviewAppSettingsGetIconFileFormSchema,
                  ),
                  'description?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                  ),
                  'enableThumbnails?': 'boolean',
                  'enableDuplicateRecord?': 'boolean',
                  'revision?': 'string',
                  'enableInlineRecordEditing?': 'boolean',
                  'enableBulkDeletion?': 'boolean',
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    ),
                  'theme?':
                    "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
                  'numberPrecision?': PreviewAppSettingsGetNumberPrecisionSchema,
                  'firstMonthOfFiscalYear?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the description, name, icon, revision and color theme of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/settings.json',
    describeRoute({
      operationId: 'putPreviewAppSettings',
      summary: 'Put preview app settings',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/settings/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the description, name, icon, revision and color theme of an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'enableComments?': type('string').describe('The **Enable comments** setting.'),
        'titleField?': PreviewAppSettingsPutTitleFieldSchema.describe('The record title.'),
        'icon?': type(PreviewAppSettingsPutIconPresetFormSchema)
          .or(PreviewAppSettingsPutIconFileFormSchema)
          .describe('An object containing information of the App icon.'),
        'description?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'The App description. The maximum character limit is 10,000. HTML tags can be used.',
          ),
        'enableThumbnails?': type('string').describe('The **Show thumbnails** setting.'),
        'enableDuplicateRecord?': type('string').describe(
          'The **Enable the feature to "duplicate record"** setting.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
        'enableInlineRecordEditing?': type('string').describe(
          'The **Enable inline record editing** setting.',
        ),
        'enableBulkDeletion?': type('string').describe(
          'The **Enable bulk deletion of records** setting.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The App name. The maximum character limit is 64.'),
        'theme?': type(
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        ).describe(
          'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
        ),
        'numberPrecision?': PreviewAppSettingsPutNumberPrecisionSchema.describe(
          'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
        ),
        'firstMonthOfFiscalYear?': type('string').describe(
          'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/status.json',
    describeRoute({
      operationId: 'getPreviewAppStatus',
      summary: 'Get preview app status',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/status/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'enable?': 'boolean',
                  'actions?': type(type(PreviewAppStatusGetActionFormSchema).array()).or('null'),
                  'states?': type(type({ '[string]': PreviewAppStatusGetStateFormSchema })).or(
                    'null',
                  ),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the process management settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/status.json',
    describeRoute({
      operationId: 'putPreviewAppStatus',
      summary: 'Put preview app status',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/status/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the process management settings of an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'enable?': type('boolean').describe(
          'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
        ),
        'actions?': type(PreviewAppStatusPutActionFormSchema)
          .array()
          .describe('An array containing data of the Actions.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
          ),
        'states?': type({ '[string]': PreviewAppStatusPutStateFormSchema }).describe(
          'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/views.json',
    describeRoute({
      operationId: 'getPreviewAppViews',
      summary: 'Get preview app views',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/views/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'views?': type({
                    '[string]': type(
                      type(
                        type(
                          type(PreviewAppViewsGetBuiltinListViewOutputFormSchema).or(
                            PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
                          ),
                        ).or(PreviewAppViewsGetListViewOutputFormSchema),
                      ).or(PreviewAppViewsGetCalendarViewOutputFormSchema),
                    ).or(PreviewAppViewsGetCustomViewOutputFormSchema),
                  }),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the View settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/views.json',
    describeRoute({
      operationId: 'putPreviewAppViews',
      summary: 'Put preview app views',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/views/put',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'views?': type({ '[string]': PreviewAppViewsPutResultSchema }),
                  revision: 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the View settings of an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        views: type({
          '[string]': type(
            type(PreviewAppViewsPutListViewFormSchema).or(PreviewAppViewsPutCalendarViewFormSchema),
          )
            .or(PreviewAppViewsPutCustomViewFormSchema)
            .describe(
              'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
            ),
        }).describe(
          'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/field/acl.json',
    describeRoute({
      operationId: 'getPreviewFieldAcl',
      summary: 'Get preview field acl',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/field/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'rights?': type(PreviewFieldAclGetRightSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Field permission settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/field/acl.json',
    describeRoute({
      operationId: 'putPreviewFieldAcl',
      summary: 'Put preview field acl',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/field/acl/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Field permission settings of an App.',
    }),
    validator(
      'json',
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewFieldAclPutRightSchema)
          .array()
          .describe('An array listing data of field permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/form.json',
    describeRoute({
      operationId: 'getPreviewForm',
      summary: 'Get preview form',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/form/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'properties?': type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              PreviewFormGetLayoutPropertiesSchema,
                                                            ).or(
                                                              PreviewFormGetLabelPropertiesSchema,
                                                            ),
                                                          ).or(
                                                            PreviewFormGetBultinPropertiesSchema,
                                                          ),
                                                        ).or(
                                                          PreviewFormGetCalcSimplePropertiesSchema,
                                                        ),
                                                      ).or(
                                                        PreviewFormGetDateSimplePropertiesSchema,
                                                      ),
                                                    ).or(
                                                      PreviewFormGetDatetimeSimplePropertiesSchema,
                                                    ),
                                                  ).or(PreviewFormGetDecimalSimplePropertiesSchema),
                                                ).or(PreviewFormGetEditorSimplePropertiesSchema),
                                              ).or(PreviewFormGetFileSimplePropertiesSchema),
                                            ).or(PreviewFormGetLinkSimplePropertiesSchema),
                                          ).or(
                                            PreviewFormGetMultipleLineTextSimplePropertiesSchema,
                                          ),
                                        ).or(PreviewFormGetMultipleSelectSimplePropertiesSchema),
                                      ).or(PreviewFormGetSingleLineTextSimplePropertiesSchema),
                                    ).or(PreviewFormGetSingleSelectSimplePropertiesSchema),
                                  ).or(PreviewFormGetTimeSimplePropertiesSchema),
                                ).or(PreviewFormGetUserSelectSimplePropertiesSchema),
                              ).or(PreviewFormGetOrganizationSelectSimplePropertiesSchema),
                            ).or(PreviewFormGetGroupSelectSimplePropertiesSchema),
                          ).or(PreviewFormGetLookupSimplePropertiesSchema),
                        ).or(PreviewFormGetReferenceTableLayoutPropertiesSchema),
                      ).or(PreviewFormGetSubTableLayoutPropertiesSchema),
                    ).or(PreviewFormGetSpacerPropertiesSchema),
                  ).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Retrieves the form details of an app.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/record/acl.json',
    describeRoute({
      operationId: 'getPreviewRecordAcl',
      summary: 'Get preview record acl',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of preview/record/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'rights?': type(PreviewRecordAclGetRightSchema).array(),
                  'revision?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Record permission settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/record/acl.json',
    describeRoute({
      operationId: 'putPreviewRecordAcl',
      summary: 'Put preview record acl',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/record/acl/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Record permission settings of an App.',
    }),
    validator(
      'json',
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(PreviewRecordAclPutRightFormSchema)
          .array()
          .describe('An array listing data of record permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/record.json',
    describeRoute({
      operationId: 'getRecord',
      summary: 'Get record',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
      responses: {
        '200': {
          description: 'success case of record/get',
          content: {
            'application/json': {
              schema: resolver(type({ record: type({ '[string]': RecordObjectSchema }) })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Retrieves details of 1 record from an App by specifying the App ID and Record ID.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/record.json',
    describeRoute({
      operationId: 'putRecord',
      summary: 'Put record',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/put',
          content: { 'application/json': { schema: resolver(type({ revision: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates details of 1 record in an App by specifying its record number, or a different unique key.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'updateKey?': RecordPutUpdateKeySchema.describe(
          'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
        ),
        'record?': type({ '[string]': RecordWritableObjectSchema }).describe(
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/record.json',
    describeRoute({
      operationId: 'postRecord',
      summary: 'Post record',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/post',
          content: {
            'application/json': { schema: resolver(type({ id: 'string', revision: 'string' })) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds 1 record to an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type({ '[string]': RecordWritableObjectSchema }).describe(
          "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/record/acl.json',
    describeRoute({
      operationId: 'getRecordAcl',
      summary: 'Get record acl',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      responses: {
        '200': {
          description: 'success case of record/acl/get',
          content: {
            'application/json': {
              schema: resolver(
                type({ rights: type(RecordAclGetRightSchema).array(), 'revision?': 'string' }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the Record permission settings of an App.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/record/acl.json',
    describeRoute({
      operationId: 'putRecordAcl',
      summary: 'Put record acl',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of record/acl/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Record permission settings of an App.',
    }),
    validator(
      'json',
      type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        rights: type(RecordAclPutRightFormSchema)
          .array()
          .describe('An array listing data of record permissions. List in order of priority.'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/record/assignees.json',
    describeRoute({
      operationId: 'putRecordAssignees',
      summary: 'Put record assignees',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/assignees/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates the Assignees of a Record status, that was set with the Process Management feature.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        assignees: type('string[]').describe(
          'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/record/async/token.json',
    describeRoute({
      operationId: 'postRecordAsyncToken',
      summary: 'Post record async token',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of record/async/token/post',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'expiresIn?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'token?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator('json', type({ app: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/record/comment.json',
    describeRoute({
      operationId: 'postRecordComment',
      summary: 'Post record comment',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/comment/post',
          content: { 'application/json': { schema: resolver(type({ id: 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Add a comment to a record in an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        comment: type({
          'mentions?': type(RecordCommentPostMentionFormSchema)
            .array()
            .describe('An array including information to mention other users.'),
          text: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
            )
            .describe('The comment text.\nThe maximum length is 65,535 characters.'),
        }).describe('An object including comment details.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/record/comment.json',
    describeRoute({
      operationId: 'deleteRecordComment',
      summary: 'Delete record comment',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/comment/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Delete a comment in a record in an app.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        record: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Record ID.'),
        comment: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Comment ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/record/comments.json',
    describeRoute({
      operationId: 'getRecordComments',
      summary: 'Get record comments',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
      responses: {
        '200': {
          description: 'success case of record/comments/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  newer: 'boolean',
                  comments: type(RecordCommentsGetCommentOutputFormSchema).array(),
                  older: 'boolean',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Retrieves multiple comments from a record in an app.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        record: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/record/status.json',
    describeRoute({
      operationId: 'putRecordStatus',
      summary: 'Put record status',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/status/put',
          content: { 'application/json': { schema: resolver(type({ 'revision?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates the Status of a record of an App, that was set with the Process Management feature.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        action: type('string').describe(
          'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The record ID.'),
        'assignee?': type('string').describe(
          'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
        ),
        'revision?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/records.json',
    describeRoute({
      operationId: 'getRecords',
      summary: 'Get records',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
      responses: {
        '200': {
          description: 'success case of records/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  records: type(type({ '[string]': RecordObjectSchema })).array(),
                  'totalCount?': 'string | null',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Retrieves details of multiple records from an App by specifying the App ID and a query string.',
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'query?': 'string',
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'totalCount?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/records.json',
    describeRoute({
      operationId: 'putRecords',
      summary: 'Put records',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of records/put',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  records: type(type(RecordsPutRecordBeanSchema).array()).or(
                    type(RecordsPutUpsertRecordBeanSchema).array(),
                  ),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates details of multiple records in an App, by specifying their record numbers, or their unique keys.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(RecordsPutRecordFormSchema)
          .array()
          .describe(
            'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
          ),
        'upsert?': type('boolean').describe(
          'A mode where adding and updating records can be processed at the same time.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/records.json',
    describeRoute({
      operationId: 'postRecords',
      summary: 'Post records',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of records/post',
          content: {
            'application/json': {
              schema: resolver(type({ ids: 'string[]', revisions: 'string[]' })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds multiple records to an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(type({ '[string]': RecordWritableObjectSchema }))
          .array()
          .describe(
            'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/records.json',
    describeRoute({
      operationId: 'deleteRecords',
      summary: 'Delete records',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of records/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes multiple records in an app.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The app ID.'),
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
          ),
        'revisions?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/records/acl/evaluate.json',
    describeRoute({
      operationId: 'getRecordsAclEvaluate',
      summary: 'Get records acl evaluate',
      tags: ['RECORDS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of records/acl/evaluate/get',
          content: {
            'application/json': {
              schema: resolver(type({ 'rights?': type(RecordsAclEvaluateGetRightSchema).array() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: "Evaluates the API users permission's for records and fields within an App.",
    }),
    validator(
      'query',
      type({
        app: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/records/cursor.json',
    describeRoute({
      operationId: 'getRecordsCursor',
      summary: 'Get records cursor',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of records/cursor/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  next: 'boolean',
                  records: type(type({ '[string]': RecordObjectSchema })).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Retrieves multiple records from an App by specifying the cursor ID.',
    }),
    validator('query', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/records/cursor.json',
    describeRoute({
      operationId: 'postRecordsCursor',
      summary: 'Post records cursor',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of records/cursor/post',
          content: {
            'application/json': { schema: resolver(type({ id: 'string', totalCount: 'string' })) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a cursor so that large amount of records can be obtained from an App.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
          ),
        'query?': type('string').describe(
          "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
        ),
        'fields?': type('string[]').describe(
          'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/records/cursor.json',
    describeRoute({
      operationId: 'deleteRecordsCursor',
      summary: 'Delete records cursor',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of records/cursor/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a cursor by specifying the cursor ID.',
    }),
    validator('json', type({ id: type('string').describe('The cursor ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/records/status.json',
    describeRoute({
      operationId: 'putRecordsStatus',
      summary: 'Put records status',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of records/status/put',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'records?': type(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates the Statuses of Multiple records of an App, that were set with the Process Management feature.',
    }),
    validator(
      'json',
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The App ID.'),
        records: type(RecordsStatusPutRecordsStatusPutFormRecordSchema)
          .array()
          .describe(
            'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/search.json',
    describeRoute({
      operationId: 'postSearch',
      summary: 'Post search',
      tags: ['SEARCHS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of search/post',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'hits?': type(SearchPostHitSchema).array(),
                  'nextPageToken?': 'string | null',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Searches across Kintone, including App records and Thread posts.',
    }),
    validator(
      'json',
      type({
        'types?': type(
          "'RECORD' | 'RECORD_COMMENT' | 'SPACE' | 'THREAD' | 'THREAD_COMMENT' | 'PEOPLE_COMMENT' | 'MESSAGE_COMMENT' | 'ATTACHMENT'",
        )
          .array()
          .describe(
            'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
          ),
        'excludeScopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          ),
        'creators?': type('string[]').describe(
          'The log in names of the creators.\nThe maximum limit is 20 log in names.',
        ),
        'includeSynonyms?': type('boolean').describe(
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
        ),
        query: type(SearchPostQueryFormSchema)
          .array()
          .describe(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          ),
        'scopes?': type(SearchPostScopeFormSchema)
          .array()
          .describe(
            'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
        'sort?': type({
          'by?': type("'RELEVANCE' | 'CREATED_AT'").describe(
            'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
          ),
          'order?': type("'ASC' | 'DESC'").describe(
            'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
          ),
        }).describe('The sort conditions.'),
        'pageToken?': type('string').describe(
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/space.json',
    describeRoute({
      operationId: 'getSpace',
      summary: 'Get space',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'coverKey?': 'string',
                  'creator?': type({ 'code?': 'string', 'name?': 'string' }),
                  'isGuest?': 'boolean',
                  'modifier?': type({ 'code?': 'string', 'name?': 'string' }),
                  'memberCount?': 'string',
                  'attachedApps?': type(SpaceGetAttachedAppSchema).array(),
                  'isPrivate?': 'boolean',
                  'body?': 'string | null',
                  'showAppList?': 'boolean | null',
                  'coverUrl?': 'string',
                  'coverType?': "'BLOB' | 'PRESET'",
                  'fixedMember?': 'boolean',
                  'permissions?': type({ 'createApp?': "'EVERYONE' | 'ADMIN'" }),
                  'name?': 'string',
                  'useMultiThread?': 'boolean',
                  'showMemberList?': 'boolean | null',
                  'showRelatedLinkList?': 'boolean | null',
                  'id?': 'string',
                  'showAnnouncement?': 'boolean | null',
                  'showThreadList?': 'boolean | null',
                  'defaultThread?': 'string',
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets information of a Space.',
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/space.json',
    describeRoute({
      operationId: 'putSpace',
      summary: 'Put space',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/put',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the settings of a Space.',
    }),
    validator(
      'json',
      type({
        'fixedMember?': type('boolean').describe(
          'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
        ),
        'permissions?': type({
          'createApp?': type("'EVERYONE' | 'ADMIN'").describe(
            'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
          ),
        }).describe("An object containing information of the space's permission settings."),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Space.'),
        'useMultiThread?': type('boolean').describe(
          'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
        ),
        'showMemberList?': type('boolean').describe(
          'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
        ),
        'showRelatedLinkList?': type('boolean').describe(
          'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
        ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
        'isPrivate?': type('boolean').describe(
          'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
        ),
        'showAnnouncement?': type('boolean').describe(
          'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
        ),
        'showThreadList?': type('boolean').describe(
          'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
        ),
        'showAppList?': type('boolean').describe(
          'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/space.json',
    describeRoute({
      operationId: 'deleteSpace',
      summary: 'Delete space',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/delete',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a Space.',
    }),
    validator(
      'json',
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/space/body.json',
    describeRoute({
      operationId: 'putSpaceBody',
      summary: 'Put space body',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/body/put',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the body of a Space.',
    }),
    validator(
      'json',
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
        body: type('string').describe(
          'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/space/members.json',
    describeRoute({
      operationId: 'getSpaceMembers',
      summary: 'Get space members',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/members/get',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'members?': type(
                    type(
                      type(SpaceMembersGetUserBeanSchema).or(SpaceMembersGetOrganizationBeanSchema),
                    ).or(SpaceMembersGetGroupBeanSchema),
                  ).array(),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of Space Members of a Space.',
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/space/members.json',
    describeRoute({
      operationId: 'putSpaceMembers',
      summary: 'Put space members',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/members/put',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Members of a Space.',
    }),
    validator(
      'json',
      type({
        'members?': type(SpaceMembersPutMemberFormSchema)
          .array()
          .describe(
            'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/space/thread.json',
    describeRoute({
      operationId: 'putSpaceThread',
      summary: 'Put space thread',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/thread/put',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates a Thread of a Space.',
    }),
    validator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
          ),
        'body?': type('string').describe(
          'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/space/thread.json',
    describeRoute({
      operationId: 'postSpaceThread',
      summary: 'Post space thread',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/thread/post',
          content: { 'application/json': { schema: resolver(type({ 'id?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a Thread in a Space.',
    }),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Thread.\nMust be between 1 - 128 characters.'),
        space: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/space/thread/comment.json',
    describeRoute({
      operationId: 'postSpaceThreadComment',
      summary: 'Post space thread comment',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/thread/comment/post',
          content: { 'application/json': { schema: resolver(type({ 'id?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a comment to a Thread of a Space.',
    }),
    validator(
      'json',
      type({
        comment: type({
          'mentions?': type(SpaceThreadCommentPostMentionFormSchema)
            .array()
            .describe('An array including mentions, that notify other Kintone users.'),
          'files?': type(SpaceThreadCommentPostFileFormSchema)
            .array()
            .describe(
              'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
            ),
          'text?': type('string').describe(
            'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
          ),
        }).describe('An object including comment details.'),
        thread: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Thread ID.'),
        space: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Space ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/spaces/statistics.json',
    describeRoute({
      operationId: 'getSpacesStatistics',
      summary: 'Get spaces statistics',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of spaces/statistics/get',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'spaces?': type(SpacesStatisticsGetSpaceFormSchema).array() }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator('query', type({ 'offset?': 'string', 'limit?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/template/space.json',
    describeRoute({
      operationId: 'postTemplateSpace',
      summary: 'Post template space',
      tags: ['TEMPLATES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of template/space/post',
          content: { 'application/json': { schema: resolver(type({ 'id?': 'string' })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Creates a Space from a Space template.',
    }),
    validator(
      'json',
      type({
        'fixedMember?': type('boolean').describe(
          'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
        ),
        'isGuest?': type('boolean').describe(
          'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
        ),
        'members?': type(TemplateSpacePostMemberFormSchema)
          .array()
          .describe(
            'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new name of the Space.'),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
          ),
        'isPrivate?': type('boolean').describe(
          'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
