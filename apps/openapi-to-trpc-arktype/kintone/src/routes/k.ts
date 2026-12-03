import { initTRPC, TRPCError } from '@trpc/server'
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
  PreviewAppActionsPutActionResultSchema,
  PreviewAppActionsPutActionSchema,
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
  PreviewAppReportsPutReportResultSchema,
  PreviewAppReportsPutReportSchema,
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
} from '../components'

const t = initTRPC.create()

export const kRouter = t.router({
  getKGuestGuestSpaceIdV1AppJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ rights: type(AppAclGetRightSchema).array(), 'revision?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1AppAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppActionsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({ actions: type({ '[string]': AppActionsGetActionSchema }), 'revision?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppAdminNotesJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: 'string',
      }),
    )
    .output(
      type({
        content: 'string',
        'includeInTemplateAndDuplicates?': 'boolean',
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppCustomizeJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'desktop?': type({
          'css?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
          'js?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
        }),
        'scope?': "'ALL' | 'ADMIN' | 'NONE'",
        'mobile?': type({
          'css?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
          'js?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
        }),
        revision: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppFormFieldsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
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
                                                          ).or(AppFormFieldsGetDateFieldFormSchema),
                                                        ).or(
                                                          AppFormFieldsGetDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(AppFormFieldsGetDecimalFieldFormSchema),
                                                    ).or(AppFormFieldsGetEditorFieldFormSchema),
                                                  ).or(AppFormFieldsGetFileFieldFormSchema),
                                                ).or(AppFormFieldsGetGroupFieldFormSchema),
                                              ).or(AppFormFieldsGetGroupSelectFieldFormSchema),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppFormLayoutJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        layout: type(
          type(type(AppFormLayoutGetRowSchema).or(AppFormLayoutGetGroupRowSchema)).or(
            AppFormLayoutGetSubtableRowSchema,
          ),
        ).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1AppMoveJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppNotificationsGeneralJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'notifyToCommenter?': 'boolean',
        notifications: type(AppNotificationsGeneralGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppNotificationsPerRecordJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        notifications: type(AppNotificationsPerRecordGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppNotificationsReminderJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'timezone?': 'string | null',
        notifications: type(AppNotificationsReminderGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppPluginsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'JA' | 'EN' | 'ZH' | 'ES'",
      }),
    )
    .output(
      type({ 'plugins?': type(AppPluginsGetPluginFormSchema).array(), 'revision?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppReportsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        reports: type({
          '[string]': type(AppReportsGetReportSchema).or(AppReportsGetReportWithChartModeSchema),
        }),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppSettingsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        enableComments: 'boolean',
        titleField: AppSettingsGetTitleFieldSchema,
        icon: type(AppSettingsGetIconPresetFormSchema).or(AppSettingsGetIconFileFormSchema),
        description: type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
        enableThumbnails: 'boolean',
        enableDuplicateRecord: 'boolean',
        revision: 'string',
        enableInlineRecordEditing: 'boolean',
        enableBulkDeletion: 'boolean',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        theme:
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        numberPrecision: AppSettingsGetNumberPrecisionSchema,
        firstMonthOfFiscalYear: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppStatusJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'enable?': 'boolean',
        'actions?': type(type(AppStatusGetActionFormSchema).array()).or('null'),
        'states?': type(type({ '[string]': AppStatusGetStateFormSchema })).or('null'),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppViewsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'codes?': 'string[]',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ids?': 'string[]',
        'spaceIds?': 'string[]',
      }),
    )
    .output(type({ apps: type(AppsGetAppWithSpaceIdFormSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1AppsStatisticsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'string',
        'limit?': 'string',
      }),
    )
    .output(type({ 'apps?': type(AppsStatisticsGetAppFormSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1BulkRequestJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        requests: type(BulkRequestPostRequestFormSchema)
          .array()
          .describe('An array of requests. The maximum number of requests is 20.'),
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1FieldAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ rights: type(FieldAclGetRightSchema).array(), 'revision?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1FieldAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1FileJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fileKey: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1FileJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ fileKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1FormJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1GuestsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        guests: type(GuestsPostGuestUserFormSchema).array().describe('A list of Guest user data.'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1GuestsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        guests: type('string.email[]').describe(
          'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PluginJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
        id: type('string').describe('The ID of the plug-in to be updated.'),
      }),
    )
    .output(type({ 'id?': 'string', 'version?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PluginJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
      }),
    )
    .output(type({ 'id?': 'string', 'version?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1PluginJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string').describe('The ID of the plug-in.'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PluginAppsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'string',
        'limit?': 'string',
        id: 'string',
      }),
    )
    .output(type({ 'apps?': type(PluginAppsGetAppDtoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PluginsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'string',
        'limit?': 'string',
        'ids?': 'string[]',
      }),
    )
    .output(type({ 'plugins?': type(PluginsGetPluginDtoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PluginsRequiredJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'string',
        'limit?': 'string',
      }),
    )
    .output(type({ 'plugins?': type(PluginsRequiredGetPluginDtoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'app?': 'string', 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ 'rights?': type(PreviewAppAclGetRightSchema).array(), 'revision?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppActionsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'actions?': type({ '[string]': PreviewAppActionsGetActionSchema }),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppActionsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(
      type({
        'actions?': type({ '[string]': PreviewAppActionsPutActionResultSchema }),
        revision: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppAdminNotesJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: 'string',
      }),
    )
    .output(
      type({
        'content?': 'string',
        'includeInTemplateAndDuplicates?': 'boolean',
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppAdminNotesJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppCustomizeJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppCustomizeJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppDeployJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        apps: 'string[]',
      }),
    )
    .output(type({ apps: type(PreviewAppDeployGetAppFormSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppDeployJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'revert?': type('boolean').describe(
          'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
        ),
        apps: type(PreviewAppDeployPostAppFormSchema)
          .array()
          .describe(
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
          ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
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
                                                  ).or(PreviewAppFormFieldsGetFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsGetGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsGetLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsGetLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsGetModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsGetModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsGetMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsGetMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppFormLayoutJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'layout?': type(
          type(type(PreviewAppFormLayoutGetRowSchema).or(PreviewAppFormLayoutGetGroupRowSchema)).or(
            PreviewAppFormLayoutGetSubtableRowSchema,
          ),
        ).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppFormLayoutJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'notifyToCommenter?': 'boolean',
        'notifications?': type(PreviewAppNotificationsGeneralGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'notifications?': type(PreviewAppNotificationsPerRecordGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'timezone?': 'string | null',
        'notifications?': type(PreviewAppNotificationsReminderGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppPluginsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'JA' | 'EN' | 'ZH' | 'ES'",
      }),
    )
    .output(
      type({
        'plugins?': type(PreviewAppPluginsGetPluginFormSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1PreviewAppPluginsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppReportsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'reports?': type({
          '[string]': type(PreviewAppReportsGetReportSchema).or(
            PreviewAppReportsGetReportWithChartModeSchema,
          ),
        }),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppReportsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(
      type({
        'reports?': type({ '[string]': PreviewAppReportsPutReportResultSchema }),
        revision: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppSettingsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'enableComments?': 'boolean',
        'titleField?': PreviewAppSettingsGetTitleFieldSchema,
        'icon?': type(PreviewAppSettingsGetIconPresetFormSchema).or(
          PreviewAppSettingsGetIconFileFormSchema,
        ),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
        'enableThumbnails?': 'boolean',
        'enableDuplicateRecord?': 'boolean',
        'revision?': 'string',
        'enableInlineRecordEditing?': 'boolean',
        'enableBulkDeletion?': 'boolean',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'theme?':
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        'numberPrecision?': PreviewAppSettingsGetNumberPrecisionSchema,
        'firstMonthOfFiscalYear?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppSettingsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppStatusJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'enable?': 'boolean',
        'actions?': type(type(PreviewAppStatusGetActionFormSchema).array()).or('null'),
        'states?': type(type({ '[string]': PreviewAppStatusGetStateFormSchema })).or('null'),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppStatusJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewAppViewsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewAppViewsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(
      type({ 'views?': type({ '[string]': PreviewAppViewsPutResultSchema }), revision: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewFieldAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ 'rights?': type(PreviewFieldAclGetRightSchema).array(), 'revision?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewFieldAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewFormJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
                                                  type(PreviewFormGetLayoutPropertiesSchema).or(
                                                    PreviewFormGetLabelPropertiesSchema,
                                                  ),
                                                ).or(PreviewFormGetBultinPropertiesSchema),
                                              ).or(PreviewFormGetCalcSimplePropertiesSchema),
                                            ).or(PreviewFormGetDateSimplePropertiesSchema),
                                          ).or(PreviewFormGetDatetimeSimplePropertiesSchema),
                                        ).or(PreviewFormGetDecimalSimplePropertiesSchema),
                                      ).or(PreviewFormGetEditorSimplePropertiesSchema),
                                    ).or(PreviewFormGetFileSimplePropertiesSchema),
                                  ).or(PreviewFormGetLinkSimplePropertiesSchema),
                                ).or(PreviewFormGetMultipleLineTextSimplePropertiesSchema),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1PreviewRecordAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({ 'rights?': type(PreviewRecordAclGetRightSchema).array(), 'revision?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1PreviewRecordAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ record: type({ '[string]': RecordObjectSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ id: 'string', revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(type({ rights: type(RecordAclGetRightSchema).array(), 'revision?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordAclJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordAssigneesJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordCommentJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1RecordCommentJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordCommentsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        record: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(
      type({
        newer: 'boolean',
        comments: type(RecordCommentsGetCommentOutputFormSchema).array(),
        older: 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordStatusJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'query?': 'string',
        'fields?': 'string[]',
        'totalCount?': 'string',
      }),
    )
    .output(
      type({
        records: type(type({ '[string]': RecordObjectSchema })).array(),
        'totalCount?': 'string | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(
      type({
        records: type(type(RecordsPutRecordBeanSchema).array()).or(
          type(RecordsPutUpsertRecordBeanSchema).array(),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ ids: 'string[]', revisions: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1RecordsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordsAclEvaluateJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: 'string[]',
      }),
    )
    .output(type({ 'rights?': type(RecordsAclEvaluateGetRightSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1RecordsCursorJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: 'string',
      }),
    )
    .output(
      type({ next: 'boolean', records: type(type({ '[string]': RecordObjectSchema })).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1RecordsCursorJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ id: 'string', totalCount: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1RecordsCursorJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string').describe('The cursor ID.'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1RecordsStatusJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(
      type({ 'records?': type(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1SearchJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'hits?': type(SearchPostHitSchema).array(), 'nextPageToken?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1SpaceJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKGuestGuestSpaceIdV1SpaceJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceBodyJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
        body: type('string').describe(
          'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceGuestsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1SpaceMembersJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'members?': type(
          type(type(SpaceMembersGetUserBeanSchema).or(SpaceMembersGetOrganizationBeanSchema)).or(
            SpaceMembersGetGroupBeanSchema,
          ),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceMembersJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKGuestGuestSpaceIdV1SpaceThreadJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1SpaceThreadJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1SpaceThreadCommentJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKGuestGuestSpaceIdV1SpacesStatisticsJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': 'string',
        'limit?': 'string',
      }),
    )
    .output(type({ 'spaces?': type(SpacesStatisticsGetSpaceFormSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestGuestSpaceIdV1TemplateSpaceJson: t.procedure
    .input(
      type({
        guestSpaceId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(type({ 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKGuestV1SearchJson: t.procedure
    .input(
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
    )
    .output(type({ 'hits?': type(SearchPostHitSchema).array(), 'nextPageToken?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppJson: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppAclJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ rights: type(AppAclGetRightSchema).array(), 'revision?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1AppAclJson: t.procedure
    .input(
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppActionsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({ actions: type({ '[string]': AppActionsGetActionSchema }), 'revision?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppAdminNotesJson: t.procedure
    .input(type({ app: 'string' }))
    .output(
      type({
        content: 'string',
        'includeInTemplateAndDuplicates?': 'boolean',
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppCustomizeJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'desktop?': type({
          'css?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
          'js?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
        }),
        'scope?': "'ALL' | 'ADMIN' | 'NONE'",
        'mobile?': type({
          'css?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
          'js?': type(
            type(AppCustomizeGetUrlContentFormSchema).or(AppCustomizeGetFileContentFormSchema),
          ).array(),
        }),
        revision: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppFormFieldsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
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
                                                          ).or(AppFormFieldsGetDateFieldFormSchema),
                                                        ).or(
                                                          AppFormFieldsGetDatetimeFieldFormSchema,
                                                        ),
                                                      ).or(AppFormFieldsGetDecimalFieldFormSchema),
                                                    ).or(AppFormFieldsGetEditorFieldFormSchema),
                                                  ).or(AppFormFieldsGetFileFieldFormSchema),
                                                ).or(AppFormFieldsGetGroupFieldFormSchema),
                                              ).or(AppFormFieldsGetGroupSelectFieldFormSchema),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppFormLayoutJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        layout: type(
          type(type(AppFormLayoutGetRowSchema).or(AppFormLayoutGetGroupRowSchema)).or(
            AppFormLayoutGetSubtableRowSchema,
          ),
        ).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1AppMoveJson: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppNotificationsGeneralJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'notifyToCommenter?': 'boolean',
        notifications: type(AppNotificationsGeneralGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppNotificationsPerRecordJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        notifications: type(AppNotificationsPerRecordGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppNotificationsReminderJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'timezone?': 'string | null',
        notifications: type(AppNotificationsReminderGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppPluginsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'JA' | 'EN' | 'ZH' | 'ES'",
      }),
    )
    .output(
      type({ 'plugins?': type(AppPluginsGetPluginFormSchema).array(), 'revision?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppReportsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        reports: type({
          '[string]': type(AppReportsGetReportSchema).or(AppReportsGetReportWithChartModeSchema),
        }),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppSettingsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        enableComments: 'boolean',
        titleField: AppSettingsGetTitleFieldSchema,
        icon: type(AppSettingsGetIconPresetFormSchema).or(AppSettingsGetIconFileFormSchema),
        description: type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
        enableThumbnails: 'boolean',
        enableDuplicateRecord: 'boolean',
        revision: 'string',
        enableInlineRecordEditing: 'boolean',
        enableBulkDeletion: 'boolean',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        theme:
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        numberPrecision: AppSettingsGetNumberPrecisionSchema,
        firstMonthOfFiscalYear: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppStatusJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'enable?': 'boolean',
        'actions?': type(type(AppStatusGetActionFormSchema).array()).or('null'),
        'states?': type(type({ '[string]': AppStatusGetStateFormSchema })).or('null'),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppViewsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppsJson: t.procedure
    .input(
      type({
        'codes?': 'string[]',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ids?': 'string[]',
        'spaceIds?': 'string[]',
      }),
    )
    .output(type({ apps: type(AppsGetAppWithSpaceIdFormSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1AppsStatisticsJson: t.procedure
    .input(type({ 'offset?': 'string', 'limit?': 'string' }))
    .output(type({ 'apps?': type(AppsStatisticsGetAppFormSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1BulkRequestJson: t.procedure
    .input(
      type({
        requests: type(BulkRequestPostRequestFormSchema)
          .array()
          .describe('An array of requests. The maximum number of requests is 20.'),
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1FieldAclJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ rights: type(FieldAclGetRightSchema).array(), 'revision?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1FieldAclJson: t.procedure
    .input(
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1FileJson: t.procedure.input(type({ fileKey: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postKV1FileJson: t.procedure.output(type({ fileKey: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKV1FormJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1GuestsJson: t.procedure
    .input(
      type({
        guests: type(GuestsPostGuestUserFormSchema).array().describe('A list of Guest user data.'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1GuestsJson: t.procedure
    .input(
      type({
        guests: type('string.email[]').describe(
          'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PluginJson: t.procedure
    .input(
      type({
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
        id: type('string').describe('The ID of the plug-in to be updated.'),
      }),
    )
    .output(type({ 'id?': 'string', 'version?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PluginJson: t.procedure
    .input(
      type({
        fileKey: type('string').describe(
          'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        ),
      }),
    )
    .output(type({ 'id?': 'string', 'version?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1PluginJson: t.procedure
    .input(type({ id: type('string').describe('The ID of the plug-in.') }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PluginAppsJson: t.procedure
    .input(type({ 'offset?': 'string', 'limit?': 'string', id: 'string' }))
    .output(type({ 'apps?': type(PluginAppsGetAppDtoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PluginsJson: t.procedure
    .input(type({ 'offset?': 'string', 'limit?': 'string', 'ids?': 'string[]' }))
    .output(type({ 'plugins?': type(PluginsGetPluginDtoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PluginsRequiredJson: t.procedure
    .input(type({ 'offset?': 'string', 'limit?': 'string' }))
    .output(type({ 'plugins?': type(PluginsRequiredGetPluginDtoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppJson: t.procedure
    .input(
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
    )
    .output(type({ 'app?': 'string', 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppAclJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ 'rights?': type(PreviewAppAclGetRightSchema).array(), 'revision?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppAclJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppActionsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'actions?': type({ '[string]': PreviewAppActionsGetActionSchema }),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppActionsJson: t.procedure
    .input(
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
    )
    .output(
      type({
        'actions?': type({ '[string]': PreviewAppActionsPutActionResultSchema }),
        revision: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppAdminNotesJson: t.procedure
    .input(type({ app: 'string' }))
    .output(
      type({
        'content?': 'string',
        'includeInTemplateAndDuplicates?': 'boolean',
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppAdminNotesJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppCustomizeJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppCustomizeJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppDeployJson: t.procedure
    .input(type({ apps: 'string[]' }))
    .output(type({ apps: type(PreviewAppDeployGetAppFormSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppDeployJson: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppFormFieldsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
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
                                                  ).or(PreviewAppFormFieldsGetFileFieldFormSchema),
                                                ).or(PreviewAppFormFieldsGetGroupFieldFormSchema),
                                              ).or(
                                                PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
                                              ),
                                            ).or(PreviewAppFormFieldsGetLinkFieldFormSchema),
                                          ).or(PreviewAppFormFieldsGetLookupFieldFormSchema),
                                        ).or(PreviewAppFormFieldsGetModifiedAtFieldFormSchema),
                                      ).or(PreviewAppFormFieldsGetModifierFieldFormSchema),
                                    ).or(PreviewAppFormFieldsGetMultipleCheckFieldFormSchema),
                                  ).or(PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema),
                                ).or(PreviewAppFormFieldsGetMultipleSelectFieldFormSchema),
                              ).or(PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppFormFieldsJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppFormFieldsJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1PreviewAppFormFieldsJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppFormLayoutJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'layout?': type(
          type(type(PreviewAppFormLayoutGetRowSchema).or(PreviewAppFormLayoutGetGroupRowSchema)).or(
            PreviewAppFormLayoutGetSubtableRowSchema,
          ),
        ).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppFormLayoutJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'notifyToCommenter?': 'boolean',
        'notifications?': type(PreviewAppNotificationsGeneralGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppNotificationsGeneralJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'notifications?': type(PreviewAppNotificationsPerRecordGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppNotificationsPerRecordJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'timezone?': 'string | null',
        'notifications?': type(PreviewAppNotificationsReminderGetNotificationSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppNotificationsReminderJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppPluginsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'JA' | 'EN' | 'ZH' | 'ES'",
      }),
    )
    .output(
      type({
        'plugins?': type(PreviewAppPluginsGetPluginFormSchema).array(),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1PreviewAppPluginsJson: t.procedure
    .input(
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppReportsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'reports?': type({
          '[string]': type(PreviewAppReportsGetReportSchema).or(
            PreviewAppReportsGetReportWithChartModeSchema,
          ),
        }),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppReportsJson: t.procedure
    .input(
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
    )
    .output(
      type({
        'reports?': type({ '[string]': PreviewAppReportsPutReportResultSchema }),
        revision: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppSettingsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'enableComments?': 'boolean',
        'titleField?': PreviewAppSettingsGetTitleFieldSchema,
        'icon?': type(PreviewAppSettingsGetIconPresetFormSchema).or(
          PreviewAppSettingsGetIconFileFormSchema,
        ),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
        'enableThumbnails?': 'boolean',
        'enableDuplicateRecord?': 'boolean',
        'revision?': 'string',
        'enableInlineRecordEditing?': 'boolean',
        'enableBulkDeletion?': 'boolean',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'theme?':
          "'WHITE' | 'CLIPBOARD' | 'BINDER' | 'PENCIL' | 'CLIPS' | 'RED' | 'GREEN' | 'BLUE' | 'YELLOW' | 'BLACK'",
        'numberPrecision?': PreviewAppSettingsGetNumberPrecisionSchema,
        'firstMonthOfFiscalYear?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppSettingsJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppStatusJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({
        'enable?': 'boolean',
        'actions?': type(type(PreviewAppStatusGetActionFormSchema).array()).or('null'),
        'states?': type(type({ '[string]': PreviewAppStatusGetStateFormSchema })).or('null'),
        'revision?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppStatusJson: t.procedure
    .input(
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewAppViewsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewAppViewsJson: t.procedure
    .input(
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
    )
    .output(
      type({ 'views?': type({ '[string]': PreviewAppViewsPutResultSchema }), revision: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewFieldAclJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ 'rights?': type(PreviewFieldAclGetRightSchema).array(), 'revision?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewFieldAclJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewFormJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
                                                  type(PreviewFormGetLayoutPropertiesSchema).or(
                                                    PreviewFormGetLabelPropertiesSchema,
                                                  ),
                                                ).or(PreviewFormGetBultinPropertiesSchema),
                                              ).or(PreviewFormGetCalcSimplePropertiesSchema),
                                            ).or(PreviewFormGetDateSimplePropertiesSchema),
                                          ).or(PreviewFormGetDatetimeSimplePropertiesSchema),
                                        ).or(PreviewFormGetDecimalSimplePropertiesSchema),
                                      ).or(PreviewFormGetEditorSimplePropertiesSchema),
                                    ).or(PreviewFormGetFileSimplePropertiesSchema),
                                  ).or(PreviewFormGetLinkSimplePropertiesSchema),
                                ).or(PreviewFormGetMultipleLineTextSimplePropertiesSchema),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1PreviewRecordAclJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(
      type({ 'rights?': type(PreviewRecordAclGetRightSchema).array(), 'revision?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1PreviewRecordAclJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ record: type({ '[string]': RecordObjectSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordJson: t.procedure
    .input(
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
    )
    .output(type({ revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordJson: t.procedure
    .input(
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
    )
    .output(type({ id: 'string', revision: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordAclJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lang?': "'default' | 'user' | 'ja' | 'en' | 'zh'",
      }),
    )
    .output(type({ rights: type(RecordAclGetRightSchema).array(), 'revision?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordAclJson: t.procedure
    .input(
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordAssigneesJson: t.procedure
    .input(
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordAsyncTokenJson: t.procedure
    .input(type({ app: 'string' }))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordCommentJson: t.procedure
    .input(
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
    )
    .output(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1RecordCommentJson: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordCommentsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        record: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(
      type({
        newer: 'boolean',
        comments: type(RecordCommentsGetCommentOutputFormSchema).array(),
        older: 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordStatusJson: t.procedure
    .input(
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
    )
    .output(type({ 'revision?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordsJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'query?': 'string',
        'fields?': 'string[]',
        'totalCount?': 'string',
      }),
    )
    .output(
      type({
        records: type(type({ '[string]': RecordObjectSchema })).array(),
        'totalCount?': 'string | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordsJson: t.procedure
    .input(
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
    )
    .output(
      type({
        records: type(type(RecordsPutRecordBeanSchema).array()).or(
          type(RecordsPutUpsertRecordBeanSchema).array(),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordsJson: t.procedure
    .input(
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
    )
    .output(type({ ids: 'string[]', revisions: 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1RecordsJson: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordsAclEvaluateJson: t.procedure
    .input(
      type({
        app: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        ids: 'string[]',
      }),
    )
    .output(type({ 'rights?': type(RecordsAclEvaluateGetRightSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1RecordsCursorJson: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({ next: 'boolean', records: type(type({ '[string]': RecordObjectSchema })).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1RecordsCursorJson: t.procedure
    .input(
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
    )
    .output(type({ id: 'string', totalCount: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1RecordsCursorJson: t.procedure
    .input(type({ id: type('string').describe('The cursor ID.') }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1RecordsStatusJson: t.procedure
    .input(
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
    )
    .output(
      type({ 'records?': type(RecordsStatusPutRecordsStatusPutOutputFormRecordSchema).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1SearchJson: t.procedure
    .input(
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
    )
    .output(type({ 'hits?': type(SearchPostHitSchema).array(), 'nextPageToken?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1SpaceJson: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceJson: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKV1SpaceJson: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceBodyJson: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1SpaceMembersJson: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'members?': type(
          type(type(SpaceMembersGetUserBeanSchema).or(SpaceMembersGetOrganizationBeanSchema)).or(
            SpaceMembersGetGroupBeanSchema,
          ),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceMembersJson: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKV1SpaceThreadJson: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1SpaceThreadJson: t.procedure
    .input(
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
    )
    .output(type({ 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1SpaceThreadCommentJson: t.procedure
    .input(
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
    )
    .output(type({ 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKV1SpacesStatisticsJson: t.procedure
    .input(type({ 'offset?': 'string', 'limit?': 'string' }))
    .output(type({ 'spaces?': type(SpacesStatisticsGetSpaceFormSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKV1TemplateSpaceJson: t.procedure
    .input(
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
    )
    .output(type({ 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
