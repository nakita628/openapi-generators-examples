import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AppAclPutRightSchema,
  BulkRequestPostRequestFormSchema,
  FieldAclPutRightSchema,
  GuestsPostGuestUserFormSchema,
  PreviewAppAclPutRightSchema,
  PreviewAppActionsPutActionSchema,
  PreviewAppCustomizePutFileContentFormSchema,
  PreviewAppCustomizePutUrlContentFormSchema,
  PreviewAppDeployPostAppFormSchema,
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
  PreviewAppFormLayoutPutGroupRowSchema,
  PreviewAppFormLayoutPutRowSchema,
  PreviewAppFormLayoutPutSubtableRowSchema,
  PreviewAppNotificationsGeneralPutNotificationSchema,
  PreviewAppNotificationsPerRecordPutNotificationSchema,
  PreviewAppNotificationsReminderPutNotificationSchema,
  PreviewAppReportsPutReportSchema,
  PreviewAppReportsPutReportWithChartModeSchema,
  PreviewAppSettingsPutIconFileFormSchema,
  PreviewAppSettingsPutIconPresetFormSchema,
  PreviewAppSettingsPutNumberPrecisionSchema,
  PreviewAppSettingsPutTitleFieldSchema,
  PreviewAppStatusPutActionFormSchema,
  PreviewAppStatusPutStateFormSchema,
  PreviewAppViewsPutCalendarViewFormSchema,
  PreviewAppViewsPutCustomViewFormSchema,
  PreviewAppViewsPutListViewFormSchema,
  PreviewFieldAclPutRightSchema,
  PreviewRecordAclPutRightFormSchema,
  RecordAclPutRightFormSchema,
  RecordCommentPostMentionFormSchema,
  RecordPutUpdateKeySchema,
  RecordsPutRecordFormSchema,
  RecordsStatusPutRecordsStatusPutFormRecordSchema,
  RecordWritableObjectSchema,
  SearchPostQueryFormSchema,
  SearchPostScopeFormSchema,
  SpaceMembersPutMemberFormSchema,
  SpaceThreadCommentPostFileFormSchema,
  SpaceThreadCommentPostMentionFormSchema,
  TemplateSpacePostMemberFormSchema,
} from '../components'

