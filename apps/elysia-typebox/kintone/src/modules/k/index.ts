import { Elysia, t } from 'elysia'
import {
  AppAclGetRightSchema,
  AppAclPutRightSchema,
  AppActionsGetActionSchema,
  AppActionsGetEntitySchema,
  AppActionsGetFieldMappingSchema,
  AppActionsGetUrlMappingSchema,
  AppCustomizeGetFileContentFormSchema,
  AppCustomizeGetUrlContentFormSchema,
  AppFormFieldsGetCalcFieldFormSchema,
  AppFormFieldsGetCategoryFieldFormSchema,
  AppFormFieldsGetDateFieldFormSchema,
  AppFormFieldsGetDatetimeFieldFormSchema,
  AppFormFieldsGetDecimalFieldFormSchema,
  AppFormFieldsGetEditorFieldFormSchema,
  AppFormFieldsGetEntityFormSchema,
  AppFormFieldsGetFieldMappingFormSchema,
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
  AppFormFieldsGetOptionFormSchema,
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
  AppFormLayoutGetCalcFieldSchema,
  AppFormLayoutGetCreatedAtFieldSchema,
  AppFormLayoutGetCreatorFieldSchema,
  AppFormLayoutGetDateFieldSchema,
  AppFormLayoutGetDatetimeFieldSchema,
  AppFormLayoutGetDecimalFieldSchema,
  AppFormLayoutGetEditorFieldSchema,
  AppFormLayoutGetFileFieldSchema,
  AppFormLayoutGetGroupRowSchema,
  AppFormLayoutGetHrFieldSchema,
  AppFormLayoutGetLabelFieldSchema,
  AppFormLayoutGetLinkFieldSchema,
  AppFormLayoutGetLookupFieldSchema,
  AppFormLayoutGetModifiedAtFieldSchema,
  AppFormLayoutGetModifierFieldSchema,
  AppFormLayoutGetMultipleCheckFieldSchema,
  AppFormLayoutGetMultipleLineTextFieldSchema,
  AppFormLayoutGetMultipleSelectFieldSchema,
  AppFormLayoutGetRecordIdFieldSchema,
  AppFormLayoutGetReferenceTableFieldSchema,
  AppFormLayoutGetRowSchema,
  AppFormLayoutGetSingleCheckFieldSchema,
  AppFormLayoutGetSingleLineTextFieldSchema,
  AppFormLayoutGetSingleSelectFieldSchema,
  AppFormLayoutGetSpacerFieldSchema,
  AppFormLayoutGetSubtableRowSchema,
  AppFormLayoutGetTimeFieldSchema,
  AppFormLayoutGetUserSelectFieldSchema,
  AppNotificationsGeneralGetNotificationSchema,
  AppNotificationsPerRecordGetNotificationSchema,
  AppNotificationsPerRecordGetTargetSchema,
  AppNotificationsReminderGetNotificationSchema,
  AppNotificationsReminderGetTargetSchema,
  AppNotificationsReminderGetTimingAbsoluteSchema,
  AppNotificationsReminderGetTimingRelativeSchema,
  AppPluginsGetPluginFormSchema,
  AppReportsGetFieldAggregationSchema,
  AppReportsGetGroupSchema,
  AppReportsGetGroupDateSchema,
  AppReportsGetGroupDateTimeSchema,
  AppReportsGetGroupTimeSchema,
  AppReportsGetPeriodDaySchema,
  AppReportsGetPeriodHourSchema,
  AppReportsGetPeriodMonthSchema,
  AppReportsGetPeriodQuarterSchema,
  AppReportsGetPeriodWeekSchema,
  AppReportsGetPeriodYearSchema,
  AppReportsGetRecordAggregationSchema,
  AppReportsGetReportSchema,
  AppReportsGetReportWithChartModeSchema,
  AppReportsGetSortSchema,
  AppSettingsGetIconFileFormSchema,
  AppSettingsGetIconPresetFormSchema,
  AppSettingsGetNumberPrecisionSchema,
  AppSettingsGetTitleFieldSchema,
  AppStatusGetActionFormSchema,
  AppStatusGetAssigneeEntityFormSchema,
  AppStatusGetExecutableUserEntityFormSchema,
  AppStatusGetStateFormSchema,
  AppViewsGetBuiltinCalendarViewOutputFormSchema,
  AppViewsGetBuiltinListViewOutputFormSchema,
  AppViewsGetCalendarViewOutputFormSchema,
  AppViewsGetCustomViewOutputFormSchema,
  AppViewsGetListViewOutputFormSchema,
  AppsGetAppWithSpaceIdFormSchema,
  AppsStatisticsGetAppFormSchema,
  BulkRequestPostRecordAssigneesPutFormSchema,
  BulkRequestPostRecordAssigneesPutOutputFormSchema,
  BulkRequestPostRecordBeanSchema,
  BulkRequestPostRecordFormSchema,
  BulkRequestPostRecordPostFormSchema,
  BulkRequestPostRecordPostOutputFormSchema,
  BulkRequestPostRecordPutFormSchema,
  BulkRequestPostRecordPutOutputFormSchema,
  BulkRequestPostRecordStatusPutFormSchema,
  BulkRequestPostRecordStatusPutOutputFormSchema,
  BulkRequestPostRecordsDeleteFormSchema,
  BulkRequestPostRecordsDeleteOutputFormSchema,
  BulkRequestPostRecordsPostFormSchema,
  BulkRequestPostRecordsPostOutputFormSchema,
  BulkRequestPostRecordsPutFormSchema,
  BulkRequestPostRecordsPutOutputFormSchema,
  BulkRequestPostRecordsStatusPutFormSchema,
  BulkRequestPostRecordsStatusPutFormRecordSchema,
  BulkRequestPostRecordsStatusPutOutputFormSchema,
  BulkRequestPostRecordsStatusPutOutputFormRecordSchema,
  BulkRequestPostRequestFormSchema,
  BulkRequestPostUpdateKeySchema,
  BulkRequestPostUpsertRecordBeanSchema,
  CalcSimpleValueSchema,
  CategorySimpleValueSchema,
  CheckBoxSimpleValueSchema,
  CreatedTimeSimpleValueSchema,
  CreatorSimpleValueSchema,
  DateSimpleValueSchema,
  DatetimeSimpleValueSchema,
  DecimalSimpleValueSchema,
  EditorSimpleValueSchema,
  FieldAclGetEntityRightSchema,
  FieldAclGetRightSchema,
  FieldAclPutFieldRightEntitySchema,
  FieldAclPutRightSchema,
  FileSimpleValueSchema,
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
  GroupEntitySimpleValueSchema,
  GroupSelectSimpleValueSchema,
  GuestsPostGuestUserFormSchema,
  KintoneErrorSchema,
  LinkSimpleValueSchema,
  ModifiedAtSimpleValueSchema,
  ModifierSimpleValueSchema,
  MultipleLineTextSimpleValueSchema,
  MultipleSelectSimpleValueSchema,
  OrganizationEntitySimpleValueSchema,
  OrganizationSelectSimpleValueSchema,
  PluginAppsGetAppDtoSchema,
  PluginsGetPluginDtoSchema,
  PluginsRequiredGetPluginDtoSchema,
  PreviewAppAclGetRightSchema,
  PreviewAppAclPutRightSchema,
  PreviewAppActionsGetActionSchema,
  PreviewAppActionsGetEntitySchema,
  PreviewAppActionsGetFieldMappingSchema,
  PreviewAppActionsGetUrlMappingSchema,
  PreviewAppActionsPutActionSchema,
  PreviewAppActionsPutActionResultSchema,
  PreviewAppActionsPutEntitySchema,
  PreviewAppActionsPutFieldMappingSchema,
  PreviewAppActionsPutUrlMappingSchema,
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
  PreviewAppFormFieldsGetEntityFormSchema,
  PreviewAppFormFieldsGetFieldMappingFormSchema,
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
  PreviewAppFormFieldsGetOptionFormSchema,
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
  PreviewAppFormFieldsPostEntityFormSchema,
  PreviewAppFormFieldsPostFieldMappingFormSchema,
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
  PreviewAppFormFieldsPostOptionFormSchema,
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
  PreviewAppFormFieldsPutEntityFormSchema,
  PreviewAppFormFieldsPutFieldMappingFormSchema,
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
  PreviewAppFormFieldsPutOptionFormSchema,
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
  PreviewAppFormLayoutGetCalcFieldSchema,
  PreviewAppFormLayoutGetCreatedAtFieldSchema,
  PreviewAppFormLayoutGetCreatorFieldSchema,
  PreviewAppFormLayoutGetDateFieldSchema,
  PreviewAppFormLayoutGetDatetimeFieldSchema,
  PreviewAppFormLayoutGetDecimalFieldSchema,
  PreviewAppFormLayoutGetEditorFieldSchema,
  PreviewAppFormLayoutGetFileFieldSchema,
  PreviewAppFormLayoutGetGroupRowSchema,
  PreviewAppFormLayoutGetHrFieldSchema,
  PreviewAppFormLayoutGetLabelFieldSchema,
  PreviewAppFormLayoutGetLinkFieldSchema,
  PreviewAppFormLayoutGetLookupFieldSchema,
  PreviewAppFormLayoutGetModifiedAtFieldSchema,
  PreviewAppFormLayoutGetModifierFieldSchema,
  PreviewAppFormLayoutGetMultipleCheckFieldSchema,
  PreviewAppFormLayoutGetMultipleLineTextFieldSchema,
  PreviewAppFormLayoutGetMultipleSelectFieldSchema,
  PreviewAppFormLayoutGetRecordIdFieldSchema,
  PreviewAppFormLayoutGetReferenceTableFieldSchema,
  PreviewAppFormLayoutGetRowSchema,
  PreviewAppFormLayoutGetSingleCheckFieldSchema,
  PreviewAppFormLayoutGetSingleLineTextFieldSchema,
  PreviewAppFormLayoutGetSingleSelectFieldSchema,
  PreviewAppFormLayoutGetSpacerFieldSchema,
  PreviewAppFormLayoutGetSubtableRowSchema,
  PreviewAppFormLayoutGetTimeFieldSchema,
  PreviewAppFormLayoutGetUserSelectFieldSchema,
  PreviewAppFormLayoutPutCalcFieldSchema,
  PreviewAppFormLayoutPutCreatedAtFieldSchema,
  PreviewAppFormLayoutPutCreatorFieldSchema,
  PreviewAppFormLayoutPutDateFieldSchema,
  PreviewAppFormLayoutPutDatetimeFieldSchema,
  PreviewAppFormLayoutPutDecimalFieldSchema,
  PreviewAppFormLayoutPutEditorFieldSchema,
  PreviewAppFormLayoutPutFileFieldSchema,
  PreviewAppFormLayoutPutGroupRowSchema,
  PreviewAppFormLayoutPutHrFieldSchema,
  PreviewAppFormLayoutPutLabelFieldSchema,
  PreviewAppFormLayoutPutLinkFieldSchema,
  PreviewAppFormLayoutPutLookupFieldSchema,
  PreviewAppFormLayoutPutModifiedAtFieldSchema,
  PreviewAppFormLayoutPutModifierFieldSchema,
  PreviewAppFormLayoutPutMultipleCheckFieldSchema,
  PreviewAppFormLayoutPutMultipleLineTextFieldSchema,
  PreviewAppFormLayoutPutMultipleSelectFieldSchema,
  PreviewAppFormLayoutPutRecordIdFieldSchema,
  PreviewAppFormLayoutPutReferenceTableFieldSchema,
  PreviewAppFormLayoutPutRowSchema,
  PreviewAppFormLayoutPutSingleCheckFieldSchema,
  PreviewAppFormLayoutPutSingleLineTextFieldSchema,
  PreviewAppFormLayoutPutSingleSelectFieldSchema,
  PreviewAppFormLayoutPutSpacerFieldSchema,
  PreviewAppFormLayoutPutSubtableRowSchema,
  PreviewAppFormLayoutPutTimeFieldSchema,
  PreviewAppFormLayoutPutUserSelectFieldSchema,
  PreviewAppNotificationsGeneralGetNotificationSchema,
  PreviewAppNotificationsGeneralPutNotificationSchema,
  PreviewAppNotificationsPerRecordGetNotificationSchema,
  PreviewAppNotificationsPerRecordGetTargetSchema,
  PreviewAppNotificationsPerRecordPutNotificationSchema,
  PreviewAppNotificationsPerRecordPutTargetSchema,
  PreviewAppNotificationsReminderGetNotificationSchema,
  PreviewAppNotificationsReminderGetTargetSchema,
  PreviewAppNotificationsReminderGetTimingAbsoluteSchema,
  PreviewAppNotificationsReminderGetTimingRelativeSchema,
  PreviewAppNotificationsReminderPutNotificationSchema,
  PreviewAppNotificationsReminderPutTargetSchema,
  PreviewAppNotificationsReminderPutTimingAbsoluteSchema,
  PreviewAppNotificationsReminderPutTimingRelativeSchema,
  PreviewAppPluginsGetPluginFormSchema,
  PreviewAppReportsGetFieldAggregationSchema,
  PreviewAppReportsGetGroupSchema,
  PreviewAppReportsGetGroupDateSchema,
  PreviewAppReportsGetGroupDateTimeSchema,
  PreviewAppReportsGetGroupTimeSchema,
  PreviewAppReportsGetPeriodDaySchema,
  PreviewAppReportsGetPeriodHourSchema,
  PreviewAppReportsGetPeriodMonthSchema,
  PreviewAppReportsGetPeriodQuarterSchema,
  PreviewAppReportsGetPeriodWeekSchema,
  PreviewAppReportsGetPeriodYearSchema,
  PreviewAppReportsGetRecordAggregationSchema,
  PreviewAppReportsGetReportSchema,
  PreviewAppReportsGetReportWithChartModeSchema,
  PreviewAppReportsGetSortSchema,
  PreviewAppReportsPutFieldAggregationSchema,
  PreviewAppReportsPutGroupSchema,
  PreviewAppReportsPutPeriodDaySchema,
  PreviewAppReportsPutPeriodHourSchema,
  PreviewAppReportsPutPeriodMonthSchema,
  PreviewAppReportsPutPeriodQuarterSchema,
  PreviewAppReportsPutPeriodWeekSchema,
  PreviewAppReportsPutPeriodYearSchema,
  PreviewAppReportsPutPeriodicReportSchema,
  PreviewAppReportsPutRecordAggregationSchema,
  PreviewAppReportsPutReportSchema,
  PreviewAppReportsPutReportResultSchema,
  PreviewAppReportsPutReportWithChartModeSchema,
  PreviewAppReportsPutSortSchema,
  PreviewAppSettingsGetIconFileFormSchema,
  PreviewAppSettingsGetIconPresetFormSchema,
  PreviewAppSettingsGetNumberPrecisionSchema,
  PreviewAppSettingsGetTitleFieldSchema,
  PreviewAppSettingsPutIconFileFormSchema,
  PreviewAppSettingsPutIconPresetFormSchema,
  PreviewAppSettingsPutNumberPrecisionSchema,
  PreviewAppSettingsPutTitleFieldSchema,
  PreviewAppStatusGetActionFormSchema,
  PreviewAppStatusGetAssigneeEntityFormSchema,
  PreviewAppStatusGetExecutableUserEntityFormSchema,
  PreviewAppStatusGetStateFormSchema,
  PreviewAppStatusPutActionFormSchema,
  PreviewAppStatusPutAssigneeEntityFormSchema,
  PreviewAppStatusPutExecutableUserEntityFormSchema,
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
  PreviewFieldAclGetEntityRightSchema,
  PreviewFieldAclGetRightSchema,
  PreviewFieldAclPutFieldRightEntitySchema,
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
  PreviewRecordAclGetEntityRightSchema,
  PreviewRecordAclGetRightSchema,
  PreviewRecordAclPutEntityRightFormSchema,
  PreviewRecordAclPutRightFormSchema,
  RadioButtonSimpleValueSchema,
  RawRecordIdSimpleValueSchema,
  RecordAclGetEntityRightSchema,
  RecordAclGetRightSchema,
  RecordAclPutEntityRightFormSchema,
  RecordAclPutRightFormSchema,
  RecordCommentPostMentionFormSchema,
  RecordCommentsGetCommentOutputFormSchema,
  RecordCommentsGetMentionOutputFormSchema,
  RecordIdSimpleValueSchema,
  RecordObjectSchema,
  RecordPutUpdateKeySchema,
  RecordWritableObjectSchema,
  RecordsAclEvaluateGetFieldSchema,
  RecordsAclEvaluateGetRightSchema,
  RecordsPutRecordBeanSchema,
  RecordsPutRecordFormSchema,
  RecordsPutUpdateKeySchema,
  RecordsPutUpsertRecordBeanSchema,
  RecordsStatusPutRecordsStatusPutFormRecordSchema,
  RecordsStatusPutRecordsStatusPutOutputFormRecordSchema,
  RevisionSimpleValueSchema,
  SearchPostFieldSchema,
  SearchPostHitSchema,
  SearchPostQueryFormSchema,
  SearchPostScopeFormSchema,
  SimpleRowValueSchema,
  SimpleRowWritableValueSchema,
  SimpleTableValueSchema,
  SingleFileSimpleValueSchema,
  SingleLineTextSimpleValueSchema,
  SingleSelectSimpleValueSchema,
  SpaceGetAttachedAppSchema,
  SpaceMembersGetGroupBeanSchema,
  SpaceMembersGetOrganizationBeanSchema,
  SpaceMembersGetUserBeanSchema,
  SpaceMembersPutMemberFormSchema,
  SpaceThreadCommentPostFileFormSchema,
  SpaceThreadCommentPostMentionFormSchema,
  SpacesStatisticsGetSpaceFormSchema,
  StatusAssigneeSimpleValueSchema,
  StatusSimpleValueSchema,
  TemplateSpacePostMemberFormSchema,
  TimeSimpleValueSchema,
  UserEntitySimpleValueSchema,
  UserSelectSimpleValueSchema,
} from '../../components/schemas'
import { KModel } from './model'

