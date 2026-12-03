import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphAdminSchema,
  MicrosoftGraphServiceAnnouncementAttachmentCollectionResponseSchema,
  MicrosoftGraphServiceAnnouncementAttachmentSchema,
  MicrosoftGraphServiceAnnouncementSchema,
  MicrosoftGraphServiceHealthCollectionResponseSchema,
  MicrosoftGraphServiceHealthIssueCollectionResponseSchema,
  MicrosoftGraphServiceHealthIssueSchema,
  MicrosoftGraphServiceHealthSchema,
  MicrosoftGraphServiceUpdateMessageCollectionResponseSchema,
  MicrosoftGraphServiceUpdateMessageSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdmin: t.procedure
    .input(
      type({
        '$select?': type("'serviceAnnouncement'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*' | 'serviceAnnouncement'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdmin: t.procedure
    .input(MicrosoftGraphAdminSchema)
    .output(MicrosoftGraphAdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncement: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'healthOverviews' | 'issues' | 'messages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'healthOverviews' | 'issues' | 'messages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphServiceAnnouncementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncement: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminServiceAnnouncement: t.procedure
    .input(MicrosoftGraphServiceAnnouncementSchema)
    .output(MicrosoftGraphServiceAnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviews: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'service' | 'service desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'service' | 'status' | 'issues'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'issues'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphServiceHealthCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementHealthOverviews: t.procedure
    .input(MicrosoftGraphServiceHealthSchema)
    .output(MicrosoftGraphServiceHealthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(
      type({
        'serviceHealth-id': 'string',
        '$select?': type("'id' | 'service' | 'status' | 'issues'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'issues'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphServiceHealthSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(type({ 'serviceHealth-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(type({ 'serviceHealth-id': 'string', body: MicrosoftGraphServiceHealthSchema }))
    .output(MicrosoftGraphServiceHealthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues: t.procedure
    .input(
      type({
        'serviceHealth-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'details',
            'details desc',
            'endDateTime',
            'endDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'startDateTime',
            'startDateTime desc',
            'title',
            'title desc',
            'classification',
            'classification desc',
            'feature',
            'feature desc',
            'featureGroup',
            'featureGroup desc',
            'impactDescription',
            'impactDescription desc',
            'isResolved',
            'isResolved desc',
            'origin',
            'origin desc',
            'posts',
            'posts desc',
            'service',
            'service desc',
            'status',
            'status desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'details' | 'endDateTime' | 'lastModifiedDateTime' | 'startDateTime' | 'title' | 'classification' | 'feature' | 'featureGroup' | 'impactDescription' | 'isResolved' | 'origin' | 'posts' | 'service' | 'status'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues: t.procedure
    .input(type({ 'serviceHealth-id': 'string', body: MicrosoftGraphServiceHealthIssueSchema }))
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesCount: t.procedure
    .input(type({ 'serviceHealth-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId: t.procedure
    .input(
      type({
        'serviceHealth-id': 'string',
        'serviceHealthIssue-id': 'string',
        '$select?': type(
          "'id' | 'details' | 'endDateTime' | 'lastModifiedDateTime' | 'startDateTime' | 'title' | 'classification' | 'feature' | 'featureGroup' | 'impactDescription' | 'isResolved' | 'origin' | 'posts' | 'service' | 'status'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId:
    t.procedure
      .input(type({ 'serviceHealth-id': 'string', 'serviceHealthIssue-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId: t.procedure
    .input(
      type({
        'serviceHealth-id': 'string',
        'serviceHealthIssue-id': 'string',
        body: MicrosoftGraphServiceHealthIssueSchema,
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport:
    t.procedure
      .input(type({ 'serviceHealth-id': 'string', 'serviceHealthIssue-id': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementIssues: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'details',
            'details desc',
            'endDateTime',
            'endDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'startDateTime',
            'startDateTime desc',
            'title',
            'title desc',
            'classification',
            'classification desc',
            'feature',
            'feature desc',
            'featureGroup',
            'featureGroup desc',
            'impactDescription',
            'impactDescription desc',
            'isResolved',
            'isResolved desc',
            'origin',
            'origin desc',
            'posts',
            'posts desc',
            'service',
            'service desc',
            'status',
            'status desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'details' | 'endDateTime' | 'lastModifiedDateTime' | 'startDateTime' | 'title' | 'classification' | 'feature' | 'featureGroup' | 'impactDescription' | 'isResolved' | 'origin' | 'posts' | 'service' | 'status'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementIssues: t.procedure
    .input(MicrosoftGraphServiceHealthIssueSchema)
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementIssuesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(
      type({
        'serviceHealthIssue-id': 'string',
        '$select?': type(
          "'id' | 'details' | 'endDateTime' | 'lastModifiedDateTime' | 'startDateTime' | 'title' | 'classification' | 'feature' | 'featureGroup' | 'impactDescription' | 'isResolved' | 'origin' | 'posts' | 'service' | 'status'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(type({ 'serviceHealthIssue-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(
      type({ 'serviceHealthIssue-id': 'string', body: MicrosoftGraphServiceHealthIssueSchema }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport: t.procedure
    .input(type({ 'serviceHealthIssue-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessages: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'details',
            'details desc',
            'endDateTime',
            'endDateTime desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'startDateTime',
            'startDateTime desc',
            'title',
            'title desc',
            'actionRequiredByDateTime',
            'actionRequiredByDateTime desc',
            'attachmentsArchive',
            'attachmentsArchive desc',
            'body',
            'body desc',
            'category',
            'category desc',
            'hasAttachments',
            'hasAttachments desc',
            'isMajorChange',
            'isMajorChange desc',
            'services',
            'services desc',
            'severity',
            'severity desc',
            'tags',
            'tags desc',
            'viewPoint',
            'viewPoint desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'details',
            'endDateTime',
            'lastModifiedDateTime',
            'startDateTime',
            'title',
            'actionRequiredByDateTime',
            'attachmentsArchive',
            'body',
            'category',
            'hasAttachments',
            'isMajorChange',
            'services',
            'severity',
            'tags',
            'viewPoint',
            'attachments',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'attachments'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphServiceUpdateMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessages: t.procedure
    .input(MicrosoftGraphServiceUpdateMessageSchema)
    .output(MicrosoftGraphServiceUpdateMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphArchive: t.procedure
    .input(type({ 'messageIds?': type('string | null').array() }))
    .output(type({ 'value?': 'boolean | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphFavorite: t.procedure
    .input(type({ 'messageIds?': type('string | null').array() }))
    .output(type({ 'value?': 'boolean | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphMarkRead: t.procedure
    .input(type({ 'messageIds?': type('string | null').array() }))
    .output(type({ 'value?': 'boolean | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphMarkUnread: t.procedure
    .input(type({ 'messageIds?': type('string | null').array() }))
    .output(type({ 'value?': 'boolean | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphUnarchive: t.procedure
    .input(type({ 'messageIds?': type('string | null').array() }))
    .output(type({ 'value?': 'boolean | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphUnfavorite: t.procedure
    .input(type({ 'messageIds?': type('string | null').array() }))
    .output(type({ 'value?': 'boolean | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(
      type({
        'serviceUpdateMessage-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'details',
            'endDateTime',
            'lastModifiedDateTime',
            'startDateTime',
            'title',
            'actionRequiredByDateTime',
            'attachmentsArchive',
            'body',
            'category',
            'hasAttachments',
            'isMajorChange',
            'services',
            'severity',
            'tags',
            'viewPoint',
            'attachments',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'attachments'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphServiceUpdateMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(type({ 'serviceUpdateMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(
      type({ 'serviceUpdateMessage-id': 'string', body: MicrosoftGraphServiceUpdateMessageSchema }),
    )
    .output(MicrosoftGraphServiceUpdateMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments: t.procedure
    .input(
      type({
        'serviceUpdateMessage-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'content' | 'content desc' | 'contentType' | 'contentType desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'name' | 'name desc' | 'size' | 'size desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'content' | 'contentType' | 'lastModifiedDateTime' | 'name' | 'size'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServiceAnnouncementAttachmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments: t.procedure
    .input(
      type({
        'serviceUpdateMessage-id': 'string',
        body: MicrosoftGraphServiceAnnouncementAttachmentSchema,
      }),
    )
    .output(MicrosoftGraphServiceAnnouncementAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsCount: t.procedure
    .input(
      type({ 'serviceUpdateMessage-id': 'string', '$search?': 'string', '$filter?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        type({
          'serviceUpdateMessage-id': 'string',
          'serviceAnnouncementAttachment-id': 'string',
          '$select?': type(
            "'id' | 'content' | 'contentType' | 'lastModifiedDateTime' | 'name' | 'size'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphServiceAnnouncementAttachmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        type({ 'serviceUpdateMessage-id': 'string', 'serviceAnnouncementAttachment-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        type({
          'serviceUpdateMessage-id': 'string',
          'serviceAnnouncementAttachment-id': 'string',
          body: MicrosoftGraphServiceAnnouncementAttachmentSchema,
        }),
      )
      .output(MicrosoftGraphServiceAnnouncementAttachmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent:
    t.procedure
      .input(
        type({ 'serviceUpdateMessage-id': 'string', 'serviceAnnouncementAttachment-id': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent:
    t.procedure
      .input(
        type({ 'serviceUpdateMessage-id': 'string', 'serviceAnnouncementAttachment-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive: t.procedure
    .input(type({ 'serviceUpdateMessage-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive: t.procedure
    .input(type({ 'serviceUpdateMessage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
