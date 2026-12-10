import { Elysia, t } from 'elysia'
import {
  ActionOverrideRequestSchema,
  AppLifecycleEventSubscriptionUpsertRequestSchema,
  AssociationSubscriptionUpsertRequestSchema,
  BatchInputStringSchema,
  BatchResponseJournalFetchResponseSchema,
  BatchResponseJournalFetchResponseWithErrorsSchema,
  CollectionResponseSubscriptionResponseNoPagingSchema,
  ConditionSchema,
  CrmObjectSnapshotBatchRequestSchema,
  CrmObjectSnapshotBatchResponseSchema,
  CrmObjectSnapshotRequestSchema,
  CrmObjectSnapshotResponseSchema,
  ErrorDetailSchema,
  FilterSchema,
  FilterCreateRequestSchema,
  FilterCreateResponseSchema,
  FilterResponseSchema,
  GdprPrivacyDeletionSubscriptionUpsertRequestSchema,
  JournalFetchResponseSchema,
  ListMembershipSubscriptionUpsertRequestSchema,
  ObjectSubscriptionUpsertRequestSchema,
  SnapshotStatusResponseSchema,
  StandardErrorSchema,
  SubscriptionResponseSchema,
  SubscriptionUpsertRequestSchema,
} from '../../components/schemas'
import { WebhooksJournalModel } from './model'

