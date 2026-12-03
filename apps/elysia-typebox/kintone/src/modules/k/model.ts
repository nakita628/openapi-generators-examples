import { t, type UnwrapSchema } from 'elysia'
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
  AppStatusGetActionFormSchema,
  AppStatusGetStateFormSchema,
  AppViewsGetBuiltinCalendarViewOutputFormSchema,
  AppViewsGetBuiltinListViewOutputFormSchema,
  AppViewsGetCalendarViewOutputFormSchema,
  AppViewsGetCustomViewOutputFormSchema,
  AppViewsGetListViewOutputFormSchema,
  AppsGetAppWithSpaceIdFormSchema,
  AppsStatisticsGetAppFormSchema,
  BulkRequestPostRecordAssigneesPutOutputFormSchema,
  BulkRequestPostRecordPostOutputFormSchema,
  BulkRequestPostRecordPutOutputFormSchema,
  BulkRequestPostRecordStatusPutOutputFormSchema,
  BulkRequestPostRecordsDeleteOutputFormSchema,
  BulkRequestPostRecordsPostOutputFormSchema,
  BulkRequestPostRecordsPutOutputFormSchema,
  BulkRequestPostRecordsStatusPutOutputFormSchema,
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
  RecordWritableObjectSchema,
  RecordsAclEvaluateGetRightSchema,
  RecordsPutRecordBeanSchema,
  RecordsPutRecordFormSchema,
  RecordsPutUpsertRecordBeanSchema,
  RecordsStatusPutRecordsStatusPutFormRecordSchema,
  RecordsStatusPutRecordsStatusPutOutputFormRecordSchema,
  SearchPostHitSchema,
  SearchPostQueryFormSchema,
  SearchPostScopeFormSchema,
  SpaceGetAttachedAppSchema,
  SpaceMembersGetGroupBeanSchema,
  SpaceMembersGetOrganizationBeanSchema,
  SpaceMembersGetUserBeanSchema,
  SpaceMembersPutMemberFormSchema,
  SpaceThreadCommentPostFileFormSchema,
  SpaceThreadCommentPostMentionFormSchema,
  SpacesStatisticsGetSpaceFormSchema,
  TemplateSpacePostMemberFormSchema,
} from '../../components/schemas'