export const k = new Elysia()
  .model({
    AppAclGetRight: AppAclGetRightSchema,
    AppAclPutRight: AppAclPutRightSchema,
    AppActionsGetAction: AppActionsGetActionSchema,
    AppActionsGetEntity: AppActionsGetEntitySchema,
    AppActionsGetFieldMapping: AppActionsGetFieldMappingSchema,
    AppActionsGetUrlMapping: AppActionsGetUrlMappingSchema,
    AppCustomizeGetFileContentForm: AppCustomizeGetFileContentFormSchema,
    AppCustomizeGetUrlContentForm: AppCustomizeGetUrlContentFormSchema,
    AppFormFieldsGetCalcFieldForm: AppFormFieldsGetCalcFieldFormSchema,
    AppFormFieldsGetCategoryFieldForm: AppFormFieldsGetCategoryFieldFormSchema,
    AppFormFieldsGetDateFieldForm: AppFormFieldsGetDateFieldFormSchema,
    AppFormFieldsGetDatetimeFieldForm: AppFormFieldsGetDatetimeFieldFormSchema,
    AppFormFieldsGetDecimalFieldForm: AppFormFieldsGetDecimalFieldFormSchema,
    AppFormFieldsGetEditorFieldForm: AppFormFieldsGetEditorFieldFormSchema,
    AppFormFieldsGetEntityForm: AppFormFieldsGetEntityFormSchema,
    AppFormFieldsGetFieldMappingForm: AppFormFieldsGetFieldMappingFormSchema,
    AppFormFieldsGetFileFieldForm: AppFormFieldsGetFileFieldFormSchema,
    AppFormFieldsGetGroupFieldForm: AppFormFieldsGetGroupFieldFormSchema,
    AppFormFieldsGetGroupSelectFieldForm: AppFormFieldsGetGroupSelectFieldFormSchema,
    AppFormFieldsGetLinkFieldForm: AppFormFieldsGetLinkFieldFormSchema,
    AppFormFieldsGetLookupFieldForm: AppFormFieldsGetLookupFieldFormSchema,
    AppFormFieldsGetModifiedAtFieldForm: AppFormFieldsGetModifiedAtFieldFormSchema,
    AppFormFieldsGetModifierFieldForm: AppFormFieldsGetModifierFieldFormSchema,
    AppFormFieldsGetMultipleCheckFieldForm: AppFormFieldsGetMultipleCheckFieldFormSchema,
    AppFormFieldsGetMultipleLineTextFieldForm: AppFormFieldsGetMultipleLineTextFieldFormSchema,
    AppFormFieldsGetMultipleSelectFieldForm: AppFormFieldsGetMultipleSelectFieldFormSchema,
    AppFormFieldsGetOptionForm: AppFormFieldsGetOptionFormSchema,
    AppFormFieldsGetOrganizationSelectFieldForm: AppFormFieldsGetOrganizationSelectFieldFormSchema,
    AppFormFieldsGetRecordIdFieldForm: AppFormFieldsGetRecordIdFieldFormSchema,
    AppFormFieldsGetReferenceTableFieldForm: AppFormFieldsGetReferenceTableFieldFormSchema,
    AppFormFieldsGetSingleCheckFieldForm: AppFormFieldsGetSingleCheckFieldFormSchema,
    AppFormFieldsGetSingleLineTextFieldForm: AppFormFieldsGetSingleLineTextFieldFormSchema,
    AppFormFieldsGetSingleSelectFieldForm: AppFormFieldsGetSingleSelectFieldFormSchema,
    AppFormFieldsGetStatusAssigneeFieldForm: AppFormFieldsGetStatusAssigneeFieldFormSchema,
    AppFormFieldsGetStatusFieldForm: AppFormFieldsGetStatusFieldFormSchema,
    AppFormFieldsGetTableForm: AppFormFieldsGetTableFormSchema,
    AppFormFieldsGetTimeFieldForm: AppFormFieldsGetTimeFieldFormSchema,
    AppFormFieldsGetUserSelectFieldForm: AppFormFieldsGetUserSelectFieldFormSchema,
    AppFormLayoutGetCalcField: AppFormLayoutGetCalcFieldSchema,
    AppFormLayoutGetCreatedAtField: AppFormLayoutGetCreatedAtFieldSchema,
    AppFormLayoutGetCreatorField: AppFormLayoutGetCreatorFieldSchema,
    AppFormLayoutGetDateField: AppFormLayoutGetDateFieldSchema,
    AppFormLayoutGetDatetimeField: AppFormLayoutGetDatetimeFieldSchema,
    AppFormLayoutGetDecimalField: AppFormLayoutGetDecimalFieldSchema,
    AppFormLayoutGetEditorField: AppFormLayoutGetEditorFieldSchema,
    AppFormLayoutGetFileField: AppFormLayoutGetFileFieldSchema,
    AppFormLayoutGetGroupRow: AppFormLayoutGetGroupRowSchema,
    AppFormLayoutGetHrField: AppFormLayoutGetHrFieldSchema,
    AppFormLayoutGetLabelField: AppFormLayoutGetLabelFieldSchema,
    AppFormLayoutGetLinkField: AppFormLayoutGetLinkFieldSchema,
    AppFormLayoutGetLookupField: AppFormLayoutGetLookupFieldSchema,
    AppFormLayoutGetModifiedAtField: AppFormLayoutGetModifiedAtFieldSchema,
    AppFormLayoutGetModifierField: AppFormLayoutGetModifierFieldSchema,
    AppFormLayoutGetMultipleCheckField: AppFormLayoutGetMultipleCheckFieldSchema,
    AppFormLayoutGetMultipleLineTextField: AppFormLayoutGetMultipleLineTextFieldSchema,
    AppFormLayoutGetMultipleSelectField: AppFormLayoutGetMultipleSelectFieldSchema,
    AppFormLayoutGetRecordIdField: AppFormLayoutGetRecordIdFieldSchema,
    AppFormLayoutGetReferenceTableField: AppFormLayoutGetReferenceTableFieldSchema,
    AppFormLayoutGetRow: AppFormLayoutGetRowSchema,
    AppFormLayoutGetSingleCheckField: AppFormLayoutGetSingleCheckFieldSchema,
    AppFormLayoutGetSingleLineTextField: AppFormLayoutGetSingleLineTextFieldSchema,
    AppFormLayoutGetSingleSelectField: AppFormLayoutGetSingleSelectFieldSchema,
    AppFormLayoutGetSpacerField: AppFormLayoutGetSpacerFieldSchema,
    AppFormLayoutGetSubtableRow: AppFormLayoutGetSubtableRowSchema,
    AppFormLayoutGetTimeField: AppFormLayoutGetTimeFieldSchema,
    AppFormLayoutGetUserSelectField: AppFormLayoutGetUserSelectFieldSchema,
    AppNotificationsGeneralGetNotification: AppNotificationsGeneralGetNotificationSchema,
    AppNotificationsPerRecordGetNotification: AppNotificationsPerRecordGetNotificationSchema,
    AppNotificationsPerRecordGetTarget: AppNotificationsPerRecordGetTargetSchema,
    AppNotificationsReminderGetNotification: AppNotificationsReminderGetNotificationSchema,
    AppNotificationsReminderGetTarget: AppNotificationsReminderGetTargetSchema,
    AppNotificationsReminderGetTimingAbsolute: AppNotificationsReminderGetTimingAbsoluteSchema,
    AppNotificationsReminderGetTimingRelative: AppNotificationsReminderGetTimingRelativeSchema,
    AppPluginsGetPluginForm: AppPluginsGetPluginFormSchema,
    AppReportsGetFieldAggregation: AppReportsGetFieldAggregationSchema,
    AppReportsGetGroup: AppReportsGetGroupSchema,
    AppReportsGetGroupDate: AppReportsGetGroupDateSchema,
    AppReportsGetGroupDateTime: AppReportsGetGroupDateTimeSchema,
    AppReportsGetGroupTime: AppReportsGetGroupTimeSchema,
    AppReportsGetPeriodDay: AppReportsGetPeriodDaySchema,
    AppReportsGetPeriodHour: AppReportsGetPeriodHourSchema,
    AppReportsGetPeriodMonth: AppReportsGetPeriodMonthSchema,
    AppReportsGetPeriodQuarter: AppReportsGetPeriodQuarterSchema,
    AppReportsGetPeriodWeek: AppReportsGetPeriodWeekSchema,
    AppReportsGetPeriodYear: AppReportsGetPeriodYearSchema,
    AppReportsGetRecordAggregation: AppReportsGetRecordAggregationSchema,
    AppReportsGetReport: AppReportsGetReportSchema,
    AppReportsGetReportWithChartMode: AppReportsGetReportWithChartModeSchema,
    AppReportsGetSort: AppReportsGetSortSchema,
    AppSettingsGetIconFileForm: AppSettingsGetIconFileFormSchema,
    AppSettingsGetIconPresetForm: AppSettingsGetIconPresetFormSchema,
    AppSettingsGetNumberPrecision: AppSettingsGetNumberPrecisionSchema,
    AppSettingsGetTitleField: AppSettingsGetTitleFieldSchema,
    AppStatusGetActionForm: AppStatusGetActionFormSchema,
    AppStatusGetAssigneeEntityForm: AppStatusGetAssigneeEntityFormSchema,
    AppStatusGetExecutableUserEntityForm: AppStatusGetExecutableUserEntityFormSchema,
    AppStatusGetStateForm: AppStatusGetStateFormSchema,
    AppViewsGetBuiltinCalendarViewOutputForm: AppViewsGetBuiltinCalendarViewOutputFormSchema,
    AppViewsGetBuiltinListViewOutputForm: AppViewsGetBuiltinListViewOutputFormSchema,
    AppViewsGetCalendarViewOutputForm: AppViewsGetCalendarViewOutputFormSchema,
    AppViewsGetCustomViewOutputForm: AppViewsGetCustomViewOutputFormSchema,
    AppViewsGetListViewOutputForm: AppViewsGetListViewOutputFormSchema,
    AppsGetAppWithSpaceIdForm: AppsGetAppWithSpaceIdFormSchema,
    AppsStatisticsGetAppForm: AppsStatisticsGetAppFormSchema,
    BulkRequestPostRecordAssigneesPutForm: BulkRequestPostRecordAssigneesPutFormSchema,
    BulkRequestPostRecordAssigneesPutOutputForm: BulkRequestPostRecordAssigneesPutOutputFormSchema,
    BulkRequestPostRecordBean: BulkRequestPostRecordBeanSchema,
    BulkRequestPostRecordForm: BulkRequestPostRecordFormSchema,
    BulkRequestPostRecordPostForm: BulkRequestPostRecordPostFormSchema,
    BulkRequestPostRecordPostOutputForm: BulkRequestPostRecordPostOutputFormSchema,
    BulkRequestPostRecordPutForm: BulkRequestPostRecordPutFormSchema,
    BulkRequestPostRecordPutOutputForm: BulkRequestPostRecordPutOutputFormSchema,
    BulkRequestPostRecordStatusPutForm: BulkRequestPostRecordStatusPutFormSchema,
    BulkRequestPostRecordStatusPutOutputForm: BulkRequestPostRecordStatusPutOutputFormSchema,
    BulkRequestPostRecordsDeleteForm: BulkRequestPostRecordsDeleteFormSchema,
    BulkRequestPostRecordsDeleteOutputForm: BulkRequestPostRecordsDeleteOutputFormSchema,
    BulkRequestPostRecordsPostForm: BulkRequestPostRecordsPostFormSchema,
    BulkRequestPostRecordsPostOutputForm: BulkRequestPostRecordsPostOutputFormSchema,
    BulkRequestPostRecordsPutForm: BulkRequestPostRecordsPutFormSchema,
    BulkRequestPostRecordsPutOutputForm: BulkRequestPostRecordsPutOutputFormSchema,
    BulkRequestPostRecordsStatusPutForm: BulkRequestPostRecordsStatusPutFormSchema,
    BulkRequestPostRecordsStatusPutFormRecord: BulkRequestPostRecordsStatusPutFormRecordSchema,
    BulkRequestPostRecordsStatusPutOutputForm: BulkRequestPostRecordsStatusPutOutputFormSchema,
    BulkRequestPostRecordsStatusPutOutputFormRecord:
      BulkRequestPostRecordsStatusPutOutputFormRecordSchema,
    BulkRequestPostRequestForm: BulkRequestPostRequestFormSchema,
    BulkRequestPostUpdateKey: BulkRequestPostUpdateKeySchema,
    BulkRequestPostUpsertRecordBean: BulkRequestPostUpsertRecordBeanSchema,
    CalcSimpleValue: CalcSimpleValueSchema,
    CategorySimpleValue: CategorySimpleValueSchema,
    CheckBoxSimpleValue: CheckBoxSimpleValueSchema,
    CreatedTimeSimpleValue: CreatedTimeSimpleValueSchema,
    CreatorSimpleValue: CreatorSimpleValueSchema,
    DateSimpleValue: DateSimpleValueSchema,
    DatetimeSimpleValue: DatetimeSimpleValueSchema,
    DecimalSimpleValue: DecimalSimpleValueSchema,
    EditorSimpleValue: EditorSimpleValueSchema,
    FieldAclGetEntityRight: FieldAclGetEntityRightSchema,
    FieldAclGetRight: FieldAclGetRightSchema,
    FieldAclPutFieldRightEntity: FieldAclPutFieldRightEntitySchema,
    FieldAclPutRight: FieldAclPutRightSchema,
    FileSimpleValue: FileSimpleValueSchema,
    FormGetBultinProperties: FormGetBultinPropertiesSchema,
    FormGetCalcSimpleProperties: FormGetCalcSimplePropertiesSchema,
    FormGetDateSimpleProperties: FormGetDateSimplePropertiesSchema,
    FormGetDatetimeSimpleProperties: FormGetDatetimeSimplePropertiesSchema,
    FormGetDecimalSimpleProperties: FormGetDecimalSimplePropertiesSchema,
    FormGetEditorSimpleProperties: FormGetEditorSimplePropertiesSchema,
    FormGetFileSimpleProperties: FormGetFileSimplePropertiesSchema,
    FormGetGroupSelectSimpleProperties: FormGetGroupSelectSimplePropertiesSchema,
    FormGetLabelProperties: FormGetLabelPropertiesSchema,
    FormGetLayoutProperties: FormGetLayoutPropertiesSchema,
    FormGetLinkSimpleProperties: FormGetLinkSimplePropertiesSchema,
    FormGetLookupSimpleProperties: FormGetLookupSimplePropertiesSchema,
    FormGetMultipleLineTextSimpleProperties: FormGetMultipleLineTextSimplePropertiesSchema,
    FormGetMultipleSelectSimpleProperties: FormGetMultipleSelectSimplePropertiesSchema,
    FormGetOrganizationSelectSimpleProperties: FormGetOrganizationSelectSimplePropertiesSchema,
    FormGetReferenceTableLayoutProperties: FormGetReferenceTableLayoutPropertiesSchema,
    FormGetSingleLineTextSimpleProperties: FormGetSingleLineTextSimplePropertiesSchema,
    FormGetSingleSelectSimpleProperties: FormGetSingleSelectSimplePropertiesSchema,
    FormGetSpacerProperties: FormGetSpacerPropertiesSchema,
    FormGetSubTableLayoutProperties: FormGetSubTableLayoutPropertiesSchema,
    FormGetTimeSimpleProperties: FormGetTimeSimplePropertiesSchema,
    FormGetUserSelectSimpleProperties: FormGetUserSelectSimplePropertiesSchema,
    GroupEntitySimpleValue: GroupEntitySimpleValueSchema,
    GroupSelectSimpleValue: GroupSelectSimpleValueSchema,
    GuestsPostGuestUserForm: GuestsPostGuestUserFormSchema,
    KintoneError: KintoneErrorSchema,
    LinkSimpleValue: LinkSimpleValueSchema,
    ModifiedAtSimpleValue: ModifiedAtSimpleValueSchema,
    ModifierSimpleValue: ModifierSimpleValueSchema,
    MultipleLineTextSimpleValue: MultipleLineTextSimpleValueSchema,
    MultipleSelectSimpleValue: MultipleSelectSimpleValueSchema,
    OrganizationEntitySimpleValue: OrganizationEntitySimpleValueSchema,
    OrganizationSelectSimpleValue: OrganizationSelectSimpleValueSchema,
    PluginAppsGetAppDto: PluginAppsGetAppDtoSchema,
    PluginsGetPluginDto: PluginsGetPluginDtoSchema,
    PluginsRequiredGetPluginDto: PluginsRequiredGetPluginDtoSchema,
    PreviewAppAclGetRight: PreviewAppAclGetRightSchema,
    PreviewAppAclPutRight: PreviewAppAclPutRightSchema,
    PreviewAppActionsGetAction: PreviewAppActionsGetActionSchema,
    PreviewAppActionsGetEntity: PreviewAppActionsGetEntitySchema,
    PreviewAppActionsGetFieldMapping: PreviewAppActionsGetFieldMappingSchema,
    PreviewAppActionsGetUrlMapping: PreviewAppActionsGetUrlMappingSchema,
    PreviewAppActionsPutAction: PreviewAppActionsPutActionSchema,
    PreviewAppActionsPutActionResult: PreviewAppActionsPutActionResultSchema,
    PreviewAppActionsPutEntity: PreviewAppActionsPutEntitySchema,
    PreviewAppActionsPutFieldMapping: PreviewAppActionsPutFieldMappingSchema,
    PreviewAppActionsPutUrlMapping: PreviewAppActionsPutUrlMappingSchema,
    PreviewAppCustomizeGetFileContentForm: PreviewAppCustomizeGetFileContentFormSchema,
    PreviewAppCustomizeGetUrlContentForm: PreviewAppCustomizeGetUrlContentFormSchema,
    PreviewAppCustomizePutFileContentForm: PreviewAppCustomizePutFileContentFormSchema,
    PreviewAppCustomizePutUrlContentForm: PreviewAppCustomizePutUrlContentFormSchema,
    PreviewAppDeployGetAppForm: PreviewAppDeployGetAppFormSchema,
    PreviewAppDeployPostAppForm: PreviewAppDeployPostAppFormSchema,
    PreviewAppFormFieldsGetCalcFieldForm: PreviewAppFormFieldsGetCalcFieldFormSchema,
    PreviewAppFormFieldsGetCategoryFieldForm: PreviewAppFormFieldsGetCategoryFieldFormSchema,
    PreviewAppFormFieldsGetDateFieldForm: PreviewAppFormFieldsGetDateFieldFormSchema,
    PreviewAppFormFieldsGetDatetimeFieldForm: PreviewAppFormFieldsGetDatetimeFieldFormSchema,
    PreviewAppFormFieldsGetDecimalFieldForm: PreviewAppFormFieldsGetDecimalFieldFormSchema,
    PreviewAppFormFieldsGetEditorFieldForm: PreviewAppFormFieldsGetEditorFieldFormSchema,
    PreviewAppFormFieldsGetEntityForm: PreviewAppFormFieldsGetEntityFormSchema,
    PreviewAppFormFieldsGetFieldMappingForm: PreviewAppFormFieldsGetFieldMappingFormSchema,
    PreviewAppFormFieldsGetFileFieldForm: PreviewAppFormFieldsGetFileFieldFormSchema,
    PreviewAppFormFieldsGetGroupFieldForm: PreviewAppFormFieldsGetGroupFieldFormSchema,
    PreviewAppFormFieldsGetGroupSelectFieldForm: PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
    PreviewAppFormFieldsGetLinkFieldForm: PreviewAppFormFieldsGetLinkFieldFormSchema,
    PreviewAppFormFieldsGetLookupFieldForm: PreviewAppFormFieldsGetLookupFieldFormSchema,
    PreviewAppFormFieldsGetModifiedAtFieldForm: PreviewAppFormFieldsGetModifiedAtFieldFormSchema,
    PreviewAppFormFieldsGetModifierFieldForm: PreviewAppFormFieldsGetModifierFieldFormSchema,
    PreviewAppFormFieldsGetMultipleCheckFieldForm:
      PreviewAppFormFieldsGetMultipleCheckFieldFormSchema,
    PreviewAppFormFieldsGetMultipleLineTextFieldForm:
      PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema,
    PreviewAppFormFieldsGetMultipleSelectFieldForm:
      PreviewAppFormFieldsGetMultipleSelectFieldFormSchema,
    PreviewAppFormFieldsGetOptionForm: PreviewAppFormFieldsGetOptionFormSchema,
    PreviewAppFormFieldsGetOrganizationSelectFieldForm:
      PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema,
    PreviewAppFormFieldsGetRecordIdFieldForm: PreviewAppFormFieldsGetRecordIdFieldFormSchema,
    PreviewAppFormFieldsGetReferenceTableFieldForm:
      PreviewAppFormFieldsGetReferenceTableFieldFormSchema,
    PreviewAppFormFieldsGetSingleCheckFieldForm: PreviewAppFormFieldsGetSingleCheckFieldFormSchema,
    PreviewAppFormFieldsGetSingleLineTextFieldForm:
      PreviewAppFormFieldsGetSingleLineTextFieldFormSchema,
    PreviewAppFormFieldsGetSingleSelectFieldForm:
      PreviewAppFormFieldsGetSingleSelectFieldFormSchema,
    PreviewAppFormFieldsGetStatusAssigneeFieldForm:
      PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema,
    PreviewAppFormFieldsGetStatusFieldForm: PreviewAppFormFieldsGetStatusFieldFormSchema,
    PreviewAppFormFieldsGetTableForm: PreviewAppFormFieldsGetTableFormSchema,
    PreviewAppFormFieldsGetTimeFieldForm: PreviewAppFormFieldsGetTimeFieldFormSchema,
    PreviewAppFormFieldsGetUserSelectFieldForm: PreviewAppFormFieldsGetUserSelectFieldFormSchema,
    PreviewAppFormFieldsPostCalcFieldForm: PreviewAppFormFieldsPostCalcFieldFormSchema,
    PreviewAppFormFieldsPostCategoryFieldForm: PreviewAppFormFieldsPostCategoryFieldFormSchema,
    PreviewAppFormFieldsPostDateFieldForm: PreviewAppFormFieldsPostDateFieldFormSchema,
    PreviewAppFormFieldsPostDatetimeFieldForm: PreviewAppFormFieldsPostDatetimeFieldFormSchema,
    PreviewAppFormFieldsPostDecimalFieldForm: PreviewAppFormFieldsPostDecimalFieldFormSchema,
    PreviewAppFormFieldsPostEditorFieldForm: PreviewAppFormFieldsPostEditorFieldFormSchema,
    PreviewAppFormFieldsPostEntityForm: PreviewAppFormFieldsPostEntityFormSchema,
    PreviewAppFormFieldsPostFieldMappingForm: PreviewAppFormFieldsPostFieldMappingFormSchema,
    PreviewAppFormFieldsPostFileFieldForm: PreviewAppFormFieldsPostFileFieldFormSchema,
    PreviewAppFormFieldsPostGroupFieldForm: PreviewAppFormFieldsPostGroupFieldFormSchema,
    PreviewAppFormFieldsPostGroupSelectFieldForm:
      PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
    PreviewAppFormFieldsPostLinkFieldForm: PreviewAppFormFieldsPostLinkFieldFormSchema,
    PreviewAppFormFieldsPostLookupFieldForm: PreviewAppFormFieldsPostLookupFieldFormSchema,
    PreviewAppFormFieldsPostModifiedAtFieldForm: PreviewAppFormFieldsPostModifiedAtFieldFormSchema,
    PreviewAppFormFieldsPostModifierFieldForm: PreviewAppFormFieldsPostModifierFieldFormSchema,
    PreviewAppFormFieldsPostMultipleCheckFieldForm:
      PreviewAppFormFieldsPostMultipleCheckFieldFormSchema,
    PreviewAppFormFieldsPostMultipleLineTextFieldForm:
      PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema,
    PreviewAppFormFieldsPostMultipleSelectFieldForm:
      PreviewAppFormFieldsPostMultipleSelectFieldFormSchema,
    PreviewAppFormFieldsPostOptionForm: PreviewAppFormFieldsPostOptionFormSchema,
    PreviewAppFormFieldsPostOrganizationSelectFieldForm:
      PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema,
    PreviewAppFormFieldsPostRecordIdFieldForm: PreviewAppFormFieldsPostRecordIdFieldFormSchema,
    PreviewAppFormFieldsPostReferenceTableFieldForm:
      PreviewAppFormFieldsPostReferenceTableFieldFormSchema,
    PreviewAppFormFieldsPostSingleCheckFieldForm:
      PreviewAppFormFieldsPostSingleCheckFieldFormSchema,
    PreviewAppFormFieldsPostSingleLineTextFieldForm:
      PreviewAppFormFieldsPostSingleLineTextFieldFormSchema,
    PreviewAppFormFieldsPostSingleSelectFieldForm:
      PreviewAppFormFieldsPostSingleSelectFieldFormSchema,
    PreviewAppFormFieldsPostStatusAssigneeFieldForm:
      PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema,
    PreviewAppFormFieldsPostStatusFieldForm: PreviewAppFormFieldsPostStatusFieldFormSchema,
    PreviewAppFormFieldsPostTableForm: PreviewAppFormFieldsPostTableFormSchema,
    PreviewAppFormFieldsPostTimeFieldForm: PreviewAppFormFieldsPostTimeFieldFormSchema,
    PreviewAppFormFieldsPostUserSelectFieldForm: PreviewAppFormFieldsPostUserSelectFieldFormSchema,
    PreviewAppFormFieldsPutCalcFieldForm: PreviewAppFormFieldsPutCalcFieldFormSchema,
    PreviewAppFormFieldsPutCategoryFieldForm: PreviewAppFormFieldsPutCategoryFieldFormSchema,
    PreviewAppFormFieldsPutDateFieldForm: PreviewAppFormFieldsPutDateFieldFormSchema,
    PreviewAppFormFieldsPutDatetimeFieldForm: PreviewAppFormFieldsPutDatetimeFieldFormSchema,
    PreviewAppFormFieldsPutDecimalFieldForm: PreviewAppFormFieldsPutDecimalFieldFormSchema,
    PreviewAppFormFieldsPutEditorFieldForm: PreviewAppFormFieldsPutEditorFieldFormSchema,
    PreviewAppFormFieldsPutEntityForm: PreviewAppFormFieldsPutEntityFormSchema,
    PreviewAppFormFieldsPutFieldMappingForm: PreviewAppFormFieldsPutFieldMappingFormSchema,
    PreviewAppFormFieldsPutFileFieldForm: PreviewAppFormFieldsPutFileFieldFormSchema,
    PreviewAppFormFieldsPutGroupFieldForm: PreviewAppFormFieldsPutGroupFieldFormSchema,
    PreviewAppFormFieldsPutGroupSelectFieldForm: PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
    PreviewAppFormFieldsPutLinkFieldForm: PreviewAppFormFieldsPutLinkFieldFormSchema,
    PreviewAppFormFieldsPutLookupFieldForm: PreviewAppFormFieldsPutLookupFieldFormSchema,
    PreviewAppFormFieldsPutModifiedAtFieldForm: PreviewAppFormFieldsPutModifiedAtFieldFormSchema,
    PreviewAppFormFieldsPutModifierFieldForm: PreviewAppFormFieldsPutModifierFieldFormSchema,
    PreviewAppFormFieldsPutMultipleCheckFieldForm:
      PreviewAppFormFieldsPutMultipleCheckFieldFormSchema,
    PreviewAppFormFieldsPutMultipleLineTextFieldForm:
      PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema,
    PreviewAppFormFieldsPutMultipleSelectFieldForm:
      PreviewAppFormFieldsPutMultipleSelectFieldFormSchema,
    PreviewAppFormFieldsPutOptionForm: PreviewAppFormFieldsPutOptionFormSchema,
    PreviewAppFormFieldsPutOrganizationSelectFieldForm:
      PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema,
    PreviewAppFormFieldsPutRecordIdFieldForm: PreviewAppFormFieldsPutRecordIdFieldFormSchema,
    PreviewAppFormFieldsPutReferenceTableFieldForm:
      PreviewAppFormFieldsPutReferenceTableFieldFormSchema,
    PreviewAppFormFieldsPutSingleCheckFieldForm: PreviewAppFormFieldsPutSingleCheckFieldFormSchema,
    PreviewAppFormFieldsPutSingleLineTextFieldForm:
      PreviewAppFormFieldsPutSingleLineTextFieldFormSchema,
    PreviewAppFormFieldsPutSingleSelectFieldForm:
      PreviewAppFormFieldsPutSingleSelectFieldFormSchema,
    PreviewAppFormFieldsPutStatusAssigneeFieldForm:
      PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema,
    PreviewAppFormFieldsPutStatusFieldForm: PreviewAppFormFieldsPutStatusFieldFormSchema,
    PreviewAppFormFieldsPutTableForm: PreviewAppFormFieldsPutTableFormSchema,
    PreviewAppFormFieldsPutTimeFieldForm: PreviewAppFormFieldsPutTimeFieldFormSchema,
    PreviewAppFormFieldsPutUserSelectFieldForm: PreviewAppFormFieldsPutUserSelectFieldFormSchema,
    PreviewAppFormLayoutGetCalcField: PreviewAppFormLayoutGetCalcFieldSchema,
    PreviewAppFormLayoutGetCreatedAtField: PreviewAppFormLayoutGetCreatedAtFieldSchema,
    PreviewAppFormLayoutGetCreatorField: PreviewAppFormLayoutGetCreatorFieldSchema,
    PreviewAppFormLayoutGetDateField: PreviewAppFormLayoutGetDateFieldSchema,
    PreviewAppFormLayoutGetDatetimeField: PreviewAppFormLayoutGetDatetimeFieldSchema,
    PreviewAppFormLayoutGetDecimalField: PreviewAppFormLayoutGetDecimalFieldSchema,
    PreviewAppFormLayoutGetEditorField: PreviewAppFormLayoutGetEditorFieldSchema,
    PreviewAppFormLayoutGetFileField: PreviewAppFormLayoutGetFileFieldSchema,
    PreviewAppFormLayoutGetGroupRow: PreviewAppFormLayoutGetGroupRowSchema,
    PreviewAppFormLayoutGetHrField: PreviewAppFormLayoutGetHrFieldSchema,
    PreviewAppFormLayoutGetLabelField: PreviewAppFormLayoutGetLabelFieldSchema,
    PreviewAppFormLayoutGetLinkField: PreviewAppFormLayoutGetLinkFieldSchema,
    PreviewAppFormLayoutGetLookupField: PreviewAppFormLayoutGetLookupFieldSchema,
    PreviewAppFormLayoutGetModifiedAtField: PreviewAppFormLayoutGetModifiedAtFieldSchema,
    PreviewAppFormLayoutGetModifierField: PreviewAppFormLayoutGetModifierFieldSchema,
    PreviewAppFormLayoutGetMultipleCheckField: PreviewAppFormLayoutGetMultipleCheckFieldSchema,
    PreviewAppFormLayoutGetMultipleLineTextField:
      PreviewAppFormLayoutGetMultipleLineTextFieldSchema,
    PreviewAppFormLayoutGetMultipleSelectField: PreviewAppFormLayoutGetMultipleSelectFieldSchema,
    PreviewAppFormLayoutGetRecordIdField: PreviewAppFormLayoutGetRecordIdFieldSchema,
    PreviewAppFormLayoutGetReferenceTableField: PreviewAppFormLayoutGetReferenceTableFieldSchema,
    PreviewAppFormLayoutGetRow: PreviewAppFormLayoutGetRowSchema,
    PreviewAppFormLayoutGetSingleCheckField: PreviewAppFormLayoutGetSingleCheckFieldSchema,
    PreviewAppFormLayoutGetSingleLineTextField: PreviewAppFormLayoutGetSingleLineTextFieldSchema,
    PreviewAppFormLayoutGetSingleSelectField: PreviewAppFormLayoutGetSingleSelectFieldSchema,
    PreviewAppFormLayoutGetSpacerField: PreviewAppFormLayoutGetSpacerFieldSchema,
    PreviewAppFormLayoutGetSubtableRow: PreviewAppFormLayoutGetSubtableRowSchema,
    PreviewAppFormLayoutGetTimeField: PreviewAppFormLayoutGetTimeFieldSchema,
    PreviewAppFormLayoutGetUserSelectField: PreviewAppFormLayoutGetUserSelectFieldSchema,
    PreviewAppFormLayoutPutCalcField: PreviewAppFormLayoutPutCalcFieldSchema,
    PreviewAppFormLayoutPutCreatedAtField: PreviewAppFormLayoutPutCreatedAtFieldSchema,
    PreviewAppFormLayoutPutCreatorField: PreviewAppFormLayoutPutCreatorFieldSchema,
    PreviewAppFormLayoutPutDateField: PreviewAppFormLayoutPutDateFieldSchema,
    PreviewAppFormLayoutPutDatetimeField: PreviewAppFormLayoutPutDatetimeFieldSchema,
    PreviewAppFormLayoutPutDecimalField: PreviewAppFormLayoutPutDecimalFieldSchema,
    PreviewAppFormLayoutPutEditorField: PreviewAppFormLayoutPutEditorFieldSchema,
    PreviewAppFormLayoutPutFileField: PreviewAppFormLayoutPutFileFieldSchema,
    PreviewAppFormLayoutPutGroupRow: PreviewAppFormLayoutPutGroupRowSchema,
    PreviewAppFormLayoutPutHrField: PreviewAppFormLayoutPutHrFieldSchema,
    PreviewAppFormLayoutPutLabelField: PreviewAppFormLayoutPutLabelFieldSchema,
    PreviewAppFormLayoutPutLinkField: PreviewAppFormLayoutPutLinkFieldSchema,
    PreviewAppFormLayoutPutLookupField: PreviewAppFormLayoutPutLookupFieldSchema,
    PreviewAppFormLayoutPutModifiedAtField: PreviewAppFormLayoutPutModifiedAtFieldSchema,
    PreviewAppFormLayoutPutModifierField: PreviewAppFormLayoutPutModifierFieldSchema,
    PreviewAppFormLayoutPutMultipleCheckField: PreviewAppFormLayoutPutMultipleCheckFieldSchema,
    PreviewAppFormLayoutPutMultipleLineTextField:
      PreviewAppFormLayoutPutMultipleLineTextFieldSchema,
    PreviewAppFormLayoutPutMultipleSelectField: PreviewAppFormLayoutPutMultipleSelectFieldSchema,
    PreviewAppFormLayoutPutRecordIdField: PreviewAppFormLayoutPutRecordIdFieldSchema,
    PreviewAppFormLayoutPutReferenceTableField: PreviewAppFormLayoutPutReferenceTableFieldSchema,
    PreviewAppFormLayoutPutRow: PreviewAppFormLayoutPutRowSchema,
    PreviewAppFormLayoutPutSingleCheckField: PreviewAppFormLayoutPutSingleCheckFieldSchema,
    PreviewAppFormLayoutPutSingleLineTextField: PreviewAppFormLayoutPutSingleLineTextFieldSchema,
    PreviewAppFormLayoutPutSingleSelectField: PreviewAppFormLayoutPutSingleSelectFieldSchema,
    PreviewAppFormLayoutPutSpacerField: PreviewAppFormLayoutPutSpacerFieldSchema,
    PreviewAppFormLayoutPutSubtableRow: PreviewAppFormLayoutPutSubtableRowSchema,
    PreviewAppFormLayoutPutTimeField: PreviewAppFormLayoutPutTimeFieldSchema,
    PreviewAppFormLayoutPutUserSelectField: PreviewAppFormLayoutPutUserSelectFieldSchema,
    PreviewAppNotificationsGeneralGetNotification:
      PreviewAppNotificationsGeneralGetNotificationSchema,
    PreviewAppNotificationsGeneralPutNotification:
      PreviewAppNotificationsGeneralPutNotificationSchema,
    PreviewAppNotificationsPerRecordGetNotification:
      PreviewAppNotificationsPerRecordGetNotificationSchema,
    PreviewAppNotificationsPerRecordGetTarget: PreviewAppNotificationsPerRecordGetTargetSchema,
    PreviewAppNotificationsPerRecordPutNotification:
      PreviewAppNotificationsPerRecordPutNotificationSchema,
    PreviewAppNotificationsPerRecordPutTarget: PreviewAppNotificationsPerRecordPutTargetSchema,
    PreviewAppNotificationsReminderGetNotification:
      PreviewAppNotificationsReminderGetNotificationSchema,
    PreviewAppNotificationsReminderGetTarget: PreviewAppNotificationsReminderGetTargetSchema,
    PreviewAppNotificationsReminderGetTimingAbsolute:
      PreviewAppNotificationsReminderGetTimingAbsoluteSchema,
    PreviewAppNotificationsReminderGetTimingRelative:
      PreviewAppNotificationsReminderGetTimingRelativeSchema,
    PreviewAppNotificationsReminderPutNotification:
      PreviewAppNotificationsReminderPutNotificationSchema,
    PreviewAppNotificationsReminderPutTarget: PreviewAppNotificationsReminderPutTargetSchema,
    PreviewAppNotificationsReminderPutTimingAbsolute:
      PreviewAppNotificationsReminderPutTimingAbsoluteSchema,
    PreviewAppNotificationsReminderPutTimingRelative:
      PreviewAppNotificationsReminderPutTimingRelativeSchema,
    PreviewAppPluginsGetPluginForm: PreviewAppPluginsGetPluginFormSchema,
    PreviewAppReportsGetFieldAggregation: PreviewAppReportsGetFieldAggregationSchema,
    PreviewAppReportsGetGroup: PreviewAppReportsGetGroupSchema,
    PreviewAppReportsGetGroupDate: PreviewAppReportsGetGroupDateSchema,
    PreviewAppReportsGetGroupDateTime: PreviewAppReportsGetGroupDateTimeSchema,
    PreviewAppReportsGetGroupTime: PreviewAppReportsGetGroupTimeSchema,
    PreviewAppReportsGetPeriodDay: PreviewAppReportsGetPeriodDaySchema,
    PreviewAppReportsGetPeriodHour: PreviewAppReportsGetPeriodHourSchema,
    PreviewAppReportsGetPeriodMonth: PreviewAppReportsGetPeriodMonthSchema,
    PreviewAppReportsGetPeriodQuarter: PreviewAppReportsGetPeriodQuarterSchema,
    PreviewAppReportsGetPeriodWeek: PreviewAppReportsGetPeriodWeekSchema,
    PreviewAppReportsGetPeriodYear: PreviewAppReportsGetPeriodYearSchema,
    PreviewAppReportsGetRecordAggregation: PreviewAppReportsGetRecordAggregationSchema,
    PreviewAppReportsGetReport: PreviewAppReportsGetReportSchema,
    PreviewAppReportsGetReportWithChartMode: PreviewAppReportsGetReportWithChartModeSchema,
    PreviewAppReportsGetSort: PreviewAppReportsGetSortSchema,
    PreviewAppReportsPutFieldAggregation: PreviewAppReportsPutFieldAggregationSchema,
    PreviewAppReportsPutGroup: PreviewAppReportsPutGroupSchema,
    PreviewAppReportsPutPeriodDay: PreviewAppReportsPutPeriodDaySchema,
    PreviewAppReportsPutPeriodHour: PreviewAppReportsPutPeriodHourSchema,
    PreviewAppReportsPutPeriodMonth: PreviewAppReportsPutPeriodMonthSchema,
    PreviewAppReportsPutPeriodQuarter: PreviewAppReportsPutPeriodQuarterSchema,
    PreviewAppReportsPutPeriodWeek: PreviewAppReportsPutPeriodWeekSchema,
    PreviewAppReportsPutPeriodYear: PreviewAppReportsPutPeriodYearSchema,
    PreviewAppReportsPutPeriodicReport: PreviewAppReportsPutPeriodicReportSchema,
    PreviewAppReportsPutRecordAggregation: PreviewAppReportsPutRecordAggregationSchema,
    PreviewAppReportsPutReport: PreviewAppReportsPutReportSchema,
    PreviewAppReportsPutReportResult: PreviewAppReportsPutReportResultSchema,
    PreviewAppReportsPutReportWithChartMode: PreviewAppReportsPutReportWithChartModeSchema,
    PreviewAppReportsPutSort: PreviewAppReportsPutSortSchema,
    PreviewAppSettingsGetIconFileForm: PreviewAppSettingsGetIconFileFormSchema,
    PreviewAppSettingsGetIconPresetForm: PreviewAppSettingsGetIconPresetFormSchema,
    PreviewAppSettingsGetNumberPrecision: PreviewAppSettingsGetNumberPrecisionSchema,
    PreviewAppSettingsGetTitleField: PreviewAppSettingsGetTitleFieldSchema,
    PreviewAppSettingsPutIconFileForm: PreviewAppSettingsPutIconFileFormSchema,
    PreviewAppSettingsPutIconPresetForm: PreviewAppSettingsPutIconPresetFormSchema,
    PreviewAppSettingsPutNumberPrecision: PreviewAppSettingsPutNumberPrecisionSchema,
    PreviewAppSettingsPutTitleField: PreviewAppSettingsPutTitleFieldSchema,
    PreviewAppStatusGetActionForm: PreviewAppStatusGetActionFormSchema,
    PreviewAppStatusGetAssigneeEntityForm: PreviewAppStatusGetAssigneeEntityFormSchema,
    PreviewAppStatusGetExecutableUserEntityForm: PreviewAppStatusGetExecutableUserEntityFormSchema,
    PreviewAppStatusGetStateForm: PreviewAppStatusGetStateFormSchema,
    PreviewAppStatusPutActionForm: PreviewAppStatusPutActionFormSchema,
    PreviewAppStatusPutAssigneeEntityForm: PreviewAppStatusPutAssigneeEntityFormSchema,
    PreviewAppStatusPutExecutableUserEntityForm: PreviewAppStatusPutExecutableUserEntityFormSchema,
    PreviewAppStatusPutStateForm: PreviewAppStatusPutStateFormSchema,
    PreviewAppViewsGetBuiltinCalendarViewOutputForm:
      PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema,
    PreviewAppViewsGetBuiltinListViewOutputForm: PreviewAppViewsGetBuiltinListViewOutputFormSchema,
    PreviewAppViewsGetCalendarViewOutputForm: PreviewAppViewsGetCalendarViewOutputFormSchema,
    PreviewAppViewsGetCustomViewOutputForm: PreviewAppViewsGetCustomViewOutputFormSchema,
    PreviewAppViewsGetListViewOutputForm: PreviewAppViewsGetListViewOutputFormSchema,
    PreviewAppViewsPutCalendarViewForm: PreviewAppViewsPutCalendarViewFormSchema,
    PreviewAppViewsPutCustomViewForm: PreviewAppViewsPutCustomViewFormSchema,
    PreviewAppViewsPutListViewForm: PreviewAppViewsPutListViewFormSchema,
    PreviewAppViewsPutResult: PreviewAppViewsPutResultSchema,
    PreviewFieldAclGetEntityRight: PreviewFieldAclGetEntityRightSchema,
    PreviewFieldAclGetRight: PreviewFieldAclGetRightSchema,
    PreviewFieldAclPutFieldRightEntity: PreviewFieldAclPutFieldRightEntitySchema,
    PreviewFieldAclPutRight: PreviewFieldAclPutRightSchema,
    PreviewFormGetBultinProperties: PreviewFormGetBultinPropertiesSchema,
    PreviewFormGetCalcSimpleProperties: PreviewFormGetCalcSimplePropertiesSchema,
    PreviewFormGetDateSimpleProperties: PreviewFormGetDateSimplePropertiesSchema,
    PreviewFormGetDatetimeSimpleProperties: PreviewFormGetDatetimeSimplePropertiesSchema,
    PreviewFormGetDecimalSimpleProperties: PreviewFormGetDecimalSimplePropertiesSchema,
    PreviewFormGetEditorSimpleProperties: PreviewFormGetEditorSimplePropertiesSchema,
    PreviewFormGetFileSimpleProperties: PreviewFormGetFileSimplePropertiesSchema,
    PreviewFormGetGroupSelectSimpleProperties: PreviewFormGetGroupSelectSimplePropertiesSchema,
    PreviewFormGetLabelProperties: PreviewFormGetLabelPropertiesSchema,
    PreviewFormGetLayoutProperties: PreviewFormGetLayoutPropertiesSchema,
    PreviewFormGetLinkSimpleProperties: PreviewFormGetLinkSimplePropertiesSchema,
    PreviewFormGetLookupSimpleProperties: PreviewFormGetLookupSimplePropertiesSchema,
    PreviewFormGetMultipleLineTextSimpleProperties:
      PreviewFormGetMultipleLineTextSimplePropertiesSchema,
    PreviewFormGetMultipleSelectSimpleProperties:
      PreviewFormGetMultipleSelectSimplePropertiesSchema,
    PreviewFormGetOrganizationSelectSimpleProperties:
      PreviewFormGetOrganizationSelectSimplePropertiesSchema,
    PreviewFormGetReferenceTableLayoutProperties:
      PreviewFormGetReferenceTableLayoutPropertiesSchema,
    PreviewFormGetSingleLineTextSimpleProperties:
      PreviewFormGetSingleLineTextSimplePropertiesSchema,
    PreviewFormGetSingleSelectSimpleProperties: PreviewFormGetSingleSelectSimplePropertiesSchema,
    PreviewFormGetSpacerProperties: PreviewFormGetSpacerPropertiesSchema,
    PreviewFormGetSubTableLayoutProperties: PreviewFormGetSubTableLayoutPropertiesSchema,
    PreviewFormGetTimeSimpleProperties: PreviewFormGetTimeSimplePropertiesSchema,
    PreviewFormGetUserSelectSimpleProperties: PreviewFormGetUserSelectSimplePropertiesSchema,
    PreviewRecordAclGetEntityRight: PreviewRecordAclGetEntityRightSchema,
    PreviewRecordAclGetRight: PreviewRecordAclGetRightSchema,
    PreviewRecordAclPutEntityRightForm: PreviewRecordAclPutEntityRightFormSchema,
    PreviewRecordAclPutRightForm: PreviewRecordAclPutRightFormSchema,
    RadioButtonSimpleValue: RadioButtonSimpleValueSchema,
    RawRecordIdSimpleValue: RawRecordIdSimpleValueSchema,
    RecordAclGetEntityRight: RecordAclGetEntityRightSchema,
    RecordAclGetRight: RecordAclGetRightSchema,
    RecordAclPutEntityRightForm: RecordAclPutEntityRightFormSchema,
    RecordAclPutRightForm: RecordAclPutRightFormSchema,
    RecordCommentPostMentionForm: RecordCommentPostMentionFormSchema,
    RecordCommentsGetCommentOutputForm: RecordCommentsGetCommentOutputFormSchema,
    RecordCommentsGetMentionOutputForm: RecordCommentsGetMentionOutputFormSchema,
    RecordIdSimpleValue: RecordIdSimpleValueSchema,
    RecordObject: RecordObjectSchema,
    RecordPutUpdateKey: RecordPutUpdateKeySchema,
    RecordWritableObject: RecordWritableObjectSchema,
    RecordsAclEvaluateGetField: RecordsAclEvaluateGetFieldSchema,
    RecordsAclEvaluateGetRight: RecordsAclEvaluateGetRightSchema,
    RecordsPutRecordBean: RecordsPutRecordBeanSchema,
    RecordsPutRecordForm: RecordsPutRecordFormSchema,
    RecordsPutUpdateKey: RecordsPutUpdateKeySchema,
    RecordsPutUpsertRecordBean: RecordsPutUpsertRecordBeanSchema,
    RecordsStatusPutRecordsStatusPutFormRecord: RecordsStatusPutRecordsStatusPutFormRecordSchema,
    RecordsStatusPutRecordsStatusPutOutputFormRecord:
      RecordsStatusPutRecordsStatusPutOutputFormRecordSchema,
    RevisionSimpleValue: RevisionSimpleValueSchema,
    SearchPostField: SearchPostFieldSchema,
    SearchPostHit: SearchPostHitSchema,
    SearchPostQueryForm: SearchPostQueryFormSchema,
    SearchPostScopeForm: SearchPostScopeFormSchema,
    SimpleRowValue: SimpleRowValueSchema,
    SimpleRowWritableValue: SimpleRowWritableValueSchema,
    SimpleTableValue: SimpleTableValueSchema,
    SingleFileSimpleValue: SingleFileSimpleValueSchema,
    SingleLineTextSimpleValue: SingleLineTextSimpleValueSchema,
    SingleSelectSimpleValue: SingleSelectSimpleValueSchema,
    SpaceGetAttachedApp: SpaceGetAttachedAppSchema,
    SpaceMembersGetGroupBean: SpaceMembersGetGroupBeanSchema,
    SpaceMembersGetOrganizationBean: SpaceMembersGetOrganizationBeanSchema,
    SpaceMembersGetUserBean: SpaceMembersGetUserBeanSchema,
    SpaceMembersPutMemberForm: SpaceMembersPutMemberFormSchema,
    SpaceThreadCommentPostFileForm: SpaceThreadCommentPostFileFormSchema,
    SpaceThreadCommentPostMentionForm: SpaceThreadCommentPostMentionFormSchema,
    SpacesStatisticsGetSpaceForm: SpacesStatisticsGetSpaceFormSchema,
    StatusAssigneeSimpleValue: StatusAssigneeSimpleValueSchema,
    StatusSimpleValue: StatusSimpleValueSchema,
    TemplateSpacePostMemberForm: TemplateSpacePostMemberFormSchema,
    TimeSimpleValue: TimeSimpleValueSchema,
    UserEntitySimpleValue: UserEntitySimpleValueSchema,
    UserSelectSimpleValue: UserSelectSimpleValueSchema,
  })
  .get('/k/guest/:guestSpaceId/v1/app.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppForGuestSpaceParams,
    query: KModel.getAppForGuestSpaceQuery,
    response: { 200: KModel.getAppForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app (guest space)',
      description:
        'Gets general information of an App, including the name, description, related Space, creator and updater information.',
      operationId: 'getAppForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/acl.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppAclForGuestSpaceParams,
    query: KModel.getAppAclForGuestSpaceQuery,
    response: { 200: KModel.getAppAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app acl (guest space)',
      description: 'Gets the App permissions of an App.',
      operationId: 'getAppAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/app/acl.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putAppAclForGuestSpaceParams,
    body: KModel.putAppAclForGuestSpaceBody,
    response: { 200: KModel.putAppAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Put app acl (guest space)',
      description: 'Updates the App permissions of an App.',
      operationId: 'putAppAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/actions.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppActionsForGuestSpaceParams,
    query: KModel.getAppActionsForGuestSpaceQuery,
    response: { 200: KModel.getAppActionsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app actions (guest space)',
      description: 'Gets the Action settings of the App.',
      operationId: 'getAppActionsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/adminNotes.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppAdminNotesForGuestSpaceParams,
    query: KModel.getAppAdminNotesForGuestSpaceQuery,
    response: { 200: KModel.getAppAdminNotesForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app admin notes (guest space)',
      description: 'Gets notes for app administrator and their settings.',
      operationId: 'getAppAdminNotesForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/customize.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppCustomizeForGuestSpaceParams,
    query: KModel.getAppCustomizeForGuestSpaceQuery,
    response: { 200: KModel.getAppCustomizeForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app customize (guest space)',
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
      operationId: 'getAppCustomizeForGuestSpace',
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/form/fields.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppFormFieldsForGuestSpaceParams,
    query: KModel.getAppFormFieldsForGuestSpaceQuery,
    response: { 200: KModel.getAppFormFieldsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app form fields (guest space)',
      description: 'Gets the list of fields and field settings of an App.',
      operationId: 'getAppFormFieldsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/form/layout.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppFormLayoutForGuestSpaceParams,
    query: KModel.getAppFormLayoutForGuestSpaceQuery,
    response: { 200: KModel.getAppFormLayoutForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app form layout (guest space)',
      description: 'Gets the field layout info of a form in an App.',
      operationId: 'getAppFormLayoutForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/app/move.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postAppMoveForGuestSpaceParams,
    body: KModel.postAppMoveForGuestSpaceBody,
    response: { 200: KModel.postAppMoveForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Post app move (guest space)',
      description: 'Changes the Space where an App belongs to.',
      operationId: 'postAppMoveForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/notifications/general.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppNotificationsGeneralForGuestSpaceParams,
    query: KModel.getAppNotificationsGeneralForGuestSpaceQuery,
    response: {
      200: KModel.getAppNotificationsGeneralForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['APPS'],
      summary: 'Get app notifications general (guest space)',
      description: 'Gets the General Notification settings of the App.',
      operationId: 'getAppNotificationsGeneralForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/notifications/perRecord.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppNotificationsPerRecordForGuestSpaceParams,
    query: KModel.getAppNotificationsPerRecordForGuestSpaceQuery,
    response: {
      200: KModel.getAppNotificationsPerRecordForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['APPS'],
      summary: 'Get app notifications per record (guest space)',
      description: 'Gets the Per Record Notification settings of the App.',
      operationId: 'getAppNotificationsPerRecordForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/notifications/reminder.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppNotificationsReminderForGuestSpaceParams,
    query: KModel.getAppNotificationsReminderForGuestSpaceQuery,
    response: {
      200: KModel.getAppNotificationsReminderForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['APPS'],
      summary: 'Get app notifications reminder (guest space)',
      description: 'Gets the Reminder Notification settings of the App.',
      operationId: 'getAppNotificationsReminderForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/plugins.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppPluginsForGuestSpaceParams,
    query: KModel.getAppPluginsForGuestSpaceQuery,
    response: { 200: KModel.getAppPluginsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app plugins (guest space)',
      description: 'Gets the list of Plug-ins added to an App.',
      operationId: 'getAppPluginsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/reports.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppReportsForGuestSpaceParams,
    query: KModel.getAppReportsForGuestSpaceQuery,
    response: { 200: KModel.getAppReportsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app reports (guest space)',
      description: 'Gets the Graph settings of the App.',
      operationId: 'getAppReportsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/settings.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppSettingsForGuestSpaceParams,
    query: KModel.getAppSettingsForGuestSpaceQuery,
    response: { 200: KModel.getAppSettingsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app settings (guest space)',
      description: 'Gets the description, name, icon, revision and color theme of an App.',
      operationId: 'getAppSettingsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/status.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppStatusForGuestSpaceParams,
    query: KModel.getAppStatusForGuestSpaceQuery,
    response: { 200: KModel.getAppStatusForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app status (guest space)',
      description: 'Gets the process management settings of an App.',
      operationId: 'getAppStatusForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/app/views.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppViewsForGuestSpaceParams,
    query: KModel.getAppViewsForGuestSpaceQuery,
    response: { 200: KModel.getAppViewsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app views (guest space)',
      description: 'Gets the View settings of an App.',
      operationId: 'getAppViewsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/apps.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppsForGuestSpaceParams,
    query: KModel.getAppsForGuestSpaceQuery,
    response: { 200: KModel.getAppsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get apps (guest space)',
      description:
        'Gets general information of multiple Apps, including the name, description, related Space, creator and updater information.',
      operationId: 'getAppsForGuestSpace',
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/apps/statistics.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getAppsStatisticsForGuestSpaceParams,
    query: KModel.getAppsStatisticsForGuestSpaceQuery,
    response: { 200: KModel.getAppsStatisticsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get apps statistics (guest space)',
      operationId: 'getAppsStatisticsForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/bulkRequest.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postBulkRequestForGuestSpaceParams,
    body: KModel.postBulkRequestForGuestSpaceBody,
    response: { 200: KModel.postBulkRequestForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['BULKREQUESTS'],
      summary: 'Post bulk request (guest space)',
      description: 'Runs multiple API requests sequentially to multiple Apps.',
      operationId: 'postBulkRequestForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/field/acl.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getFieldAclForGuestSpaceParams,
    query: KModel.getFieldAclForGuestSpaceQuery,
    response: { 200: KModel.getFieldAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['FIELDS'],
      summary: 'Get field acl (guest space)',
      description: 'Gets the Field permission settings of an App.',
      operationId: 'getFieldAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/field/acl.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putFieldAclForGuestSpaceParams,
    body: KModel.putFieldAclForGuestSpaceBody,
    response: { 200: KModel.putFieldAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['FIELDS'],
      summary: 'Put field acl (guest space)',
      description: 'Updates the Field permission settings of an App.',
      operationId: 'putFieldAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/file.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.downloadFileForGuestSpaceParams,
    query: KModel.downloadFileForGuestSpaceQuery,
    response: { 200: t.Void(), '4XX': 'KintoneError' },
    detail: {
      tags: ['FILES'],
      summary: 'Download file (guest space)',
      description: 'Downloads files from an attachment field in an app.',
      operationId: 'downloadFileForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:file:read'] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/file.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.uploadFileForGuestSpaceParams,
    body: KModel.uploadFileForGuestSpaceBody,
    response: { 200: KModel.uploadFileForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['FILES'],
      summary: 'Upload file (guest space)',
      description: 'Uploads a file to Kintone.',
      operationId: 'uploadFileForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:file:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/form.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getFormForGuestSpaceParams,
    query: KModel.getFormForGuestSpaceQuery,
    response: { 200: KModel.getFormForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['FORMS'],
      summary: 'Get form (guest space)',
      description: 'Retrieves the form details of an app.',
      operationId: 'getFormForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/guests.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postGuestsForGuestSpaceParams,
    body: KModel.postGuestsForGuestSpaceBody,
    response: { 200: KModel.postGuestsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['GUESTS'],
      summary: 'Post guests (guest space)',
      description: 'Adds Guest users to Kintone.',
      operationId: 'postGuestsForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .delete('/k/guest/:guestSpaceId/v1/guests.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.deleteGuestsForGuestSpaceParams,
    body: KModel.deleteGuestsForGuestSpaceBody,
    response: { 200: KModel.deleteGuestsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['GUESTS'],
      summary: 'Delete guests (guest space)',
      description: 'Deletes a Guest user from Kintone.',
      operationId: 'deleteGuestsForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/plugin.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPluginForGuestSpaceParams,
    body: KModel.putPluginForGuestSpaceBody,
    response: { 200: KModel.putPluginForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Put plugin (guest space)',
      description: 'Updates an imported plug-in in Kintone.',
      operationId: 'putPluginForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/plugin.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.installPluginForGuestSpaceParams,
    body: KModel.installPluginForGuestSpaceBody,
    response: { 200: KModel.installPluginForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Install plugin (guest space)',
      description: 'Imports a plug-in into Kintone.',
      operationId: 'installPluginForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .delete('/k/guest/:guestSpaceId/v1/plugin.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.uninstallPluginForGuestSpaceParams,
    body: KModel.uninstallPluginForGuestSpaceBody,
    response: { 200: KModel.uninstallPluginForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Uninstall plugin (guest space)',
      description: 'Uninstalls a plug-in from the Kintone environment.',
      operationId: 'uninstallPluginForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/plugin/apps.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPluginAppsForGuestSpaceParams,
    query: KModel.getPluginAppsForGuestSpaceQuery,
    response: { 200: KModel.getPluginAppsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Get plugin apps (guest space)',
      description: 'Gets Apps that have the specified plug-In added.',
      operationId: 'getPluginAppsForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/plugins.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPluginsForGuestSpaceParams,
    query: KModel.getPluginsForGuestSpaceQuery,
    response: { 200: KModel.getPluginsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Get plugins (guest space)',
      description: 'Gets the list of plug-ins imported into Kintone.',
      operationId: 'getPluginsForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/plugins/required.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPluginsRequiredForGuestSpaceParams,
    query: KModel.getPluginsRequiredForGuestSpaceQuery,
    response: { 200: KModel.getPluginsRequiredForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Get plugins required (guest space)',
      description:
        'Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps.',
      operationId: 'getPluginsRequiredForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/preview/app.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postPreviewAppForGuestSpaceParams,
    body: KModel.postPreviewAppForGuestSpaceBody,
    response: { 200: KModel.postPreviewAppForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Post preview app (guest space)',
      description: 'Creates a preview App.',
      operationId: 'postPreviewAppForGuestSpace',
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/acl.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppAclForGuestSpaceParams,
    query: KModel.getPreviewAppAclForGuestSpaceQuery,
    response: { 200: KModel.getPreviewAppAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app acl (guest space)',
      description: 'Gets the App permissions of an App.',
      operationId: 'getPreviewAppAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/app/acl.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewAppAclForGuestSpaceParams,
    body: KModel.putPreviewAppAclForGuestSpaceBody,
    response: { 200: KModel.putPreviewAppAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app acl (guest space)',
      description: 'Updates the App permissions of an App.',
      operationId: 'putPreviewAppAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/actions.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppActionsForGuestSpaceParams,
    query: KModel.getPreviewAppActionsForGuestSpaceQuery,
    response: { 200: KModel.getPreviewAppActionsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app actions (guest space)',
      description: 'Gets the Action settings of the App.',
      operationId: 'getPreviewAppActionsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/app/actions.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewAppActionsForGuestSpaceParams,
    body: KModel.putPreviewAppActionsForGuestSpaceBody,
    response: { 200: KModel.putPreviewAppActionsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app actions (guest space)',
      description: 'Updates the Action settings of the App.',
      operationId: 'putPreviewAppActionsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/adminNotes.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppAdminNotesForGuestSpaceParams,
    query: KModel.getPreviewAppAdminNotesForGuestSpaceQuery,
    response: {
      200: KModel.getPreviewAppAdminNotesForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app admin notes (guest space)',
      description: 'Gets notes for app administrator and their settings.',
      operationId: 'getPreviewAppAdminNotesForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/app/adminNotes.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewAppAdminNotesForGuestSpaceParams,
    body: KModel.putPreviewAppAdminNotesForGuestSpaceBody,
    response: {
      200: KModel.putPreviewAppAdminNotesForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app admin notes (guest space)',
      description: 'Update the notes for App administrators and their settings.',
      operationId: 'putPreviewAppAdminNotesForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/customize.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppCustomizeForGuestSpaceParams,
    query: KModel.getPreviewAppCustomizeForGuestSpaceQuery,
    response: { 200: KModel.getPreviewAppCustomizeForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app customize (guest space)',
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
      operationId: 'getPreviewAppCustomizeForGuestSpace',
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/app/customize.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewAppCustomizeForGuestSpaceParams,
    body: KModel.putPreviewAppCustomizeForGuestSpaceBody,
    response: { 200: KModel.putPreviewAppCustomizeForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app customize (guest space)',
      description: 'Updates the JavaScript and CSS Customization settings of an App.',
      operationId: 'putPreviewAppCustomizeForGuestSpace',
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/deploy.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppDeployForGuestSpaceParams,
    query: KModel.getPreviewAppDeployForGuestSpaceQuery,
    response: { 200: KModel.getPreviewAppDeployForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app deploy (guest space)',
      description: 'Gets the deployment status of the App settings for multiple Apps.',
      operationId: 'getPreviewAppDeployForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/preview/app/deploy.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.deployAppForGuestSpaceParams,
    body: KModel.deployAppForGuestSpaceBody,
    response: { 200: KModel.deployAppForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Deploy app (guest space)',
      description: 'Updates the settings of a pre-live App to the live App.',
      operationId: 'deployAppForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/form/fields.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppFormFieldsForGuestSpaceParams,
    query: KModel.getPreviewAppFormFieldsForGuestSpaceQuery,
    response: {
      200: KModel.getPreviewAppFormFieldsForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app form fields (guest space)',
      description: 'Gets the list of fields and field settings of an App.',
      operationId: 'getPreviewAppFormFieldsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/app/form/fields.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewAppFormFieldsForGuestSpaceParams,
    body: KModel.putPreviewAppFormFieldsForGuestSpaceBody,
    response: {
      200: KModel.putPreviewAppFormFieldsForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app form fields (guest space)',
      description: 'Updates the field settings of fields in a form of an App.',
      operationId: 'putPreviewAppFormFieldsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/preview/app/form/fields.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postPreviewAppFormFieldsForGuestSpaceParams,
    body: KModel.postPreviewAppFormFieldsForGuestSpaceBody,
    response: {
      200: KModel.postPreviewAppFormFieldsForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Post preview app form fields (guest space)',
      description: 'Adds fields to a form of an App.',
      operationId: 'postPreviewAppFormFieldsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .delete('/k/guest/:guestSpaceId/v1/preview/app/form/fields.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.deletePreviewAppFormFieldsForGuestSpaceParams,
    body: KModel.deletePreviewAppFormFieldsForGuestSpaceBody,
    response: {
      200: KModel.deletePreviewAppFormFieldsForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Delete preview app form fields (guest space)',
      description: 'Deletes fields from a form of an App.',
      operationId: 'deletePreviewAppFormFieldsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/form/layout.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppFormLayoutForGuestSpaceParams,
    query: KModel.getPreviewAppFormLayoutForGuestSpaceQuery,
    response: {
      200: KModel.getPreviewAppFormLayoutForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app form layout (guest space)',
      description: 'Gets the field layout info of a form in an App.',
      operationId: 'getPreviewAppFormLayoutForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/app/form/layout.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewAppFormLayoutForGuestSpaceParams,
    body: KModel.putPreviewAppFormLayoutForGuestSpaceBody,
    response: {
      200: KModel.putPreviewAppFormLayoutForGuestSpaceResponse200,
      '4XX': 'KintoneError',
    },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app form layout (guest space)',
      description: 'Updates the field layout info of a form in an App.',
      operationId: 'putPreviewAppFormLayoutForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/general.json',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: KModel.getPreviewAppNotificationsGeneralForGuestSpaceParams,
      query: KModel.getPreviewAppNotificationsGeneralForGuestSpaceQuery,
      response: {
        200: KModel.getPreviewAppNotificationsGeneralForGuestSpaceResponse200,
        '4XX': 'KintoneError',
      },
      detail: {
        tags: ['PREVIEWS'],
        summary: 'Get preview app notifications general (guest space)',
        description: 'Gets the General Notification settings of the App.',
        operationId: 'getPreviewAppNotificationsGeneralForGuestSpace',
        security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      },
    },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/general.json',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: KModel.putPreviewAppNotificationsGeneralForGuestSpaceParams,
      body: KModel.putPreviewAppNotificationsGeneralForGuestSpaceBody,
      response: {
        200: KModel.putPreviewAppNotificationsGeneralForGuestSpaceResponse200,
        '4XX': 'KintoneError',
      },
      detail: {
        tags: ['PREVIEWS'],
        summary: 'Put preview app notifications general (guest space)',
        description: 'Updates the General Notification settings of the App.',
        operationId: 'putPreviewAppNotificationsGeneralForGuestSpace',
        security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      },
    },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/perRecord.json',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: KModel.getPreviewAppNotificationsPerRecordForGuestSpaceParams,
      query: KModel.getPreviewAppNotificationsPerRecordForGuestSpaceQuery,
      response: {
        200: KModel.getPreviewAppNotificationsPerRecordForGuestSpaceResponse200,
        '4XX': 'KintoneError',
      },
      detail: {
        tags: ['PREVIEWS'],
        summary: 'Get preview app notifications per record (guest space)',
        description: 'Gets the Per Record Notification settings of the App.',
        operationId: 'getPreviewAppNotificationsPerRecordForGuestSpace',
        security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      },
    },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/perRecord.json',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: KModel.putPreviewAppNotificationsPerRecordForGuestSpaceParams,
      body: KModel.putPreviewAppNotificationsPerRecordForGuestSpaceBody,
      response: {
        200: KModel.putPreviewAppNotificationsPerRecordForGuestSpaceResponse200,
        '4XX': 'KintoneError',
      },
      detail: {
        tags: ['PREVIEWS'],
        summary: 'Put preview app notifications per record (guest space)',
        description: 'Updates the Per Record Notification settings of the App.',
        operationId: 'putPreviewAppNotificationsPerRecordForGuestSpace',
        security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      },
    },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/reminder.json',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: KModel.getPreviewAppNotificationsReminderForGuestSpaceParams,
      query: KModel.getPreviewAppNotificationsReminderForGuestSpaceQuery,
      response: {
        200: KModel.getPreviewAppNotificationsReminderForGuestSpaceResponse200,
        '4XX': 'KintoneError',
      },
      detail: {
        tags: ['PREVIEWS'],
        summary: 'Get preview app notifications reminder (guest space)',
        description: 'Gets the Reminder Notification settings of the App.',
        operationId: 'getPreviewAppNotificationsReminderForGuestSpace',
        security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
      },
    },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/reminder.json',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: KModel.putPreviewAppNotificationsReminderForGuestSpaceParams,
      body: KModel.putPreviewAppNotificationsReminderForGuestSpaceBody,
      response: {
        200: KModel.putPreviewAppNotificationsReminderForGuestSpaceResponse200,
        '4XX': 'KintoneError',
      },
      detail: {
        tags: ['PREVIEWS'],
        summary: 'Put preview app notifications reminder (guest space)',
        description: 'Updates the Reminder Notification settings of the App.',
        operationId: 'putPreviewAppNotificationsReminderForGuestSpace',
        security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
      },
    },
  )
  .get('/k/guest/:guestSpaceId/v1/preview/app/plugins.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppPluginsForGuestSpaceParams,
    query: KModel.getPreviewAppPluginsForGuestSpaceQuery,
    response: { 200: KModel.getPreviewAppPluginsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app plugins (guest space)',
      description: 'Gets the list of Plug-ins added to an App.',
      operationId: 'getPreviewAppPluginsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/preview/app/plugins.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postPreviewAppPluginsForGuestSpaceParams,
    body: KModel.postPreviewAppPluginsForGuestSpaceBody,
    response: { 200: KModel.postPreviewAppPluginsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Post preview app plugins (guest space)',
      description: 'Adds Plug-ins to an App.',
      operationId: 'postPreviewAppPluginsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/reports.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppReportsForGuestSpaceParams,
    query: KModel.getPreviewAppReportsForGuestSpaceQuery,
    response: { 200: KModel.getPreviewAppReportsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app reports (guest space)',
      description: 'Gets the Graph settings of the App.',
      operationId: 'getPreviewAppReportsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/app/reports.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewAppReportsForGuestSpaceParams,
    body: KModel.putPreviewAppReportsForGuestSpaceBody,
    response: { 200: KModel.putPreviewAppReportsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app reports (guest space)',
      description: 'Updates the Graph settings of the App.',
      operationId: 'putPreviewAppReportsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/settings.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppSettingsForGuestSpaceParams,
    query: KModel.getPreviewAppSettingsForGuestSpaceQuery,
    response: { 200: KModel.getPreviewAppSettingsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app settings (guest space)',
      description: 'Gets the description, name, icon, revision and color theme of an App.',
      operationId: 'getPreviewAppSettingsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/app/settings.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewAppSettingsForGuestSpaceParams,
    body: KModel.putPreviewAppSettingsForGuestSpaceBody,
    response: { 200: KModel.putPreviewAppSettingsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app settings (guest space)',
      description: 'Updates the description, name, icon, revision and color theme of an App.',
      operationId: 'putPreviewAppSettingsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/status.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppStatusForGuestSpaceParams,
    query: KModel.getPreviewAppStatusForGuestSpaceQuery,
    response: { 200: KModel.getPreviewAppStatusForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app status (guest space)',
      description: 'Gets the process management settings of an App.',
      operationId: 'getPreviewAppStatusForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/app/status.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewAppStatusForGuestSpaceParams,
    body: KModel.putPreviewAppStatusForGuestSpaceBody,
    response: { 200: KModel.putPreviewAppStatusForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app status (guest space)',
      description: 'Updates the process management settings of an App.',
      operationId: 'putPreviewAppStatusForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/app/views.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewAppViewsForGuestSpaceParams,
    query: KModel.getPreviewAppViewsForGuestSpaceQuery,
    response: { 200: KModel.getPreviewAppViewsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app views (guest space)',
      description: 'Gets the View settings of an App.',
      operationId: 'getPreviewAppViewsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/app/views.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewAppViewsForGuestSpaceParams,
    body: KModel.putPreviewAppViewsForGuestSpaceBody,
    response: { 200: KModel.putPreviewAppViewsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app views (guest space)',
      description: 'Updates the View settings of an App.',
      operationId: 'putPreviewAppViewsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/field/acl.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewFieldAclForGuestSpaceParams,
    query: KModel.getPreviewFieldAclForGuestSpaceQuery,
    response: { 200: KModel.getPreviewFieldAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview field acl (guest space)',
      description: 'Gets the Field permission settings of an App.',
      operationId: 'getPreviewFieldAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/field/acl.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewFieldAclForGuestSpaceParams,
    body: KModel.putPreviewFieldAclForGuestSpaceBody,
    response: { 200: KModel.putPreviewFieldAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview field acl (guest space)',
      description: 'Updates the Field permission settings of an App.',
      operationId: 'putPreviewFieldAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/form.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewFormForGuestSpaceParams,
    query: KModel.getPreviewFormForGuestSpaceQuery,
    response: { 200: KModel.getPreviewFormForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview form (guest space)',
      description: 'Retrieves the form details of an app.',
      operationId: 'getPreviewFormForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/preview/record/acl.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getPreviewRecordAclForGuestSpaceParams,
    query: KModel.getPreviewRecordAclForGuestSpaceQuery,
    response: { 200: KModel.getPreviewRecordAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview record acl (guest space)',
      description: 'Gets the Record permission settings of an App.',
      operationId: 'getPreviewRecordAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/preview/record/acl.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putPreviewRecordAclForGuestSpaceParams,
    body: KModel.putPreviewRecordAclForGuestSpaceBody,
    response: { 200: KModel.putPreviewRecordAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview record acl (guest space)',
      description: 'Updates the Record permission settings of an App.',
      operationId: 'putPreviewRecordAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/record.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getRecordForGuestSpaceParams,
    query: KModel.getRecordForGuestSpaceQuery,
    response: { 200: KModel.getRecordForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get record (guest space)',
      description:
        'Retrieves details of 1 record from an App by specifying the App ID and Record ID.',
      operationId: 'getRecordForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/record.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putRecordForGuestSpaceParams,
    body: KModel.putRecordForGuestSpaceBody,
    response: { 200: KModel.putRecordForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put record (guest space)',
      description:
        'Updates details of 1 record in an App by specifying its record number, or a different unique key.',
      operationId: 'putRecordForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/record.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postRecordForGuestSpaceParams,
    body: KModel.postRecordForGuestSpaceBody,
    response: { 200: KModel.postRecordForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Post record (guest space)',
      description: 'Adds 1 record to an App.',
      operationId: 'postRecordForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/record/acl.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getRecordAclForGuestSpaceParams,
    query: KModel.getRecordAclForGuestSpaceQuery,
    response: { 200: KModel.getRecordAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get record acl (guest space)',
      description: 'Gets the Record permission settings of an App.',
      operationId: 'getRecordAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/record/acl.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putRecordAclForGuestSpaceParams,
    body: KModel.putRecordAclForGuestSpaceBody,
    response: { 200: KModel.putRecordAclForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put record acl (guest space)',
      description: 'Updates the Record permission settings of an App.',
      operationId: 'putRecordAclForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/record/assignees.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putRecordAssigneesForGuestSpaceParams,
    body: KModel.putRecordAssigneesForGuestSpaceBody,
    response: { 200: KModel.putRecordAssigneesForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put record assignees (guest space)',
      description:
        'Updates the Assignees of a Record status, that was set with the Process Management feature.',
      operationId: 'putRecordAssigneesForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/record/comment.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postRecordCommentForGuestSpaceParams,
    body: KModel.postRecordCommentForGuestSpaceBody,
    response: { 200: KModel.postRecordCommentForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Post record comment (guest space)',
      description: 'Add a comment to a record in an App.',
      operationId: 'postRecordCommentForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .delete('/k/guest/:guestSpaceId/v1/record/comment.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.deleteRecordCommentForGuestSpaceParams,
    body: KModel.deleteRecordCommentForGuestSpaceBody,
    response: { 200: KModel.deleteRecordCommentForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Delete record comment (guest space)',
      description: 'Delete a comment in a record in an app.',
      operationId: 'deleteRecordCommentForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/record/comments.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getRecordCommentsForGuestSpaceParams,
    query: KModel.getRecordCommentsForGuestSpaceQuery,
    response: { 200: KModel.getRecordCommentsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get record comments (guest space)',
      description: 'Retrieves multiple comments from a record in an app.',
      operationId: 'getRecordCommentsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/record/status.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putRecordStatusForGuestSpaceParams,
    body: KModel.putRecordStatusForGuestSpaceBody,
    response: { 200: KModel.putRecordStatusForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put record status (guest space)',
      description:
        'Updates the Status of a record of an App, that was set with the Process Management feature.',
      operationId: 'putRecordStatusForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/records.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getRecordsForGuestSpaceParams,
    query: KModel.getRecordsForGuestSpaceQuery,
    response: { 200: KModel.getRecordsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get records (guest space)',
      description:
        'Retrieves details of multiple records from an App by specifying the App ID and a query string.',
      operationId: 'getRecordsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/records.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putRecordsForGuestSpaceParams,
    body: KModel.putRecordsForGuestSpaceBody,
    response: { 200: KModel.putRecordsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put records (guest space)',
      description:
        'Updates details of multiple records in an App, by specifying their record numbers, or their unique keys.',
      operationId: 'putRecordsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/records.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postRecordsForGuestSpaceParams,
    body: KModel.postRecordsForGuestSpaceBody,
    response: { 200: KModel.postRecordsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Post records (guest space)',
      description: 'Adds multiple records to an App.',
      operationId: 'postRecordsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .delete('/k/guest/:guestSpaceId/v1/records.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.deleteRecordsForGuestSpaceParams,
    body: KModel.deleteRecordsForGuestSpaceBody,
    response: { 200: KModel.deleteRecordsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Delete records (guest space)',
      description: 'Deletes multiple records in an app.',
      operationId: 'deleteRecordsForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/records/acl/evaluate.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getRecordsAclEvaluateForGuestSpaceParams,
    query: KModel.getRecordsAclEvaluateForGuestSpaceQuery,
    response: { 200: KModel.getRecordsAclEvaluateForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get records acl evaluate (guest space)',
      description: "Evaluates the API users permission's for records and fields within an App.",
      operationId: 'getRecordsAclEvaluateForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/records/cursor.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getRecordsCursorForGuestSpaceParams,
    query: KModel.getRecordsCursorForGuestSpaceQuery,
    response: { 200: KModel.getRecordsCursorForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get records cursor (guest space)',
      description: 'Retrieves multiple records from an App by specifying the cursor ID.',
      operationId: 'getRecordsCursorForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/records/cursor.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postRecordsCursorForGuestSpaceParams,
    body: KModel.postRecordsCursorForGuestSpaceBody,
    response: { 200: KModel.postRecordsCursorForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Post records cursor (guest space)',
      description: 'Adds a cursor so that large amount of records can be obtained from an App.',
      operationId: 'postRecordsCursorForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .delete('/k/guest/:guestSpaceId/v1/records/cursor.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.deleteRecordsCursorForGuestSpaceParams,
    body: KModel.deleteRecordsCursorForGuestSpaceBody,
    response: { 200: KModel.deleteRecordsCursorForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Delete records cursor (guest space)',
      description: 'Deletes a cursor by specifying the cursor ID.',
      operationId: 'deleteRecordsCursorForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/records/status.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putRecordsStatusForGuestSpaceParams,
    body: KModel.putRecordsStatusForGuestSpaceBody,
    response: { 200: KModel.putRecordsStatusForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put records status (guest space)',
      description:
        'Updates the Statuses of Multiple records of an App, that were set with the Process Management feature.',
      operationId: 'putRecordsStatusForGuestSpace',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/search.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postSearchForGuestSpaceParams,
    body: KModel.postSearchForGuestSpaceBody,
    response: { 200: KModel.postSearchForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SEARCHS'],
      summary: 'Post search (guest space)',
      description: 'Searches across Kintone, including App records and Thread posts.',
      operationId: 'postSearchForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/space.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getSpaceForGuestSpaceParams,
    query: KModel.getSpaceForGuestSpaceQuery,
    response: { 200: KModel.getSpaceForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Get space (guest space)',
      description: 'Gets information of a Space.',
      operationId: 'getSpaceForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/space.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putSpaceForGuestSpaceParams,
    body: KModel.putSpaceForGuestSpaceBody,
    response: { 200: KModel.putSpaceForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Put space (guest space)',
      description: 'Updates the settings of a Space.',
      operationId: 'putSpaceForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .delete('/k/guest/:guestSpaceId/v1/space.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.deleteSpaceForGuestSpaceParams,
    body: KModel.deleteSpaceForGuestSpaceBody,
    response: { 200: KModel.deleteSpaceForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Delete space (guest space)',
      description: 'Deletes a Space.',
      operationId: 'deleteSpaceForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/space/body.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putSpaceBodyForGuestSpaceParams,
    body: KModel.putSpaceBodyForGuestSpaceBody,
    response: { 200: KModel.putSpaceBodyForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Put space body (guest space)',
      description: 'Updates the body of a Space.',
      operationId: 'putSpaceBodyForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/space/guests.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putSpaceGuestsForGuestSpaceParams,
    body: KModel.putSpaceGuestsForGuestSpaceBody,
    response: { 200: KModel.putSpaceGuestsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Put space guests (guest space)',
      operationId: 'putSpaceGuestsForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/space/members.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getSpaceMembersForGuestSpaceParams,
    query: KModel.getSpaceMembersForGuestSpaceQuery,
    response: { 200: KModel.getSpaceMembersForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Get space members (guest space)',
      description: 'Gets the list of Space Members of a Space.',
      operationId: 'getSpaceMembersForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/space/members.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putSpaceMembersForGuestSpaceParams,
    body: KModel.putSpaceMembersForGuestSpaceBody,
    response: { 200: KModel.putSpaceMembersForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Put space members (guest space)',
      description: 'Updates the Members of a Space.',
      operationId: 'putSpaceMembersForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/guest/:guestSpaceId/v1/space/thread.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.putSpaceThreadForGuestSpaceParams,
    body: KModel.putSpaceThreadForGuestSpaceBody,
    response: { 200: KModel.putSpaceThreadForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Put space thread (guest space)',
      description: 'Updates a Thread of a Space.',
      operationId: 'putSpaceThreadForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/space/thread.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postSpaceThreadForGuestSpaceParams,
    body: KModel.postSpaceThreadForGuestSpaceBody,
    response: { 200: KModel.postSpaceThreadForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Post space thread (guest space)',
      description: 'Adds a Thread in a Space.',
      operationId: 'postSpaceThreadForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/space/thread/comment.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postSpaceThreadCommentForGuestSpaceParams,
    body: KModel.postSpaceThreadCommentForGuestSpaceBody,
    response: { 200: KModel.postSpaceThreadCommentForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Post space thread comment (guest space)',
      description: 'Adds a comment to a Thread of a Space.',
      operationId: 'postSpaceThreadCommentForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/guest/:guestSpaceId/v1/spaces/statistics.json', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KModel.getSpacesStatisticsForGuestSpaceParams,
    query: KModel.getSpacesStatisticsForGuestSpaceQuery,
    response: { 200: KModel.getSpacesStatisticsForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Get spaces statistics (guest space)',
      operationId: 'getSpacesStatisticsForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/guest/:guestSpaceId/v1/template/space.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: KModel.postTemplateSpaceForGuestSpaceParams,
    body: KModel.postTemplateSpaceForGuestSpaceBody,
    response: { 200: KModel.postTemplateSpaceForGuestSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['TEMPLATES'],
      summary: 'Post template space (guest space)',
      description: 'Creates a Space from a Space template.',
      operationId: 'postTemplateSpaceForGuestSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/guest/v1/search.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postSearchForGuestBody,
    response: { 200: KModel.postSearchForGuestResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SEARCHS'],
      summary: 'Post search (all participating guest spaces)',
      description: 'Searches across Kintone, including App records and Thread posts.',
      operationId: 'postSearchForGuest',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/v1/app.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppQuery,
    response: { 200: KModel.getAppResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app',
      description:
        'Gets general information of an App, including the name, description, related Space, creator and updater information.',
      operationId: 'getApp',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/app/acl.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppAclQuery,
    response: { 200: KModel.getAppAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app acl',
      description: 'Gets the App permissions of an App.',
      operationId: 'getAppAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/app/acl.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putAppAclBody,
    response: { 200: KModel.putAppAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Put app acl',
      description: 'Updates the App permissions of an App.',
      operationId: 'putAppAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/app/actions.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppActionsQuery,
    response: { 200: KModel.getAppActionsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app actions',
      description: 'Gets the Action settings of the App.',
      operationId: 'getAppActions',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/app/adminNotes.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppAdminNotesQuery,
    response: { 200: KModel.getAppAdminNotesResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app admin notes',
      description: 'Gets notes for app administrator and their settings.',
      operationId: 'getAppAdminNotes',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .get('/k/v1/app/customize.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppCustomizeQuery,
    response: { 200: KModel.getAppCustomizeResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app customize',
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
      operationId: 'getAppCustomize',
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/app/form/fields.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppFormFieldsQuery,
    response: { 200: KModel.getAppFormFieldsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app form fields',
      description: 'Gets the list of fields and field settings of an App.',
      operationId: 'getAppFormFields',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/app/form/layout.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppFormLayoutQuery,
    response: { 200: KModel.getAppFormLayoutResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app form layout',
      description: 'Gets the field layout info of a form in an App.',
      operationId: 'getAppFormLayout',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .post('/k/v1/app/move.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postAppMoveBody,
    response: { 200: KModel.postAppMoveResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Post app move',
      description: 'Changes the Space where an App belongs to.',
      operationId: 'postAppMove',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/v1/app/notifications/general.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppNotificationsGeneralQuery,
    response: { 200: KModel.getAppNotificationsGeneralResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app notifications general',
      description: 'Gets the General Notification settings of the App.',
      operationId: 'getAppNotificationsGeneral',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/app/notifications/perRecord.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppNotificationsPerRecordQuery,
    response: { 200: KModel.getAppNotificationsPerRecordResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app notifications per record',
      description: 'Gets the Per Record Notification settings of the App.',
      operationId: 'getAppNotificationsPerRecord',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/app/notifications/reminder.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppNotificationsReminderQuery,
    response: { 200: KModel.getAppNotificationsReminderResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app notifications reminder',
      description: 'Gets the Reminder Notification settings of the App.',
      operationId: 'getAppNotificationsReminder',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/app/plugins.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppPluginsQuery,
    response: { 200: KModel.getAppPluginsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app plugins',
      description: 'Gets the list of Plug-ins added to an App.',
      operationId: 'getAppPlugins',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .get('/k/v1/app/reports.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppReportsQuery,
    response: { 200: KModel.getAppReportsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app reports',
      description: 'Gets the Graph settings of the App.',
      operationId: 'getAppReports',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/app/settings.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppSettingsQuery,
    response: { 200: KModel.getAppSettingsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app settings',
      description: 'Gets the description, name, icon, revision and color theme of an App.',
      operationId: 'getAppSettings',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/app/status.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppStatusQuery,
    response: { 200: KModel.getAppStatusResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app status',
      description: 'Gets the process management settings of an App.',
      operationId: 'getAppStatus',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/app/views.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppViewsQuery,
    response: { 200: KModel.getAppViewsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get app views',
      description: 'Gets the View settings of an App.',
      operationId: 'getAppViews',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/apps.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppsQuery,
    response: { 200: KModel.getAppsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get apps',
      description:
        'Gets general information of multiple Apps, including the name, description, related Space, creator and updater information.',
      operationId: 'getApps',
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/apps/statistics.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getAppsStatisticsQuery,
    response: { 200: KModel.getAppsStatisticsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['APPS'],
      summary: 'Get apps statistics',
      operationId: 'getAppsStatistics',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/v1/bulkRequest.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postBulkRequestBody,
    response: { 200: KModel.postBulkRequestResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['BULKREQUESTS'],
      summary: 'Post bulk request',
      description: 'Runs multiple API requests sequentially to multiple Apps.',
      operationId: 'postBulkRequest',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .get('/k/v1/field/acl.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getFieldAclQuery,
    response: { 200: KModel.getFieldAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['FIELDS'],
      summary: 'Get field acl',
      description: 'Gets the Field permission settings of an App.',
      operationId: 'getFieldAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/field/acl.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putFieldAclBody,
    response: { 200: KModel.putFieldAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['FIELDS'],
      summary: 'Put field acl',
      description: 'Updates the Field permission settings of an App.',
      operationId: 'putFieldAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/file.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.downloadFileQuery,
    response: { 200: t.Void(), '4XX': 'KintoneError' },
    detail: {
      tags: ['FILES'],
      summary: 'Download file',
      description: 'Downloads files from an attachment field in an app.',
      operationId: 'downloadFile',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:file:read'] }],
    },
  })
  .post('/k/v1/file.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.uploadFileBody,
    response: { 200: KModel.uploadFileResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['FILES'],
      summary: 'Upload file',
      description: 'Uploads a file to Kintone.',
      operationId: 'uploadFile',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:file:write'] }],
    },
  })
  .get('/k/v1/form.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getFormQuery,
    response: { 200: KModel.getFormResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['FORMS'],
      summary: 'Get form',
      description: 'Retrieves the form details of an app.',
      operationId: 'getForm',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .post('/k/v1/guests.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postGuestsBody,
    response: { 200: KModel.postGuestsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['GUESTS'],
      summary: 'Post guests',
      description: 'Adds Guest users to Kintone.',
      operationId: 'postGuests',
      security: [{ passwordAuth: [] }],
    },
  })
  .delete('/k/v1/guests.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.deleteGuestsBody,
    response: { 200: KModel.deleteGuestsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['GUESTS'],
      summary: 'Delete guests',
      description: 'Deletes a Guest user from Kintone.',
      operationId: 'deleteGuests',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/v1/plugin.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPluginBody,
    response: { 200: KModel.putPluginResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Put plugin',
      description: 'Updates an imported plug-in in Kintone.',
      operationId: 'putPlugin',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/v1/plugin.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.installPluginBody,
    response: { 200: KModel.installPluginResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Install plugin',
      description: 'Imports a plug-in into Kintone.',
      operationId: 'installPlugin',
      security: [{ passwordAuth: [] }],
    },
  })
  .delete('/k/v1/plugin.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.uninstallPluginBody,
    response: { 200: KModel.uninstallPluginResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Uninstall plugin',
      description: 'Uninstalls a plug-in from the Kintone environment.',
      operationId: 'uninstallPlugin',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/v1/plugin/apps.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPluginAppsQuery,
    response: { 200: KModel.getPluginAppsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Get plugin apps',
      description: 'Gets Apps that have the specified plug-In added.',
      operationId: 'getPluginApps',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/v1/plugins.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPluginsQuery,
    response: { 200: KModel.getPluginsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Get plugins',
      description: 'Gets the list of plug-ins imported into Kintone.',
      operationId: 'getPlugins',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/v1/plugins/required.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPluginsRequiredQuery,
    response: { 200: KModel.getPluginsRequiredResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PLUGINS'],
      summary: 'Get plugins required',
      description:
        'Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps.',
      operationId: 'getPluginsRequired',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/v1/preview/app.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postPreviewAppBody,
    response: { 200: KModel.postPreviewAppResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Post preview app',
      description: 'Creates a preview App.',
      operationId: 'postPreviewApp',
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/acl.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppAclQuery,
    response: { 200: KModel.getPreviewAppAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app acl',
      description: 'Gets the App permissions of an App.',
      operationId: 'getPreviewAppAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/acl.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppAclBody,
    response: { 200: KModel.putPreviewAppAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app acl',
      description: 'Updates the App permissions of an App.',
      operationId: 'putPreviewAppAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/actions.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppActionsQuery,
    response: { 200: KModel.getPreviewAppActionsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app actions',
      description: 'Gets the Action settings of the App.',
      operationId: 'getPreviewAppActions',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/actions.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppActionsBody,
    response: { 200: KModel.putPreviewAppActionsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app actions',
      description: 'Updates the Action settings of the App.',
      operationId: 'putPreviewAppActions',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/adminNotes.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppAdminNotesQuery,
    response: { 200: KModel.getPreviewAppAdminNotesResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app admin notes',
      description: 'Gets notes for app administrator and their settings.',
      operationId: 'getPreviewAppAdminNotes',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .put('/k/v1/preview/app/adminNotes.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppAdminNotesBody,
    response: { 200: KModel.putPreviewAppAdminNotesResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app admin notes',
      description: 'Update the notes for App administrators and their settings.',
      operationId: 'putPreviewAppAdminNotes',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .get('/k/v1/preview/app/customize.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppCustomizeQuery,
    response: { 200: KModel.getPreviewAppCustomizeResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app customize',
      description: 'Gets the JavaScript and CSS Customization settings of an App.',
      operationId: 'getPreviewAppCustomize',
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/customize.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppCustomizeBody,
    response: { 200: KModel.putPreviewAppCustomizeResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app customize',
      description: 'Updates the JavaScript and CSS Customization settings of an App.',
      operationId: 'putPreviewAppCustomize',
      security: [{ passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/deploy.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppDeployQuery,
    response: { 200: KModel.getPreviewAppDeployResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app deploy',
      description: 'Gets the deployment status of the App settings for multiple Apps.',
      operationId: 'getPreviewAppDeploy',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .post('/k/v1/preview/app/deploy.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.deployAppBody,
    response: { 200: KModel.deployAppResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Deploy app',
      description: 'Updates the settings of a pre-live App to the live App.',
      operationId: 'deployApp',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/form/fields.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppFormFieldsQuery,
    response: { 200: KModel.getPreviewAppFormFieldsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app form fields',
      description: 'Gets the list of fields and field settings of an App.',
      operationId: 'getPreviewAppFormFields',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/form/fields.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppFormFieldsBody,
    response: { 200: KModel.putPreviewAppFormFieldsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app form fields',
      description: 'Updates the field settings of fields in a form of an App.',
      operationId: 'putPreviewAppFormFields',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .post('/k/v1/preview/app/form/fields.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postPreviewAppFormFieldsBody,
    response: { 200: KModel.postPreviewAppFormFieldsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Post preview app form fields',
      description: 'Adds fields to a form of an App.',
      operationId: 'postPreviewAppFormFields',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .delete('/k/v1/preview/app/form/fields.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.deletePreviewAppFormFieldsBody,
    response: { 200: KModel.deletePreviewAppFormFieldsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Delete preview app form fields',
      description: 'Deletes fields from a form of an App.',
      operationId: 'deletePreviewAppFormFields',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/form/layout.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppFormLayoutQuery,
    response: { 200: KModel.getPreviewAppFormLayoutResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app form layout',
      description: 'Gets the field layout info of a form in an App.',
      operationId: 'getPreviewAppFormLayout',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/form/layout.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppFormLayoutBody,
    response: { 200: KModel.putPreviewAppFormLayoutResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app form layout',
      description: 'Updates the field layout info of a form in an App.',
      operationId: 'putPreviewAppFormLayout',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/notifications/general.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppNotificationsGeneralQuery,
    response: { 200: KModel.getPreviewAppNotificationsGeneralResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app notifications general',
      description: 'Gets the General Notification settings of the App.',
      operationId: 'getPreviewAppNotificationsGeneral',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/notifications/general.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppNotificationsGeneralBody,
    response: { 200: KModel.putPreviewAppNotificationsGeneralResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app notifications general',
      description: 'Updates the General Notification settings of the App.',
      operationId: 'putPreviewAppNotificationsGeneral',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/notifications/perRecord.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppNotificationsPerRecordQuery,
    response: { 200: KModel.getPreviewAppNotificationsPerRecordResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app notifications per record',
      description: 'Gets the Per Record Notification settings of the App.',
      operationId: 'getPreviewAppNotificationsPerRecord',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/notifications/perRecord.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppNotificationsPerRecordBody,
    response: { 200: KModel.putPreviewAppNotificationsPerRecordResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app notifications per record',
      description: 'Updates the Per Record Notification settings of the App.',
      operationId: 'putPreviewAppNotificationsPerRecord',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/notifications/reminder.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppNotificationsReminderQuery,
    response: { 200: KModel.getPreviewAppNotificationsReminderResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app notifications reminder',
      description: 'Gets the Reminder Notification settings of the App.',
      operationId: 'getPreviewAppNotificationsReminder',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/notifications/reminder.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppNotificationsReminderBody,
    response: { 200: KModel.putPreviewAppNotificationsReminderResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app notifications reminder',
      description: 'Updates the Reminder Notification settings of the App.',
      operationId: 'putPreviewAppNotificationsReminder',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/plugins.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppPluginsQuery,
    response: { 200: KModel.getPreviewAppPluginsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app plugins',
      description: 'Gets the list of Plug-ins added to an App.',
      operationId: 'getPreviewAppPlugins',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .post('/k/v1/preview/app/plugins.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postPreviewAppPluginsBody,
    response: { 200: KModel.postPreviewAppPluginsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Post preview app plugins',
      description: 'Adds Plug-ins to an App.',
      operationId: 'postPreviewAppPlugins',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .get('/k/v1/preview/app/reports.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppReportsQuery,
    response: { 200: KModel.getPreviewAppReportsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app reports',
      description: 'Gets the Graph settings of the App.',
      operationId: 'getPreviewAppReports',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/reports.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppReportsBody,
    response: { 200: KModel.putPreviewAppReportsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app reports',
      description: 'Updates the Graph settings of the App.',
      operationId: 'putPreviewAppReports',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/settings.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppSettingsQuery,
    response: { 200: KModel.getPreviewAppSettingsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app settings',
      description: 'Gets the description, name, icon, revision and color theme of an App.',
      operationId: 'getPreviewAppSettings',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/settings.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppSettingsBody,
    response: { 200: KModel.putPreviewAppSettingsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app settings',
      description: 'Updates the description, name, icon, revision and color theme of an App.',
      operationId: 'putPreviewAppSettings',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/status.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppStatusQuery,
    response: { 200: KModel.getPreviewAppStatusResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app status',
      description: 'Gets the process management settings of an App.',
      operationId: 'getPreviewAppStatus',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/status.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppStatusBody,
    response: { 200: KModel.putPreviewAppStatusResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app status',
      description: 'Updates the process management settings of an App.',
      operationId: 'putPreviewAppStatus',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/app/views.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewAppViewsQuery,
    response: { 200: KModel.getPreviewAppViewsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview app views',
      description: 'Gets the View settings of an App.',
      operationId: 'getPreviewAppViews',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/app/views.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewAppViewsBody,
    response: { 200: KModel.putPreviewAppViewsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview app views',
      description: 'Updates the View settings of an App.',
      operationId: 'putPreviewAppViews',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/field/acl.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewFieldAclQuery,
    response: { 200: KModel.getPreviewFieldAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview field acl',
      description: 'Gets the Field permission settings of an App.',
      operationId: 'getPreviewFieldAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/field/acl.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewFieldAclBody,
    response: { 200: KModel.putPreviewFieldAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview field acl',
      description: 'Updates the Field permission settings of an App.',
      operationId: 'putPreviewFieldAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/preview/form.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewFormQuery,
    response: { 200: KModel.getPreviewFormResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview form',
      description: 'Retrieves the form details of an app.',
      operationId: 'getPreviewForm',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .get('/k/v1/preview/record/acl.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getPreviewRecordAclQuery,
    response: { 200: KModel.getPreviewRecordAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Get preview record acl',
      description: 'Gets the Record permission settings of an App.',
      operationId: 'getPreviewRecordAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/preview/record/acl.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putPreviewRecordAclBody,
    response: { 200: KModel.putPreviewRecordAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['PREVIEWS'],
      summary: 'Put preview record acl',
      description: 'Updates the Record permission settings of an App.',
      operationId: 'putPreviewRecordAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .get('/k/v1/record.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getRecordQuery,
    response: { 200: KModel.getRecordResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get record',
      description:
        'Retrieves details of 1 record from an App by specifying the App ID and Record ID.',
      operationId: 'getRecord',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
    },
  })
  .put('/k/v1/record.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putRecordBody,
    response: { 200: KModel.putRecordResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put record',
      description:
        'Updates details of 1 record in an App by specifying its record number, or a different unique key.',
      operationId: 'putRecord',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .post('/k/v1/record.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postRecordBody,
    response: { 200: KModel.postRecordResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Post record',
      description: 'Adds 1 record to an App.',
      operationId: 'postRecord',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .get('/k/v1/record/acl.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getRecordAclQuery,
    response: { 200: KModel.getRecordAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get record acl',
      description: 'Gets the Record permission settings of an App.',
      operationId: 'getRecordAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:read'] }],
    },
  })
  .put('/k/v1/record/acl.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putRecordAclBody,
    response: { 200: KModel.putRecordAclResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put record acl',
      description: 'Updates the Record permission settings of an App.',
      operationId: 'putRecordAcl',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_settings:write'] }],
    },
  })
  .put('/k/v1/record/assignees.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putRecordAssigneesBody,
    response: { 200: KModel.putRecordAssigneesResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put record assignees',
      description:
        'Updates the Assignees of a Record status, that was set with the Process Management feature.',
      operationId: 'putRecordAssignees',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .post('/k/v1/record/async/token.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postRecordAsyncTokenBody,
    response: { 200: KModel.postRecordAsyncTokenResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Post record async token',
      operationId: 'postRecordAsyncToken',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .post('/k/v1/record/comment.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postRecordCommentBody,
    response: { 200: KModel.postRecordCommentResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Post record comment',
      description: 'Add a comment to a record in an App.',
      operationId: 'postRecordComment',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .delete('/k/v1/record/comment.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.deleteRecordCommentBody,
    response: { 200: KModel.deleteRecordCommentResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Delete record comment',
      description: 'Delete a comment in a record in an app.',
      operationId: 'deleteRecordComment',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .get('/k/v1/record/comments.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getRecordCommentsQuery,
    response: { 200: KModel.getRecordCommentsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get record comments',
      description: 'Retrieves multiple comments from a record in an app.',
      operationId: 'getRecordComments',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
    },
  })
  .put('/k/v1/record/status.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putRecordStatusBody,
    response: { 200: KModel.putRecordStatusResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put record status',
      description:
        'Updates the Status of a record of an App, that was set with the Process Management feature.',
      operationId: 'putRecordStatus',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .get('/k/v1/records.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getRecordsQuery,
    response: { 200: KModel.getRecordsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get records',
      description:
        'Retrieves details of multiple records from an App by specifying the App ID and a query string.',
      operationId: 'getRecords',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:read'] }],
    },
  })
  .put('/k/v1/records.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putRecordsBody,
    response: { 200: KModel.putRecordsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put records',
      description:
        'Updates details of multiple records in an App, by specifying their record numbers, or their unique keys.',
      operationId: 'putRecords',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .post('/k/v1/records.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postRecordsBody,
    response: { 200: KModel.postRecordsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Post records',
      description: 'Adds multiple records to an App.',
      operationId: 'postRecords',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .delete('/k/v1/records.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.deleteRecordsBody,
    response: { 200: KModel.deleteRecordsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Delete records',
      description: 'Deletes multiple records in an app.',
      operationId: 'deleteRecords',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .get('/k/v1/records/acl/evaluate.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getRecordsAclEvaluateQuery,
    response: { 200: KModel.getRecordsAclEvaluateResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get records acl evaluate',
      description: "Evaluates the API users permission's for records and fields within an App.",
      operationId: 'getRecordsAclEvaluate',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/v1/records/cursor.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getRecordsCursorQuery,
    response: { 200: KModel.getRecordsCursorResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Get records cursor',
      description: 'Retrieves multiple records from an App by specifying the cursor ID.',
      operationId: 'getRecordsCursor',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .post('/k/v1/records/cursor.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postRecordsCursorBody,
    response: { 200: KModel.postRecordsCursorResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Post records cursor',
      description: 'Adds a cursor so that large amount of records can be obtained from an App.',
      operationId: 'postRecordsCursor',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .delete('/k/v1/records/cursor.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.deleteRecordsCursorBody,
    response: { 200: KModel.deleteRecordsCursorResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Delete records cursor',
      description: 'Deletes a cursor by specifying the cursor ID.',
      operationId: 'deleteRecordsCursor',
      security: [{ apiToken: [] }, { passwordAuth: [] }],
    },
  })
  .put('/k/v1/records/status.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putRecordsStatusBody,
    response: { 200: KModel.putRecordsStatusResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['RECORDS'],
      summary: 'Put records status',
      description:
        'Updates the Statuses of Multiple records of an App, that were set with the Process Management feature.',
      operationId: 'putRecordsStatus',
      security: [{ apiToken: [] }, { passwordAuth: [] }, { oauth2: ['k:app_record:write'] }],
    },
  })
  .post('/k/v1/search.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postSearchBody,
    response: { 200: KModel.postSearchResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SEARCHS'],
      summary: 'Post search',
      description: 'Searches across Kintone, including App records and Thread posts.',
      operationId: 'postSearch',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/v1/space.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getSpaceQuery,
    response: { 200: KModel.getSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Get space',
      description: 'Gets information of a Space.',
      operationId: 'getSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/v1/space.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putSpaceBody,
    response: { 200: KModel.putSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Put space',
      description: 'Updates the settings of a Space.',
      operationId: 'putSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .delete('/k/v1/space.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.deleteSpaceBody,
    response: { 200: KModel.deleteSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Delete space',
      description: 'Deletes a Space.',
      operationId: 'deleteSpace',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/v1/space/body.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putSpaceBodyBody,
    response: { 200: KModel.putSpaceBodyResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Put space body',
      description: 'Updates the body of a Space.',
      operationId: 'putSpaceBody',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/v1/space/members.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getSpaceMembersQuery,
    response: { 200: KModel.getSpaceMembersResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Get space members',
      description: 'Gets the list of Space Members of a Space.',
      operationId: 'getSpaceMembers',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/v1/space/members.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putSpaceMembersBody,
    response: { 200: KModel.putSpaceMembersResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Put space members',
      description: 'Updates the Members of a Space.',
      operationId: 'putSpaceMembers',
      security: [{ passwordAuth: [] }],
    },
  })
  .put('/k/v1/space/thread.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.putSpaceThreadBody,
    response: { 200: KModel.putSpaceThreadResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Put space thread',
      description: 'Updates a Thread of a Space.',
      operationId: 'putSpaceThread',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/v1/space/thread.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postSpaceThreadBody,
    response: { 200: KModel.postSpaceThreadResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Post space thread',
      description: 'Adds a Thread in a Space.',
      operationId: 'postSpaceThread',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/v1/space/thread/comment.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postSpaceThreadCommentBody,
    response: { 200: KModel.postSpaceThreadCommentResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Post space thread comment',
      description: 'Adds a comment to a Thread of a Space.',
      operationId: 'postSpaceThreadComment',
      security: [{ passwordAuth: [] }],
    },
  })
  .get('/k/v1/spaces/statistics.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: KModel.getSpacesStatisticsQuery,
    response: { 200: KModel.getSpacesStatisticsResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['SPACES'],
      summary: 'Get spaces statistics',
      operationId: 'getSpacesStatistics',
      security: [{ passwordAuth: [] }],
    },
  })
  .post('/k/v1/template/space.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: KModel.postTemplateSpaceBody,
    response: { 200: KModel.postTemplateSpaceResponse200, '4XX': 'KintoneError' },
    detail: {
      tags: ['TEMPLATES'],
      summary: 'Post template space',
      description: 'Creates a Space from a Space template.',
      operationId: 'postTemplateSpace',
      security: [{ passwordAuth: [] }],
    },
  })