export const webhooksJournal = new Elysia()
  .model({
    ActionOverrideRequest: ActionOverrideRequestSchema,
    AppLifecycleEventSubscriptionUpsertRequest: AppLifecycleEventSubscriptionUpsertRequestSchema,
    AssociationSubscriptionUpsertRequest: AssociationSubscriptionUpsertRequestSchema,
    BatchInputString: BatchInputStringSchema,
    BatchResponseJournalFetchResponse: BatchResponseJournalFetchResponseSchema,
    BatchResponseJournalFetchResponseWithErrors: BatchResponseJournalFetchResponseWithErrorsSchema,
    CollectionResponseSubscriptionResponseNoPaging:
      CollectionResponseSubscriptionResponseNoPagingSchema,
    Condition: ConditionSchema,
    CrmObjectSnapshotBatchRequest: CrmObjectSnapshotBatchRequestSchema,
    CrmObjectSnapshotBatchResponse: CrmObjectSnapshotBatchResponseSchema,
    CrmObjectSnapshotRequest: CrmObjectSnapshotRequestSchema,
    CrmObjectSnapshotResponse: CrmObjectSnapshotResponseSchema,
    ErrorDetail: ErrorDetailSchema,
    Filter: FilterSchema,
    FilterCreateRequest: FilterCreateRequestSchema,
    FilterCreateResponse: FilterCreateResponseSchema,
    FilterResponse: FilterResponseSchema,
    GdprPrivacyDeletionSubscriptionUpsertRequest:
      GdprPrivacyDeletionSubscriptionUpsertRequestSchema,
    JournalFetchResponse: JournalFetchResponseSchema,
    ListMembershipSubscriptionUpsertRequest: ListMembershipSubscriptionUpsertRequestSchema,
    ObjectSubscriptionUpsertRequest: ObjectSubscriptionUpsertRequestSchema,
    SnapshotStatusResponse: SnapshotStatusResponseSchema,
    StandardError: StandardErrorSchema,
    SubscriptionResponse: SubscriptionResponseSchema,
    SubscriptionUpsertRequest: SubscriptionUpsertRequestSchema,
  })
  .get('/webhooks-journal/journal-local/2026-09/batch/earliest/:count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchEarliestCountParams,
    query: WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchEarliestCountQuery,
    response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Fetch earliest batch',
      description:
        "Retrieve the oldest entries still available in your app's journal, up to `count`.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/batch/earliest/{count}',
    },
  })
  .get('/webhooks-journal/journal-local/2026-09/batch/latest/:count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchLatestCountParams,
    query: WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchLatestCountQuery,
    response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve Latest Batch',
      description:
        "Retrieve the most recent entries in your app's journal, up to `count`. Entries are returned oldest first.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/batch/latest/{count}',
    },
  })
  .post('/webhooks-journal/journal-local/2026-09/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WebhooksJournalModel.postWebhooksJournalJournalLocal202609BatchReadQuery,
    body: 'BatchInputString',
    response: {
      200: 'BatchResponseJournalFetchResponse',
      207: 'BatchResponseJournalFetchResponseWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Batch read',
      description:
        "Fetch up to 100 journal entries by offset in a single request. Offsets that can't be fetched don't fail the request; they're listed in `errors` and counted in `numErrors`.",
      operationId: 'post-/webhooks-journal/journal-local/2026-09/batch/read',
    },
  })
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/:offset/next/:count',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchOffsetNextCountParams,
      query: WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchOffsetNextCountQuery,
      response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
      detail: {
        tags: ['Batch'],
        summary: 'Fetch Batch',
        description:
          "Retrieve up to `count` entries that follow the given offset. Pass the last entry's `currentOffset` to fetch the next page.",
        operationId: 'get-/webhooks-journal/journal-local/2026-09/batch/{offset}/next/{count}',
      },
    },
  )
  .get('/webhooks-journal/journal-local/2026-09/earliest', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksJournalModel.getWebhooksJournalJournalLocal202609EarliestQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve earliest',
      description:
        "Retrieve the oldest entry still available in your app's journal. Use `installPortalId` to limit it to one account.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/earliest',
    },
  })
  .get('/webhooks-journal/journal-local/2026-09/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksJournalModel.getWebhooksJournalJournalLocal202609LatestQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve latest',
      description:
        "Retrieve the most recent entry in your app's journal. Use `installPortalId` to limit it to one account.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/latest',
    },
  })
  .get('/webhooks-journal/journal-local/2026-09/offset/:offset/next', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalJournalLocal202609OffsetOffsetNextParams,
    query: WebhooksJournalModel.getWebhooksJournalJournalLocal202609OffsetOffsetNextQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve Next Batch',
      description:
        "Retrieve the entry that follows the given offset. Fails with a `404` if the offset has expired or doesn't exist.",
      operationId: 'get-/webhooks-journal/journal-local/2026-09/offset/{offset}/next',
    },
  })
  .get('/webhooks-journal/journal-local/2026-09/status/:statusId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalJournalLocal202609StatusStatusIdParams,
    response: { 200: 'SnapshotStatusResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve status',
      description:
        'Retrieve the status of a snapshot request. Use the `snapshotStatusId` returned when the snapshot was requested.',
      operationId: 'get-/webhooks-journal/journal-local/2026-09/status/{statusId}',
    },
  })
  .get('/webhooks-journal/journal/2026-09/batch/earliest/:count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalJournal202609BatchEarliestCountParams,
    query: WebhooksJournalModel.getWebhooksJournalJournal202609BatchEarliestCountQuery,
    response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Fetch Earliest Batch',
      description:
        "Retrieve the oldest entries still available in your app's journal, up to `count`.",
      operationId: 'get-/webhooks-journal/journal/2026-09/batch/earliest/{count}',
    },
  })
  .get('/webhooks-journal/journal/2026-09/batch/latest/:count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalJournal202609BatchLatestCountParams,
    query: WebhooksJournalModel.getWebhooksJournalJournal202609BatchLatestCountQuery,
    response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve latest batch',
      description:
        "Retrieve the most recent entries in your app's journal, up to `count`. Entries are returned oldest first.",
      operationId: 'get-/webhooks-journal/journal/2026-09/batch/latest/{count}',
    },
  })
  .post('/webhooks-journal/journal/2026-09/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WebhooksJournalModel.postWebhooksJournalJournal202609BatchReadQuery,
    body: 'BatchInputString',
    response: {
      200: 'BatchResponseJournalFetchResponse',
      207: 'BatchResponseJournalFetchResponseWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Batch read',
      description:
        "Fetch up to 100 journal entries by offset in a single request. Offsets that can't be fetched don't fail the request; they're listed in `errors` and counted in `numErrors`.",
      operationId: 'post-/webhooks-journal/journal/2026-09/batch/read',
    },
  })
  .get('/webhooks-journal/journal/2026-09/batch/:offset/next/:count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalJournal202609BatchOffsetNextCountParams,
    query: WebhooksJournalModel.getWebhooksJournalJournal202609BatchOffsetNextCountQuery,
    response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Fetch Batch',
      description:
        "Retrieve up to `count` entries that follow the given offset. Pass the last entry's `currentOffset` to fetch the next page.",
      operationId: 'get-/webhooks-journal/journal/2026-09/batch/{offset}/next/{count}',
    },
  })
  .get('/webhooks-journal/journal/2026-09/earliest', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksJournalModel.getWebhooksJournalJournal202609EarliestQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve earliest entry',
      description:
        "Retrieve the oldest entry still available in your app's journal. Use `installPortalId` to limit it to one account.",
      operationId: 'get-/webhooks-journal/journal/2026-09/earliest',
    },
  })
  .get('/webhooks-journal/journal/2026-09/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksJournalModel.getWebhooksJournalJournal202609LatestQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve latest journal',
      description:
        "Retrieve the most recent entry in your app's journal. Use `installPortalId` to limit it to one account.",
      operationId: 'get-/webhooks-journal/journal/2026-09/latest',
    },
  })
  .get('/webhooks-journal/journal/2026-09/offset/:offset/next', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalJournal202609OffsetOffsetNextParams,
    query: WebhooksJournalModel.getWebhooksJournalJournal202609OffsetOffsetNextQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve Next Entries',
      description:
        "Retrieve the entry that follows the given offset. Fails with a `404` if the offset has expired or doesn't exist.",
      operationId: 'get-/webhooks-journal/journal/2026-09/offset/{offset}/next',
    },
  })
  .get('/webhooks-journal/journal/2026-09/status/:statusId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalJournal202609StatusStatusIdParams,
    response: { 200: 'SnapshotStatusResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve status',
      description:
        'Retrieve the status of a snapshot request. Use the `snapshotStatusId` returned when the snapshot was requested.',
      operationId: 'get-/webhooks-journal/journal/2026-09/status/{statusId}',
    },
  })
  .post('/webhooks-journal/snapshots/2026-09/crm', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CrmObjectSnapshotBatchRequest',
    response: { 200: 'CrmObjectSnapshotBatchResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Create Snapshot',
      description:
        "Capture the current state of up to 200 CRM objects. Each snapshot is written to your journal as a `SNAPSHOT` entry, and its progress can be checked with the status endpoint using the returned `snapshotStatusId`. This operation doesn't count toward the standard daily and ten-secondly rate limits, but is limited to 10 requests per second per app.",
      operationId: 'post-/webhooks-journal/snapshots/2026-09/crm',
    },
  })
  .get('/webhooks-journal/subscriptions/2026-09', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponseSubscriptionResponseNoPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List subscriptions',
      description: "Retrieve all of your app's subscriptions.",
      operationId: 'get-/webhooks-journal/subscriptions/2026-09',
    },
  })
  .post('/webhooks-journal/subscriptions/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionUpsertRequest',
    response: { 200: 'SubscriptionResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Upsert subscription',
      description:
        'Create a subscription, or update the existing one with the same subscription type, object type, and account. The request body sets which actions and objects are recorded in your journal.',
      operationId: 'post-/webhooks-journal/subscriptions/2026-09',
    },
  })
  .post('/webhooks-journal/subscriptions/2026-09/filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FilterCreateRequest',
    response: { 200: 'FilterCreateResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Create Filter',
      description:
        'Add a filter to a subscription. When a subscription has filters, only events that match at least one of them are recorded in your journal.',
      operationId: 'post-/webhooks-journal/subscriptions/2026-09/filters',
    },
  })
  .get(
    '/webhooks-journal/subscriptions/2026-09/filters/subscription/:subscriptionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WebhooksJournalModel.getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdParams,
      response: {
        200: WebhooksJournalModel.getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdResponse200,
        default: t.Void(),
      },
      detail: {
        tags: ['Basic'],
        summary: 'Retrieve filters',
        description: 'Retrieve all filters attached to a subscription.',
        operationId:
          'get-/webhooks-journal/subscriptions/2026-09/filters/subscription/{subscriptionId}',
      },
    },
  )
  .get('/webhooks-journal/subscriptions/2026-09/filters/:filterId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalSubscriptions202609FiltersFilterIdParams,
    response: { 200: 'FilterResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve filter',
      description: 'Retrieve a filter by its ID.',
      operationId: 'get-/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
    },
  })
  .delete('/webhooks-journal/subscriptions/2026-09/filters/:filterId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.deleteWebhooksJournalSubscriptions202609FiltersFilterIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete filter',
      description: "Delete a filter from its subscription. This can't be undone.",
      operationId: 'delete-/webhooks-journal/subscriptions/2026-09/filters/{filterId}',
    },
  })
  .delete('/webhooks-journal/subscriptions/2026-09/portals/:portalId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.deleteWebhooksJournalSubscriptions202609PortalsPortalIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete Subscription',
      description:
        "Delete all of your app's subscriptions for an account, along with their filters. Changes in that account are no longer recorded in your journal.",
      operationId: 'delete-/webhooks-journal/subscriptions/2026-09/portals/{portalId}',
    },
  })
  .get('/webhooks-journal/subscriptions/2026-09/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.getWebhooksJournalSubscriptions202609SubscriptionIdParams,
    response: { 200: 'SubscriptionResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve subscription',
      description: 'Retrieve a subscription by its ID.',
      operationId: 'get-/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
    },
  })
  .delete('/webhooks-journal/subscriptions/2026-09/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksJournalModel.deleteWebhooksJournalSubscriptions202609SubscriptionIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete subscription',
      description: 'Delete a subscription by its ID.',
      operationId: 'delete-/webhooks-journal/subscriptions/2026-09/{subscriptionId}',
    },
  })