export const KModel = {
  getAppForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppForGuestSpaceQuery: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppForGuestSpaceResponse200: t.Object({
    threadId: t.Union([t.String(), t.Null()]),
    spaceId: t.Union([t.String(), t.Null()]),
    createdAt: t.Date(),
    creator: t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) }),
    code: t.String(),
    modifiedAt: t.Date(),
    appId: t.String(),
    modifier: t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) }),
    name: t.String(),
    description: t.String(),
  }),
  getAppAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppAclForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppAclForGuestSpaceResponse200: t.Object({
    rights: t.Array(AppAclGetRightSchema),
    revision: t.Optional(t.String()),
  }),
  putAppAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putAppAclForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    rights: t.Array(AppAclPutRightSchema, {
      description:
        'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putAppAclForGuestSpaceResponse200: t.Object({ revision: t.Optional(t.String()) }),
  getAppActionsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppActionsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppActionsForGuestSpaceResponse200: t.Object({
    actions: t.Record(t.String(), AppActionsGetActionSchema),
    revision: t.Optional(t.String()),
  }),
  getAppAdminNotesForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppAdminNotesForGuestSpaceQuery: t.Object({ app: t.String() }),
  getAppAdminNotesForGuestSpaceResponse200: t.Object({
    content: t.String(),
    includeInTemplateAndDuplicates: t.Optional(t.Boolean()),
    revision: t.Optional(t.String()),
  }),
  getAppCustomizeForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppCustomizeForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppCustomizeForGuestSpaceResponse200: t.Object({
    desktop: t.Optional(
      t.Object({
        css: t.Optional(
          t.Array(
            t.Union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        ),
        js: t.Optional(
          t.Array(
            t.Union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        ),
      }),
    ),
    scope: t.Optional(t.UnionEnum(['ALL', 'ADMIN', 'NONE'], { default: undefined })),
    mobile: t.Optional(
      t.Object({
        css: t.Optional(
          t.Array(
            t.Union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        ),
        js: t.Optional(
          t.Array(
            t.Union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        ),
      }),
    ),
    revision: t.String(),
  }),
  getAppFormFieldsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppFormFieldsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppFormFieldsForGuestSpaceResponse200: t.Object({
    properties: t.Record(
      t.String(),
      t.Union([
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
    revision: t.String(),
  }),
  getAppFormLayoutForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppFormLayoutForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppFormLayoutForGuestSpaceResponse200: t.Object({
    layout: t.Array(
      t.Union([
        AppFormLayoutGetRowSchema,
        AppFormLayoutGetGroupRowSchema,
        AppFormLayoutGetSubtableRowSchema,
      ]),
    ),
    revision: t.Optional(t.String()),
  }),
  postAppMoveForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postAppMoveForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    space: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
      }),
    ),
  }),
  postAppMoveForGuestSpaceResponse200: t.Object({}),
  getAppNotificationsGeneralForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppNotificationsGeneralForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppNotificationsGeneralForGuestSpaceResponse200: t.Object({
    notifyToCommenter: t.Optional(t.Boolean()),
    notifications: t.Array(AppNotificationsGeneralGetNotificationSchema),
    revision: t.Optional(t.String()),
  }),
  getAppNotificationsPerRecordForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppNotificationsPerRecordForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppNotificationsPerRecordForGuestSpaceResponse200: t.Object({
    notifications: t.Array(AppNotificationsPerRecordGetNotificationSchema),
    revision: t.Optional(t.String()),
  }),
  getAppNotificationsReminderForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppNotificationsReminderForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppNotificationsReminderForGuestSpaceResponse200: t.Object({
    timezone: t.Optional(t.Union([t.String(), t.Null()])),
    notifications: t.Array(AppNotificationsReminderGetNotificationSchema),
    revision: t.Optional(t.String()),
  }),
  getAppPluginsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppPluginsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['JA', 'EN', 'ZH', 'ES'], { default: undefined })),
  }),
  getAppPluginsForGuestSpaceResponse200: t.Object({
    plugins: t.Optional(t.Array(AppPluginsGetPluginFormSchema)),
    revision: t.Optional(t.String()),
  }),
  getAppReportsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppReportsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppReportsForGuestSpaceResponse200: t.Object({
    reports: t.Record(
      t.String(),
      t.Union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
    ),
    revision: t.Optional(t.String()),
  }),
  getAppSettingsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppSettingsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppSettingsForGuestSpaceResponse200: t.Object({
    enableComments: t.Boolean(),
    titleField: AppSettingsGetTitleFieldSchema,
    icon: t.Union([AppSettingsGetIconPresetFormSchema, AppSettingsGetIconFileFormSchema]),
    description: t.String({ maxLength: 10000 }),
    enableThumbnails: t.Boolean(),
    enableDuplicateRecord: t.Boolean(),
    revision: t.String(),
    enableInlineRecordEditing: t.Boolean(),
    enableBulkDeletion: t.Boolean(),
    name: t.String({ minLength: 1, maxLength: 64 }),
    theme: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    numberPrecision: AppSettingsGetNumberPrecisionSchema,
    firstMonthOfFiscalYear: t.String(),
  }),
  getAppStatusForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppStatusForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppStatusForGuestSpaceResponse200: t.Object({
    enable: t.Optional(t.Boolean()),
    actions: t.Optional(t.Union([t.Array(AppStatusGetActionFormSchema), t.Null()])),
    states: t.Optional(t.Union([t.Record(t.String(), AppStatusGetStateFormSchema), t.Null()])),
    revision: t.Optional(t.String()),
  }),
  getAppViewsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppViewsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppViewsForGuestSpaceResponse200: t.Object({
    views: t.Record(
      t.String(),
      t.Union([
        AppViewsGetBuiltinListViewOutputFormSchema,
        AppViewsGetBuiltinCalendarViewOutputFormSchema,
        AppViewsGetListViewOutputFormSchema,
        AppViewsGetCalendarViewOutputFormSchema,
        AppViewsGetCustomViewOutputFormSchema,
      ]),
    ),
    revision: t.Optional(t.String()),
  }),
  getAppsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppsForGuestSpaceQuery: t.Object({
    codes: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    name: t.Optional(t.String({ maxLength: 64 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ids: t.Optional(t.Array(t.String())),
    spaceIds: t.Optional(t.Array(t.String())),
  }),
  getAppsForGuestSpaceResponse200: t.Object({ apps: t.Array(AppsGetAppWithSpaceIdFormSchema) }),
  getAppsStatisticsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppsStatisticsForGuestSpaceQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
  }),
  getAppsStatisticsForGuestSpaceResponse200: t.Object({
    apps: t.Optional(t.Array(AppsStatisticsGetAppFormSchema)),
  }),
  postBulkRequestForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postBulkRequestForGuestSpaceBody: t.Object({
    requests: t.Array(BulkRequestPostRequestFormSchema, {
      description: 'An array of requests. The maximum number of requests is 20.',
    }),
  }),
  postBulkRequestForGuestSpaceResponse200: t.Object({
    results: t.Array(
      t.Union([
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
  getFieldAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getFieldAclForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getFieldAclForGuestSpaceResponse200: t.Object({
    rights: t.Array(FieldAclGetRightSchema),
    revision: t.Optional(t.String()),
  }),
  putFieldAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putFieldAclForGuestSpaceBody: t.Object({
    app: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    ),
    rights: t.Array(FieldAclPutRightSchema, {
      description: 'An array listing data of field permissions. List in order of priority.',
    }),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putFieldAclForGuestSpaceResponse200: t.Object({ revision: t.Optional(t.String()) }),
  downloadFileForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  downloadFileForGuestSpaceQuery: t.Object({ fileKey: t.String() }),
  uploadFileForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  uploadFileForGuestSpaceBody: t.Form({ file: t.File() }),
  uploadFileForGuestSpaceResponse200: t.Object({ fileKey: t.String() }),
  getFormForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getFormForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getFormForGuestSpaceResponse200: t.Object({
    properties: t.Optional(
      t.Array(
        t.Union([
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
    ),
  }),
  postGuestsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postGuestsForGuestSpaceBody: t.Object({
    guests: t.Array(GuestsPostGuestUserFormSchema, { description: 'A list of Guest user data.' }),
  }),
  postGuestsForGuestSpaceResponse200: t.Object({}),
  deleteGuestsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteGuestsForGuestSpaceBody: t.Object({
    guests: t.Array(t.String({ format: 'email' }), {
      description: 'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
    }),
  }),
  deleteGuestsForGuestSpaceResponse200: t.Object({}),
  putPluginForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPluginForGuestSpaceBody: t.Object({
    fileKey: t.String({
      description:
        'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
    }),
    id: t.String({ description: 'The ID of the plug-in to be updated.' }),
  }),
  putPluginForGuestSpaceResponse200: t.Object({
    id: t.Optional(t.String()),
    version: t.Optional(t.String()),
  }),
  installPluginForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  installPluginForGuestSpaceBody: t.Object({
    fileKey: t.String({
      description:
        'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
    }),
  }),
  installPluginForGuestSpaceResponse200: t.Object({
    id: t.Optional(t.String()),
    version: t.Optional(t.String()),
  }),
  uninstallPluginForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  uninstallPluginForGuestSpaceBody: t.Object({
    id: t.String({ description: 'The ID of the plug-in.' }),
  }),
  uninstallPluginForGuestSpaceResponse200: t.Object({}),
  getPluginAppsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPluginAppsForGuestSpaceQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    id: t.String(),
  }),
  getPluginAppsForGuestSpaceResponse200: t.Object({
    apps: t.Optional(t.Array(PluginAppsGetAppDtoSchema)),
  }),
  getPluginsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPluginsForGuestSpaceQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    ids: t.Optional(t.Array(t.String())),
  }),
  getPluginsForGuestSpaceResponse200: t.Object({
    plugins: t.Optional(t.Array(PluginsGetPluginDtoSchema)),
  }),
  getPluginsRequiredForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPluginsRequiredForGuestSpaceQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
  }),
  getPluginsRequiredForGuestSpaceResponse200: t.Object({
    plugins: t.Optional(t.Array(PluginsRequiredGetPluginDtoSchema)),
  }),
  postPreviewAppForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postPreviewAppForGuestSpaceBody: t.Object({
    name: t.String({ description: 'The App name.\nThe maximum length is 64 characters.' }),
    thread: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
      }),
    ),
    space: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The Space ID of where the App will be created.',
      }),
    ),
  }),
  postPreviewAppForGuestSpaceResponse200: t.Object({
    app: t.Optional(t.String()),
    revision: t.Optional(t.String()),
  }),
  getPreviewAppAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppAclForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppAclForGuestSpaceResponse200: t.Object({
    rights: t.Optional(t.Array(PreviewAppAclGetRightSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppAclForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    rights: t.Array(PreviewAppAclPutRightSchema, {
      description:
        'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putPreviewAppAclForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getPreviewAppActionsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppActionsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppActionsForGuestSpaceResponse200: t.Object({
    actions: t.Optional(t.Record(t.String(), PreviewAppActionsGetActionSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppActionsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppActionsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    actions: t.Record(t.String(), PreviewAppActionsPutActionSchema, {
      description:
        "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      }),
    ),
  }),
  putPreviewAppActionsForGuestSpaceResponse200: t.Object({
    actions: t.Optional(t.Record(t.String(), PreviewAppActionsPutActionResultSchema)),
    revision: t.String(),
  }),
  getPreviewAppAdminNotesForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppAdminNotesForGuestSpaceQuery: t.Object({ app: t.String() }),
  getPreviewAppAdminNotesForGuestSpaceResponse200: t.Object({
    content: t.Optional(t.String()),
    includeInTemplateAndDuplicates: t.Optional(t.Boolean()),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppAdminNotesForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppAdminNotesForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    content: t.Optional(
      t.String({
        maxLength: 10000,
        description:
          'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      }),
    ),
    includeInTemplateAndDuplicates: t.Optional(
      t.String({
        description:
          'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
      }),
    ),
  }),
  putPreviewAppAdminNotesForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getPreviewAppCustomizeForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppCustomizeForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppCustomizeForGuestSpaceResponse200: t.Object({
    desktop: t.Optional(
      t.Object({
        css: t.Optional(
          t.Array(
            t.Union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        ),
        js: t.Optional(
          t.Array(
            t.Union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        ),
      }),
    ),
    scope: t.Optional(t.UnionEnum(['ALL', 'ADMIN', 'NONE'], { default: undefined })),
    mobile: t.Optional(
      t.Object({
        css: t.Optional(
          t.Array(
            t.Union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        ),
        js: t.Optional(
          t.Array(
            t.Union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        ),
      }),
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppCustomizeForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppCustomizeForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    desktop: t.Optional(
      t.Object(
        {
          css: t.Optional(
            t.Array(
              t.Union([
                PreviewAppCustomizePutUrlContentFormSchema,
                PreviewAppCustomizePutFileContentFormSchema,
              ]),
              { description: 'An array listing data of CSS files for desktop.' },
            ),
          ),
          js: t.Optional(
            t.Array(
              t.Union([
                PreviewAppCustomizePutUrlContentFormSchema,
                PreviewAppCustomizePutFileContentFormSchema,
              ]),
              { description: 'An array listing data of JavaScript files.' },
            ),
          ),
        },
        { description: 'An object containing data of JavaScript and CSS files for the desktop.' },
      ),
    ),
    scope: t.Optional(
      t.UnionEnum(['ALL', 'ADMIN', 'NONE'], {
        description:
          'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
        default: undefined,
      }),
    ),
    mobile: t.Optional(
      t.Object(
        {
          css: t.Optional(
            t.Array(
              t.Union([
                PreviewAppCustomizePutUrlContentFormSchema,
                PreviewAppCustomizePutFileContentFormSchema,
              ]),
              { description: 'An array listing data of CSS files for mobile.' },
            ),
          ),
          js: t.Optional(
            t.Array(
              t.Union([
                PreviewAppCustomizePutUrlContentFormSchema,
                PreviewAppCustomizePutFileContentFormSchema,
              ]),
              { description: 'An array listing data of JavaScript files.' },
            ),
          ),
        },
        { description: 'An object containing data of JavaScript and CSS files for the mobile.' },
      ),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putPreviewAppCustomizeForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getPreviewAppDeployForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppDeployForGuestSpaceQuery: t.Object({ apps: t.Array(t.String()) }),
  getPreviewAppDeployForGuestSpaceResponse200: t.Object({
    apps: t.Array(PreviewAppDeployGetAppFormSchema),
  }),
  deployAppForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deployAppForGuestSpaceBody: t.Object({
    revert: t.Optional(
      t.Boolean({
        description:
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
      }),
    ),
    apps: t.Array(PreviewAppDeployPostAppFormSchema, {
      description:
        'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
    }),
  }),
  deployAppForGuestSpaceResponse200: t.Object({}),
  getPreviewAppFormFieldsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppFormFieldsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppFormFieldsForGuestSpaceResponse200: t.Object({
    properties: t.Optional(
      t.Record(
        t.String(),
        t.Union([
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
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppFormFieldsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppFormFieldsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    properties: t.Record(
      t.String(),
      t.Union(
        [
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
        ],
        {
          description:
            'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
        },
      ),
      { description: 'An object with data of the field settings.' },
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putPreviewAppFormFieldsForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  postPreviewAppFormFieldsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postPreviewAppFormFieldsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    properties: t.Record(
      t.String(),
      t.Union(
        [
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
        ],
        {
          description:
            'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
        },
      ),
      { description: 'An object with data of the field settings.' },
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  postPreviewAppFormFieldsForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  deletePreviewAppFormFieldsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deletePreviewAppFormFieldsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    fields: t.Array(t.String(), {
      description:
        'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  deletePreviewAppFormFieldsForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getPreviewAppFormLayoutForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppFormLayoutForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppFormLayoutForGuestSpaceResponse200: t.Object({
    layout: t.Optional(
      t.Array(
        t.Union([
          PreviewAppFormLayoutGetRowSchema,
          PreviewAppFormLayoutGetGroupRowSchema,
          PreviewAppFormLayoutGetSubtableRowSchema,
        ]),
      ),
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppFormLayoutForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppFormLayoutForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    layout: t.Array(
      t.Union([
        PreviewAppFormLayoutPutRowSchema,
        PreviewAppFormLayoutPutGroupRowSchema,
        PreviewAppFormLayoutPutSubtableRowSchema,
      ]),
      { description: 'A list of field layouts for each row.' },
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putPreviewAppFormLayoutForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getPreviewAppNotificationsGeneralForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppNotificationsGeneralForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppNotificationsGeneralForGuestSpaceResponse200: t.Object({
    notifyToCommenter: t.Optional(t.Boolean()),
    notifications: t.Optional(t.Array(PreviewAppNotificationsGeneralGetNotificationSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppNotificationsGeneralForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppNotificationsGeneralForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    notifyToCommenter: t.Optional(
      t.Boolean({
        description:
          'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
      }),
    ),
    notifications: t.Optional(
      t.Array(PreviewAppNotificationsGeneralPutNotificationSchema, {
        description:
          'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      }),
    ),
  }),
  putPreviewAppNotificationsGeneralForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getPreviewAppNotificationsPerRecordForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppNotificationsPerRecordForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppNotificationsPerRecordForGuestSpaceResponse200: t.Object({
    notifications: t.Optional(t.Array(PreviewAppNotificationsPerRecordGetNotificationSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppNotificationsPerRecordForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppNotificationsPerRecordForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    notifications: t.Array(PreviewAppNotificationsPerRecordPutNotificationSchema, {
      description:
        'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      }),
    ),
  }),
  putPreviewAppNotificationsPerRecordForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getPreviewAppNotificationsReminderForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppNotificationsReminderForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppNotificationsReminderForGuestSpaceResponse200: t.Object({
    timezone: t.Optional(t.Union([t.String(), t.Null()])),
    notifications: t.Optional(t.Array(PreviewAppNotificationsReminderGetNotificationSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppNotificationsReminderForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppNotificationsReminderForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    timezone: t.Optional(
      t.String({
        description:
          "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
      }),
    ),
    notifications: t.Optional(
      t.Array(PreviewAppNotificationsReminderPutNotificationSchema, {
        description:
          'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      }),
    ),
  }),
  putPreviewAppNotificationsReminderForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getPreviewAppPluginsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppPluginsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['JA', 'EN', 'ZH', 'ES'], { default: undefined })),
  }),
  getPreviewAppPluginsForGuestSpaceResponse200: t.Object({
    plugins: t.Optional(t.Array(PreviewAppPluginsGetPluginFormSchema)),
    revision: t.Optional(t.String()),
  }),
  postPreviewAppPluginsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postPreviewAppPluginsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    ids: t.Array(t.String(), { description: 'The Plug-in IDs that will be added to the App.' }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      }),
    ),
  }),
  postPreviewAppPluginsForGuestSpaceResponse200: t.Object({ revision: t.Optional(t.String()) }),
  getPreviewAppReportsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppReportsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppReportsForGuestSpaceResponse200: t.Object({
    reports: t.Optional(
      t.Record(
        t.String(),
        t.Union([PreviewAppReportsGetReportSchema, PreviewAppReportsGetReportWithChartModeSchema]),
      ),
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppReportsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppReportsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    reports: t.Record(
      t.String(),
      t.Union([PreviewAppReportsPutReportSchema, PreviewAppReportsPutReportWithChartModeSchema], {
        description:
          'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
      }),
      {
        description:
          "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
      },
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      }),
    ),
  }),
  putPreviewAppReportsForGuestSpaceResponse200: t.Object({
    reports: t.Optional(t.Record(t.String(), PreviewAppReportsPutReportResultSchema)),
    revision: t.String(),
  }),
  getPreviewAppSettingsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppSettingsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppSettingsForGuestSpaceResponse200: t.Object({
    enableComments: t.Optional(t.Boolean()),
    titleField: t.Optional(PreviewAppSettingsGetTitleFieldSchema),
    icon: t.Optional(
      t.Union([PreviewAppSettingsGetIconPresetFormSchema, PreviewAppSettingsGetIconFileFormSchema]),
    ),
    description: t.Optional(t.String({ maxLength: 10000 })),
    enableThumbnails: t.Optional(t.Boolean()),
    enableDuplicateRecord: t.Optional(t.Boolean()),
    revision: t.Optional(t.String()),
    enableInlineRecordEditing: t.Optional(t.Boolean()),
    enableBulkDeletion: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
    theme: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    numberPrecision: t.Optional(PreviewAppSettingsGetNumberPrecisionSchema),
    firstMonthOfFiscalYear: t.Optional(t.String()),
  }),
  putPreviewAppSettingsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppSettingsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    enableComments: t.Optional(t.String({ description: 'The **Enable comments** setting.' })),
    titleField: t.Optional(PreviewAppSettingsPutTitleFieldSchema),
    icon: t.Optional(
      t.Union(
        [PreviewAppSettingsPutIconPresetFormSchema, PreviewAppSettingsPutIconFileFormSchema],
        { description: 'An object containing information of the App icon.' },
      ),
    ),
    description: t.Optional(
      t.String({
        maxLength: 10000,
        description:
          'The App description. The maximum character limit is 10,000. HTML tags can be used.',
      }),
    ),
    enableThumbnails: t.Optional(t.String({ description: 'The **Show thumbnails** setting.' })),
    enableDuplicateRecord: t.Optional(
      t.String({ description: 'The **Enable the feature to "duplicate record"** setting.' }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
    enableInlineRecordEditing: t.Optional(
      t.String({ description: 'The **Enable inline record editing** setting.' }),
    ),
    enableBulkDeletion: t.Optional(
      t.String({ description: 'The **Enable bulk deletion of records** setting.' }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'The App name. The maximum character limit is 64.',
      }),
    ),
    theme: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
          default: undefined,
        },
      ),
    ),
    numberPrecision: t.Optional(PreviewAppSettingsPutNumberPrecisionSchema),
    firstMonthOfFiscalYear: t.Optional(
      t.String({
        description:
          'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
      }),
    ),
  }),
  putPreviewAppSettingsForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getPreviewAppStatusForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppStatusForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppStatusForGuestSpaceResponse200: t.Object({
    enable: t.Optional(t.Boolean()),
    actions: t.Optional(t.Union([t.Array(PreviewAppStatusGetActionFormSchema), t.Null()])),
    states: t.Optional(
      t.Union([t.Record(t.String(), PreviewAppStatusGetStateFormSchema), t.Null()]),
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppStatusForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppStatusForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    enable: t.Optional(
      t.Boolean({
        description:
          'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
      }),
    ),
    actions: t.Optional(
      t.Array(PreviewAppStatusPutActionFormSchema, {
        description: 'An array containing data of the Actions.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
      }),
    ),
    states: t.Optional(
      t.Record(t.String(), PreviewAppStatusPutStateFormSchema, {
        description:
          'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
      }),
    ),
  }),
  putPreviewAppStatusForGuestSpaceResponse200: t.Object({ revision: t.Optional(t.String()) }),
  getPreviewAppViewsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppViewsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppViewsForGuestSpaceResponse200: t.Object({
    views: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          PreviewAppViewsGetBuiltinListViewOutputFormSchema,
          PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
          PreviewAppViewsGetListViewOutputFormSchema,
          PreviewAppViewsGetCalendarViewOutputFormSchema,
          PreviewAppViewsGetCustomViewOutputFormSchema,
        ]),
      ),
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppViewsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewAppViewsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    views: t.Record(
      t.String(),
      t.Union(
        [
          PreviewAppViewsPutListViewFormSchema,
          PreviewAppViewsPutCalendarViewFormSchema,
          PreviewAppViewsPutCustomViewFormSchema,
        ],
        {
          description:
            'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
        },
      ),
      {
        description:
          'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
      },
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putPreviewAppViewsForGuestSpaceResponse200: t.Object({
    views: t.Optional(t.Record(t.String(), PreviewAppViewsPutResultSchema)),
    revision: t.String(),
  }),
  getPreviewFieldAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewFieldAclForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewFieldAclForGuestSpaceResponse200: t.Object({
    rights: t.Optional(t.Array(PreviewFieldAclGetRightSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewFieldAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewFieldAclForGuestSpaceBody: t.Object({
    app: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    ),
    rights: t.Array(PreviewFieldAclPutRightSchema, {
      description: 'An array listing data of field permissions. List in order of priority.',
    }),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putPreviewFieldAclForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getPreviewFormForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewFormForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewFormForGuestSpaceResponse200: t.Object({
    properties: t.Optional(
      t.Array(
        t.Union([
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
    ),
  }),
  getPreviewRecordAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewRecordAclForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewRecordAclForGuestSpaceResponse200: t.Object({
    rights: t.Optional(t.Array(PreviewRecordAclGetRightSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewRecordAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putPreviewRecordAclForGuestSpaceBody: t.Object({
    app: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    ),
    rights: t.Array(PreviewRecordAclPutRightFormSchema, {
      description: 'An array listing data of record permissions. List in order of priority.',
    }),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putPreviewRecordAclForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  getRecordForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getRecordForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getRecordForGuestSpaceResponse200: t.Object({ record: t.Record(t.String(), RecordObjectSchema) }),
  putRecordForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putRecordForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    updateKey: t.Optional(RecordPutUpdateKeySchema),
    record: t.Optional(
      t.Record(t.String(), RecordWritableObjectSchema, {
        description:
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
      }),
    ),
  }),
  putRecordForGuestSpaceResponse200: t.Object({ revision: t.String() }),
  postRecordForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postRecordForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    record: t.Record(t.String(), RecordWritableObjectSchema, {
      description:
        "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
    }),
  }),
  postRecordForGuestSpaceResponse200: t.Object({ id: t.String(), revision: t.String() }),
  getRecordAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getRecordAclForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getRecordAclForGuestSpaceResponse200: t.Object({
    rights: t.Array(RecordAclGetRightSchema),
    revision: t.Optional(t.String()),
  }),
  putRecordAclForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putRecordAclForGuestSpaceBody: t.Object({
    app: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    ),
    rights: t.Array(RecordAclPutRightFormSchema, {
      description: 'An array listing data of record permissions. List in order of priority.',
    }),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putRecordAclForGuestSpaceResponse200: t.Object({ revision: t.Optional(t.String()) }),
  putRecordAssigneesForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putRecordAssigneesForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    assignees: t.Array(t.String(), {
      description:
        'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
    }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Record ID.' }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putRecordAssigneesForGuestSpaceResponse200: t.Object({ revision: t.Optional(t.String()) }),
  postRecordCommentForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postRecordCommentForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    record: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Record ID.',
    }),
    comment: t.Object(
      {
        mentions: t.Optional(
          t.Array(RecordCommentPostMentionFormSchema, {
            description: 'An array including information to mention other users.',
          }),
        ),
        text: t.String({
          minLength: 1,
          maxLength: 65535,
          description: 'The comment text.\nThe maximum length is 65,535 characters.',
        }),
      },
      { description: 'An object including comment details.' },
    ),
  }),
  postRecordCommentForGuestSpaceResponse200: t.Object({ id: t.String() }),
  deleteRecordCommentForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteRecordCommentForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    record: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Record ID.',
    }),
    comment: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Comment ID.',
    }),
  }),
  deleteRecordCommentForGuestSpaceResponse200: t.Object({}),
  getRecordCommentsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getRecordCommentsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    record: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
  }),
  getRecordCommentsForGuestSpaceResponse200: t.Object({
    newer: t.Boolean(),
    comments: t.Array(RecordCommentsGetCommentOutputFormSchema),
    older: t.Boolean(),
  }),
  putRecordStatusForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putRecordStatusForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    action: t.String({
      description:
        'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
    }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The record ID.' }),
    assignee: t.Optional(
      t.String({
        description:
          'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putRecordStatusForGuestSpaceResponse200: t.Object({ revision: t.Optional(t.String()) }),
  getRecordsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getRecordsForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    query: t.Optional(t.String()),
    fields: t.Optional(t.Array(t.String())),
    totalCount: t.Optional(t.String()),
  }),
  getRecordsForGuestSpaceResponse200: t.Object({
    records: t.Array(t.Record(t.String(), RecordObjectSchema)),
    totalCount: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  putRecordsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putRecordsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    records: t.Array(RecordsPutRecordFormSchema, {
      description:
        'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
    }),
    upsert: t.Optional(
      t.Boolean({
        description: 'A mode where adding and updating records can be processed at the same time.',
      }),
    ),
  }),
  putRecordsForGuestSpaceResponse200: t.Object({
    records: t.Union([
      t.Array(RecordsPutRecordBeanSchema),
      t.Array(RecordsPutUpsertRecordBeanSchema),
    ]),
  }),
  postRecordsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postRecordsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    records: t.Array(t.Record(t.String(), RecordWritableObjectSchema), {
      description:
        'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
    }),
  }),
  postRecordsForGuestSpaceResponse200: t.Object({
    ids: t.Array(t.String()),
    revisions: t.Array(t.String()),
  }),
  deleteRecordsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteRecordsForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The app ID.' }),
    ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
    }),
    revisions: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
      }),
    ),
  }),
  deleteRecordsForGuestSpaceResponse200: t.Object({}),
  getRecordsAclEvaluateForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getRecordsAclEvaluateForGuestSpaceQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ids: t.Array(t.String()),
  }),
  getRecordsAclEvaluateForGuestSpaceResponse200: t.Object({
    rights: t.Optional(t.Array(RecordsAclEvaluateGetRightSchema)),
  }),
  getRecordsCursorForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getRecordsCursorForGuestSpaceQuery: t.Object({ id: t.String() }),
  getRecordsCursorForGuestSpaceResponse200: t.Object({
    next: t.Boolean(),
    records: t.Array(t.Record(t.String(), RecordObjectSchema)),
  }),
  postRecordsCursorForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postRecordsCursorForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
      }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        description:
          'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
      }),
    ),
  }),
  postRecordsCursorForGuestSpaceResponse200: t.Object({ id: t.String(), totalCount: t.String() }),
  deleteRecordsCursorForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteRecordsCursorForGuestSpaceBody: t.Object({
    id: t.String({ description: 'The cursor ID.' }),
  }),
  deleteRecordsCursorForGuestSpaceResponse200: t.Object({}),
  putRecordsStatusForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putRecordsStatusForGuestSpaceBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    records: t.Array(RecordsStatusPutRecordsStatusPutFormRecordSchema, {
      description:
        'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
    }),
  }),
  putRecordsStatusForGuestSpaceResponse200: t.Object({
    records: t.Optional(t.Array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema)),
  }),
  postSearchForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postSearchForGuestSpaceBody: t.Object({
    types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'RECORD',
            'RECORD_COMMENT',
            'SPACE',
            'THREAD',
            'THREAD_COMMENT',
            'PEOPLE_COMMENT',
            'MESSAGE_COMMENT',
            'ATTACHMENT',
          ],
          { default: undefined },
        ),
        {
          description:
            'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
        },
      ),
    ),
    excludeScopes: t.Optional(
      t.Array(SearchPostScopeFormSchema, {
        description:
          'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
      }),
    ),
    creators: t.Optional(
      t.Array(t.String(), {
        description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
      }),
    ),
    includeSynonyms: t.Optional(
      t.Boolean({
        description:
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
      }),
    ),
    query: t.Array(SearchPostQueryFormSchema, {
      description:
        'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
    }),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
      }),
    ),
    scopes: t.Optional(
      t.Array(SearchPostScopeFormSchema, {
        description:
          'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
      }),
    ),
    createdBefore: t.Optional(
      t.Date({
        description:
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      }),
    ),
    sort: t.Optional(
      t.Object(
        {
          by: t.Optional(
            t.UnionEnum(['RELEVANCE', 'CREATED_AT'], {
              description:
                'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
              default: undefined,
            }),
          ),
          order: t.Optional(
            t.UnionEnum(['ASC', 'DESC'], {
              description:
                'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
              default: undefined,
            }),
          ),
        },
        { description: 'The sort conditions.' },
      ),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
      }),
    ),
    createdAfter: t.Optional(
      t.Date({
        description:
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      }),
    ),
  }),
  postSearchForGuestSpaceResponse200: t.Object({
    hits: t.Optional(t.Array(SearchPostHitSchema)),
    nextPageToken: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getSpaceForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSpaceForGuestSpaceQuery: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSpaceForGuestSpaceResponse200: t.Object({
    coverKey: t.Optional(t.String()),
    creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
    isGuest: t.Optional(t.Boolean()),
    modifier: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
    memberCount: t.Optional(t.String()),
    attachedApps: t.Optional(t.Array(SpaceGetAttachedAppSchema)),
    isPrivate: t.Optional(t.Boolean()),
    body: t.Optional(t.Union([t.String(), t.Null()])),
    showAppList: t.Optional(t.Union([t.Boolean(), t.Null()])),
    coverUrl: t.Optional(t.String()),
    coverType: t.Optional(t.UnionEnum(['BLOB', 'PRESET'], { default: undefined })),
    fixedMember: t.Optional(t.Boolean()),
    permissions: t.Optional(
      t.Object({
        createApp: t.Optional(t.UnionEnum(['EVERYONE', 'ADMIN'], { default: undefined })),
      }),
    ),
    name: t.Optional(t.String()),
    useMultiThread: t.Optional(t.Boolean()),
    showMemberList: t.Optional(t.Union([t.Boolean(), t.Null()])),
    showRelatedLinkList: t.Optional(t.Union([t.Boolean(), t.Null()])),
    id: t.Optional(t.String()),
    showAnnouncement: t.Optional(t.Union([t.Boolean(), t.Null()])),
    showThreadList: t.Optional(t.Union([t.Boolean(), t.Null()])),
    defaultThread: t.Optional(t.String()),
  }),
  putSpaceForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putSpaceForGuestSpaceBody: t.Object({
    fixedMember: t.Optional(
      t.Boolean({
        description:
          'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
      }),
    ),
    permissions: t.Optional(
      t.Object(
        {
          createApp: t.Optional(
            t.UnionEnum(['EVERYONE', 'ADMIN'], {
              description:
                'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
              default: undefined,
            }),
          ),
        },
        { description: "An object containing information of the space's permission settings." },
      ),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 128, description: 'The new name of the Space.' }),
    ),
    useMultiThread: t.Optional(
      t.Boolean({
        description:
          'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
      }),
    ),
    showMemberList: t.Optional(
      t.Boolean({
        description:
          'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
      }),
    ),
    showRelatedLinkList: t.Optional(
      t.Boolean({
        description:
          'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
      }),
    ),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
    isPrivate: t.Optional(
      t.Boolean({
        description:
          'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
      }),
    ),
    showAnnouncement: t.Optional(
      t.Boolean({
        description:
          'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
      }),
    ),
    showThreadList: t.Optional(
      t.Boolean({
        description:
          'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
      }),
    ),
    showAppList: t.Optional(
      t.Boolean({
        description:
          'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
      }),
    ),
  }),
  putSpaceForGuestSpaceResponse200: t.Object({}),
  deleteSpaceForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteSpaceForGuestSpaceBody: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
  }),
  deleteSpaceForGuestSpaceResponse200: t.Object({}),
  putSpaceBodyForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putSpaceBodyForGuestSpaceBody: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
    body: t.String({
      description:
        'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
    }),
  }),
  putSpaceBodyForGuestSpaceResponse200: t.Object({}),
  putSpaceGuestsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putSpaceGuestsForGuestSpaceBody: t.Object({
    guests: t.Array(t.String({ format: 'email' })),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putSpaceGuestsForGuestSpaceResponse200: t.Object({}),
  getSpaceMembersForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSpaceMembersForGuestSpaceQuery: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSpaceMembersForGuestSpaceResponse200: t.Object({
    members: t.Optional(
      t.Array(
        t.Union([
          SpaceMembersGetUserBeanSchema,
          SpaceMembersGetOrganizationBeanSchema,
          SpaceMembersGetGroupBeanSchema,
        ]),
      ),
    ),
  }),
  putSpaceMembersForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putSpaceMembersForGuestSpaceBody: t.Object({
    members: t.Optional(
      t.Array(SpaceMembersPutMemberFormSchema, {
        description:
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
      }),
    ),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
  }),
  putSpaceMembersForGuestSpaceResponse200: t.Object({}),
  putSpaceThreadForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putSpaceThreadForGuestSpaceBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
      }),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
    }),
    body: t.Optional(
      t.String({
        description:
          'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
      }),
    ),
  }),
  putSpaceThreadForGuestSpaceResponse200: t.Object({}),
  postSpaceThreadForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postSpaceThreadForGuestSpaceBody: t.Object({
    name: t.String({
      minLength: 1,
      maxLength: 128,
      description: 'The new name of the Thread.\nMust be between 1 - 128 characters.',
    }),
    space: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
  }),
  postSpaceThreadForGuestSpaceResponse200: t.Object({ id: t.Optional(t.String()) }),
  postSpaceThreadCommentForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postSpaceThreadCommentForGuestSpaceBody: t.Object({
    comment: t.Object(
      {
        mentions: t.Optional(
          t.Array(SpaceThreadCommentPostMentionFormSchema, {
            description: 'An array including mentions, that notify other Kintone users.',
          }),
        ),
        files: t.Optional(
          t.Array(SpaceThreadCommentPostFileFormSchema, {
            description:
              'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
          }),
        ),
        text: t.Optional(
          t.String({
            description:
              'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
          }),
        ),
      },
      { description: 'An object including comment details.' },
    ),
    thread: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Thread ID.',
    }),
    space: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
  }),
  postSpaceThreadCommentForGuestSpaceResponse200: t.Object({ id: t.Optional(t.String()) }),
  getSpacesStatisticsForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getSpacesStatisticsForGuestSpaceQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
  }),
  getSpacesStatisticsForGuestSpaceResponse200: t.Object({
    spaces: t.Optional(t.Array(SpacesStatisticsGetSpaceFormSchema)),
  }),
  postTemplateSpaceForGuestSpaceParams: t.Object({
    guestSpaceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  postTemplateSpaceForGuestSpaceBody: t.Object({
    fixedMember: t.Optional(
      t.Boolean({
        description:
          'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
      }),
    ),
    isGuest: t.Optional(
      t.Boolean({
        description:
          'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
      }),
    ),
    members: t.Optional(
      t.Array(TemplateSpacePostMemberFormSchema, {
        description:
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
      }),
    ),
    name: t.String({ minLength: 1, maxLength: 128, description: 'The new name of the Space.' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
    }),
    isPrivate: t.Optional(
      t.Boolean({
        description:
          'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
      }),
    ),
  }),
  postTemplateSpaceForGuestSpaceResponse200: t.Object({ id: t.Optional(t.String()) }),
  postSearchForGuestBody: t.Object({
    types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'RECORD',
            'RECORD_COMMENT',
            'SPACE',
            'THREAD',
            'THREAD_COMMENT',
            'PEOPLE_COMMENT',
            'MESSAGE_COMMENT',
            'ATTACHMENT',
          ],
          { default: undefined },
        ),
        {
          description:
            'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
        },
      ),
    ),
    excludeScopes: t.Optional(
      t.Array(SearchPostScopeFormSchema, {
        description:
          'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
      }),
    ),
    creators: t.Optional(
      t.Array(t.String(), {
        description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
      }),
    ),
    includeSynonyms: t.Optional(
      t.Boolean({
        description:
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
      }),
    ),
    query: t.Array(SearchPostQueryFormSchema, {
      description:
        'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
    }),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
      }),
    ),
    scopes: t.Optional(
      t.Array(SearchPostScopeFormSchema, {
        description:
          'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
      }),
    ),
    createdBefore: t.Optional(
      t.Date({
        description:
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      }),
    ),
    sort: t.Optional(
      t.Object(
        {
          by: t.Optional(
            t.UnionEnum(['RELEVANCE', 'CREATED_AT'], {
              description:
                'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
              default: undefined,
            }),
          ),
          order: t.Optional(
            t.UnionEnum(['ASC', 'DESC'], {
              description:
                'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
              default: undefined,
            }),
          ),
        },
        { description: 'The sort conditions.' },
      ),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
      }),
    ),
    createdAfter: t.Optional(
      t.Date({
        description:
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      }),
    ),
  }),
  postSearchForGuestResponse200: t.Object({
    hits: t.Optional(t.Array(SearchPostHitSchema)),
    nextPageToken: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getAppQuery: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getAppResponse200: t.Object({
    threadId: t.Union([t.String(), t.Null()]),
    spaceId: t.Union([t.String(), t.Null()]),
    createdAt: t.Date(),
    creator: t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) }),
    code: t.String(),
    modifiedAt: t.Date(),
    appId: t.String(),
    modifier: t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) }),
    name: t.String(),
    description: t.String(),
  }),
  getAppAclQuery: t.Object({ app: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getAppAclResponse200: t.Object({
    rights: t.Array(AppAclGetRightSchema),
    revision: t.Optional(t.String()),
  }),
  putAppAclBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    rights: t.Array(AppAclPutRightSchema, {
      description:
        'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putAppAclResponse200: t.Object({ revision: t.Optional(t.String()) }),
  getAppActionsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppActionsResponse200: t.Object({
    actions: t.Record(t.String(), AppActionsGetActionSchema),
    revision: t.Optional(t.String()),
  }),
  getAppAdminNotesQuery: t.Object({ app: t.String() }),
  getAppAdminNotesResponse200: t.Object({
    content: t.String(),
    includeInTemplateAndDuplicates: t.Optional(t.Boolean()),
    revision: t.Optional(t.String()),
  }),
  getAppCustomizeQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppCustomizeResponse200: t.Object({
    desktop: t.Optional(
      t.Object({
        css: t.Optional(
          t.Array(
            t.Union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        ),
        js: t.Optional(
          t.Array(
            t.Union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        ),
      }),
    ),
    scope: t.Optional(t.UnionEnum(['ALL', 'ADMIN', 'NONE'], { default: undefined })),
    mobile: t.Optional(
      t.Object({
        css: t.Optional(
          t.Array(
            t.Union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        ),
        js: t.Optional(
          t.Array(
            t.Union([AppCustomizeGetUrlContentFormSchema, AppCustomizeGetFileContentFormSchema]),
          ),
        ),
      }),
    ),
    revision: t.String(),
  }),
  getAppFormFieldsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppFormFieldsResponse200: t.Object({
    properties: t.Record(
      t.String(),
      t.Union([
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
    revision: t.String(),
  }),
  getAppFormLayoutQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppFormLayoutResponse200: t.Object({
    layout: t.Array(
      t.Union([
        AppFormLayoutGetRowSchema,
        AppFormLayoutGetGroupRowSchema,
        AppFormLayoutGetSubtableRowSchema,
      ]),
    ),
    revision: t.Optional(t.String()),
  }),
  postAppMoveBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    space: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
      }),
    ),
  }),
  postAppMoveResponse200: t.Object({}),
  getAppNotificationsGeneralQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAppNotificationsGeneralResponse200: t.Object({
    notifyToCommenter: t.Optional(t.Boolean()),
    notifications: t.Array(AppNotificationsGeneralGetNotificationSchema),
    revision: t.Optional(t.String()),
  }),
  getAppNotificationsPerRecordQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppNotificationsPerRecordResponse200: t.Object({
    notifications: t.Array(AppNotificationsPerRecordGetNotificationSchema),
    revision: t.Optional(t.String()),
  }),
  getAppNotificationsReminderQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppNotificationsReminderResponse200: t.Object({
    timezone: t.Optional(t.Union([t.String(), t.Null()])),
    notifications: t.Array(AppNotificationsReminderGetNotificationSchema),
    revision: t.Optional(t.String()),
  }),
  getAppPluginsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['JA', 'EN', 'ZH', 'ES'], { default: undefined })),
  }),
  getAppPluginsResponse200: t.Object({
    plugins: t.Optional(t.Array(AppPluginsGetPluginFormSchema)),
    revision: t.Optional(t.String()),
  }),
  getAppReportsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppReportsResponse200: t.Object({
    reports: t.Record(
      t.String(),
      t.Union([AppReportsGetReportSchema, AppReportsGetReportWithChartModeSchema]),
    ),
    revision: t.Optional(t.String()),
  }),
  getAppSettingsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppSettingsResponse200: t.Object({
    enableComments: t.Boolean(),
    titleField: AppSettingsGetTitleFieldSchema,
    icon: t.Union([AppSettingsGetIconPresetFormSchema, AppSettingsGetIconFileFormSchema]),
    description: t.String({ maxLength: 10000 }),
    enableThumbnails: t.Boolean(),
    enableDuplicateRecord: t.Boolean(),
    revision: t.String(),
    enableInlineRecordEditing: t.Boolean(),
    enableBulkDeletion: t.Boolean(),
    name: t.String({ minLength: 1, maxLength: 64 }),
    theme: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    numberPrecision: AppSettingsGetNumberPrecisionSchema,
    firstMonthOfFiscalYear: t.String(),
  }),
  getAppStatusQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppStatusResponse200: t.Object({
    enable: t.Optional(t.Boolean()),
    actions: t.Optional(t.Union([t.Array(AppStatusGetActionFormSchema), t.Null()])),
    states: t.Optional(t.Union([t.Record(t.String(), AppStatusGetStateFormSchema), t.Null()])),
    revision: t.Optional(t.String()),
  }),
  getAppViewsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getAppViewsResponse200: t.Object({
    views: t.Record(
      t.String(),
      t.Union([
        AppViewsGetBuiltinListViewOutputFormSchema,
        AppViewsGetBuiltinCalendarViewOutputFormSchema,
        AppViewsGetListViewOutputFormSchema,
        AppViewsGetCalendarViewOutputFormSchema,
        AppViewsGetCustomViewOutputFormSchema,
      ]),
    ),
    revision: t.Optional(t.String()),
  }),
  getAppsQuery: t.Object({
    codes: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    name: t.Optional(t.String({ maxLength: 64 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ids: t.Optional(t.Array(t.String())),
    spaceIds: t.Optional(t.Array(t.String())),
  }),
  getAppsResponse200: t.Object({ apps: t.Array(AppsGetAppWithSpaceIdFormSchema) }),
  getAppsStatisticsQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
  }),
  getAppsStatisticsResponse200: t.Object({
    apps: t.Optional(t.Array(AppsStatisticsGetAppFormSchema)),
  }),
  postBulkRequestBody: t.Object({
    requests: t.Array(BulkRequestPostRequestFormSchema, {
      description: 'An array of requests. The maximum number of requests is 20.',
    }),
  }),
  postBulkRequestResponse200: t.Object({
    results: t.Array(
      t.Union([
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
  getFieldAclQuery: t.Object({ app: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getFieldAclResponse200: t.Object({
    rights: t.Array(FieldAclGetRightSchema),
    revision: t.Optional(t.String()),
  }),
  putFieldAclBody: t.Object({
    app: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    ),
    rights: t.Array(FieldAclPutRightSchema, {
      description: 'An array listing data of field permissions. List in order of priority.',
    }),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putFieldAclResponse200: t.Object({ revision: t.Optional(t.String()) }),
  downloadFileQuery: t.Object({ fileKey: t.String() }),
  uploadFileBody: t.Form({ file: t.File() }),
  uploadFileResponse200: t.Object({ fileKey: t.String() }),
  getFormQuery: t.Object({ app: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getFormResponse200: t.Object({
    properties: t.Optional(
      t.Array(
        t.Union([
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
    ),
  }),
  postGuestsBody: t.Object({
    guests: t.Array(GuestsPostGuestUserFormSchema, { description: 'A list of Guest user data.' }),
  }),
  postGuestsResponse200: t.Object({}),
  deleteGuestsBody: t.Object({
    guests: t.Array(t.String({ format: 'email' }), {
      description: 'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
    }),
  }),
  deleteGuestsResponse200: t.Object({}),
  putPluginBody: t.Object({
    fileKey: t.String({
      description:
        'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
    }),
    id: t.String({ description: 'The ID of the plug-in to be updated.' }),
  }),
  putPluginResponse200: t.Object({ id: t.Optional(t.String()), version: t.Optional(t.String()) }),
  installPluginBody: t.Object({
    fileKey: t.String({
      description:
        'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
    }),
  }),
  installPluginResponse200: t.Object({
    id: t.Optional(t.String()),
    version: t.Optional(t.String()),
  }),
  uninstallPluginBody: t.Object({ id: t.String({ description: 'The ID of the plug-in.' }) }),
  uninstallPluginResponse200: t.Object({}),
  getPluginAppsQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    id: t.String(),
  }),
  getPluginAppsResponse200: t.Object({ apps: t.Optional(t.Array(PluginAppsGetAppDtoSchema)) }),
  getPluginsQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    ids: t.Optional(t.Array(t.String())),
  }),
  getPluginsResponse200: t.Object({ plugins: t.Optional(t.Array(PluginsGetPluginDtoSchema)) }),
  getPluginsRequiredQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
  }),
  getPluginsRequiredResponse200: t.Object({
    plugins: t.Optional(t.Array(PluginsRequiredGetPluginDtoSchema)),
  }),
  postPreviewAppBody: t.Object({
    name: t.String({ description: 'The App name.\nThe maximum length is 64 characters.' }),
    thread: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
      }),
    ),
    space: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The Space ID of where the App will be created.',
      }),
    ),
  }),
  postPreviewAppResponse200: t.Object({
    app: t.Optional(t.String()),
    revision: t.Optional(t.String()),
  }),
  getPreviewAppAclQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppAclResponse200: t.Object({
    rights: t.Optional(t.Array(PreviewAppAclGetRightSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppAclBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    rights: t.Array(PreviewAppAclPutRightSchema, {
      description:
        'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putPreviewAppAclResponse200: t.Object({ revision: t.String() }),
  getPreviewAppActionsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppActionsResponse200: t.Object({
    actions: t.Optional(t.Record(t.String(), PreviewAppActionsGetActionSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppActionsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    actions: t.Record(t.String(), PreviewAppActionsPutActionSchema, {
      description:
        "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      }),
    ),
  }),
  putPreviewAppActionsResponse200: t.Object({
    actions: t.Optional(t.Record(t.String(), PreviewAppActionsPutActionResultSchema)),
    revision: t.String(),
  }),
  getPreviewAppAdminNotesQuery: t.Object({ app: t.String() }),
  getPreviewAppAdminNotesResponse200: t.Object({
    content: t.Optional(t.String()),
    includeInTemplateAndDuplicates: t.Optional(t.Boolean()),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppAdminNotesBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    content: t.Optional(
      t.String({
        maxLength: 10000,
        description:
          'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      }),
    ),
    includeInTemplateAndDuplicates: t.Optional(
      t.String({
        description:
          'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
      }),
    ),
  }),
  putPreviewAppAdminNotesResponse200: t.Object({ revision: t.String() }),
  getPreviewAppCustomizeQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppCustomizeResponse200: t.Object({
    desktop: t.Optional(
      t.Object({
        css: t.Optional(
          t.Array(
            t.Union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        ),
        js: t.Optional(
          t.Array(
            t.Union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        ),
      }),
    ),
    scope: t.Optional(t.UnionEnum(['ALL', 'ADMIN', 'NONE'], { default: undefined })),
    mobile: t.Optional(
      t.Object({
        css: t.Optional(
          t.Array(
            t.Union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        ),
        js: t.Optional(
          t.Array(
            t.Union([
              PreviewAppCustomizeGetUrlContentFormSchema,
              PreviewAppCustomizeGetFileContentFormSchema,
            ]),
          ),
        ),
      }),
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppCustomizeBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    desktop: t.Optional(
      t.Object(
        {
          css: t.Optional(
            t.Array(
              t.Union([
                PreviewAppCustomizePutUrlContentFormSchema,
                PreviewAppCustomizePutFileContentFormSchema,
              ]),
              { description: 'An array listing data of CSS files for desktop.' },
            ),
          ),
          js: t.Optional(
            t.Array(
              t.Union([
                PreviewAppCustomizePutUrlContentFormSchema,
                PreviewAppCustomizePutFileContentFormSchema,
              ]),
              { description: 'An array listing data of JavaScript files.' },
            ),
          ),
        },
        { description: 'An object containing data of JavaScript and CSS files for the desktop.' },
      ),
    ),
    scope: t.Optional(
      t.UnionEnum(['ALL', 'ADMIN', 'NONE'], {
        description:
          'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
        default: undefined,
      }),
    ),
    mobile: t.Optional(
      t.Object(
        {
          css: t.Optional(
            t.Array(
              t.Union([
                PreviewAppCustomizePutUrlContentFormSchema,
                PreviewAppCustomizePutFileContentFormSchema,
              ]),
              { description: 'An array listing data of CSS files for mobile.' },
            ),
          ),
          js: t.Optional(
            t.Array(
              t.Union([
                PreviewAppCustomizePutUrlContentFormSchema,
                PreviewAppCustomizePutFileContentFormSchema,
              ]),
              { description: 'An array listing data of JavaScript files.' },
            ),
          ),
        },
        { description: 'An object containing data of JavaScript and CSS files for the mobile.' },
      ),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putPreviewAppCustomizeResponse200: t.Object({ revision: t.String() }),
  getPreviewAppDeployQuery: t.Object({ apps: t.Array(t.String()) }),
  getPreviewAppDeployResponse200: t.Object({ apps: t.Array(PreviewAppDeployGetAppFormSchema) }),
  deployAppBody: t.Object({
    revert: t.Optional(
      t.Boolean({
        description:
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
      }),
    ),
    apps: t.Array(PreviewAppDeployPostAppFormSchema, {
      description:
        'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
    }),
  }),
  deployAppResponse200: t.Object({}),
  getPreviewAppFormFieldsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppFormFieldsResponse200: t.Object({
    properties: t.Optional(
      t.Record(
        t.String(),
        t.Union([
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
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppFormFieldsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    properties: t.Record(
      t.String(),
      t.Union(
        [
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
        ],
        {
          description:
            'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.',
        },
      ),
      { description: 'An object with data of the field settings.' },
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putPreviewAppFormFieldsResponse200: t.Object({ revision: t.String() }),
  postPreviewAppFormFieldsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    properties: t.Record(
      t.String(),
      t.Union(
        [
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
        ],
        {
          description:
            'An object with data of the field settings of the field specified in `{fieldcode}`.\nTo update a field code, state the current field code in `{fieldcode}`, and state the new field code in `properties.{fieldcode}.code`.\nFor the characters that can be used for field codes, refer to the following document:\n[Valid characters](https://us.kintone.help/k/en/id/040504#autocalc_fieldcode_20)',
        },
      ),
      { description: 'An object with data of the field settings.' },
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  postPreviewAppFormFieldsResponse200: t.Object({ revision: t.String() }),
  deletePreviewAppFormFieldsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    fields: t.Array(t.String(), {
      description:
        'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  deletePreviewAppFormFieldsResponse200: t.Object({ revision: t.String() }),
  getPreviewAppFormLayoutQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppFormLayoutResponse200: t.Object({
    layout: t.Optional(
      t.Array(
        t.Union([
          PreviewAppFormLayoutGetRowSchema,
          PreviewAppFormLayoutGetGroupRowSchema,
          PreviewAppFormLayoutGetSubtableRowSchema,
        ]),
      ),
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppFormLayoutBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    layout: t.Array(
      t.Union([
        PreviewAppFormLayoutPutRowSchema,
        PreviewAppFormLayoutPutGroupRowSchema,
        PreviewAppFormLayoutPutSubtableRowSchema,
      ]),
      { description: 'A list of field layouts for each row.' },
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putPreviewAppFormLayoutResponse200: t.Object({ revision: t.String() }),
  getPreviewAppNotificationsGeneralQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewAppNotificationsGeneralResponse200: t.Object({
    notifyToCommenter: t.Optional(t.Boolean()),
    notifications: t.Optional(t.Array(PreviewAppNotificationsGeneralGetNotificationSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppNotificationsGeneralBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    notifyToCommenter: t.Optional(
      t.Boolean({
        description:
          'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
      }),
    ),
    notifications: t.Optional(
      t.Array(PreviewAppNotificationsGeneralPutNotificationSchema, {
        description:
          'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      }),
    ),
  }),
  putPreviewAppNotificationsGeneralResponse200: t.Object({ revision: t.String() }),
  getPreviewAppNotificationsPerRecordQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppNotificationsPerRecordResponse200: t.Object({
    notifications: t.Optional(t.Array(PreviewAppNotificationsPerRecordGetNotificationSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppNotificationsPerRecordBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    notifications: t.Array(PreviewAppNotificationsPerRecordPutNotificationSchema, {
      description:
        'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      }),
    ),
  }),
  putPreviewAppNotificationsPerRecordResponse200: t.Object({ revision: t.String() }),
  getPreviewAppNotificationsReminderQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppNotificationsReminderResponse200: t.Object({
    timezone: t.Optional(t.Union([t.String(), t.Null()])),
    notifications: t.Optional(t.Array(PreviewAppNotificationsReminderGetNotificationSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppNotificationsReminderBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    timezone: t.Optional(
      t.String({
        description:
          "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
      }),
    ),
    notifications: t.Optional(
      t.Array(PreviewAppNotificationsReminderPutNotificationSchema, {
        description:
          'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      }),
    ),
  }),
  putPreviewAppNotificationsReminderResponse200: t.Object({ revision: t.String() }),
  getPreviewAppPluginsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['JA', 'EN', 'ZH', 'ES'], { default: undefined })),
  }),
  getPreviewAppPluginsResponse200: t.Object({
    plugins: t.Optional(t.Array(PreviewAppPluginsGetPluginFormSchema)),
    revision: t.Optional(t.String()),
  }),
  postPreviewAppPluginsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    ids: t.Array(t.String(), { description: 'The Plug-in IDs that will be added to the App.' }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
      }),
    ),
  }),
  postPreviewAppPluginsResponse200: t.Object({ revision: t.Optional(t.String()) }),
  getPreviewAppReportsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppReportsResponse200: t.Object({
    reports: t.Optional(
      t.Record(
        t.String(),
        t.Union([PreviewAppReportsGetReportSchema, PreviewAppReportsGetReportWithChartModeSchema]),
      ),
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppReportsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    reports: t.Record(
      t.String(),
      t.Union([PreviewAppReportsPutReportSchema, PreviewAppReportsPutReportWithChartModeSchema], {
        description:
          'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
      }),
      {
        description:
          "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
      },
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
      }),
    ),
  }),
  putPreviewAppReportsResponse200: t.Object({
    reports: t.Optional(t.Record(t.String(), PreviewAppReportsPutReportResultSchema)),
    revision: t.String(),
  }),
  getPreviewAppSettingsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppSettingsResponse200: t.Object({
    enableComments: t.Optional(t.Boolean()),
    titleField: t.Optional(PreviewAppSettingsGetTitleFieldSchema),
    icon: t.Optional(
      t.Union([PreviewAppSettingsGetIconPresetFormSchema, PreviewAppSettingsGetIconFileFormSchema]),
    ),
    description: t.Optional(t.String({ maxLength: 10000 })),
    enableThumbnails: t.Optional(t.Boolean()),
    enableDuplicateRecord: t.Optional(t.Boolean()),
    revision: t.Optional(t.String()),
    enableInlineRecordEditing: t.Optional(t.Boolean()),
    enableBulkDeletion: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
    theme: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    numberPrecision: t.Optional(PreviewAppSettingsGetNumberPrecisionSchema),
    firstMonthOfFiscalYear: t.Optional(t.String()),
  }),
  putPreviewAppSettingsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    enableComments: t.Optional(t.String({ description: 'The **Enable comments** setting.' })),
    titleField: t.Optional(PreviewAppSettingsPutTitleFieldSchema),
    icon: t.Optional(
      t.Union(
        [PreviewAppSettingsPutIconPresetFormSchema, PreviewAppSettingsPutIconFileFormSchema],
        { description: 'An object containing information of the App icon.' },
      ),
    ),
    description: t.Optional(
      t.String({
        maxLength: 10000,
        description:
          'The App description. The maximum character limit is 10,000. HTML tags can be used.',
      }),
    ),
    enableThumbnails: t.Optional(t.String({ description: 'The **Show thumbnails** setting.' })),
    enableDuplicateRecord: t.Optional(
      t.String({ description: 'The **Enable the feature to "duplicate record"** setting.' }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
    enableInlineRecordEditing: t.Optional(
      t.String({ description: 'The **Enable inline record editing** setting.' }),
    ),
    enableBulkDeletion: t.Optional(
      t.String({ description: 'The **Enable bulk deletion of records** setting.' }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'The App name. The maximum character limit is 64.',
      }),
    ),
    theme: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
          default: undefined,
        },
      ),
    ),
    numberPrecision: t.Optional(PreviewAppSettingsPutNumberPrecisionSchema),
    firstMonthOfFiscalYear: t.Optional(
      t.String({
        description:
          'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
      }),
    ),
  }),
  putPreviewAppSettingsResponse200: t.Object({ revision: t.String() }),
  getPreviewAppStatusQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppStatusResponse200: t.Object({
    enable: t.Optional(t.Boolean()),
    actions: t.Optional(t.Union([t.Array(PreviewAppStatusGetActionFormSchema), t.Null()])),
    states: t.Optional(
      t.Union([t.Record(t.String(), PreviewAppStatusGetStateFormSchema), t.Null()]),
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppStatusBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    enable: t.Optional(
      t.Boolean({
        description:
          'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
      }),
    ),
    actions: t.Optional(
      t.Array(PreviewAppStatusPutActionFormSchema, {
        description: 'An array containing data of the Actions.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
      }),
    ),
    states: t.Optional(
      t.Record(t.String(), PreviewAppStatusPutStateFormSchema, {
        description:
          'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
      }),
    ),
  }),
  putPreviewAppStatusResponse200: t.Object({ revision: t.Optional(t.String()) }),
  getPreviewAppViewsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewAppViewsResponse200: t.Object({
    views: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          PreviewAppViewsGetBuiltinListViewOutputFormSchema,
          PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
          PreviewAppViewsGetListViewOutputFormSchema,
          PreviewAppViewsGetCalendarViewOutputFormSchema,
          PreviewAppViewsGetCustomViewOutputFormSchema,
        ]),
      ),
    ),
    revision: t.Optional(t.String()),
  }),
  putPreviewAppViewsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    views: t.Record(
      t.String(),
      t.Union(
        [
          PreviewAppViewsPutListViewFormSchema,
          PreviewAppViewsPutCalendarViewFormSchema,
          PreviewAppViewsPutCustomViewFormSchema,
        ],
        {
          description:
            'The setting of each Views.\n- Add a View:\nSpecify the name of the View to be add as `views.{viewname}`.\n- Update a View:\nSpecify the name of the View before update as `views.{viewname}`\n- Delete a View:\nDo not specify the View name to be deleted.\nWhen Process Management is enabled, specify **Assigned to me**.',
        },
      ),
      {
        description:
          'An object of data of Views.\nWhen adding or updating views, specify the existing views.\nIf not specified, those views will be deleted.',
      },
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putPreviewAppViewsResponse200: t.Object({
    views: t.Optional(t.Record(t.String(), PreviewAppViewsPutResultSchema)),
    revision: t.String(),
  }),
  getPreviewFieldAclQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPreviewFieldAclResponse200: t.Object({
    rights: t.Optional(t.Array(PreviewFieldAclGetRightSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewFieldAclBody: t.Object({
    app: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    ),
    rights: t.Array(PreviewFieldAclPutRightSchema, {
      description: 'An array listing data of field permissions. List in order of priority.',
    }),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
      }),
    ),
  }),
  putPreviewFieldAclResponse200: t.Object({ revision: t.String() }),
  getPreviewFormQuery: t.Object({ app: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getPreviewFormResponse200: t.Object({
    properties: t.Optional(
      t.Array(
        t.Union([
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
    ),
  }),
  getPreviewRecordAclQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getPreviewRecordAclResponse200: t.Object({
    rights: t.Optional(t.Array(PreviewRecordAclGetRightSchema)),
    revision: t.Optional(t.String()),
  }),
  putPreviewRecordAclBody: t.Object({
    app: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    ),
    rights: t.Array(PreviewRecordAclPutRightFormSchema, {
      description: 'An array listing data of record permissions. List in order of priority.',
    }),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putPreviewRecordAclResponse200: t.Object({ revision: t.String() }),
  getRecordQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getRecordResponse200: t.Object({ record: t.Record(t.String(), RecordObjectSchema) }),
  putRecordBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    updateKey: t.Optional(RecordPutUpdateKeySchema),
    record: t.Optional(
      t.Record(t.String(), RecordWritableObjectSchema, {
        description:
          'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
      }),
    ),
  }),
  putRecordResponse200: t.Object({ revision: t.String() }),
  postRecordBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    record: t.Record(t.String(), RecordWritableObjectSchema, {
      description:
        "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
    }),
  }),
  postRecordResponse200: t.Object({ id: t.String(), revision: t.String() }),
  getRecordAclQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    lang: t.Optional(t.UnionEnum(['default', 'user', 'ja', 'en', 'zh'], { default: undefined })),
  }),
  getRecordAclResponse200: t.Object({
    rights: t.Array(RecordAclGetRightSchema),
    revision: t.Optional(t.String()),
  }),
  putRecordAclBody: t.Object({
    app: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    ),
    rights: t.Array(RecordAclPutRightFormSchema, {
      description: 'An array listing data of record permissions. List in order of priority.',
    }),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putRecordAclResponse200: t.Object({ revision: t.Optional(t.String()) }),
  putRecordAssigneesBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    assignees: t.Array(t.String(), {
      description:
        'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
    }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Record ID.' }),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putRecordAssigneesResponse200: t.Object({ revision: t.Optional(t.String()) }),
  postRecordAsyncTokenBody: t.Object({ app: t.String() }),
  postRecordAsyncTokenResponse200: t.Object({
    expiresIn: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    token: t.Optional(t.String()),
  }),
  postRecordCommentBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    record: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Record ID.',
    }),
    comment: t.Object(
      {
        mentions: t.Optional(
          t.Array(RecordCommentPostMentionFormSchema, {
            description: 'An array including information to mention other users.',
          }),
        ),
        text: t.String({
          minLength: 1,
          maxLength: 65535,
          description: 'The comment text.\nThe maximum length is 65,535 characters.',
        }),
      },
      { description: 'An object including comment details.' },
    ),
  }),
  postRecordCommentResponse200: t.Object({ id: t.String() }),
  deleteRecordCommentBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    record: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Record ID.',
    }),
    comment: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Comment ID.',
    }),
  }),
  deleteRecordCommentResponse200: t.Object({}),
  getRecordCommentsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    record: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
  }),
  getRecordCommentsResponse200: t.Object({
    newer: t.Boolean(),
    comments: t.Array(RecordCommentsGetCommentOutputFormSchema),
    older: t.Boolean(),
  }),
  putRecordStatusBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    action: t.String({
      description:
        'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
    }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The record ID.' }),
    assignee: t.Optional(
      t.String({
        description:
          'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
    ),
  }),
  putRecordStatusResponse200: t.Object({ revision: t.Optional(t.String()) }),
  getRecordsQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    query: t.Optional(t.String()),
    fields: t.Optional(t.Array(t.String())),
    totalCount: t.Optional(t.String()),
  }),
  getRecordsResponse200: t.Object({
    records: t.Array(t.Record(t.String(), RecordObjectSchema)),
    totalCount: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  putRecordsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    records: t.Array(RecordsPutRecordFormSchema, {
      description:
        'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
    }),
    upsert: t.Optional(
      t.Boolean({
        description: 'A mode where adding and updating records can be processed at the same time.',
      }),
    ),
  }),
  putRecordsResponse200: t.Object({
    records: t.Union([
      t.Array(RecordsPutRecordBeanSchema),
      t.Array(RecordsPutUpsertRecordBeanSchema),
    ]),
  }),
  postRecordsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    records: t.Array(t.Record(t.String(), RecordWritableObjectSchema), {
      description:
        'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
    }),
  }),
  postRecordsResponse200: t.Object({ ids: t.Array(t.String()), revisions: t.Array(t.String()) }),
  deleteRecordsBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The app ID.' }),
    ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
    }),
    revisions: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
      }),
    ),
  }),
  deleteRecordsResponse200: t.Object({}),
  getRecordsAclEvaluateQuery: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ids: t.Array(t.String()),
  }),
  getRecordsAclEvaluateResponse200: t.Object({
    rights: t.Optional(t.Array(RecordsAclEvaluateGetRightSchema)),
  }),
  getRecordsCursorQuery: t.Object({ id: t.String() }),
  getRecordsCursorResponse200: t.Object({
    next: t.Boolean(),
    records: t.Array(t.Record(t.String(), RecordObjectSchema)),
  }),
  postRecordsCursorBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
      }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        description:
          'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
      }),
    ),
  }),
  postRecordsCursorResponse200: t.Object({ id: t.String(), totalCount: t.String() }),
  deleteRecordsCursorBody: t.Object({ id: t.String({ description: 'The cursor ID.' }) }),
  deleteRecordsCursorResponse200: t.Object({}),
  putRecordsStatusBody: t.Object({
    app: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The App ID.' }),
    records: t.Array(RecordsStatusPutRecordsStatusPutFormRecordSchema, {
      description:
        'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
    }),
  }),
  putRecordsStatusResponse200: t.Object({
    records: t.Optional(t.Array(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema)),
  }),
  postSearchBody: t.Object({
    types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'RECORD',
            'RECORD_COMMENT',
            'SPACE',
            'THREAD',
            'THREAD_COMMENT',
            'PEOPLE_COMMENT',
            'MESSAGE_COMMENT',
            'ATTACHMENT',
          ],
          { default: undefined },
        ),
        {
          description:
            'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
        },
      ),
    ),
    excludeScopes: t.Optional(
      t.Array(SearchPostScopeFormSchema, {
        description:
          'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
      }),
    ),
    creators: t.Optional(
      t.Array(t.String(), {
        description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
      }),
    ),
    includeSynonyms: t.Optional(
      t.Boolean({
        description:
          'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
      }),
    ),
    query: t.Array(SearchPostQueryFormSchema, {
      description:
        'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
    }),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
      }),
    ),
    scopes: t.Optional(
      t.Array(SearchPostScopeFormSchema, {
        description:
          'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
      }),
    ),
    createdBefore: t.Optional(
      t.Date({
        description:
          'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      }),
    ),
    sort: t.Optional(
      t.Object(
        {
          by: t.Optional(
            t.UnionEnum(['RELEVANCE', 'CREATED_AT'], {
              description:
                'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
              default: undefined,
            }),
          ),
          order: t.Optional(
            t.UnionEnum(['ASC', 'DESC'], {
              description:
                'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
              default: undefined,
            }),
          ),
        },
        { description: 'The sort conditions.' },
      ),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
      }),
    ),
    createdAfter: t.Optional(
      t.Date({
        description:
          'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
      }),
    ),
  }),
  postSearchResponse200: t.Object({
    hits: t.Optional(t.Array(SearchPostHitSchema)),
    nextPageToken: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getSpaceQuery: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getSpaceResponse200: t.Object({
    coverKey: t.Optional(t.String()),
    creator: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
    isGuest: t.Optional(t.Boolean()),
    modifier: t.Optional(t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) })),
    memberCount: t.Optional(t.String()),
    attachedApps: t.Optional(t.Array(SpaceGetAttachedAppSchema)),
    isPrivate: t.Optional(t.Boolean()),
    body: t.Optional(t.Union([t.String(), t.Null()])),
    showAppList: t.Optional(t.Union([t.Boolean(), t.Null()])),
    coverUrl: t.Optional(t.String()),
    coverType: t.Optional(t.UnionEnum(['BLOB', 'PRESET'], { default: undefined })),
    fixedMember: t.Optional(t.Boolean()),
    permissions: t.Optional(
      t.Object({
        createApp: t.Optional(t.UnionEnum(['EVERYONE', 'ADMIN'], { default: undefined })),
      }),
    ),
    name: t.Optional(t.String()),
    useMultiThread: t.Optional(t.Boolean()),
    showMemberList: t.Optional(t.Union([t.Boolean(), t.Null()])),
    showRelatedLinkList: t.Optional(t.Union([t.Boolean(), t.Null()])),
    id: t.Optional(t.String()),
    showAnnouncement: t.Optional(t.Union([t.Boolean(), t.Null()])),
    showThreadList: t.Optional(t.Union([t.Boolean(), t.Null()])),
    defaultThread: t.Optional(t.String()),
  }),
  putSpaceBody: t.Object({
    fixedMember: t.Optional(
      t.Boolean({
        description:
          'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
      }),
    ),
    permissions: t.Optional(
      t.Object(
        {
          createApp: t.Optional(
            t.UnionEnum(['EVERYONE', 'ADMIN'], {
              description:
                'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
              default: undefined,
            }),
          ),
        },
        { description: "An object containing information of the space's permission settings." },
      ),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 128, description: 'The new name of the Space.' }),
    ),
    useMultiThread: t.Optional(
      t.Boolean({
        description:
          'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
      }),
    ),
    showMemberList: t.Optional(
      t.Boolean({
        description:
          'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
      }),
    ),
    showRelatedLinkList: t.Optional(
      t.Boolean({
        description:
          'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
      }),
    ),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
    isPrivate: t.Optional(
      t.Boolean({
        description:
          'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
      }),
    ),
    showAnnouncement: t.Optional(
      t.Boolean({
        description:
          'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
      }),
    ),
    showThreadList: t.Optional(
      t.Boolean({
        description:
          'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
      }),
    ),
    showAppList: t.Optional(
      t.Boolean({
        description:
          'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
      }),
    ),
  }),
  putSpaceResponse200: t.Object({}),
  deleteSpaceBody: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
  }),
  deleteSpaceResponse200: t.Object({}),
  putSpaceBodyBody: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
    body: t.String({
      description:
        'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
    }),
  }),
  putSpaceBodyResponse200: t.Object({}),
  getSpaceMembersQuery: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getSpaceMembersResponse200: t.Object({
    members: t.Optional(
      t.Array(
        t.Union([
          SpaceMembersGetUserBeanSchema,
          SpaceMembersGetOrganizationBeanSchema,
          SpaceMembersGetGroupBeanSchema,
        ]),
      ),
    ),
  }),
  putSpaceMembersBody: t.Object({
    members: t.Optional(
      t.Array(SpaceMembersPutMemberFormSchema, {
        description:
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
      }),
    ),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
  }),
  putSpaceMembersResponse200: t.Object({}),
  putSpaceThreadBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 128,
        description:
          'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
      }),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
    }),
    body: t.Optional(
      t.String({
        description:
          'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
      }),
    ),
  }),
  putSpaceThreadResponse200: t.Object({}),
  postSpaceThreadBody: t.Object({
    name: t.String({
      minLength: 1,
      maxLength: 128,
      description: 'The new name of the Thread.\nMust be between 1 - 128 characters.',
    }),
    space: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
  }),
  postSpaceThreadResponse200: t.Object({ id: t.Optional(t.String()) }),
  postSpaceThreadCommentBody: t.Object({
    comment: t.Object(
      {
        mentions: t.Optional(
          t.Array(SpaceThreadCommentPostMentionFormSchema, {
            description: 'An array including mentions, that notify other Kintone users.',
          }),
        ),
        files: t.Optional(
          t.Array(SpaceThreadCommentPostFileFormSchema, {
            description:
              'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
          }),
        ),
        text: t.Optional(
          t.String({
            description:
              'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
          }),
        ),
      },
      { description: 'An object including comment details.' },
    ),
    thread: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Thread ID.',
    }),
    space: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The Space ID.' }),
  }),
  postSpaceThreadCommentResponse200: t.Object({ id: t.Optional(t.String()) }),
  getSpacesStatisticsQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(t.String()),
  }),
  getSpacesStatisticsResponse200: t.Object({
    spaces: t.Optional(t.Array(SpacesStatisticsGetSpaceFormSchema)),
  }),
  postTemplateSpaceBody: t.Object({
    fixedMember: t.Optional(
      t.Boolean({
        description:
          'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
      }),
    ),
    isGuest: t.Optional(
      t.Boolean({
        description:
          'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
      }),
    ),
    members: t.Optional(
      t.Array(TemplateSpacePostMemberFormSchema, {
        description:
          'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
      }),
    ),
    name: t.String({ minLength: 1, maxLength: 128, description: 'The new name of the Space.' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
    }),
    isPrivate: t.Optional(
      t.Boolean({
        description:
          'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
      }),
    ),
  }),
  postTemplateSpaceResponse200: t.Object({ id: t.Optional(t.String()) }),
} as const

export type KModel = { [k in keyof typeof KModel]: UnwrapSchema<(typeof KModel)[k]> }
