import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchResponseJournalFetchResponseSchema,
  CollectionResponseSubscriptionResponseNoPagingSchema,
  CrmObjectSnapshotBatchRequestSchema,
  CrmObjectSnapshotBatchResponseSchema,
  FilterCreateRequestSchema,
  FilterCreateResponseSchema,
  FilterResponseSchema,
  JournalFetchResponseSchema,
  SnapshotStatusResponseSchema,
  SubscriptionResponseSchema,
  SubscriptionUpsertRequestSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksJournalRouter = t.router({
  getWebhooksJournalJournalLocal202609BatchEarliestCount: t.procedure
    .input(
      type({
        count: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609BatchLatestCount: t.procedure
    .input(
      type({
        count: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalJournalLocal202609BatchRead: t.procedure
    .input(
      type({
        'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        inputs: type('string[]').describe(
          "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609BatchOffsetNextCount: t.procedure
    .input(
      type({
        count: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        offset: 'string',
        'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609Earliest: t.procedure
    .input(
      type({ 'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609Latest: t.procedure
    .input(
      type({ 'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609OffsetOffsetNext: t.procedure
    .input(
      type({
        offset: 'string',
        'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournalLocal202609StatusStatusId: t.procedure
    .input(type({ statusId: 'string.uuid' }))
    .output(SnapshotStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609BatchEarliestCount: t.procedure
    .input(
      type({
        count: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609BatchLatestCount: t.procedure
    .input(
      type({
        count: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalJournal202609BatchRead: t.procedure
    .input(
      type({
        'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        inputs: type('string[]').describe(
          "The offsets (UUIDs) of the journal entries to fetch, up to 100 per request. Use the `currentOffset` values returned by other journal endpoints. If any value is not a valid UUID, the whole request is rejected with a `400`. Offsets that can't be fetched, including ones with no matching entry for your app (or for `installPortalId` when it is set), don't fail the request: each one appears in `errors` with the offset in `context.offset`, and `numErrors` counts them. An empty list returns an empty result.",
        ),
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609BatchOffsetNextCount: t.procedure
    .input(
      type({
        count: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        offset: 'string',
        'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BatchResponseJournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609Earliest: t.procedure
    .input(
      type({ 'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609Latest: t.procedure
    .input(
      type({ 'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609OffsetOffsetNext: t.procedure
    .input(
      type({
        offset: 'string',
        'installPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(JournalFetchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalJournal202609StatusStatusId: t.procedure
    .input(type({ statusId: 'string.uuid' }))
    .output(SnapshotStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalSnapshots202609Crm: t.procedure
    .input(CrmObjectSnapshotBatchRequestSchema)
    .output(CrmObjectSnapshotBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalSubscriptions202609: t.procedure
    .output(CollectionResponseSubscriptionResponseNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalSubscriptions202609: t.procedure
    .input(SubscriptionUpsertRequestSchema)
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksJournalSubscriptions202609Filters: t.procedure
    .input(FilterCreateRequestSchema)
    .output(FilterCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(FilterResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalSubscriptions202609FiltersFilterId: t.procedure
    .input(
      type({
        filterId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(FilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksJournalSubscriptions202609FiltersFilterId: t.procedure
    .input(
      type({
        filterId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksJournalSubscriptions202609PortalsPortalId: t.procedure
    .input(
      type({
        portalId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksJournalSubscriptions202609SubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksJournalSubscriptions202609SubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