export const kHandler = new Hono()
  .get(
    '/k/guest/:guestSpaceId/v1/app.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    '/k/guest/:guestSpaceId/v1/app/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/app/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        rights: Type.Array(AppAclPutRightSchema, {
          description:
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/actions.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/adminNotes.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    tbValidator('query', Type.Object({ app: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/customize.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/app/form/fields.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/form/layout.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/app/move.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        space: Type.Optional(
          Type.Integer({
            description:
              'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/notifications/general.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/app/notifications/perRecord.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/notifications/reminder.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/plugins.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('JA'),
            Type.Literal('EN'),
            Type.Literal('ZH'),
            Type.Literal('ES'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/reports.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/settings.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/status.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/views.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/apps.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        codes: Type.Optional(Type.Array(Type.String())),
        offset: Type.Optional(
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
        name: Type.Optional(Type.String({ maxLength: 64 })),
        limit: Type.Optional(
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
        ids: Type.Optional(Type.Array(Type.String())),
        spaceIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/apps/statistics.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      Type.Object({ offset: Type.Optional(Type.String()), limit: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/bulkRequest.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        requests: Type.Array(BulkRequestPostRequestFormSchema, {
          description: 'An array of requests. The maximum number of requests is 20.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/field/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/field/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Optional(Type.Integer({ description: 'The App ID.' })),
        rights: Type.Array(FieldAclPutRightSchema, {
          description: 'An array listing data of field permissions. List in order of priority.',
        }),
        id: Type.Optional(Type.Integer()),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/file.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    tbValidator('query', Type.Object({ fileKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/file.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    tbValidator('form', Type.Object({ file: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/form.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/guests.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        guests: Type.Array(GuestsPostGuestUserFormSchema, {
          description: 'A list of Guest user data.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/guests.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        guests: Type.Array(Type.String({ format: 'email' }), {
          description:
            'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/plugin.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        fileKey: Type.String({
          description:
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        }),
        id: Type.String({ description: 'The ID of the plug-in to be updated.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/plugin.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        fileKey: Type.String({
          description:
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/plugin.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({ id: Type.String({ description: 'The ID of the plug-in.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugin/apps.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        offset: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugins.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        offset: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        ids: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugins/required.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      Type.Object({ offset: Type.Optional(Type.String()), limit: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        name: Type.String({ description: 'The App name.\nThe maximum length is 64 characters.' }),
        thread: Type.Optional(
          Type.Integer({
            description:
              'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
          }),
        ),
        space: Type.Optional(
          Type.Integer({ description: 'The Space ID of where the App will be created.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/preview/app/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        rights: Type.Array(PreviewAppAclPutRightSchema, {
          description:
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/actions.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/actions.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        actions: Type.Record(Type.String(), PreviewAppActionsPutActionSchema, {
          description:
            "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/adminNotes.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    tbValidator('query', Type.Object({ app: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/adminNotes.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        content: Type.Optional(
          Type.String({
            maxLength: 10000,
            description:
              'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          }),
        ),
        includeInTemplateAndDuplicates: Type.Optional(
          Type.String({
            description:
              'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/customize.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/preview/app/customize.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        desktop: Type.Optional(
          Type.Object(
            {
              css: Type.Optional(
                Type.Array(
                  Type.Union([
                    PreviewAppCustomizePutUrlContentFormSchema,
                    PreviewAppCustomizePutFileContentFormSchema,
                  ]),
                  { description: 'An array listing data of CSS files for desktop.' },
                ),
              ),
              js: Type.Optional(
                Type.Array(
                  Type.Union([
                    PreviewAppCustomizePutUrlContentFormSchema,
                    PreviewAppCustomizePutFileContentFormSchema,
                  ]),
                  { description: 'An array listing data of JavaScript files.' },
                ),
              ),
            },
            {
              description: 'An object containing data of JavaScript and CSS files for the desktop.',
            },
          ),
        ),
        scope: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('ADMIN'), Type.Literal('NONE')], {
            description:
              'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
          }),
        ),
        mobile: Type.Optional(
          Type.Object(
            {
              css: Type.Optional(
                Type.Array(
                  Type.Union([
                    PreviewAppCustomizePutUrlContentFormSchema,
                    PreviewAppCustomizePutFileContentFormSchema,
                  ]),
                  { description: 'An array listing data of CSS files for mobile.' },
                ),
              ),
              js: Type.Optional(
                Type.Array(
                  Type.Union([
                    PreviewAppCustomizePutUrlContentFormSchema,
                    PreviewAppCustomizePutFileContentFormSchema,
                  ]),
                  { description: 'An array listing data of JavaScript files.' },
                ),
              ),
            },
            {
              description: 'An object containing data of JavaScript and CSS files for the mobile.',
            },
          ),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/deploy.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    tbValidator('query', Type.Object({ apps: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app/deploy.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        revert: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
          }),
        ),
        apps: Type.Array(PreviewAppDeployPostAppFormSchema, {
          description:
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        properties: Type.Record(
          Type.String(),
          Type.Union(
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
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        properties: Type.Record(
          Type.String(),
          Type.Union(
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
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/preview/app/form/fields.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        fields: Type.Array(Type.String(), {
          description:
            'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/form/layout.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/preview/app/form/layout.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        layout: Type.Array(
          Type.Union([
            PreviewAppFormLayoutPutRowSchema,
            PreviewAppFormLayoutPutGroupRowSchema,
            PreviewAppFormLayoutPutSubtableRowSchema,
          ]),
          { description: 'A list of field layouts for each row.' },
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/general.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/general.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        notifyToCommenter: Type.Optional(
          Type.Boolean({
            description:
              'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
          }),
        ),
        notifications: Type.Optional(
          Type.Array(PreviewAppNotificationsGeneralPutNotificationSchema, {
            description:
              'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/perRecord.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/perRecord.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        notifications: Type.Array(PreviewAppNotificationsPerRecordPutNotificationSchema, {
          description:
            'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/reminder.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/notifications/reminder.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        timezone: Type.Optional(
          Type.String({
            description:
              "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
          }),
        ),
        notifications: Type.Optional(
          Type.Array(PreviewAppNotificationsReminderPutNotificationSchema, {
            description:
              'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/plugins.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('JA'),
            Type.Literal('EN'),
            Type.Literal('ZH'),
            Type.Literal('ES'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app/plugins.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        ids: Type.Array(Type.String(), {
          description: 'The Plug-in IDs that will be added to the App.',
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/reports.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/reports.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        reports: Type.Record(
          Type.String(),
          Type.Union(
            [PreviewAppReportsPutReportSchema, PreviewAppReportsPutReportWithChartModeSchema],
            {
              description:
                'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
            },
          ),
          {
            description:
              "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
          },
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/settings.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/settings.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        enableComments: Type.Optional(
          Type.String({ description: 'The **Enable comments** setting.' }),
        ),
        titleField: Type.Optional(PreviewAppSettingsPutTitleFieldSchema),
        icon: Type.Optional(
          Type.Union(
            [PreviewAppSettingsPutIconPresetFormSchema, PreviewAppSettingsPutIconFileFormSchema],
            { description: 'An object containing information of the App icon.' },
          ),
        ),
        description: Type.Optional(
          Type.String({
            maxLength: 10000,
            description:
              'The App description. The maximum character limit is 10,000. HTML tags can be used.',
          }),
        ),
        enableThumbnails: Type.Optional(
          Type.String({ description: 'The **Show thumbnails** setting.' }),
        ),
        enableDuplicateRecord: Type.Optional(
          Type.String({ description: 'The **Enable the feature to "duplicate record"** setting.' }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
        enableInlineRecordEditing: Type.Optional(
          Type.String({ description: 'The **Enable inline record editing** setting.' }),
        ),
        enableBulkDeletion: Type.Optional(
          Type.String({ description: 'The **Enable bulk deletion of records** setting.' }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 64,
            description: 'The App name. The maximum character limit is 64.',
          }),
        ),
        theme: Type.Optional(
          Type.Union(
            [
              Type.Literal('WHITE'),
              Type.Literal('CLIPBOARD'),
              Type.Literal('BINDER'),
              Type.Literal('PENCIL'),
              Type.Literal('CLIPS'),
              Type.Literal('RED'),
              Type.Literal('GREEN'),
              Type.Literal('BLUE'),
              Type.Literal('YELLOW'),
              Type.Literal('BLACK'),
            ],
            {
              description:
                'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
            },
          ),
        ),
        numberPrecision: Type.Optional(PreviewAppSettingsPutNumberPrecisionSchema),
        firstMonthOfFiscalYear: Type.Optional(
          Type.String({
            description:
              'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/status.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/status.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        enable: Type.Optional(
          Type.Boolean({
            description:
              'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
          }),
        ),
        actions: Type.Optional(
          Type.Array(PreviewAppStatusPutActionFormSchema, {
            description: 'An array containing data of the Actions.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
          }),
        ),
        states: Type.Optional(
          Type.Record(Type.String(), PreviewAppStatusPutStateFormSchema, {
            description:
              'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/app/views.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/views.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        views: Type.Record(
          Type.String(),
          Type.Union(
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
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/field/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/preview/field/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Optional(Type.Integer({ description: 'The App ID.' })),
        rights: Type.Array(PreviewFieldAclPutRightSchema, {
          description: 'An array listing data of field permissions. List in order of priority.',
        }),
        id: Type.Optional(Type.Integer()),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/preview/form.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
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
    '/k/guest/:guestSpaceId/v1/preview/record/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/record/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Optional(Type.Integer({ description: 'The App ID.' })),
        rights: Type.Array(PreviewRecordAclPutRightFormSchema, {
          description: 'An array listing data of record permissions. List in order of priority.',
        }),
        id: Type.Optional(Type.Integer()),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/record.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    '/k/guest/:guestSpaceId/v1/record.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        updateKey: Type.Optional(RecordPutUpdateKeySchema),
        record: Type.Optional(
          Type.Record(Type.String(), RecordWritableObjectSchema, {
            description:
              'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          }),
        ),
        id: Type.Optional(
          Type.Integer({
            description:
              'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/record.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        record: Type.Record(Type.String(), RecordWritableObjectSchema, {
          description:
            "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/record/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record/acl.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Optional(Type.Integer({ description: 'The App ID.' })),
        rights: Type.Array(RecordAclPutRightFormSchema, {
          description: 'An array listing data of record permissions. List in order of priority.',
        }),
        id: Type.Optional(Type.Integer()),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record/assignees.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        assignees: Type.Array(Type.String(), {
          description:
            'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
        }),
        id: Type.Integer({ description: 'The Record ID.' }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/record/comment.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        record: Type.Integer({ description: 'The Record ID.' }),
        comment: Type.Object(
          {
            mentions: Type.Optional(
              Type.Array(RecordCommentPostMentionFormSchema, {
                description: 'An array including information to mention other users.',
              }),
            ),
            text: Type.String({
              minLength: 1,
              maxLength: 65535,
              description: 'The comment text.\nThe maximum length is 65,535 characters.',
            }),
          },
          { description: 'An object including comment details.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/record/comment.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        record: Type.Integer({ description: 'The Record ID.' }),
        comment: Type.Integer({ description: 'The Comment ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/record/comments.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        offset: Type.Optional(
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
        record: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        limit: Type.Optional(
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
        order: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/record/status.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        action: Type.String({
          description:
            'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
        }),
        id: Type.Integer({ description: 'The record ID.' }),
        assignee: Type.Optional(
          Type.String({
            description:
              'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/records.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        query: Type.Optional(Type.String()),
        fields: Type.Optional(Type.Array(Type.String())),
        totalCount: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/records.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        records: Type.Array(RecordsPutRecordFormSchema, {
          description:
            'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
        }),
        upsert: Type.Optional(
          Type.Boolean({
            description:
              'A mode where adding and updating records can be processed at the same time.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/records.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        records: Type.Array(Type.Record(Type.String(), RecordWritableObjectSchema), {
          description:
            'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/records.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The app ID.' }),
        ids: Type.Array(Type.Integer(), {
          description:
            'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
        }),
        revisions: Type.Optional(
          Type.Array(Type.Integer(), {
            description:
              'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/records/acl/evaluate.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ids: Type.Array(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/records/cursor.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/records/cursor.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        size: Type.Optional(
          Type.Integer({
            description:
              'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
          }),
        ),
        query: Type.Optional(
          Type.String({
            description:
              "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
          }),
        ),
        fields: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/records/cursor.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    tbValidator('json', Type.Object({ id: Type.String({ description: 'The cursor ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/records/status.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        records: Type.Array(RecordsStatusPutRecordsStatusPutFormRecordSchema, {
          description:
            'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/search.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('RECORD'),
              Type.Literal('RECORD_COMMENT'),
              Type.Literal('SPACE'),
              Type.Literal('THREAD'),
              Type.Literal('THREAD_COMMENT'),
              Type.Literal('PEOPLE_COMMENT'),
              Type.Literal('MESSAGE_COMMENT'),
              Type.Literal('ATTACHMENT'),
            ]),
            {
              description:
                'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
            },
          ),
        ),
        excludeScopes: Type.Optional(
          Type.Array(SearchPostScopeFormSchema, {
            description:
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          }),
        ),
        creators: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
          }),
        ),
        includeSynonyms: Type.Optional(
          Type.Boolean({
            description:
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
          }),
        ),
        query: Type.Array(SearchPostQueryFormSchema, {
          description:
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
        }),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          }),
        ),
        scopes: Type.Optional(
          Type.Array(SearchPostScopeFormSchema, {
            description:
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          }),
        ),
        createdBefore: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          }),
        ),
        sort: Type.Optional(
          Type.Object(
            {
              by: Type.Optional(
                Type.Union([Type.Literal('RELEVANCE'), Type.Literal('CREATED_AT')], {
                  description:
                    'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
                }),
              ),
              order: Type.Optional(
                Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                  description:
                    'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
                }),
              ),
            },
            { description: 'The sort conditions.' },
          ),
        ),
        pageToken: Type.Optional(
          Type.String({
            description:
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
          }),
        ),
        createdAfter: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/space.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    '/k/guest/:guestSpaceId/v1/space.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        fixedMember: Type.Optional(
          Type.Boolean({
            description:
              'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
          }),
        ),
        permissions: Type.Optional(
          Type.Object(
            {
              createApp: Type.Optional(
                Type.Union([Type.Literal('EVERYONE'), Type.Literal('ADMIN')], {
                  description:
                    'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
                }),
              ),
            },
            { description: "An object containing information of the space's permission settings." },
          ),
        ),
        name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 128, description: 'The new name of the Space.' }),
        ),
        useMultiThread: Type.Optional(
          Type.Boolean({
            description:
              'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
          }),
        ),
        showMemberList: Type.Optional(
          Type.Boolean({
            description:
              'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
          }),
        ),
        showRelatedLinkList: Type.Optional(
          Type.Boolean({
            description:
              'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
          }),
        ),
        id: Type.Integer({ description: 'The Space ID.' }),
        isPrivate: Type.Optional(
          Type.Boolean({
            description:
              'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
          }),
        ),
        showAnnouncement: Type.Optional(
          Type.Boolean({
            description:
              'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
          }),
        ),
        showThreadList: Type.Optional(
          Type.Boolean({
            description:
              'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
          }),
        ),
        showAppList: Type.Optional(
          Type.Boolean({
            description:
              'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/guest/:guestSpaceId/v1/space.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    tbValidator('json', Type.Object({ id: Type.Integer({ description: 'The Space ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/body.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        id: Type.Integer({ description: 'The Space ID.' }),
        body: Type.String({
          description:
            'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/guests.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({ guests: Type.Array(Type.String({ format: 'email' })), id: Type.Integer() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/space/members.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
    '/k/guest/:guestSpaceId/v1/space/members.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        members: Type.Optional(
          Type.Array(SpaceMembersPutMemberFormSchema, {
            description:
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          }),
        ),
        id: Type.Integer({ description: 'The Space ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/space/thread.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 128,
            description:
              'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
          }),
        ),
        id: Type.Integer({
          description:
            'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
        }),
        body: Type.Optional(
          Type.String({
            description:
              'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/space/thread.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        name: Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'The new name of the Thread.\nMust be between 1 - 128 characters.',
        }),
        space: Type.Integer({ description: 'The Space ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/space/thread/comment.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        comment: Type.Object(
          {
            mentions: Type.Optional(
              Type.Array(SpaceThreadCommentPostMentionFormSchema, {
                description: 'An array including mentions, that notify other Kintone users.',
              }),
            ),
            files: Type.Optional(
              Type.Array(SpaceThreadCommentPostFileFormSchema, {
                description:
                  'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
              }),
            ),
            text: Type.Optional(
              Type.String({
                description:
                  'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
              }),
            ),
          },
          { description: 'An object including comment details.' },
        ),
        thread: Type.Integer({ description: 'The Thread ID.' }),
        space: Type.Integer({ description: 'The Space ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/spaces/statistics.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      Type.Object({ offset: Type.Optional(Type.String()), limit: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/template/space.json',
    tbValidator(
      'param',
      Type.Object({
        guestSpaceId: Codec(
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
      'json',
      Type.Object({
        fixedMember: Type.Optional(
          Type.Boolean({
            description:
              'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
          }),
        ),
        isGuest: Type.Optional(
          Type.Boolean({
            description:
              'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
          }),
        ),
        members: Type.Optional(
          Type.Array(TemplateSpacePostMemberFormSchema, {
            description:
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          }),
        ),
        name: Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'The new name of the Space.',
        }),
        id: Type.Integer({
          description:
            'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
        }),
        isPrivate: Type.Optional(
          Type.Boolean({
            description:
              'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/v1/search.json',
    tbValidator(
      'json',
      Type.Object({
        types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('RECORD'),
              Type.Literal('RECORD_COMMENT'),
              Type.Literal('SPACE'),
              Type.Literal('THREAD'),
              Type.Literal('THREAD_COMMENT'),
              Type.Literal('PEOPLE_COMMENT'),
              Type.Literal('MESSAGE_COMMENT'),
              Type.Literal('ATTACHMENT'),
            ]),
            {
              description:
                'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
            },
          ),
        ),
        excludeScopes: Type.Optional(
          Type.Array(SearchPostScopeFormSchema, {
            description:
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          }),
        ),
        creators: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
          }),
        ),
        includeSynonyms: Type.Optional(
          Type.Boolean({
            description:
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
          }),
        ),
        query: Type.Array(SearchPostQueryFormSchema, {
          description:
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
        }),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          }),
        ),
        scopes: Type.Optional(
          Type.Array(SearchPostScopeFormSchema, {
            description:
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          }),
        ),
        createdBefore: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          }),
        ),
        sort: Type.Optional(
          Type.Object(
            {
              by: Type.Optional(
                Type.Union([Type.Literal('RELEVANCE'), Type.Literal('CREATED_AT')], {
                  description:
                    'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
                }),
              ),
              order: Type.Optional(
                Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                  description:
                    'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
                }),
              ),
            },
            { description: 'The sort conditions.' },
          ),
        ),
        pageToken: Type.Optional(
          Type.String({
            description:
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
          }),
        ),
        createdAfter: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app.json',
    tbValidator(
      'query',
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
    '/k/v1/app/acl.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/app/acl.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        rights: Type.Array(AppAclPutRightSchema, {
          description:
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/actions.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/adminNotes.json',
    tbValidator('query', Type.Object({ app: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/customize.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/app/form/fields.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/form/layout.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/app/move.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        space: Type.Optional(
          Type.Integer({
            description:
              'The Space ID of where the App will be moved to.\nTo remove an App from its current space, `null` can be specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/notifications/general.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/app/notifications/perRecord.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/notifications/reminder.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/plugins.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('JA'),
            Type.Literal('EN'),
            Type.Literal('ZH'),
            Type.Literal('ES'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/reports.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/settings.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/status.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/app/views.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/apps.json',
    tbValidator(
      'query',
      Type.Object({
        codes: Type.Optional(Type.Array(Type.String())),
        offset: Type.Optional(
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
        name: Type.Optional(Type.String({ maxLength: 64 })),
        limit: Type.Optional(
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
        ids: Type.Optional(Type.Array(Type.String())),
        spaceIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/apps/statistics.json',
    tbValidator(
      'query',
      Type.Object({ offset: Type.Optional(Type.String()), limit: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/bulkRequest.json',
    tbValidator(
      'json',
      Type.Object({
        requests: Type.Array(BulkRequestPostRequestFormSchema, {
          description: 'An array of requests. The maximum number of requests is 20.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/field/acl.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/field/acl.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Optional(Type.Integer({ description: 'The App ID.' })),
        rights: Type.Array(FieldAclPutRightSchema, {
          description: 'An array listing data of field permissions. List in order of priority.',
        }),
        id: Type.Optional(Type.Integer()),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/k/v1/file.json', tbValidator('query', Type.Object({ fileKey: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/k/v1/file.json', tbValidator('form', Type.Object({ file: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/k/v1/form.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/guests.json',
    tbValidator(
      'json',
      Type.Object({
        guests: Type.Array(GuestsPostGuestUserFormSchema, {
          description: 'A list of Guest user data.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/guests.json',
    tbValidator(
      'json',
      Type.Object({
        guests: Type.Array(Type.String({ format: 'email' }), {
          description:
            'A list of email addresses of Guest users.\nUp to 100 Guests can be deleted.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/plugin.json',
    tbValidator(
      'json',
      Type.Object({
        fileKey: Type.String({
          description:
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        }),
        id: Type.String({ description: 'The ID of the plug-in to be updated.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/plugin.json',
    tbValidator(
      'json',
      Type.Object({
        fileKey: Type.String({
          description:
            'The fileKey representing an uploaded file. Use the following API to upload the file and retrieve the fileKey:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/plugin.json',
    tbValidator(
      'json',
      Type.Object({ id: Type.String({ description: 'The ID of the plug-in.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/plugin/apps.json',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/plugins.json',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        ids: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/plugins/required.json',
    tbValidator(
      'query',
      Type.Object({ offset: Type.Optional(Type.String()), limit: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/preview/app.json',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'The App name.\nThe maximum length is 64 characters.' }),
        thread: Type.Optional(
          Type.Integer({
            description:
              'The Thread ID of the thread in the Space where the App will be created.\n*It is recommended to ignore this parameter so that Apps are created in the default thread. There is currently no helpful reason to create Apps in threads other than the default thread, as there are no visual representations in Kintone of Apps being related to threads. There are only visual representations of Apps being related to Spaces.',
          }),
        ),
        space: Type.Optional(
          Type.Integer({ description: 'The Space ID of where the App will be created.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/acl.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/preview/app/acl.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        rights: Type.Array(PreviewAppAclPutRightSchema, {
          description:
            'An array listing data of App permissions, in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/actions.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/actions.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        actions: Type.Record(Type.String(), PreviewAppActionsPutActionSchema, {
          description:
            "An object listing `Action` settings.\nThe object's key is the `Action`'s unique identifier, which is equal to the `Action`'s name in its default language settings.\nThe values of the key are the various `Action` settings associated with that `Action`.",
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/adminNotes.json',
    tbValidator('query', Type.Object({ app: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/adminNotes.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        content: Type.Optional(
          Type.String({
            maxLength: 10000,
            description:
              'The content of the notes.\nThe content must be between 0 to 10000 characters.\nIf the parameter is omitted, the content will not change.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The revision number of the App settings.\nIf the parameter does not match the actual revision number, it will be considered an error, and the content will not be updated.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          }),
        ),
        includeInTemplateAndDuplicates: Type.Optional(
          Type.String({
            description:
              'The permission settings to include this note in app templates or duplicates\n- `true`: include\n- `false`: do not include\nIf the parameter is omitted, the content will not change.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/customize.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/preview/app/customize.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        desktop: Type.Optional(
          Type.Object(
            {
              css: Type.Optional(
                Type.Array(
                  Type.Union([
                    PreviewAppCustomizePutUrlContentFormSchema,
                    PreviewAppCustomizePutFileContentFormSchema,
                  ]),
                  { description: 'An array listing data of CSS files for desktop.' },
                ),
              ),
              js: Type.Optional(
                Type.Array(
                  Type.Union([
                    PreviewAppCustomizePutUrlContentFormSchema,
                    PreviewAppCustomizePutFileContentFormSchema,
                  ]),
                  { description: 'An array listing data of JavaScript files.' },
                ),
              ),
            },
            {
              description: 'An object containing data of JavaScript and CSS files for the desktop.',
            },
          ),
        ),
        scope: Type.Optional(
          Type.Union([Type.Literal('ALL'), Type.Literal('ADMIN'), Type.Literal('NONE')], {
            description:
              'The scope of customization\n- `ALL`: Affect all users\n- `ADMIN`: Affect only App administrators\n- `NONE`: Disable',
          }),
        ),
        mobile: Type.Optional(
          Type.Object(
            {
              css: Type.Optional(
                Type.Array(
                  Type.Union([
                    PreviewAppCustomizePutUrlContentFormSchema,
                    PreviewAppCustomizePutFileContentFormSchema,
                  ]),
                  { description: 'An array listing data of CSS files for mobile.' },
                ),
              ),
              js: Type.Optional(
                Type.Array(
                  Type.Union([
                    PreviewAppCustomizePutUrlContentFormSchema,
                    PreviewAppCustomizePutFileContentFormSchema,
                  ]),
                  { description: 'An array listing data of JavaScript files.' },
                ),
              ),
            },
            {
              description: 'An object containing data of JavaScript and CSS files for the mobile.',
            },
          ),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/deploy.json',
    tbValidator('query', Type.Object({ apps: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/preview/app/deploy.json',
    tbValidator(
      'json',
      Type.Object({
        revert: Type.Optional(
          Type.Boolean({
            description:
              'Specify `true` to cancel all changes made to the pre-live settings. The pre-live settings will be reverted back to the current settings of the live app.',
          }),
        ),
        apps: Type.Array(PreviewAppDeployPostAppFormSchema, {
          description:
            'The list of Apps to deploy the pre-live settings to the live Apps. The Maximum limit is 300.\nIf Apps are being deployed to Guest Spaces, Apps can only be deployed to the same Guest Space.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/form/fields.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/form/fields.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        properties: Type.Record(
          Type.String(),
          Type.Union(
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
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/preview/app/form/fields.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        properties: Type.Record(
          Type.String(),
          Type.Union(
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
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/preview/app/form/fields.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        fields: Type.Array(Type.String(), {
          description:
            'The list of field codes of the fields to delete.\nUp to 100 field codes can be specified.',
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/form/layout.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/preview/app/form/layout.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        layout: Type.Array(
          Type.Union([
            PreviewAppFormLayoutPutRowSchema,
            PreviewAppFormLayoutPutGroupRowSchema,
            PreviewAppFormLayoutPutSubtableRowSchema,
          ]),
          { description: 'A list of field layouts for each row.' },
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/notifications/general.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/preview/app/notifications/general.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        notifyToCommenter: Type.Optional(
          Type.Boolean({
            description:
              'Option to notify all commenters of a record when a comment is posted on that record. This reflects the "Send updated comment notifications to all commenters" checkbox.\n- `true`: Notify all commenters of the record when a comment is posted\n- `false`: Do not notify all commenters of the record when a comment is posted\nIf ignored, this setting will not be changed.',
          }),
        ),
        notifications: Type.Optional(
          Type.Array(PreviewAppNotificationsGeneralPutNotificationSchema, {
            description:
              'An array of objects consisting of "Recipients and Conditions" options.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Recipients and Conditions" options.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/notifications/perRecord.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/notifications/perRecord.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        notifications: Type.Array(PreviewAppNotificationsPerRecordPutNotificationSchema, {
          description:
            'An array of objects containing data of the Per Record Notification settings.\nIf the array is empty, all of the Per Record Notification settings will be deleted.\nIf ignored, this setting will not be changed.',
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/notifications/reminder.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/notifications/reminder.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        timezone: Type.Optional(
          Type.String({
            description:
              "The timezone that determines the Reminder notification's timing. This reflects the \"Reminder Time Zone\" dropdown option.\nIf the App's Reminder Notification settings have never been configured, the API executing user's timezone will be used.",
          }),
        ),
        notifications: Type.Optional(
          Type.Array(PreviewAppNotificationsReminderPutNotificationSchema, {
            description:
              'An array of objects consisting of "Notification Trigger" options. These options define when the notifications will be sent out, under what conditions, and the recipients.\nIf an empty array is sent, all the recipients will be removed.\nIf this parameter is ignored, no changes will be made to the "Notification Trigger" options.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/plugins.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('JA'),
            Type.Literal('EN'),
            Type.Literal('ZH'),
            Type.Literal('ES'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/preview/app/plugins.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        ids: Type.Array(Type.String(), {
          description: 'The Plug-in IDs that will be added to the App.',
        }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the expected current revision number for the App.\nThe request will fail if the stated revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/reports.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/reports.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        reports: Type.Record(
          Type.String(),
          Type.Union(
            [PreviewAppReportsPutReportSchema, PreviewAppReportsPutReportWithChartModeSchema],
            {
              description:
                'An object listing Graph information of 1 graph.\nIf _graphname_ is equal to the name of an existing graph, the graph will be updated with the values in the object.\nIf _graphname_ is not equal to a name of an existing graph, a new graph will be created with the values in the object.\nAny existing graphs that are not set for this parameter will be deleted.',
            },
          ),
          {
            description:
              "An object listing Graph information.\nThe key of the object is the graph's unique identifier, which is equal to the name of the graph in its default language settings. The values of the key are the various graph settings associated with that graph.",
          },
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/settings.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/settings.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        enableComments: Type.Optional(
          Type.String({ description: 'The **Enable comments** setting.' }),
        ),
        titleField: Type.Optional(PreviewAppSettingsPutTitleFieldSchema),
        icon: Type.Optional(
          Type.Union(
            [PreviewAppSettingsPutIconPresetFormSchema, PreviewAppSettingsPutIconFileFormSchema],
            { description: 'An object containing information of the App icon.' },
          ),
        ),
        description: Type.Optional(
          Type.String({
            maxLength: 10000,
            description:
              'The App description. The maximum character limit is 10,000. HTML tags can be used.',
          }),
        ),
        enableThumbnails: Type.Optional(
          Type.String({ description: 'The **Show thumbnails** setting.' }),
        ),
        enableDuplicateRecord: Type.Optional(
          Type.String({ description: 'The **Enable the feature to "duplicate record"** setting.' }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
        enableInlineRecordEditing: Type.Optional(
          Type.String({ description: 'The **Enable inline record editing** setting.' }),
        ),
        enableBulkDeletion: Type.Optional(
          Type.String({ description: 'The **Enable bulk deletion of records** setting.' }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 64,
            description: 'The App name. The maximum character limit is 64.',
          }),
        ),
        theme: Type.Optional(
          Type.Union(
            [
              Type.Literal('WHITE'),
              Type.Literal('CLIPBOARD'),
              Type.Literal('BINDER'),
              Type.Literal('PENCIL'),
              Type.Literal('CLIPS'),
              Type.Literal('RED'),
              Type.Literal('GREEN'),
              Type.Literal('BLUE'),
              Type.Literal('YELLOW'),
              Type.Literal('BLACK'),
            ],
            {
              description:
                'The Color theme.\nThe following can be specified:\n- `WHITE`: Default\n- `RED`\n- `BLUE`\n- `GREEN`\n- `YELLOW`\n- `BLACK`',
            },
          ),
        ),
        numberPrecision: Type.Optional(PreviewAppSettingsPutNumberPrecisionSchema),
        firstMonthOfFiscalYear: Type.Optional(
          Type.String({
            description:
              'The **First month of Fiscal Year** setting. Specify an integer from 1 to 12, representing the month.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/status.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/status.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        enable: Type.Optional(
          Type.Boolean({
            description:
              'Whether process management is enabled.\n- `true`: Process management is enabled.\n- `false`: Process management is disabled.',
          }),
        ),
        actions: Type.Optional(
          Type.Array(PreviewAppStatusPutActionFormSchema, {
            description: 'An array containing data of the Actions.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The expected revision number of the App settings.\nIf it does not match the actual revision number, the request fails and the settings are not changed.\nThe revision number is not checked if this parameter is omitted or `-1` is specified.',
          }),
        ),
        states: Type.Optional(
          Type.Record(Type.String(), PreviewAppStatusPutStateFormSchema, {
            description:
              'An object containing data of the process management statuses.\nWhen adding or updating a status, specify the existing statuses in `states` as well.\nIf not specified, the existing statuses will be deleted.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/app/views.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/views.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        views: Type.Record(
          Type.String(),
          Type.Union(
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
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/field/acl.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/preview/field/acl.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Optional(Type.Integer({ description: 'The App ID.' })),
        rights: Type.Array(PreviewFieldAclPutRightSchema, {
          description: 'An array listing data of field permissions. List in order of priority.',
        }),
        id: Type.Optional(Type.Integer()),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or `-1` is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/preview/form.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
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
    '/k/v1/preview/record/acl.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/record/acl.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Optional(Type.Integer({ description: 'The App ID.' })),
        rights: Type.Array(PreviewRecordAclPutRightFormSchema, {
          description: 'An array listing data of record permissions. List in order of priority.',
        }),
        id: Type.Optional(Type.Integer()),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/record.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    '/k/v1/record.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        updateKey: Type.Optional(RecordPutUpdateKeySchema),
        record: Type.Optional(
          Type.Record(Type.String(), RecordWritableObjectSchema, {
            description:
              'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
          }),
        ),
        id: Type.Optional(
          Type.Integer({
            description:
              'The Record ID of the record to be updated. Required, if _updateKey_ will not be specified.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The expected revision number. If the value does not match, an error will occur and the record will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/record.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        record: Type.Record(Type.String(), RecordWritableObjectSchema, {
          description:
            "Field codes and values are specified in this object.\nThe values that can be specified vary depending on the type of field.\nIf ignored, the record will be added with default field values.\nIf field codes that don't exist are specified, these will be ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/record/acl.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('user'),
            Type.Literal('ja'),
            Type.Literal('en'),
            Type.Literal('zh'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/record/acl.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Optional(Type.Integer({ description: 'The App ID.' })),
        rights: Type.Array(RecordAclPutRightFormSchema, {
          description: 'An array listing data of record permissions. List in order of priority.',
        }),
        id: Type.Optional(Type.Integer()),
        revision: Type.Optional(
          Type.Integer({
            description:
              'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/record/assignees.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        assignees: Type.Array(Type.String(), {
          description:
            'The user code(s) (log in names) of the Assignee(s). If empty, no users will be assigned. The maximum number of Assignees is 100.',
        }),
        id: Type.Integer({ description: 'The Record ID.' }),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The revision number of the record before updating the Assignees. If the specified revision is not the latest revision, the request will result in an error. The revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/record/async/token.json',
    tbValidator('json', Type.Object({ app: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/record/comment.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        record: Type.Integer({ description: 'The Record ID.' }),
        comment: Type.Object(
          {
            mentions: Type.Optional(
              Type.Array(RecordCommentPostMentionFormSchema, {
                description: 'An array including information to mention other users.',
              }),
            ),
            text: Type.String({
              minLength: 1,
              maxLength: 65535,
              description: 'The comment text.\nThe maximum length is 65,535 characters.',
            }),
          },
          { description: 'An object including comment details.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/record/comment.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        record: Type.Integer({ description: 'The Record ID.' }),
        comment: Type.Integer({ description: 'The Comment ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/record/comments.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        offset: Type.Optional(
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
        record: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        limit: Type.Optional(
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
        order: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/record/status.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        action: Type.String({
          description:
            'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
        }),
        id: Type.Integer({ description: 'The record ID.' }),
        assignee: Type.Optional(
          Type.String({
            description:
              'The next Assignee. Specify the Assignee\'s log in name.\nRequired if one of the following conditions are met:\n- if the "_Assignee List_" of the current status is set to "_User chooses one assignee from the list to take action_", and a selectable assignee exists.\n- if the "_Assignee List_" of the initial status has been set to an `assignee`, and the status is being reverted to that initial status.',
          }),
        ),
        revision: Type.Optional(
          Type.Integer({
            description:
              'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/records.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        query: Type.Optional(Type.String()),
        fields: Type.Optional(Type.Array(Type.String())),
        totalCount: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/records.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        records: Type.Array(RecordsPutRecordFormSchema, {
          description:
            'Holds an array of objects that include `id`/`updateKey`, `revision` and `record` objects.',
        }),
        upsert: Type.Optional(
          Type.Boolean({
            description:
              'A mode where adding and updating records can be processed at the same time.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/records.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        records: Type.Array(Type.Record(Type.String(), RecordWritableObjectSchema), {
          description:
            'Holds an array of record objects, that contains field codes and their values.\nThe values that can be specified vary depending on the type of field.\nFields that are not included in the objects are added with their default value.\nObjects containing field codes that do not exist are ignored.\nFor more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/records.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The app ID.' }),
        ids: Type.Array(Type.Integer(), {
          description:
            'Array of record IDs that will be deleted.\nUp to 100 records can be specified.',
        }),
        revisions: Type.Optional(
          Type.Array(Type.Integer(), {
            description:
              'The Expected revision number.\nThe first id number will correspond to the first revision number in the array, the second id to the second revision number, and so on.\nIf the revision number does not match, an error will occur and no records will be deleted.\nIf the revision number is left blank or is -1, the revision number will not be checked for the corresponding record ID.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/records/acl/evaluate.json',
    tbValidator(
      'query',
      Type.Object({
        app: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ids: Type.Array(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/records/cursor.json',
    tbValidator('query', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/records/cursor.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        size: Type.Optional(
          Type.Integer({
            description:
              'The maximum number of records the Get Cursor API can retrieve from this cursor with one request.\nThe maximum number is 500 records. If ignored, the default number of records to be retrieved is 100.\nTo retrieve all records, repeatedly call the Get Cursor API.\nFor more information, refer to the [Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/) article.',
          }),
        ),
        query: Type.Optional(
          Type.String({
            description:
              "The search condition for the records the cursor will walk over, written in Kintone's own query syntax.\nThe operators and functions are the same as for the `query` parameter of `GET /k/v1/records.json` — see that parameter for the table of operators each field type allows.\n\n**`order by`, `limit` and `offset` cannot be used here.** The cursor manages paging itself: set the batch size with the `size` parameter, then call `GET /k/v1/records/cursor.json` repeatedly until it reports `next: false`.\n\nIgnoring this parameter creates a cursor over all records that the credential can access.",
          }),
        ),
        fields: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The field codes to be included in the response when using the Get Cursor API. For more information, refer to the following document:\n[Get Cursor](https://kintone.dev/en/docs/kintone/rest-api/records/get-cursor/)\nIf ignored, all accessible fields in the app will be returned.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/records/cursor.json',
    tbValidator('json', Type.Object({ id: Type.String({ description: 'The cursor ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/records/status.json',
    tbValidator(
      'json',
      Type.Object({
        app: Type.Integer({ description: 'The App ID.' }),
        records: Type.Array(RecordsStatusPutRecordsStatusPutFormRecordSchema, {
          description:
            'An array including information of the record to be updated. Up to 100 records can be specified.\nSpecifying more than 100 records will result in an error.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/search.json',
    tbValidator(
      'json',
      Type.Object({
        types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('RECORD'),
              Type.Literal('RECORD_COMMENT'),
              Type.Literal('SPACE'),
              Type.Literal('THREAD'),
              Type.Literal('THREAD_COMMENT'),
              Type.Literal('PEOPLE_COMMENT'),
              Type.Literal('MESSAGE_COMMENT'),
              Type.Literal('ATTACHMENT'),
            ]),
            {
              description:
                'The types of data to search.\nSpecify any of the following values:\n- `RECORD`: Records\n- `RECORD_COMMENT`: Record comments\n- `SPACE`: Spaces\n- `THREAD`: Threads\n- `THREAD_COMMENT`: Thread comments\n- `PEOPLE_COMMENT`: People comments\n- `MESSAGE_COMMENT`: Message comments\n- `ATTACHMENT`: Attachments\nIf ignored, all data types are searched.',
            },
          ),
        ),
        excludeScopes: Type.Optional(
          Type.Array(SearchPostScopeFormSchema, {
            description:
              'The scopes to exclude from the search.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets all conditions is returned.\nIf both `scopes` and `excludeScopes` are specified, data that meets both conditions is returned. Therefore, `excludeScopes` takes priority where the two scopes overlap.',
          }),
        ),
        creators: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The log in names of the creators.\nThe maximum limit is 20 log in names.',
          }),
        ),
        includeSynonyms: Type.Optional(
          Type.Boolean({
            description:
              'Whether to include spelling variations, abbreviations, and synonyms of the keywords in the search.\nIf ignored, this value is `false`.',
          }),
        ),
        query: Type.Array(SearchPostQueryFormSchema, {
          description:
            'The search conditions.\nSpecify between 1 and 20 conditions.\nIf multiple conditions are specified, data that meets all conditions is returned.',
        }),
        limit: Type.Optional(
          Type.Integer({
            description:
              'The maximum number of results to retrieve.\nSpecify a value between 1 and 20.\nIf ignored, this value is `20`.\nThe response may contain fewer results than the limit, even if more matching data remains. Use the `nextPageToken` property in the response to check whether more matching data remains.',
          }),
        ),
        scopes: Type.Optional(
          Type.Array(SearchPostScopeFormSchema, {
            description:
              'The search scopes.\nThe maximum limit is 20 scopes.\nIf multiple scopes are specified, data that meets any of the scopes is returned.',
          }),
        ),
        createdBefore: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The latest created datetime.\nReturns data created on or before the specified datetime. This value cannot be earlier than `createdAfter`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          }),
        ),
        sort: Type.Optional(
          Type.Object(
            {
              by: Type.Optional(
                Type.Union([Type.Literal('RELEVANCE'), Type.Literal('CREATED_AT')], {
                  description:
                    'The sort criteria.\nSpecify one of the following values:\n- `RELEVANCE`: Relevance to the keywords\n- `CREATED_AT`: Created datetime\nIf ignored, this value is `RELEVANCE`.',
                }),
              ),
              order: Type.Optional(
                Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
                  description:
                    'The sort direction.\nSpecify one of the following values:\n- `ASC`: Ascending order\n- `DESC`: Descending order\nIf ignored, this value is `DESC`.\n`ASC` cannot be specified if `sort.by` is `RELEVANCE`.',
                }),
              ),
            },
            { description: 'The sort conditions.' },
          ),
        ),
        pageToken: Type.Optional(
          Type.String({
            description:
              'The token used to retrieve the next page of search results.\nIgnore this parameter in the first request. To retrieve the next page, specify the `nextPageToken` value from the previous response.\nThe token expires 30 minutes after it is issued. The request will fail if an expired token is specified.',
          }),
        ),
        createdAfter: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The earliest created datetime.\nReturns data created on or after the specified datetime. This value cannot be later than `createdBefore`.\nFor more information on the datetime format, refer to the [Kintone REST API Overview](https://kintone.dev/en/id/d509b956c8f84c45e1e129ae/#date-and-time-for-requests) article.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/space.json',
    tbValidator(
      'query',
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
    '/k/v1/space.json',
    tbValidator(
      'json',
      Type.Object({
        fixedMember: Type.Optional(
          Type.Boolean({
            description:
              'The options set for the **Block users from joining or leaving the space and following or unfollowing the threads** setting.\n`true`: Users cannot join/leave the Space or follow/unfollow threads.\n`false`: Users can join/leave the Space and follow/unfollow threads.',
          }),
        ),
        permissions: Type.Optional(
          Type.Object(
            {
              createApp: Type.Optional(
                Type.Union([Type.Literal('EVERYONE'), Type.Literal('ADMIN')], {
                  description:
                    'The option set for the **Only Allow Space Administrators to Create Apps** setting\n`EVERYONE`: all users can create apps.\n`ADMIN`: only administrators can create apps.',
                }),
              ),
            },
            { description: "An object containing information of the space's permission settings." },
          ),
        ),
        name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 128, description: 'The new name of the Space.' }),
        ),
        useMultiThread: Type.Optional(
          Type.Boolean({
            description:
              'The **Enable multiple threads** setting.\n`true`: The Space is a Multi-threaded Space.\n`false`: The setting will not be updated, as a Multi-Threaded Space can not be reverted to a Single-threaded Space.',
          }),
        ),
        showMemberList: Type.Optional(
          Type.Boolean({
            description:
              'The display status for the **People** widget.\n`true`: The **People** widget is displayed.\n`false`: The **People** widget is not displayed.',
          }),
        ),
        showRelatedLinkList: Type.Optional(
          Type.Boolean({
            description:
              'The display status for the **Related Apps & Spaces** widget.\n`true`: The **Related Apps & Spaces** widget is displayed.\n`false`: The **Related Apps & Spaces** widget is not displayed.',
          }),
        ),
        id: Type.Integer({ description: 'The Space ID.' }),
        isPrivate: Type.Optional(
          Type.Boolean({
            description:
              'The **Private** settings of the Space.\n`true`: The Space is private.\n`false`: The Space is not private.',
          }),
        ),
        showAnnouncement: Type.Optional(
          Type.Boolean({
            description:
              'The display status for the **Announcement** widget.\n`true`: The **Announcement** widget is displayed.\n`false`: The **Announcement** widget is not displayed.',
          }),
        ),
        showThreadList: Type.Optional(
          Type.Boolean({
            description:
              'The display status for the **Threads** widget.\n`true`: The **Threads** widget is displayed.\n`false`: The **Threads** widget is not displayed.',
          }),
        ),
        showAppList: Type.Optional(
          Type.Boolean({
            description:
              'The display status for the **Apps** widget.\n`true`: The **Apps** widget is displayed.\n`false`: The **Apps** widget is not displayed.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/k/v1/space.json',
    tbValidator('json', Type.Object({ id: Type.Integer({ description: 'The Space ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/space/body.json',
    tbValidator(
      'json',
      Type.Object({
        id: Type.Integer({ description: 'The Space ID.' }),
        body: Type.String({
          description:
            'The contents of the body as an HTML string.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/space/members.json',
    tbValidator(
      'query',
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
    '/k/v1/space/members.json',
    tbValidator(
      'json',
      Type.Object({
        members: Type.Optional(
          Type.Array(SpaceMembersPutMemberFormSchema, {
            description:
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          }),
        ),
        id: Type.Integer({ description: 'The Space ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/space/thread.json',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 128,
            description:
              'The new name of the Thread.\nMust be between 1 - 128 characters.\nThe name will not be updated if this parameter is ignored.\nThe Thread name of single threaded Spaces cannot be updated.',
          }),
        ),
        id: Type.Integer({
          description:
            'The Thread ID.\nThe Thread ID can be found in the URL of the Thread.\nA Space with the URL of `https://{subdomain}.kintone.com/k/#/space/111/thread/222` has a Space ID of 111 and a Thread ID of 222.',
        }),
        body: Type.Optional(
          Type.String({
            description:
              'The contents of the Thread body.\nWrite the contents as an HTML string, within 65535 characters.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nThe Thread body will not be updated if this parameter is ignored.\nHTML tags that cannot be used will be automatically removed.\nHTML can be used to attach Apps, files and Emoji.\nThe usage of the @ mark to mention a user will not notify that user.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/space/thread.json',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'The new name of the Thread.\nMust be between 1 - 128 characters.',
        }),
        space: Type.Integer({ description: 'The Space ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/space/thread/comment.json',
    tbValidator(
      'json',
      Type.Object({
        comment: Type.Object(
          {
            mentions: Type.Optional(
              Type.Array(SpaceThreadCommentPostMentionFormSchema, {
                description: 'An array including mentions, that notify other Kintone users.',
              }),
            ),
            files: Type.Optional(
              Type.Array(SpaceThreadCommentPostFileFormSchema, {
                description:
                  'An array including data of attachment files.\nThe maximum number of the files is 5.\nRequired, if comment.text is not set.',
              }),
            ),
            text: Type.Optional(
              Type.String({
                description:
                  'The comment contents.\nA line break can be specified by LF.\nThe maximum characters of the comment is 65535.\nIf the [Frontend Framework Revamp](https://kintone.dev/en/id/bbfaa03dedc276890f5db503/#frontend-revamp) is enabled on the Space and Thread pages, the maximum limit is 100,000 characters.\nRequired, if comment.files is not set.',
              }),
            ),
          },
          { description: 'An object including comment details.' },
        ),
        thread: Type.Integer({ description: 'The Thread ID.' }),
        space: Type.Integer({ description: 'The Space ID.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/spaces/statistics.json',
    tbValidator(
      'query',
      Type.Object({ offset: Type.Optional(Type.String()), limit: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/template/space.json',
    tbValidator(
      'json',
      Type.Object({
        fixedMember: Type.Optional(
          Type.Boolean({
            description:
              'The "**Block users from joining or leaving the space and following or unfollowing the threads.**" settings of the Space.\n- `true`: Users will not be able to join/leave the Space or follow/unfollow threads.\n- `false`: Users will be able to join/leave the Space and follow/unfollow threads.\nIf ignored, this value is `false`.',
          }),
        ),
        isGuest: Type.Optional(
          Type.Boolean({
            description:
              'The Guest Space settings of the Space.\n- `true`: The Space will be a Guest Space\n- `false`: The Space will be a normal Space.\nIf ignored, this value is `false`.',
          }),
        ),
        members: Type.Optional(
          Type.Array(TemplateSpacePostMemberFormSchema, {
            description:
              'A list of members of the Space.\nAt least one Space Administrator must be specified.\nInactive and deleted users cannot be specified.',
          }),
        ),
        name: Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'The new name of the Space.',
        }),
        id: Type.Integer({
          description:
            'The Space Template ID.\nFor instructions on creating Space Templates, refer to the [Creating a Template from a Space](https://us.kintone.help/k/en/id/04075) article.\nThe Space Template ID is listed on the Space Templates list page, found under https://{domainname}.kintone.com/k/admin/system/spacetemplate/',
        }),
        isPrivate: Type.Optional(
          Type.Boolean({
            description:
              'The "**Private**" settings of the Space.\n- `true`: The Space will be Private.\n- `false`: The Space will not be Private.\nIf the **isGuest** parameter is set to `true`, this value is also `true`.\nIf ignored, this value is `false`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
