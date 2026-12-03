import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.object({ app: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/app/customize.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/bulkRequest.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.object({ fileKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/file.json',
    sValidator(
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
    sValidator('form', v.object({ file: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/form.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the plug-in.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugin/apps.json',
    sValidator(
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
    sValidator(
      'query',
      v.object({ offset: v.optional(v.string()), limit: v.optional(v.string()), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/guest/:guestSpaceId/v1/plugins.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/preview/app.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.object({ app: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/preview/app/adminNotes.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/records/cursor.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', v.object({ id: v.pipe(v.string(), v.description('The cursor ID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/guest/:guestSpaceId/v1/records/status.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/guest/:guestSpaceId/v1/template/space.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/k/v1/app/adminNotes.json', sValidator('query', v.object({ app: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/k/v1/app/customize.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/bulkRequest.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/k/v1/file.json', sValidator('query', v.object({ fileKey: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/k/v1/file.json', sValidator('form', v.object({ file: v.file() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/k/v1/form.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the plug-in.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/plugin/apps.json',
    sValidator(
      'query',
      v.object({ offset: v.optional(v.string()), limit: v.optional(v.string()), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/k/v1/plugins.json',
    sValidator(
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
    sValidator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/preview/app.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.object({ app: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/preview/app/adminNotes.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', v.object({ app: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/record/comment.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/k/v1/records/cursor.json', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/k/v1/records/cursor.json',
    sValidator(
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
    sValidator('json', v.object({ id: v.pipe(v.string(), v.description('The cursor ID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/k/v1/records/status.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', v.partial(v.object({ offset: v.string(), limit: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/k/v1/template/space.json',
    sValidator(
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
