import { t, type UnwrapSchema } from 'elysia'
import { FilterResponseSchema } from '../../components/schemas'

export const WebhooksJournalModel = {
  getWebhooksJournalJournalLocal202609BatchEarliestCountWebhooksJournalJournalLocal202603BatchEarliestCountParams:
    t.Object({
      count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
    }),
  getWebhooksJournalJournalLocal202609BatchEarliestCountWebhooksJournalJournalLocal202603BatchEarliestCountQuery:
    t.Object({
      installPortalId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
    }),
  getWebhooksJournalJournalLocal202609BatchLatestCountWebhooksJournalJournalLocal202603BatchLatestCountParams:
    t.Object({
      count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
    }),
  getWebhooksJournalJournalLocal202609BatchLatestCountWebhooksJournalJournalLocal202603BatchLatestCountQuery:
    t.Object({
      installPortalId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
    }),
  postWebhooksJournalJournalLocal202609BatchReadWebhooksJournalJournalLocal202603BatchReadQuery:
    t.Object({
      installPortalId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
    }),
  getWebhooksJournalJournalLocal202609BatchOffsetNextCountWebhooksJournalJournalLocal202603BatchOffsetNextCountParams:
    t.Object({
      count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
      offset: t.String({ example: null }),
    }),
  getWebhooksJournalJournalLocal202609BatchOffsetNextCountWebhooksJournalJournalLocal202603BatchOffsetNextCountQuery:
    t.Object({
      installPortalId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
    }),
  getWebhooksJournalJournalLocal202609EarliestWebhooksJournalJournalLocal202603EarliestQuery:
    t.Object({
      installPortalId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
    }),
  getWebhooksJournalJournalLocal202609LatestWebhooksJournalJournalLocal202603LatestQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournalLocal202609OffsetOffsetNextWebhooksJournalJournalLocal202603OffsetOffsetNextParams:
    t.Object({ offset: t.String({ example: null }) }),
  getWebhooksJournalJournalLocal202609OffsetOffsetNextWebhooksJournalJournalLocal202603OffsetOffsetNextQuery:
    t.Object({
      installPortalId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
    }),
  getWebhooksJournalJournalLocal202609StatusStatusIdWebhooksJournalJournalLocal202603StatusStatusIdParams:
    t.Object({ statusId: t.String({ format: 'uuid', example: null }) }),
  getWebhooksJournalJournal202609BatchEarliestCountWebhooksJournalJournal202603BatchEarliestCountParams:
    t.Object({
      count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
    }),
  getWebhooksJournalJournal202609BatchEarliestCountWebhooksJournalJournal202603BatchEarliestCountQuery:
    t.Object({
      installPortalId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
    }),
  getWebhooksJournalJournal202609BatchLatestCountWebhooksJournalJournal202603BatchLatestCountParams:
    t.Object({
      count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
    }),
  getWebhooksJournalJournal202609BatchLatestCountWebhooksJournalJournal202603BatchLatestCountQuery:
    t.Object({
      installPortalId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
    }),
  postWebhooksJournalJournal202609BatchReadWebhooksJournalJournal202603BatchReadQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournal202609BatchOffsetNextCountWebhooksJournalJournal202603BatchOffsetNextCountParams:
    t.Object({
      count: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, example: null }),
      offset: t.String({ example: null }),
    }),
  getWebhooksJournalJournal202609BatchOffsetNextCountWebhooksJournalJournal202603BatchOffsetNextCountQuery:
    t.Object({
      installPortalId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
    }),
  getWebhooksJournalJournal202609EarliestWebhooksJournalJournal202603EarliestQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournal202609LatestWebhooksJournalJournal202603LatestQuery: t.Object({
    installPortalId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getWebhooksJournalJournal202609OffsetOffsetNextWebhooksJournalJournal202603OffsetOffsetNextParams:
    t.Object({ offset: t.String({ example: null }) }),
  getWebhooksJournalJournal202609OffsetOffsetNextWebhooksJournalJournal202603OffsetOffsetNextQuery:
    t.Object({
      installPortalId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
    }),
  getWebhooksJournalJournal202609StatusStatusIdWebhooksJournalJournal202603StatusStatusIdParams:
    t.Object({ statusId: t.String({ format: 'uuid', example: null }) }),
  getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdWebhooksJournalSubscriptions202603FiltersSubscriptionSubscriptionIdParams:
    t.Object({
      subscriptionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdWebhooksJournalSubscriptions202603FiltersSubscriptionSubscriptionIdResponse200:
    t.Array(FilterResponseSchema, { example: null }),
  getWebhooksJournalSubscriptions202609FiltersFilterIdWebhooksJournalSubscriptions202603FiltersFilterIdParams:
    t.Object({
      filterId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  deleteWebhooksJournalSubscriptions202609FiltersFilterIdWebhooksJournalSubscriptions202603FiltersFilterIdParams:
    t.Object({
      filterId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  deleteWebhooksJournalSubscriptions202609PortalsPortalIdWebhooksJournalSubscriptions202603PortalsPortalIdParams:
    t.Object({
      portalId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getWebhooksJournalSubscriptions202609SubscriptionIdWebhooksJournalSubscriptions202603SubscriptionIdParams:
    t.Object({
      subscriptionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  deleteWebhooksJournalSubscriptions202609SubscriptionIdWebhooksJournalSubscriptions202603SubscriptionIdParams:
    t.Object({
      subscriptionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
} as const

export type WebhooksJournalModel = {
  [k in keyof typeof WebhooksJournalModel]: UnwrapSchema<(typeof WebhooksJournalModel)[k]>
}
