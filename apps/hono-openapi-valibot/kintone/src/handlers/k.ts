import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  threadId: v.nullable(v.string()),
                  spaceId: v.nullable(v.string()),
                  createdAt: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  creator: v.partial(v.object({ code: v.string(), name: v.string() })),
                  code: v.string(),
                  modifiedAt: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  appId: v.string(),
                  modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
                  name: v.string(),
                  description: v.string(),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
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
                v.object({
                  rights: v.array(AppAclGetRightSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
    '/k/guest/:guestSpaceId/v1/app/acl.json',
    describeRoute({
      operationId: 'putAppAclForGuestSpace',
      summary: 'Put app acl (guest space)',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of app/acl/put',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the App permissions of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        rights: v.pipe(
          v.array(AppAclPutRightSchema),
          v.description(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
                v.object({
                  actions: v.record(v.string(), AppActionsGetActionSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  content: v.string(),
                  includeInTemplateAndDuplicates: v.optional(v.boolean()),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.object({ app: v.string() })),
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
                v.object({
                  desktop: v.optional(
                    v.partial(
                      v.object({
                        css: v.array(
                          v.union([
                            AppCustomizeGetUrlContentFormSchema,
                            AppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                        js: v.array(
                          v.union([
                            AppCustomizeGetUrlContentFormSchema,
                            AppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                      }),
                    ),
                  ),
                  scope: v.optional(v.picklist(['ALL', 'ADMIN', 'NONE'])),
                  mobile: v.optional(
                    v.partial(
                      v.object({
                        css: v.array(
                          v.union([
                            AppCustomizeGetUrlContentFormSchema,
                            AppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                        js: v.array(
                          v.union([
                            AppCustomizeGetUrlContentFormSchema,
                            AppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                      }),
                    ),
                  ),
                  revision: v.string(),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
                v.object({
                  properties: v.record(
                    v.string(),
                    v.union([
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
                    ]),
                  ),
                  revision: v.string(),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  layout: v.array(
                    v.union([
                      AppFormLayoutGetRowSchema,
                      AppFormLayoutGetGroupRowSchema,
                      AppFormLayoutGetSubtableRowSchema,
                    ]),
                  ),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
    '/k/guest/:guestSpaceId/v1/app/move.json',
    describeRoute({
      operationId: 'postAppMoveForGuestSpace',
      summary: 'Post app move (guest space)',
      tags: ['APPS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of app/move/post',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Changes the Space where an App belongs to.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        space: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
            ),
          ),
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
                v.object({
                  notifyToCommenter: v.optional(v.boolean()),
                  notifications: v.array(AppNotificationsGeneralGetNotificationSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
                v.object({
                  notifications: v.array(AppNotificationsPerRecordGetNotificationSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  timezone: v.optional(v.nullable(v.string())),
                  notifications: v.array(AppNotificationsReminderGetNotificationSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.partial(
                  v.object({
                    plugins: v.array(AppPluginsGetPluginFormSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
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
                v.object({
                  reports: v.record(
                    v.string(),
                    v.union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
                  ),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  enableComments: v.boolean(),
                  titleField: AppSettingsGetTitleFieldSchema,
                  icon: v.union([
                    AppSettingsGetIconPresetFormSchema,
                    AppSettingsGetIconFileFormSchema,
                  ]),
                  description: v.pipe(v.string(), v.maxCodePoints(10000)),
                  enableThumbnails: v.boolean(),
                  enableDuplicateRecord: v.boolean(),
                  revision: v.string(),
                  enableInlineRecordEditing: v.boolean(),
                  enableBulkDeletion: v.boolean(),
                  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                  theme: v.picklist([
                    'WHITE',
                    'CLIPBOARD',
                    'BINDER',
                    'PENCIL',
                    'CLIPS',
                    'RED',
                    'GREEN',
                    'BLUE',
                    'YELLOW',
                    'BLACK',
                  ]),
                  numberPrecision: AppSettingsGetNumberPrecisionSchema,
                  firstMonthOfFiscalYear: v.string(),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.partial(
                  v.object({
                    enable: v.boolean(),
                    actions: v.nullable(v.array(AppStatusGetActionFormSchema)),
                    states: v.nullable(v.record(v.string(), AppStatusGetStateFormSchema)),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  views: v.record(
                    v.string(),
                    v.union([
                      AppViewsGetBuiltinListViewOutputFormSchema,
                      AppViewsGetBuiltinCalendarViewOutputFormSchema,
                      AppViewsGetListViewOutputFormSchema,
                      AppViewsGetCalendarViewOutputFormSchema,
                      AppViewsGetCustomViewOutputFormSchema,
                    ]),
                  ),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
              schema: resolver(v.object({ apps: v.array(AppsGetAppWithSpaceIdFormSchema) })),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          codes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          name: v.pipe(v.string(), v.maxCodePoints(64)),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          spaceIds: v.pipe(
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
              schema: resolver(
                v.partial(v.object({ apps: v.array(AppsStatisticsGetAppFormSchema) })),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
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
                v.object({
                  results: v.array(
                    v.union([
                      BulkRequestPostRecordPostOutputFormSchema,
                      BulkRequestPostRecordPutOutputFormSchema,
                      BulkRequestPostRecordStatusPutOutputFormSchema,
                      BulkRequestPostRecordAssigneesPutOutputFormSchema,
                      BulkRequestPostRecordsDeleteOutputFormSchema,
                      BulkRequestPostRecordsPostOutputFormSchema,
                      BulkRequestPostRecordsPutOutputFormSchema,
                      BulkRequestPostRecordsStatusPutOutputFormSchema,
                    ]),
                  ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        requests: v.pipe(
          v.array(BulkRequestPostRequestFormSchema),
          v.description('An array of requests. The maximum number of requests is 20.'),
        ),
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
                v.object({
                  rights: v.array(FieldAclGetRightSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
    '/k/guest/:guestSpaceId/v1/field/acl.json',
    describeRoute({
      operationId: 'putFieldAclForGuestSpace',
      summary: 'Put field acl (guest space)',
      tags: ['FIELDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of field/acl/put',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Field permission settings of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(FieldAclPutRightSchema),
          v.description('An array listing data of field permissions. List in order of priority.'),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Downloads files from an attachment field in an app.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.object({ fileKey: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({ fileKey: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Uploads a file to Kintone.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('form', v.object({ file: v.file() })),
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
                v.partial(
                  v.object({
                    properties: v.array(
                      v.union([
                        FormGetLayoutPropertiesSchema,
                        FormGetLabelPropertiesSchema,
                        FormGetBultinPropertiesSchema,
                        FormGetCalcSimplePropertiesSchema,
                        FormGetDateSimplePropertiesSchema,
                        FormGetDatetimeSimplePropertiesSchema,
                        FormGetDecimalSimplePropertiesSchema,
                        FormGetEditorSimplePropertiesSchema,
                        FormGetFileSimplePropertiesSchema,
                        FormGetLinkSimplePropertiesSchema,
                        FormGetMultipleLineTextSimplePropertiesSchema,
                        FormGetMultipleSelectSimplePropertiesSchema,
                        FormGetSingleLineTextSimplePropertiesSchema,
                        FormGetSingleSelectSimplePropertiesSchema,
                        FormGetTimeSimplePropertiesSchema,
                        FormGetUserSelectSimplePropertiesSchema,
                        FormGetOrganizationSelectSimplePropertiesSchema,
                        FormGetGroupSelectSimplePropertiesSchema,
                        FormGetLookupSimplePropertiesSchema,
                        FormGetReferenceTableLayoutPropertiesSchema,
                        FormGetSubTableLayoutPropertiesSchema,
                        FormGetSpacerPropertiesSchema,
                      ]),
                    ),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
    '/k/guest/:guestSpaceId/v1/guests.json',
    describeRoute({
      operationId: 'postGuestsForGuestSpace',
      summary: 'Post guests (guest space)',
      tags: ['GUESTS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of guests/post',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds Guest users to Kintone.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        guests: v.pipe(
          v.array(GuestsPostGuestUserFormSchema),
          v.description('A list of Guest user data.'),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a Guest user from Kintone.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        guests: v.pipe(
          v.array(v.pipe(v.string(), v.email())),
          v.description(
            'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
          ),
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
              schema: resolver(v.partial(v.object({ id: v.string(), version: v.string() }))),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates an imported plug-in in Kintone.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        fileKey: v.pipe(
          v.string(),
          v.description(
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          ),
        ),
        id: v.pipe(v.string(), v.description('The ID of the plug-in to be updated.')),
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
              schema: resolver(v.partial(v.object({ id: v.string(), version: v.string() }))),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Imports a plug-in into Kintone.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        fileKey: v.pipe(
          v.string(),
          v.description(
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Uninstalls a plug-in from the Kintone environment.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the plug-in.')) }),
    ),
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
              schema: resolver(v.partial(v.object({ apps: v.array(PluginAppsGetAppDtoSchema) }))),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets Apps that have the specified plug-In added.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({ offset: v.optional(v.string()), limit: v.optional(v.string()), id: v.string() }),
    ),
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
              schema: resolver(
                v.partial(v.object({ plugins: v.array(PluginsGetPluginDtoSchema) })),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of plug-ins imported into Kintone.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.string(),
          limit: v.string(),
          ids: v.pipe(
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
                v.partial(v.object({ plugins: v.array(PluginsRequiredGetPluginDtoSchema) })),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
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
              schema: resolver(v.partial(v.object({ app: v.string(), revision: v.string() }))),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Creates a preview App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The App name.\nThe maximum length is 64 characters.'),
        ),
        thread: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
            ),
          ),
        ),
        space: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The Space ID of where the App will be created.'),
          ),
        ),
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
                v.partial(
                  v.object({ rights: v.array(PreviewAppAclGetRightSchema), revision: v.string() }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
    '/k/guest/:guestSpaceId/v1/preview/app/acl.json',
    describeRoute({
      operationId: 'putPreviewAppAclForGuestSpace',
      summary: 'Put preview app acl (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/acl/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the App permissions of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        rights: v.pipe(
          v.array(PreviewAppAclPutRightSchema),
          v.description(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    actions: v.record(v.string(), PreviewAppActionsGetActionSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  actions: v.optional(v.record(v.string(), PreviewAppActionsPutActionResultSchema)),
                  revision: v.string(),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        actions: v.pipe(
          v.record(v.string(), PreviewAppActionsPutActionSchema),
          v.description(
            "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    content: v.string(),
                    includeInTemplateAndDuplicates: v.boolean(),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.object({ app: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Update the notes for App administrators and their settings.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
        ),
        includeInTemplateAndDuplicates: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
            ),
          ),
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
                v.partial(
                  v.object({
                    desktop: v.partial(
                      v.object({
                        css: v.array(
                          v.union([
                            PreviewAppCustomizeGetUrlContentFormSchema,
                            PreviewAppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                        js: v.array(
                          v.union([
                            PreviewAppCustomizeGetUrlContentFormSchema,
                            PreviewAppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                      }),
                    ),
                    scope: v.picklist(['ALL', 'ADMIN', 'NONE']),
                    mobile: v.partial(
                      v.object({
                        css: v.array(
                          v.union([
                            PreviewAppCustomizeGetUrlContentFormSchema,
                            PreviewAppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                        js: v.array(
                          v.union([
                            PreviewAppCustomizeGetUrlContentFormSchema,
                            PreviewAppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                      }),
                    ),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
    '/k/guest/:guestSpaceId/v1/preview/app/customize.json',
    describeRoute({
      operationId: 'putPreviewAppCustomizeForGuestSpace',
      summary: 'Put preview app customize (guest space)',
      tags: ['PREVIEWS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/customize/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the JavaScript and CSS Customization settings of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        desktop: v.optional(
          v.pipe(
            v.partial(
              v.object({
                css: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of CSS files for desktop.'),
                ),
                js: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of JavaScript files.'),
                ),
              }),
            ),
            v.description('An object containing data of JavaScript and CSS files for the desktop.'),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['ALL', 'ADMIN', 'NONE']),
            v.description(
              'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
            ),
          ),
        ),
        mobile: v.optional(
          v.pipe(
            v.partial(
              v.object({
                css: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of CSS files for mobile.'),
                ),
                js: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of JavaScript files.'),
                ),
              }),
            ),
            v.description('An object containing data of JavaScript and CSS files for the mobile.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
              schema: resolver(v.object({ apps: v.array(PreviewAppDeployGetAppFormSchema) })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the deployment status of the App settings for multiple Apps.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        apps: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the settings of a pre-live App to the live App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        revert: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
            ),
          ),
        ),
        apps: v.pipe(
          v.array(PreviewAppDeployPostAppFormSchema),
          v.description(
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          ),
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
                v.partial(
                  v.object({
                    properties: v.record(
                      v.string(),
                      v.union([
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
                      ]),
                    ),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the field settings of fields in a form of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        properties: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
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
              ]),
              v.description(
                'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
              ),
            ),
          ),
          v.description('An object with data of the field settings.'),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds fields to a form of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        properties: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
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
              ]),
              v.description(
                'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
              ),
            ),
          ),
          v.description('An object with data of the field settings.'),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes fields from a form of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        fields: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    layout: v.array(
                      v.union([
                        PreviewAppFormLayoutGetRowSchema,
                        PreviewAppFormLayoutGetGroupRowSchema,
                        PreviewAppFormLayoutGetSubtableRowSchema,
                      ]),
                    ),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
    '/k/guest/:guestSpaceId/v1/preview/app/form/layout.json',
    describeRoute({
      operationId: 'putPreviewAppFormLayoutForGuestSpace',
      summary: 'Put preview app form layout (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/layout/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the field layout info of a form in an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        layout: v.pipe(
          v.array(
            v.union([
              PreviewAppFormLayoutPutRowSchema,
              PreviewAppFormLayoutPutGroupRowSchema,
              PreviewAppFormLayoutPutSubtableRowSchema,
            ]),
          ),
          v.description('A list of field layouts for each row.'),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    notifyToCommenter: v.boolean(),
                    notifications: v.array(PreviewAppNotificationsGeneralGetNotificationSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/general.json',
    describeRoute({
      operationId: 'putPreviewAppNotificationsGeneralForGuestSpace',
      summary: 'Put preview app notifications general (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/general/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the General Notification settings of the App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        notifyToCommenter: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
            ),
          ),
        ),
        notifications: v.optional(
          v.pipe(
            v.array(PreviewAppNotificationsGeneralPutNotificationSchema),
            v.description(
              'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    notifications: v.array(PreviewAppNotificationsPerRecordGetNotificationSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Per Record Notification settings of the App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        notifications: v.pipe(
          v.array(PreviewAppNotificationsPerRecordPutNotificationSchema),
          v.description(
            'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    timezone: v.nullable(v.string()),
                    notifications: v.array(PreviewAppNotificationsReminderGetNotificationSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Reminder Notification settings of the App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
            ),
          ),
        ),
        notifications: v.optional(
          v.pipe(
            v.array(PreviewAppNotificationsReminderPutNotificationSchema),
            v.description(
              'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    plugins: v.array(PreviewAppPluginsGetPluginFormSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds Plug-ins to an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        ids: v.pipe(
          v.array(v.string()),
          v.description('The Plug-in IDs that will be added to the App.'),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    reports: v.record(
                      v.string(),
                      v.union([
                        PreviewAppReportsGetReportSchema,
                        PreviewAppReportsGetReportWithChartModeSchema,
                      ]),
                    ),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  reports: v.optional(v.record(v.string(), PreviewAppReportsPutReportResultSchema)),
                  revision: v.string(),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        reports: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                PreviewAppReportsPutReportSchema,
                PreviewAppReportsPutReportWithChartModeSchema,
              ]),
              v.description(
                'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
              ),
            ),
          ),
          v.description(
            "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    enableComments: v.boolean(),
                    titleField: PreviewAppSettingsGetTitleFieldSchema,
                    icon: v.union([
                      PreviewAppSettingsGetIconPresetFormSchema,
                      PreviewAppSettingsGetIconFileFormSchema,
                    ]),
                    description: v.pipe(v.string(), v.maxCodePoints(10000)),
                    enableThumbnails: v.boolean(),
                    enableDuplicateRecord: v.boolean(),
                    revision: v.string(),
                    enableInlineRecordEditing: v.boolean(),
                    enableBulkDeletion: v.boolean(),
                    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                    theme: v.picklist([
                      'WHITE',
                      'CLIPBOARD',
                      'BINDER',
                      'PENCIL',
                      'CLIPS',
                      'RED',
                      'GREEN',
                      'BLUE',
                      'YELLOW',
                      'BLACK',
                    ]),
                    numberPrecision: PreviewAppSettingsGetNumberPrecisionSchema,
                    firstMonthOfFiscalYear: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the description, name, icon, revision and color theme of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        enableComments: v.optional(
          v.pipe(v.string(), v.description('The **Enable comments** setting.')),
        ),
        titleField: v.optional(
          v.pipe(PreviewAppSettingsPutTitleFieldSchema, v.description('The record title.')),
        ),
        icon: v.optional(
          v.pipe(
            v.union([
              PreviewAppSettingsPutIconPresetFormSchema,
              PreviewAppSettingsPutIconFileFormSchema,
            ]),
            v.description('An object containing information of the App icon.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'The App description. The maximum character limit is 10,000. HTML tags can be used.',
            ),
          ),
        ),
        enableThumbnails: v.optional(
          v.pipe(v.string(), v.description('The **Show thumbnails** setting.')),
        ),
        enableDuplicateRecord: v.optional(
          v.pipe(
            v.string(),
            v.description('The **Enable the feature to "duplicate record"** setting.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
        enableInlineRecordEditing: v.optional(
          v.pipe(v.string(), v.description('The **Enable inline record editing** setting.')),
        ),
        enableBulkDeletion: v.optional(
          v.pipe(v.string(), v.description('The **Enable bulk deletion of records** setting.')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The App name. The maximum character limit is 64.'),
          ),
        ),
        theme: v.optional(
          v.pipe(
            v.picklist([
              'WHITE',
              'CLIPBOARD',
              'BINDER',
              'PENCIL',
              'CLIPS',
              'RED',
              'GREEN',
              'BLUE',
              'YELLOW',
              'BLACK',
            ]),
            v.description(
              'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
            ),
          ),
        ),
        numberPrecision: v.optional(
          v.pipe(
            PreviewAppSettingsPutNumberPrecisionSchema,
            v.description(
              'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
            ),
          ),
        ),
        firstMonthOfFiscalYear: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
            ),
          ),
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
                v.partial(
                  v.object({
                    enable: v.boolean(),
                    actions: v.nullable(v.array(PreviewAppStatusGetActionFormSchema)),
                    states: v.nullable(v.record(v.string(), PreviewAppStatusGetStateFormSchema)),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the process management settings of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        enable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
            ),
          ),
        ),
        actions: v.optional(
          v.pipe(
            v.array(PreviewAppStatusPutActionFormSchema),
            v.description('An array containing data of the Actions.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
            ),
          ),
        ),
        states: v.optional(
          v.pipe(
            v.record(v.string(), PreviewAppStatusPutStateFormSchema),
            v.description(
              'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
            ),
          ),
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
                v.partial(
                  v.object({
                    views: v.record(
                      v.string(),
                      v.union([
                        PreviewAppViewsGetBuiltinListViewOutputFormSchema,
                        PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
                        PreviewAppViewsGetListViewOutputFormSchema,
                        PreviewAppViewsGetCalendarViewOutputFormSchema,
                        PreviewAppViewsGetCustomViewOutputFormSchema,
                      ]),
                    ),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  views: v.optional(v.record(v.string(), PreviewAppViewsPutResultSchema)),
                  revision: v.string(),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        views: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                PreviewAppViewsPutListViewFormSchema,
                PreviewAppViewsPutCalendarViewFormSchema,
                PreviewAppViewsPutCustomViewFormSchema,
              ]),
              v.description(
                'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
              ),
            ),
          ),
          v.description(
            'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    rights: v.array(PreviewFieldAclGetRightSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
    '/k/guest/:guestSpaceId/v1/preview/field/acl.json',
    describeRoute({
      operationId: 'putPreviewFieldAclForGuestSpace',
      summary: 'Put preview field acl (guest space)',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/field/acl/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Field permission settings of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(PreviewFieldAclPutRightSchema),
          v.description('An array listing data of field permissions. List in order of priority.'),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    properties: v.array(
                      v.union([
                        PreviewFormGetLayoutPropertiesSchema,
                        PreviewFormGetLabelPropertiesSchema,
                        PreviewFormGetBultinPropertiesSchema,
                        PreviewFormGetCalcSimplePropertiesSchema,
                        PreviewFormGetDateSimplePropertiesSchema,
                        PreviewFormGetDatetimeSimplePropertiesSchema,
                        PreviewFormGetDecimalSimplePropertiesSchema,
                        PreviewFormGetEditorSimplePropertiesSchema,
                        PreviewFormGetFileSimplePropertiesSchema,
                        PreviewFormGetLinkSimplePropertiesSchema,
                        PreviewFormGetMultipleLineTextSimplePropertiesSchema,
                        PreviewFormGetMultipleSelectSimplePropertiesSchema,
                        PreviewFormGetSingleLineTextSimplePropertiesSchema,
                        PreviewFormGetSingleSelectSimplePropertiesSchema,
                        PreviewFormGetTimeSimplePropertiesSchema,
                        PreviewFormGetUserSelectSimplePropertiesSchema,
                        PreviewFormGetOrganizationSelectSimplePropertiesSchema,
                        PreviewFormGetGroupSelectSimplePropertiesSchema,
                        PreviewFormGetLookupSimplePropertiesSchema,
                        PreviewFormGetReferenceTableLayoutPropertiesSchema,
                        PreviewFormGetSubTableLayoutPropertiesSchema,
                        PreviewFormGetSpacerPropertiesSchema,
                      ]),
                    ),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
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
                v.partial(
                  v.object({
                    rights: v.array(PreviewRecordAclGetRightSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Record permission settings of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(PreviewRecordAclPutRightFormSchema),
          v.description('An array listing data of record permissions. List in order of priority.'),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
              schema: resolver(v.object({ record: v.record(v.string(), RecordObjectSchema) })),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
    '/k/guest/:guestSpaceId/v1/record.json',
    describeRoute({
      operationId: 'putRecordForGuestSpace',
      summary: 'Put record (guest space)',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates details of 1 record in an App by specifying its record number, or a different unique key.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        updateKey: v.optional(
          v.pipe(
            RecordPutUpdateKeySchema,
            v.description(
              'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
            ),
          ),
        ),
        record: v.optional(
          v.pipe(
            v.record(v.string(), RecordWritableObjectSchema),
            v.description(
              'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
            ),
          ),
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
            'application/json': {
              schema: resolver(v.object({ id: v.string(), revision: v.string() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds 1 record to an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        record: v.pipe(
          v.record(v.string(), RecordWritableObjectSchema),
          v.description(
            "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
          ),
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
                v.object({
                  rights: v.array(RecordAclGetRightSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Record permission settings of an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(RecordAclPutRightFormSchema),
          v.description('An array listing data of record permissions. List in order of priority.'),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates the Assignees of a Record status, that was set with the Process Management feature.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        assignees: v.pipe(
          v.array(v.string()),
          v.description(
            'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Record ID.'),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
          content: { 'application/json': { schema: resolver(v.object({ id: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Add a comment to a record in an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        record: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Record ID.'),
        ),
        comment: v.pipe(
          v.object({
            mentions: v.optional(
              v.pipe(
                v.array(RecordCommentPostMentionFormSchema),
                v.description('An array including information to mention other users.'),
              ),
            ),
            text: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
              v.description('The comment text.\nThe maximum length is 65,535 characters.'),
            ),
          }),
          v.description('An object including comment details.'),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Delete a comment in a record in an app.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        record: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Record ID.'),
        ),
        comment: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Comment ID.'),
        ),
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
                v.object({
                  newer: v.boolean(),
                  comments: v.array(RecordCommentsGetCommentOutputFormSchema),
                  older: v.boolean(),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        record: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        order: v.optional(v.picklist(['ASC', 'DESC'])),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates the Status of a record of an App, that was set with the Process Management feature.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        action: v.pipe(
          v.string(),
          v.description(
            'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The record ID.'),
        ),
        assignee: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
                v.object({
                  records: v.array(v.record(v.string(), RecordObjectSchema)),
                  totalCount: v.optional(v.nullable(v.string())),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        query: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        totalCount: v.optional(v.string()),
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
                v.object({
                  records: v.union([
                    v.array(RecordsPutRecordBeanSchema),
                    v.array(RecordsPutUpsertRecordBeanSchema),
                  ]),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(RecordsPutRecordFormSchema),
          v.description(
            'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
          ),
        ),
        upsert: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A mode where adding and updating records can be processed at the same time.',
            ),
          ),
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
              schema: resolver(
                v.object({ ids: v.array(v.string()), revisions: v.array(v.string()) }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds multiple records to an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(v.record(v.string(), RecordWritableObjectSchema)),
          v.description(
            'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes multiple records in an app.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The app ID.'),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
          ),
        ),
        revisions: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
            ),
          ),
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
              schema: resolver(
                v.partial(v.object({ rights: v.array(RecordsAclEvaluateGetRightSchema) })),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: "Evaluates the API users permission's for records and fields within an App.",
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
                v.object({
                  next: v.boolean(),
                  records: v.array(v.record(v.string(), RecordObjectSchema)),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.object({ id: v.string() })),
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
            'application/json': {
              schema: resolver(v.object({ id: v.string(), totalCount: v.string() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a cursor so that large amount of records can be obtained from an App.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
            ),
          ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a cursor by specifying the cursor ID.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', v.object({ id: v.pipe(v.string(), v.description('The cursor ID.')) })),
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
                v.partial(
                  v.object({
                    records: v.array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(RecordsStatusPutRecordsStatusPutFormRecordSchema),
          v.description(
            'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
          ),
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
                v.partial(
                  v.object({
                    hits: v.array(SearchPostHitSchema),
                    nextPageToken: v.nullable(v.string()),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        types: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'RECORD',
                'RECORD_COMMENT',
                'SPACE',
                'THREAD',
                'THREAD_COMMENT',
                'PEOPLE_COMMENT',
                'MESSAGE_COMMENT',
                'ATTACHMENT',
              ]),
            ),
            v.description(
              'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
            ),
          ),
        ),
        excludeScopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
            ),
          ),
        ),
        creators: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The log in names of the creators.\nThe maximum limit is 20 log in names.',
            ),
          ),
        ),
        includeSynonyms: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        query: v.pipe(
          v.array(SearchPostQueryFormSchema),
          v.description(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
            ),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
            ),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.partial(
              v.object({
                by: v.pipe(
                  v.picklist(['RELEVANCE', 'CREATED_AT']),
                  v.description(
                    'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
                  ),
                ),
                order: v.pipe(
                  v.picklist(['ASC', 'DESC']),
                  v.description(
                    'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
                  ),
                ),
              }),
            ),
            v.description('The sort conditions.'),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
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
                v.partial(
                  v.object({
                    coverKey: v.string(),
                    creator: v.partial(v.object({ code: v.string(), name: v.string() })),
                    isGuest: v.boolean(),
                    modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
                    memberCount: v.string(),
                    attachedApps: v.array(SpaceGetAttachedAppSchema),
                    isPrivate: v.boolean(),
                    body: v.nullable(v.string()),
                    showAppList: v.nullable(v.boolean()),
                    coverUrl: v.string(),
                    coverType: v.picklist(['BLOB', 'PRESET']),
                    fixedMember: v.boolean(),
                    permissions: v.partial(
                      v.object({ createApp: v.picklist(['EVERYONE', 'ADMIN']) }),
                    ),
                    name: v.string(),
                    useMultiThread: v.boolean(),
                    showMemberList: v.nullable(v.boolean()),
                    showRelatedLinkList: v.nullable(v.boolean()),
                    id: v.string(),
                    showAnnouncement: v.nullable(v.boolean()),
                    showThreadList: v.nullable(v.boolean()),
                    defaultThread: v.string(),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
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
    '/k/guest/:guestSpaceId/v1/space.json',
    describeRoute({
      operationId: 'putSpaceForGuestSpace',
      summary: 'Put space (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/put',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the settings of a Space.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        fixedMember: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                createApp: v.pipe(
                  v.picklist(['EVERYONE', 'ADMIN']),
                  v.description(
                    'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
                  ),
                ),
              }),
            ),
            v.description("An object containing information of the space's permission settings."),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The new name of the Space.'),
          ),
        ),
        useMultiThread: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
            ),
          ),
        ),
        showMemberList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
            ),
          ),
        ),
        showRelatedLinkList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
            ),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
        isPrivate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
            ),
          ),
        ),
        showAnnouncement: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
            ),
          ),
        ),
        showThreadList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
            ),
          ),
        ),
        showAppList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
            ),
          ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a Space.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the body of a Space.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
        body: v.pipe(
          v.string(),
          v.description(
            'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
          ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        guests: v.array(v.pipe(v.string(), v.email())),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
                v.partial(
                  v.object({
                    members: v.array(
                      v.union([
                        SpaceMembersGetUserBeanSchema,
                        SpaceMembersGetOrganizationBeanSchema,
                        SpaceMembersGetGroupBeanSchema,
                      ]),
                    ),
                  }),
                ),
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
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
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
    '/k/guest/:guestSpaceId/v1/space/members.json',
    describeRoute({
      operationId: 'putSpaceMembersForGuestSpace',
      summary: 'Put space members (guest space)',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/members/put',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Members of a Space.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        members: v.optional(
          v.pipe(
            v.array(SpaceMembersPutMemberFormSchema),
            v.description(
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
            ),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates a Thread of a Space.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
            ),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
            ),
          ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ id: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a Thread in a Space.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The new name of the Thread.\nMust be between 1 - 128 characters.'),
        ),
        space: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ id: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a comment to a Thread of a Space.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        comment: v.pipe(
          v.partial(
            v.object({
              mentions: v.pipe(
                v.array(SpaceThreadCommentPostMentionFormSchema),
                v.description('An array including mentions, that notify other Kintone users.'),
              ),
              files: v.pipe(
                v.array(SpaceThreadCommentPostFileFormSchema),
                v.description(
                  'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
                ),
              ),
              text: v.pipe(
                v.string(),
                v.description(
                  'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
                ),
              ),
            }),
          ),
          v.description('An object including comment details.'),
        ),
        thread: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Thread ID.'),
        ),
        space: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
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
                v.partial(v.object({ spaces: v.array(SpacesStatisticsGetSpaceFormSchema) })),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ id: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Creates a Space from a Space template.',
    }),
    validator(
      'param',
      v.object({
        guestSpaceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        fixedMember: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        isGuest: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        members: v.optional(
          v.pipe(
            v.array(TemplateSpacePostMemberFormSchema),
            v.description(
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The new name of the Space.'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
          ),
        ),
        isPrivate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
            ),
          ),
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
                v.partial(
                  v.object({
                    hits: v.array(SearchPostHitSchema),
                    nextPageToken: v.nullable(v.string()),
                  }),
                ),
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
      v.object({
        types: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'RECORD',
                'RECORD_COMMENT',
                'SPACE',
                'THREAD',
                'THREAD_COMMENT',
                'PEOPLE_COMMENT',
                'MESSAGE_COMMENT',
                'ATTACHMENT',
              ]),
            ),
            v.description(
              'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
            ),
          ),
        ),
        excludeScopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
            ),
          ),
        ),
        creators: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The log in names of the creators.\nThe maximum limit is 20 log in names.',
            ),
          ),
        ),
        includeSynonyms: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        query: v.pipe(
          v.array(SearchPostQueryFormSchema),
          v.description(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
            ),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
            ),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.partial(
              v.object({
                by: v.pipe(
                  v.picklist(['RELEVANCE', 'CREATED_AT']),
                  v.description(
                    'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
                  ),
                ),
                order: v.pipe(
                  v.picklist(['ASC', 'DESC']),
                  v.description(
                    'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
                  ),
                ),
              }),
            ),
            v.description('The sort conditions.'),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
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
                v.object({
                  threadId: v.nullable(v.string()),
                  spaceId: v.nullable(v.string()),
                  createdAt: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  creator: v.partial(v.object({ code: v.string(), name: v.string() })),
                  code: v.string(),
                  modifiedAt: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  appId: v.string(),
                  modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
                  name: v.string(),
                  description: v.string(),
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
                v.object({
                  rights: v.array(AppAclGetRightSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        app: v.pipe(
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
    '/k/v1/app/acl.json',
    describeRoute({
      operationId: 'putAppAcl',
      summary: 'Put app acl',
      tags: ['APPS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of app/acl/put',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the App permissions of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        rights: v.pipe(
          v.array(AppAclPutRightSchema),
          v.description(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
                v.object({
                  actions: v.record(v.string(), AppActionsGetActionSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  content: v.string(),
                  includeInTemplateAndDuplicates: v.optional(v.boolean()),
                  revision: v.optional(v.string()),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets notes for app administrator and their settings.',
    }),
    validator('query', v.object({ app: v.string() })),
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
                v.object({
                  desktop: v.optional(
                    v.partial(
                      v.object({
                        css: v.array(
                          v.union([
                            AppCustomizeGetUrlContentFormSchema,
                            AppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                        js: v.array(
                          v.union([
                            AppCustomizeGetUrlContentFormSchema,
                            AppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                      }),
                    ),
                  ),
                  scope: v.optional(v.picklist(['ALL', 'ADMIN', 'NONE'])),
                  mobile: v.optional(
                    v.partial(
                      v.object({
                        css: v.array(
                          v.union([
                            AppCustomizeGetUrlContentFormSchema,
                            AppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                        js: v.array(
                          v.union([
                            AppCustomizeGetUrlContentFormSchema,
                            AppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                      }),
                    ),
                  ),
                  revision: v.string(),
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
      v.object({
        app: v.pipe(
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
                v.object({
                  properties: v.record(
                    v.string(),
                    v.union([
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
                    ]),
                  ),
                  revision: v.string(),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  layout: v.array(
                    v.union([
                      AppFormLayoutGetRowSchema,
                      AppFormLayoutGetGroupRowSchema,
                      AppFormLayoutGetSubtableRowSchema,
                    ]),
                  ),
                  revision: v.optional(v.string()),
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
      v.object({
        app: v.pipe(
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
    '/k/v1/app/move.json',
    describeRoute({
      operationId: 'postAppMove',
      summary: 'Post app move',
      tags: ['APPS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of app/move/post',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Changes the Space where an App belongs to.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        space: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
            ),
          ),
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
                v.object({
                  notifyToCommenter: v.optional(v.boolean()),
                  notifications: v.array(AppNotificationsGeneralGetNotificationSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        app: v.pipe(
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
                v.object({
                  notifications: v.array(AppNotificationsPerRecordGetNotificationSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  timezone: v.optional(v.nullable(v.string())),
                  notifications: v.array(AppNotificationsReminderGetNotificationSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.partial(
                  v.object({
                    plugins: v.array(AppPluginsGetPluginFormSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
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
                v.object({
                  reports: v.record(
                    v.string(),
                    v.union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
                  ),
                  revision: v.optional(v.string()),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  enableComments: v.boolean(),
                  titleField: AppSettingsGetTitleFieldSchema,
                  icon: v.union([
                    AppSettingsGetIconPresetFormSchema,
                    AppSettingsGetIconFileFormSchema,
                  ]),
                  description: v.pipe(v.string(), v.maxCodePoints(10000)),
                  enableThumbnails: v.boolean(),
                  enableDuplicateRecord: v.boolean(),
                  revision: v.string(),
                  enableInlineRecordEditing: v.boolean(),
                  enableBulkDeletion: v.boolean(),
                  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                  theme: v.picklist([
                    'WHITE',
                    'CLIPBOARD',
                    'BINDER',
                    'PENCIL',
                    'CLIPS',
                    'RED',
                    'GREEN',
                    'BLUE',
                    'YELLOW',
                    'BLACK',
                  ]),
                  numberPrecision: AppSettingsGetNumberPrecisionSchema,
                  firstMonthOfFiscalYear: v.string(),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.partial(
                  v.object({
                    enable: v.boolean(),
                    actions: v.nullable(v.array(AppStatusGetActionFormSchema)),
                    states: v.nullable(v.record(v.string(), AppStatusGetStateFormSchema)),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  views: v.record(
                    v.string(),
                    v.union([
                      AppViewsGetBuiltinListViewOutputFormSchema,
                      AppViewsGetBuiltinCalendarViewOutputFormSchema,
                      AppViewsGetListViewOutputFormSchema,
                      AppViewsGetCalendarViewOutputFormSchema,
                      AppViewsGetCustomViewOutputFormSchema,
                    ]),
                  ),
                  revision: v.optional(v.string()),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
              schema: resolver(v.object({ apps: v.array(AppsGetAppWithSpaceIdFormSchema) })),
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
      v.partial(
        v.object({
          codes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          name: v.pipe(v.string(), v.maxCodePoints(64)),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          spaceIds: v.pipe(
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
              schema: resolver(
                v.partial(v.object({ apps: v.array(AppsStatisticsGetAppFormSchema) })),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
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
                v.object({
                  results: v.array(
                    v.union([
                      BulkRequestPostRecordPostOutputFormSchema,
                      BulkRequestPostRecordPutOutputFormSchema,
                      BulkRequestPostRecordStatusPutOutputFormSchema,
                      BulkRequestPostRecordAssigneesPutOutputFormSchema,
                      BulkRequestPostRecordsDeleteOutputFormSchema,
                      BulkRequestPostRecordsPostOutputFormSchema,
                      BulkRequestPostRecordsPutOutputFormSchema,
                      BulkRequestPostRecordsStatusPutOutputFormSchema,
                    ]),
                  ),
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
      v.object({
        requests: v.pipe(
          v.array(BulkRequestPostRequestFormSchema),
          v.description('An array of requests. The maximum number of requests is 20.'),
        ),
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
                v.object({
                  rights: v.array(FieldAclGetRightSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        app: v.pipe(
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
    '/k/v1/field/acl.json',
    describeRoute({
      operationId: 'putFieldAcl',
      summary: 'Put field acl',
      tags: ['FIELDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of field/acl/put',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Field permission settings of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(FieldAclPutRightSchema),
          v.description('An array listing data of field permissions. List in order of priority.'),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
          content: { '*/*': { schema: resolver(v.file()) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Downloads files from an attachment field in an app.',
    }),
    validator('query', v.object({ fileKey: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({ fileKey: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Uploads a file to Kintone.',
    }),
    validator('form', v.object({ file: v.file() })),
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
                v.partial(
                  v.object({
                    properties: v.array(
                      v.union([
                        FormGetLayoutPropertiesSchema,
                        FormGetLabelPropertiesSchema,
                        FormGetBultinPropertiesSchema,
                        FormGetCalcSimplePropertiesSchema,
                        FormGetDateSimplePropertiesSchema,
                        FormGetDatetimeSimplePropertiesSchema,
                        FormGetDecimalSimplePropertiesSchema,
                        FormGetEditorSimplePropertiesSchema,
                        FormGetFileSimplePropertiesSchema,
                        FormGetLinkSimplePropertiesSchema,
                        FormGetMultipleLineTextSimplePropertiesSchema,
                        FormGetMultipleSelectSimplePropertiesSchema,
                        FormGetSingleLineTextSimplePropertiesSchema,
                        FormGetSingleSelectSimplePropertiesSchema,
                        FormGetTimeSimplePropertiesSchema,
                        FormGetUserSelectSimplePropertiesSchema,
                        FormGetOrganizationSelectSimplePropertiesSchema,
                        FormGetGroupSelectSimplePropertiesSchema,
                        FormGetLookupSimplePropertiesSchema,
                        FormGetReferenceTableLayoutPropertiesSchema,
                        FormGetSubTableLayoutPropertiesSchema,
                        FormGetSpacerPropertiesSchema,
                      ]),
                    ),
                  }),
                ),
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
      v.object({
        app: v.pipe(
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
    '/k/v1/guests.json',
    describeRoute({
      operationId: 'postGuests',
      summary: 'Post guests',
      tags: ['GUESTS'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of guests/post',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds Guest users to Kintone.',
    }),
    validator(
      'json',
      v.object({
        guests: v.pipe(
          v.array(GuestsPostGuestUserFormSchema),
          v.description('A list of Guest user data.'),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a Guest user from Kintone.',
    }),
    validator(
      'json',
      v.object({
        guests: v.pipe(
          v.array(v.pipe(v.string(), v.email())),
          v.description(
            'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
          ),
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
              schema: resolver(v.partial(v.object({ id: v.string(), version: v.string() }))),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates an imported plug-in in Kintone.',
    }),
    validator(
      'json',
      v.object({
        fileKey: v.pipe(
          v.string(),
          v.description(
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          ),
        ),
        id: v.pipe(v.string(), v.description('The ID of the plug-in to be updated.')),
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
              schema: resolver(v.partial(v.object({ id: v.string(), version: v.string() }))),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Imports a plug-in into Kintone.',
    }),
    validator(
      'json',
      v.object({
        fileKey: v.pipe(
          v.string(),
          v.description(
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
          ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Uninstalls a plug-in from the Kintone environment.',
    }),
    validator(
      'json',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the plug-in.')) }),
    ),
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
              schema: resolver(v.partial(v.object({ apps: v.array(PluginAppsGetAppDtoSchema) }))),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets Apps that have the specified plug-In added.',
    }),
    validator(
      'query',
      v.object({ offset: v.optional(v.string()), limit: v.optional(v.string()), id: v.string() }),
    ),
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
              schema: resolver(
                v.partial(v.object({ plugins: v.array(PluginsGetPluginDtoSchema) })),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the list of plug-ins imported into Kintone.',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.string(),
          limit: v.string(),
          ids: v.pipe(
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
                v.partial(v.object({ plugins: v.array(PluginsRequiredGetPluginDtoSchema) })),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps.',
    }),
    validator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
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
              schema: resolver(v.partial(v.object({ app: v.string(), revision: v.string() }))),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Creates a preview App.',
    }),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The App name.\nThe maximum length is 64 characters.'),
        ),
        thread: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
            ),
          ),
        ),
        space: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The Space ID of where the App will be created.'),
          ),
        ),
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
                v.partial(
                  v.object({ rights: v.array(PreviewAppAclGetRightSchema), revision: v.string() }),
                ),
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
      v.object({
        app: v.pipe(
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
    '/k/v1/preview/app/acl.json',
    describeRoute({
      operationId: 'putPreviewAppAcl',
      summary: 'Put preview app acl',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/acl/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the App permissions of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        rights: v.pipe(
          v.array(PreviewAppAclPutRightSchema),
          v.description(
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    actions: v.record(v.string(), PreviewAppActionsGetActionSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  actions: v.optional(v.record(v.string(), PreviewAppActionsPutActionResultSchema)),
                  revision: v.string(),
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
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        actions: v.pipe(
          v.record(v.string(), PreviewAppActionsPutActionSchema),
          v.description(
            "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    content: v.string(),
                    includeInTemplateAndDuplicates: v.boolean(),
                    revision: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets notes for app administrator and their settings.',
    }),
    validator('query', v.object({ app: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Update the notes for App administrators and their settings.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
        ),
        includeInTemplateAndDuplicates: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
            ),
          ),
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
                v.partial(
                  v.object({
                    desktop: v.partial(
                      v.object({
                        css: v.array(
                          v.union([
                            PreviewAppCustomizeGetUrlContentFormSchema,
                            PreviewAppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                        js: v.array(
                          v.union([
                            PreviewAppCustomizeGetUrlContentFormSchema,
                            PreviewAppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                      }),
                    ),
                    scope: v.picklist(['ALL', 'ADMIN', 'NONE']),
                    mobile: v.partial(
                      v.object({
                        css: v.array(
                          v.union([
                            PreviewAppCustomizeGetUrlContentFormSchema,
                            PreviewAppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                        js: v.array(
                          v.union([
                            PreviewAppCustomizeGetUrlContentFormSchema,
                            PreviewAppCustomizeGetFileContentFormSchema,
                          ]),
                        ),
                      }),
                    ),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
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
    '/k/v1/preview/app/customize.json',
    describeRoute({
      operationId: 'putPreviewAppCustomize',
      summary: 'Put preview app customize',
      tags: ['PREVIEWS'],
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/customize/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the JavaScript and CSS Customization settings of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        desktop: v.optional(
          v.pipe(
            v.partial(
              v.object({
                css: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of CSS files for desktop.'),
                ),
                js: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of JavaScript files.'),
                ),
              }),
            ),
            v.description('An object containing data of JavaScript and CSS files for the desktop.'),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['ALL', 'ADMIN', 'NONE']),
            v.description(
              'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
            ),
          ),
        ),
        mobile: v.optional(
          v.pipe(
            v.partial(
              v.object({
                css: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of CSS files for mobile.'),
                ),
                js: v.pipe(
                  v.array(
                    v.union([
                      PreviewAppCustomizePutUrlContentFormSchema,
                      PreviewAppCustomizePutFileContentFormSchema,
                    ]),
                  ),
                  v.description('An array listing data of JavaScript files.'),
                ),
              }),
            ),
            v.description('An object containing data of JavaScript and CSS files for the mobile.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
              schema: resolver(v.object({ apps: v.array(PreviewAppDeployGetAppFormSchema) })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Gets the deployment status of the App settings for multiple Apps.',
    }),
    validator(
      'query',
      v.object({
        apps: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the settings of a pre-live App to the live App.',
    }),
    validator(
      'json',
      v.object({
        revert: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
            ),
          ),
        ),
        apps: v.pipe(
          v.array(PreviewAppDeployPostAppFormSchema),
          v.description(
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          ),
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
                v.partial(
                  v.object({
                    properties: v.record(
                      v.string(),
                      v.union([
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
                      ]),
                    ),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the field settings of fields in a form of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        properties: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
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
              ]),
              v.description(
                'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
              ),
            ),
          ),
          v.description('An object with data of the field settings.'),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds fields to a form of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        properties: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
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
              ]),
              v.description(
                'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
              ),
            ),
          ),
          v.description('An object with data of the field settings.'),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes fields from a form of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        fields: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    layout: v.array(
                      v.union([
                        PreviewAppFormLayoutGetRowSchema,
                        PreviewAppFormLayoutGetGroupRowSchema,
                        PreviewAppFormLayoutGetSubtableRowSchema,
                      ]),
                    ),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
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
    '/k/v1/preview/app/form/layout.json',
    describeRoute({
      operationId: 'putPreviewAppFormLayout',
      summary: 'Put preview app form layout',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/form/layout/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the field layout info of a form in an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        layout: v.pipe(
          v.array(
            v.union([
              PreviewAppFormLayoutPutRowSchema,
              PreviewAppFormLayoutPutGroupRowSchema,
              PreviewAppFormLayoutPutSubtableRowSchema,
            ]),
          ),
          v.description('A list of field layouts for each row.'),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    notifyToCommenter: v.boolean(),
                    notifications: v.array(PreviewAppNotificationsGeneralGetNotificationSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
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
    '/k/v1/preview/app/notifications/general.json',
    describeRoute({
      operationId: 'putPreviewAppNotificationsGeneral',
      summary: 'Put preview app notifications general',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/app/notifications/general/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the General Notification settings of the App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        notifyToCommenter: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
            ),
          ),
        ),
        notifications: v.optional(
          v.pipe(
            v.array(PreviewAppNotificationsGeneralPutNotificationSchema),
            v.description(
              'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    notifications: v.array(PreviewAppNotificationsPerRecordGetNotificationSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Per Record Notification settings of the App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        notifications: v.pipe(
          v.array(PreviewAppNotificationsPerRecordPutNotificationSchema),
          v.description(
            'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    timezone: v.nullable(v.string()),
                    notifications: v.array(PreviewAppNotificationsReminderGetNotificationSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Reminder Notification settings of the App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
            ),
          ),
        ),
        notifications: v.optional(
          v.pipe(
            v.array(PreviewAppNotificationsReminderPutNotificationSchema),
            v.description(
              'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    plugins: v.array(PreviewAppPluginsGetPluginFormSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['JA', 'EN', 'ZH', 'ES'])),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds Plug-ins to an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        ids: v.pipe(
          v.array(v.string()),
          v.description('The Plug-in IDs that will be added to the App.'),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    reports: v.record(
                      v.string(),
                      v.union([
                        PreviewAppReportsGetReportSchema,
                        PreviewAppReportsGetReportWithChartModeSchema,
                      ]),
                    ),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  reports: v.optional(v.record(v.string(), PreviewAppReportsPutReportResultSchema)),
                  revision: v.string(),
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
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        reports: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                PreviewAppReportsPutReportSchema,
                PreviewAppReportsPutReportWithChartModeSchema,
              ]),
              v.description(
                'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
              ),
            ),
          ),
          v.description(
            "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    enableComments: v.boolean(),
                    titleField: PreviewAppSettingsGetTitleFieldSchema,
                    icon: v.union([
                      PreviewAppSettingsGetIconPresetFormSchema,
                      PreviewAppSettingsGetIconFileFormSchema,
                    ]),
                    description: v.pipe(v.string(), v.maxCodePoints(10000)),
                    enableThumbnails: v.boolean(),
                    enableDuplicateRecord: v.boolean(),
                    revision: v.string(),
                    enableInlineRecordEditing: v.boolean(),
                    enableBulkDeletion: v.boolean(),
                    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                    theme: v.picklist([
                      'WHITE',
                      'CLIPBOARD',
                      'BINDER',
                      'PENCIL',
                      'CLIPS',
                      'RED',
                      'GREEN',
                      'BLUE',
                      'YELLOW',
                      'BLACK',
                    ]),
                    numberPrecision: PreviewAppSettingsGetNumberPrecisionSchema,
                    firstMonthOfFiscalYear: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the description, name, icon, revision and color theme of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        enableComments: v.optional(
          v.pipe(v.string(), v.description('The **Enable comments** setting.')),
        ),
        titleField: v.optional(
          v.pipe(PreviewAppSettingsPutTitleFieldSchema, v.description('The record title.')),
        ),
        icon: v.optional(
          v.pipe(
            v.union([
              PreviewAppSettingsPutIconPresetFormSchema,
              PreviewAppSettingsPutIconFileFormSchema,
            ]),
            v.description('An object containing information of the App icon.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'The App description. The maximum character limit is 10,000. HTML tags can be used.',
            ),
          ),
        ),
        enableThumbnails: v.optional(
          v.pipe(v.string(), v.description('The **Show thumbnails** setting.')),
        ),
        enableDuplicateRecord: v.optional(
          v.pipe(
            v.string(),
            v.description('The **Enable the feature to "duplicate record"** setting.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
        ),
        enableInlineRecordEditing: v.optional(
          v.pipe(v.string(), v.description('The **Enable inline record editing** setting.')),
        ),
        enableBulkDeletion: v.optional(
          v.pipe(v.string(), v.description('The **Enable bulk deletion of records** setting.')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The App name. The maximum character limit is 64.'),
          ),
        ),
        theme: v.optional(
          v.pipe(
            v.picklist([
              'WHITE',
              'CLIPBOARD',
              'BINDER',
              'PENCIL',
              'CLIPS',
              'RED',
              'GREEN',
              'BLUE',
              'YELLOW',
              'BLACK',
            ]),
            v.description(
              'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
            ),
          ),
        ),
        numberPrecision: v.optional(
          v.pipe(
            PreviewAppSettingsPutNumberPrecisionSchema,
            v.description(
              'The **Precision of numbers and calculations** setting.\nFor more information, refer to the following article on the Kintone Help site:\n[Precision of numbers and calculations](https://us.kintone.help/k/en/id/040508#autocalc_rounding_30)',
            ),
          ),
        ),
        firstMonthOfFiscalYear: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
            ),
          ),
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
                v.partial(
                  v.object({
                    enable: v.boolean(),
                    actions: v.nullable(v.array(PreviewAppStatusGetActionFormSchema)),
                    states: v.nullable(v.record(v.string(), PreviewAppStatusGetStateFormSchema)),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the process management settings of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        enable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
            ),
          ),
        ),
        actions: v.optional(
          v.pipe(
            v.array(PreviewAppStatusPutActionFormSchema),
            v.description('An array containing data of the Actions.'),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
            ),
          ),
        ),
        states: v.optional(
          v.pipe(
            v.record(v.string(), PreviewAppStatusPutStateFormSchema),
            v.description(
              'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
            ),
          ),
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
                v.partial(
                  v.object({
                    views: v.record(
                      v.string(),
                      v.union([
                        PreviewAppViewsGetBuiltinListViewOutputFormSchema,
                        PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
                        PreviewAppViewsGetListViewOutputFormSchema,
                        PreviewAppViewsGetCalendarViewOutputFormSchema,
                        PreviewAppViewsGetCustomViewOutputFormSchema,
                      ]),
                    ),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
                v.object({
                  views: v.optional(v.record(v.string(), PreviewAppViewsPutResultSchema)),
                  revision: v.string(),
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
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        views: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([
                PreviewAppViewsPutListViewFormSchema,
                PreviewAppViewsPutCalendarViewFormSchema,
                PreviewAppViewsPutCustomViewFormSchema,
              ]),
              v.description(
                'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
              ),
            ),
          ),
          v.description(
            'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    rights: v.array(PreviewFieldAclGetRightSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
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
    '/k/v1/preview/field/acl.json',
    describeRoute({
      operationId: 'putPreviewFieldAcl',
      summary: 'Put preview field acl',
      tags: ['PREVIEWS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      responses: {
        '200': {
          description: 'success case of preview/field/acl/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Field permission settings of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(PreviewFieldAclPutRightSchema),
          v.description('An array listing data of field permissions. List in order of priority.'),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    properties: v.array(
                      v.union([
                        PreviewFormGetLayoutPropertiesSchema,
                        PreviewFormGetLabelPropertiesSchema,
                        PreviewFormGetBultinPropertiesSchema,
                        PreviewFormGetCalcSimplePropertiesSchema,
                        PreviewFormGetDateSimplePropertiesSchema,
                        PreviewFormGetDatetimeSimplePropertiesSchema,
                        PreviewFormGetDecimalSimplePropertiesSchema,
                        PreviewFormGetEditorSimplePropertiesSchema,
                        PreviewFormGetFileSimplePropertiesSchema,
                        PreviewFormGetLinkSimplePropertiesSchema,
                        PreviewFormGetMultipleLineTextSimplePropertiesSchema,
                        PreviewFormGetMultipleSelectSimplePropertiesSchema,
                        PreviewFormGetSingleLineTextSimplePropertiesSchema,
                        PreviewFormGetSingleSelectSimplePropertiesSchema,
                        PreviewFormGetTimeSimplePropertiesSchema,
                        PreviewFormGetUserSelectSimplePropertiesSchema,
                        PreviewFormGetOrganizationSelectSimplePropertiesSchema,
                        PreviewFormGetGroupSelectSimplePropertiesSchema,
                        PreviewFormGetLookupSimplePropertiesSchema,
                        PreviewFormGetReferenceTableLayoutPropertiesSchema,
                        PreviewFormGetSubTableLayoutPropertiesSchema,
                        PreviewFormGetSpacerPropertiesSchema,
                      ]),
                    ),
                  }),
                ),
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
      v.object({
        app: v.pipe(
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
                v.partial(
                  v.object({
                    rights: v.array(PreviewRecordAclGetRightSchema),
                    revision: v.string(),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Record permission settings of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(PreviewRecordAclPutRightFormSchema),
          v.description('An array listing data of record permissions. List in order of priority.'),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
              schema: resolver(v.object({ record: v.record(v.string(), RecordObjectSchema) })),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
    '/k/v1/record.json',
    describeRoute({
      operationId: 'putRecord',
      summary: 'Put record',
      tags: ['RECORDS'],
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
      responses: {
        '200': {
          description: 'success case of record/put',
          content: { 'application/json': { schema: resolver(v.object({ revision: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates details of 1 record in an App by specifying its record number, or a different unique key.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        updateKey: v.optional(
          v.pipe(
            RecordPutUpdateKeySchema,
            v.description(
              'The unique key of the record to be updated. Required, if _id_ will not be specified. To specify this field, the field must have the "Prohibit duplicate values" option turned on.',
            ),
          ),
        ),
        record: v.optional(
          v.pipe(
            v.record(v.string(), RecordWritableObjectSchema),
            v.description(
              'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
            ),
          ),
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
            'application/json': {
              schema: resolver(v.object({ id: v.string(), revision: v.string() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds 1 record to an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        record: v.pipe(
          v.record(v.string(), RecordWritableObjectSchema),
          v.description(
            "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
          ),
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
                v.object({
                  rights: v.array(RecordAclGetRightSchema),
                  revision: v.optional(v.string()),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lang: v.optional(v.picklist(['default', 'user', 'ja', 'en', 'zh'])),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Record permission settings of an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The App ID.'),
          ),
        ),
        rights: v.pipe(
          v.array(RecordAclPutRightFormSchema),
          v.description('An array listing data of record permissions. List in order of priority.'),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates the Assignees of a Record status, that was set with the Process Management feature.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        assignees: v.pipe(
          v.array(v.string()),
          v.description(
            'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Record ID.'),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
                v.partial(
                  v.object({
                    expiresIn: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    token: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator('json', v.object({ app: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({ id: v.string() })) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Add a comment to a record in an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        record: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Record ID.'),
        ),
        comment: v.pipe(
          v.object({
            mentions: v.optional(
              v.pipe(
                v.array(RecordCommentPostMentionFormSchema),
                v.description('An array including information to mention other users.'),
              ),
            ),
            text: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535)),
              v.description('The comment text.\nThe maximum length is 65,535 characters.'),
            ),
          }),
          v.description('An object including comment details.'),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Delete a comment in a record in an app.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        record: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Record ID.'),
        ),
        comment: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Comment ID.'),
        ),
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
                v.object({
                  newer: v.boolean(),
                  comments: v.array(RecordCommentsGetCommentOutputFormSchema),
                  older: v.boolean(),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        record: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        order: v.optional(v.picklist(['ASC', 'DESC'])),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ revision: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description:
        'Updates the Status of a record of an App, that was set with the Process Management feature.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        action: v.pipe(
          v.string(),
          v.description(
            'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The record ID.'),
        ),
        assignee: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
            ),
          ),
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
                v.object({
                  records: v.array(v.record(v.string(), RecordObjectSchema)),
                  totalCount: v.optional(v.nullable(v.string())),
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
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        query: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        totalCount: v.optional(v.string()),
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
                v.object({
                  records: v.union([
                    v.array(RecordsPutRecordBeanSchema),
                    v.array(RecordsPutUpsertRecordBeanSchema),
                  ]),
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
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(RecordsPutRecordFormSchema),
          v.description(
            'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
          ),
        ),
        upsert: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A mode where adding and updating records can be processed at the same time.',
            ),
          ),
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
              schema: resolver(
                v.object({ ids: v.array(v.string()), revisions: v.array(v.string()) }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds multiple records to an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(v.record(v.string(), RecordWritableObjectSchema)),
          v.description(
            'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes multiple records in an app.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The app ID.'),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
          ),
        ),
        revisions: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
            ),
          ),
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
              schema: resolver(
                v.partial(v.object({ rights: v.array(RecordsAclEvaluateGetRightSchema) })),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: "Evaluates the API users permission's for records and fields within an App.",
    }),
    validator(
      'query',
      v.object({
        app: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
                v.object({
                  next: v.boolean(),
                  records: v.array(v.record(v.string(), RecordObjectSchema)),
                }),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Retrieves multiple records from an App by specifying the cursor ID.',
    }),
    validator('query', v.object({ id: v.string() })),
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
            'application/json': {
              schema: resolver(v.object({ id: v.string(), totalCount: v.string() })),
            },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a cursor so that large amount of records can be obtained from an App.',
    }),
    validator(
      'json',
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
            ),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
            ),
          ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a cursor by specifying the cursor ID.',
    }),
    validator('json', v.object({ id: v.pipe(v.string(), v.description('The cursor ID.')) })),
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
                v.partial(
                  v.object({
                    records: v.array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema),
                  }),
                ),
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
      v.object({
        app: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The App ID.'),
        ),
        records: v.pipe(
          v.array(RecordsStatusPutRecordsStatusPutFormRecordSchema),
          v.description(
            'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
          ),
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
                v.partial(
                  v.object({
                    hits: v.array(SearchPostHitSchema),
                    nextPageToken: v.nullable(v.string()),
                  }),
                ),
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
      v.object({
        types: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'RECORD',
                'RECORD_COMMENT',
                'SPACE',
                'THREAD',
                'THREAD_COMMENT',
                'PEOPLE_COMMENT',
                'MESSAGE_COMMENT',
                'ATTACHMENT',
              ]),
            ),
            v.description(
              'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
            ),
          ),
        ),
        excludeScopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
            ),
          ),
        ),
        creators: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The log in names of the creators.\nThe maximum limit is 20 log in names.',
            ),
          ),
        ),
        includeSynonyms: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        query: v.pipe(
          v.array(SearchPostQueryFormSchema),
          v.description(
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
            ),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(SearchPostScopeFormSchema),
            v.description(
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
            ),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.partial(
              v.object({
                by: v.pipe(
                  v.picklist(['RELEVANCE', 'CREATED_AT']),
                  v.description(
                    'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
                  ),
                ),
                order: v.pipe(
                  v.picklist(['ASC', 'DESC']),
                  v.description(
                    'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
                  ),
                ),
              }),
            ),
            v.description('The sort conditions.'),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
            ),
          ),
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
                v.partial(
                  v.object({
                    coverKey: v.string(),
                    creator: v.partial(v.object({ code: v.string(), name: v.string() })),
                    isGuest: v.boolean(),
                    modifier: v.partial(v.object({ code: v.string(), name: v.string() })),
                    memberCount: v.string(),
                    attachedApps: v.array(SpaceGetAttachedAppSchema),
                    isPrivate: v.boolean(),
                    body: v.nullable(v.string()),
                    showAppList: v.nullable(v.boolean()),
                    coverUrl: v.string(),
                    coverType: v.picklist(['BLOB', 'PRESET']),
                    fixedMember: v.boolean(),
                    permissions: v.partial(
                      v.object({ createApp: v.picklist(['EVERYONE', 'ADMIN']) }),
                    ),
                    name: v.string(),
                    useMultiThread: v.boolean(),
                    showMemberList: v.nullable(v.boolean()),
                    showRelatedLinkList: v.nullable(v.boolean()),
                    id: v.string(),
                    showAnnouncement: v.nullable(v.boolean()),
                    showThreadList: v.nullable(v.boolean()),
                    defaultThread: v.string(),
                  }),
                ),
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
    '/k/v1/space.json',
    describeRoute({
      operationId: 'putSpace',
      summary: 'Put space',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/put',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the settings of a Space.',
    }),
    validator(
      'json',
      v.object({
        fixedMember: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                createApp: v.pipe(
                  v.picklist(['EVERYONE', 'ADMIN']),
                  v.description(
                    'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
                  ),
                ),
              }),
            ),
            v.description("An object containing information of the space's permission settings."),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The new name of the Space.'),
          ),
        ),
        useMultiThread: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
            ),
          ),
        ),
        showMemberList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
            ),
          ),
        ),
        showRelatedLinkList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
            ),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
        isPrivate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
            ),
          ),
        ),
        showAnnouncement: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
            ),
          ),
        ),
        showThreadList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
            ),
          ),
        ),
        showAppList: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
            ),
          ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Deletes a Space.',
    }),
    validator(
      'json',
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the body of a Space.',
    }),
    validator(
      'json',
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
        body: v.pipe(
          v.string(),
          v.description(
            'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
          ),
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
                v.partial(
                  v.object({
                    members: v.array(
                      v.union([
                        SpaceMembersGetUserBeanSchema,
                        SpaceMembersGetOrganizationBeanSchema,
                        SpaceMembersGetGroupBeanSchema,
                      ]),
                    ),
                  }),
                ),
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
    '/k/v1/space/members.json',
    describeRoute({
      operationId: 'putSpaceMembers',
      summary: 'Put space members',
      tags: ['SPACES'],
      security: [{ passwordAuth: [] }],
      responses: {
        '200': {
          description: 'success case of space/members/put',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates the Members of a Space.',
    }),
    validator(
      'json',
      v.object({
        members: v.optional(
          v.pipe(
            v.array(SpaceMembersPutMemberFormSchema),
            v.description(
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
            ),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '4XX': ErrorResponse,
      },
      description: 'Updates a Thread of a Space.',
    }),
    validator(
      'json',
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
            ),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
            ),
          ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ id: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a Thread in a Space.',
    }),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The new name of the Thread.\nMust be between 1 - 128 characters.'),
        ),
        space: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ id: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Adds a comment to a Thread of a Space.',
    }),
    validator(
      'json',
      v.object({
        comment: v.pipe(
          v.partial(
            v.object({
              mentions: v.pipe(
                v.array(SpaceThreadCommentPostMentionFormSchema),
                v.description('An array including mentions, that notify other Kintone users.'),
              ),
              files: v.pipe(
                v.array(SpaceThreadCommentPostFileFormSchema),
                v.description(
                  'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
                ),
              ),
              text: v.pipe(
                v.string(),
                v.description(
                  'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
                ),
              ),
            }),
          ),
          v.description('An object including comment details.'),
        ),
        thread: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Thread ID.'),
        ),
        space: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Space ID.'),
        ),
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
                v.partial(v.object({ spaces: v.array(SpacesStatisticsGetSpaceFormSchema) })),
              ),
            },
          },
        },
        '4XX': ErrorResponse,
      },
    }),
    validator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ id: v.string() }))) },
          },
        },
        '4XX': ErrorResponse,
      },
      description: 'Creates a Space from a Space template.',
    }),
    validator(
      'json',
      v.object({
        fixedMember: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        isGuest: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
        members: v.optional(
          v.pipe(
            v.array(TemplateSpacePostMemberFormSchema),
            v.description(
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The new name of the Space.'),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
          ),
        ),
        isPrivate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
