import { t, type UnwrapSchema } from 'elysia'

export const MarketingModel = {
  getMarketingEmails202609MarketingEmailsV3Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    campaign: t.Optional(t.String({ example: null })),
    createdAfter: t.Optional(t.Date({ example: null })),
    createdAt: t.Optional(t.Date({ example: null })),
    createdBefore: t.Optional(t.Date({ example: null })),
    includedProperties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    includeStats: t.Optional(t.Boolean({ example: null })),
    isPublished: t.Optional(t.Boolean({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    marketingCampaignNames: t.Optional(t.Boolean({ example: null })),
    publishedAfter: t.Optional(t.Date({ example: null })),
    publishedAt: t.Optional(t.Date({ example: null })),
    publishedBefore: t.Optional(t.Date({ example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    type: t.Optional(
      t.UnionEnum(
        [
          'AB_EMAIL',
          'AUTOMATED_AB_EMAIL',
          'AUTOMATED_EMAIL',
          'BATCH_EMAIL',
          'BLOG_EMAIL',
          'BLOG_EMAIL_CHILD',
          'FEEDBACK_CES_EMAIL',
          'FEEDBACK_CUSTOM_EMAIL',
          'FEEDBACK_CUSTOM_SURVEY_EMAIL',
          'FEEDBACK_NPS_EMAIL',
          'FOLLOWUP_EMAIL',
          'LEADFLOW_EMAIL',
          'LOCALTIME_EMAIL',
          'MANAGE_PREFERENCES_EMAIL',
          'MARKETING_SINGLE_SEND_API',
          'MEMBERSHIP_EMAIL_VERIFICATION_EMAIL',
          'MEMBERSHIP_FOLLOW_UP_EMAIL',
          'MEMBERSHIP_OTP_LOGIN_EMAIL',
          'MEMBERSHIP_PASSWORD_RESET_EMAIL',
          'MEMBERSHIP_PASSWORD_SAVED_EMAIL',
          'MEMBERSHIP_PASSWORDLESS_AUTH_EMAIL',
          'MEMBERSHIP_REGISTRATION_EMAIL',
          'MEMBERSHIP_REGISTRATION_FOLLOW_UP_EMAIL',
          'MEMBERSHIP_VERIFICATION_EMAIL',
          'OPTIN_EMAIL',
          'OPTIN_FOLLOWUP_EMAIL',
          'RESUBSCRIBE_EMAIL',
          'RSS_EMAIL',
          'RSS_EMAIL_CHILD',
          'SINGLE_SEND_API',
          'SMTP_TOKEN',
          'TICKET_EMAIL',
        ],
        { example: null, default: undefined },
      ),
    ),
    updatedAfter: t.Optional(t.Date({ example: null })),
    updatedAt: t.Optional(t.Date({ example: null })),
    updatedBefore: t.Optional(t.Date({ example: null })),
    variantStats: t.Optional(t.Boolean({ example: null })),
    workflowNames: t.Optional(t.Boolean({ example: null })),
  }),
  getMarketingEmails202609StatisticsHistogramGetHistogramQuery: t.Object({
    emailIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
      }),
    ),
    endTimestamp: t.Optional(t.Date({ example: null })),
    interval: t.Optional(
      t.UnionEnum(
        ['DAY', 'HOUR', 'MINUTE', 'MONTH', 'QUARTER', 'QUARTER_HOUR', 'SECOND', 'WEEK', 'YEAR'],
        { example: null, default: undefined },
      ),
    ),
    startTimestamp: t.Optional(t.Date({ example: null })),
  }),
  getMarketingEmails202609StatisticsListGetEmailsListQuery: t.Object({
    emailIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
      }),
    ),
    endTimestamp: t.Optional(t.Date({ example: null })),
    property: t.Optional(t.String({ example: null })),
    startTimestamp: t.Optional(t.Date({ example: null })),
  }),
  getMarketingEmails202609EmailIdGetByIdParams: t.Object({ emailId: t.String({ example: null }) }),
  getMarketingEmails202609EmailIdGetByIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
    includedProperties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    includeStats: t.Optional(t.Boolean({ example: null })),
    marketingCampaignNames: t.Optional(t.Boolean({ example: null })),
    variantStats: t.Optional(t.Boolean({ example: null })),
    workflowNames: t.Optional(t.Boolean({ example: null })),
  }),
  deleteMarketingEmails202609EmailIdArchiveParams: t.Object({
    emailId: t.String({ example: null }),
  }),
  deleteMarketingEmails202609EmailIdArchiveQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  patchMarketingEmails202609EmailIdUpdateParams: t.Object({ emailId: t.String({ example: null }) }),
  patchMarketingEmails202609EmailIdUpdateQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
  }),
  getMarketingEmails202609EmailIdAbTestGetVariationGetAbTestVariationParams: t.Object({
    emailId: t.String({ example: null }),
  }),
  getMarketingEmails202609EmailIdAbTestGetVariationGetAbTestVariationQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null })),
    includedProperties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    includeStats: t.Optional(t.Boolean({ example: null })),
    marketingCampaignNames: t.Optional(t.Boolean({ example: null })),
    variantStats: t.Optional(t.Boolean({ example: null })),
    workflowNames: t.Optional(t.Boolean({ example: null })),
  }),
  getMarketingEmails202609EmailIdDraftGetDraftParams: t.Object({
    emailId: t.String({ example: null }),
  }),
  patchMarketingEmails202609EmailIdDraftUpsertDraftParams: t.Object({
    emailId: t.String({ example: null }),
  }),
  postMarketingEmails202609EmailIdDraftResetResetDraftParams: t.Object({
    emailId: t.String({ example: null }),
  }),
  postMarketingEmails202609EmailIdPublishPublishOrSendParams: t.Object({
    emailId: t.String({ example: null }),
  }),
  getMarketingEmails202609EmailIdRevisionsGetRevisionsParams: t.Object({
    emailId: t.String({ example: null }),
  }),
  getMarketingEmails202609EmailIdRevisionsGetRevisionsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    before: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getMarketingEmails202609EmailIdRevisionsRevisionIdGetRevisionByIdParams: t.Object({
    emailId: t.String({ example: null }),
    revisionId: t.String({ example: null }),
  }),
  postMarketingEmails202609EmailIdRevisionsRevisionIdRestoreRestoreRevisionParams: t.Object({
    emailId: t.String({ example: null }),
    revisionId: t.String({ example: null }),
  }),
  postMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftRestoreDraftRevisionParams:
    t.Object({
      emailId: t.String({ example: null }),
      revisionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  postMarketingEmails202609EmailIdUnpublishUnpublishOrCancelParams: t.Object({
    emailId: t.String({ example: null }),
  }),
} as const

export type MarketingModel = {
  [k in keyof typeof MarketingModel]: UnwrapSchema<(typeof MarketingModel)[k]>
}
