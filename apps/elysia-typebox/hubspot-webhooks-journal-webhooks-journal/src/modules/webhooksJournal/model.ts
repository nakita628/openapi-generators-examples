import { t, type UnwrapSchema } from 'elysia'
import { FilterResponseSchema } from '../../components/schemas'

export const WebhooksJournalModel = {
  getWebhooksJournalJournalLocal202609BatchEarliestCountParams: t.Object({
    count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
  }),
  getWebhooksJournalJournalLocal202609BatchEarliestCountQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournalLocal202609BatchLatestCountParams: t.Object({
    count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
  }),
  getWebhooksJournalJournalLocal202609BatchLatestCountQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  postWebhooksJournalJournalLocal202609BatchReadQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournalLocal202609BatchOffsetNextCountParams: t.Object({
    count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
    offset: t.String({ example: null }),
  }),
  getWebhooksJournalJournalLocal202609BatchOffsetNextCountQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournalLocal202609EarliestQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournalLocal202609LatestQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournalLocal202609OffsetOffsetNextParams: t.Object({
    offset: t.String({ example: null }),
  }),
  getWebhooksJournalJournalLocal202609OffsetOffsetNextQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournalLocal202609StatusStatusIdParams: t.Object({
    statusId: t.String({ format: 'uuid', example: null }),
  }),
  getWebhooksJournalJournal202609BatchEarliestCountParams: t.Object({
    count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
  }),
  getWebhooksJournalJournal202609BatchEarliestCountQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournal202609BatchLatestCountParams: t.Object({
    count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
  }),
  getWebhooksJournalJournal202609BatchLatestCountQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  postWebhooksJournalJournal202609BatchReadQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournal202609BatchOffsetNextCountParams: t.Object({
    count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
    offset: t.String({ example: null }),
  }),
  getWebhooksJournalJournal202609BatchOffsetNextCountQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournal202609EarliestQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournal202609LatestQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournal202609OffsetOffsetNextParams: t.Object({
    offset: t.String({ example: null }),
  }),
  getWebhooksJournalJournal202609OffsetOffsetNextQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournal202609StatusStatusIdParams: t.Object({
    statusId: t.String({ format: 'uuid', example: null }),
  }),
  getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdParams: t.Object({
    subscriptionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdResponse200: t.Array(
    FilterResponseSchema,
    { example: null },
  ),
  getWebhooksJournalSubscriptions202609FiltersFilterIdParams: t.Object({
    filterId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  deleteWebhooksJournalSubscriptions202609FiltersFilterIdParams: t.Object({
    filterId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  deleteWebhooksJournalSubscriptions202609PortalsPortalIdParams: t.Object({
    portalId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  getWebhooksJournalSubscriptions202609SubscriptionIdParams: t.Object({
    subscriptionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  deleteWebhooksJournalSubscriptions202609SubscriptionIdParams: t.Object({
    subscriptionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
} as const

export type WebhooksJournalModel = {
  [k in keyof typeof WebhooksJournalModel]: UnwrapSchema<(typeof WebhooksJournalModel)[k]>
}
