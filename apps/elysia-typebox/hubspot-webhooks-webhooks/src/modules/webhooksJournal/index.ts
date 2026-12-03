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
  SubscriptionResponse1Schema,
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
    SubscriptionResponse1: SubscriptionResponse1Schema,
    SubscriptionUpsertRequest: SubscriptionUpsertRequestSchema,
  })
  .get('/webhooks-journal/journal-local/2026-09/batch/earliest/:count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchEarliestCountWebhooksJournalJournalLocal202603BatchEarliestCountParams,
    query:
      WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchEarliestCountWebhooksJournalJournalLocal202603BatchEarliestCountQuery,
    response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve Batch',
      description:
        'Retrieve the earliest batch of webhook journal entries based on the specified count. This endpoint is useful for fetching a specific number of the earliest entries in the webhook journal for analysis or processing.',
      operationId:
        'get-/webhooks-journal/journal-local/2026-09/batch/earliest/{count}_/webhooks-journal/journal-local/2026-03/batch/earliest/{count}',
    },
  })
  .get('/webhooks-journal/journal-local/2026-09/batch/latest/:count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchLatestCountWebhooksJournalJournalLocal202603BatchLatestCountParams,
    query:
      WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchLatestCountWebhooksJournalJournalLocal202603BatchLatestCountQuery,
    response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve latest batch',
      description:
        'Retrieve the latest batch of webhook journal entries. This endpoint is useful for accessing the most recent data entries processed by the webhook journal. It requires specifying the number of entries to retrieve.',
      operationId:
        'get-/webhooks-journal/journal-local/2026-09/batch/latest/{count}_/webhooks-journal/journal-local/2026-03/batch/latest/{count}',
    },
  })
  .post('/webhooks-journal/journal-local/2026-09/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query:
      WebhooksJournalModel.postWebhooksJournalJournalLocal202609BatchReadWebhooksJournalJournalLocal202603BatchReadQuery,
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
        'Perform a batch read operation on the webhooks journal. This endpoint allows you to read multiple entries from the journal in a single request. It requires a JSON request body specifying the inputs to be read. The response includes the results of the batch read operation, and may return multiple statuses if there are errors.',
      operationId:
        'post-/webhooks-journal/journal-local/2026-09/batch/read_/webhooks-journal/journal-local/2026-03/batch/read',
    },
  })
  .get(
    '/webhooks-journal/journal-local/2026-09/batch/:offset/next/:count',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchOffsetNextCountWebhooksJournalJournalLocal202603BatchOffsetNextCountParams,
      query:
        WebhooksJournalModel.getWebhooksJournalJournalLocal202609BatchOffsetNextCountWebhooksJournalJournalLocal202603BatchOffsetNextCountQuery,
      response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
      detail: {
        tags: ['Batch'],
        summary: 'Retrieve batch',
        description:
          'Retrieve a batch of webhook journal entries starting from a specified offset. This endpoint allows you to fetch a defined number of entries, facilitating the processing of webhook data in manageable chunks.',
        operationId:
          'get-/webhooks-journal/journal-local/2026-09/batch/{offset}/next/{count}_/webhooks-journal/journal-local/2026-03/batch/{offset}/next/{count}',
      },
    },
  )
  .get('/webhooks-journal/journal-local/2026-09/earliest', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      WebhooksJournalModel.getWebhooksJournalJournalLocal202609EarliestWebhooksJournalJournalLocal202603EarliestQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve earliest',
      description:
        'Retrieve the earliest entry from the webhooks journal for the specified portal. This endpoint is useful for accessing the oldest records in the journal, which can be helpful for auditing or tracking purposes.',
      operationId:
        'get-/webhooks-journal/journal-local/2026-09/earliest_/webhooks-journal/journal-local/2026-03/earliest',
    },
  })
  .get('/webhooks-journal/journal-local/2026-09/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      WebhooksJournalModel.getWebhooksJournalJournalLocal202609LatestWebhooksJournalJournalLocal202603LatestQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve latest journal',
      description:
        'Retrieve the latest entries from the webhooks journal for the specified portal. This endpoint is useful for accessing the most recent webhook events that have been logged, allowing you to process or analyze them as needed.',
      operationId:
        'get-/webhooks-journal/journal-local/2026-09/latest_/webhooks-journal/journal-local/2026-03/latest',
    },
  })
  .get('/webhooks-journal/journal-local/2026-09/offset/:offset/next', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalJournalLocal202609OffsetOffsetNextWebhooksJournalJournalLocal202603OffsetOffsetNextParams,
    query:
      WebhooksJournalModel.getWebhooksJournalJournalLocal202609OffsetOffsetNextWebhooksJournalJournalLocal202603OffsetOffsetNextQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve Next Batch',
      description:
        'Retrieve the next set of webhook journal entries starting from a specified offset. This endpoint is useful for paginating through webhook journal data in a sequential manner, allowing you to fetch entries beyond a given point.',
      operationId:
        'get-/webhooks-journal/journal-local/2026-09/offset/{offset}/next_/webhooks-journal/journal-local/2026-03/offset/{offset}/next',
    },
  })
  .get('/webhooks-journal/journal-local/2026-09/status/:statusId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalJournalLocal202609StatusStatusIdWebhooksJournalJournalLocal202603StatusStatusIdParams,
    response: { 200: 'SnapshotStatusResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve status',
      description:
        'Retrieve the status of a specific webhook journal entry using its unique status ID. This endpoint is useful for monitoring the progress or completion of webhook processing tasks.',
      operationId:
        'get-/webhooks-journal/journal-local/2026-09/status/{statusId}_/webhooks-journal/journal-local/2026-03/status/{statusId}',
    },
  })
  .get('/webhooks-journal/journal/2026-09/batch/earliest/:count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalJournal202609BatchEarliestCountWebhooksJournalJournal202603BatchEarliestCountParams,
    query:
      WebhooksJournalModel.getWebhooksJournalJournal202609BatchEarliestCountWebhooksJournalJournal202603BatchEarliestCountQuery,
    response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve Batch',
      description:
        'Retrieve the earliest batch of webhook journal entries up to the specified count. This endpoint is useful for fetching historical webhook data in batches, allowing you to process or analyze the earliest entries first.',
      operationId:
        'get-/webhooks-journal/journal/2026-09/batch/earliest/{count}_/webhooks-journal/journal/2026-03/batch/earliest/{count}',
    },
  })
  .get('/webhooks-journal/journal/2026-09/batch/latest/:count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalJournal202609BatchLatestCountWebhooksJournalJournal202603BatchLatestCountParams,
    query:
      WebhooksJournalModel.getWebhooksJournalJournal202609BatchLatestCountWebhooksJournalJournal202603BatchLatestCountQuery,
    response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve latest batch',
      description:
        'Retrieve the latest batch of webhook journal entries. This endpoint allows you to specify the number of entries to fetch, providing a way to access recent webhook activity within your HubSpot account.',
      operationId:
        'get-/webhooks-journal/journal/2026-09/batch/latest/{count}_/webhooks-journal/journal/2026-03/batch/latest/{count}',
    },
  })
  .post('/webhooks-journal/journal/2026-09/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query:
      WebhooksJournalModel.postWebhooksJournalJournal202609BatchReadWebhooksJournalJournal202603BatchReadQuery,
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
        'Perform a batch read operation on the webhooks journal for the specified date. This endpoint allows you to retrieve multiple entries from the webhooks journal in a single request, which can be useful for processing large amounts of data efficiently.',
      operationId:
        'post-/webhooks-journal/journal/2026-09/batch/read_/webhooks-journal/journal/2026-03/batch/read',
    },
  })
  .get('/webhooks-journal/journal/2026-09/batch/:offset/next/:count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalJournal202609BatchOffsetNextCountWebhooksJournalJournal202603BatchOffsetNextCountParams,
    query:
      WebhooksJournalModel.getWebhooksJournalJournal202609BatchOffsetNextCountWebhooksJournalJournal202603BatchOffsetNextCountQuery,
    response: { 200: 'BatchResponseJournalFetchResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Fetch Batch Entries',
      description:
        'Retrieve a batch of webhook journal entries starting from a specified offset. This endpoint allows you to fetch a specified number of entries, making it useful for paginating through large sets of webhook journal data.',
      operationId:
        'get-/webhooks-journal/journal/2026-09/batch/{offset}/next/{count}_/webhooks-journal/journal/2026-03/batch/{offset}/next/{count}',
    },
  })
  .get('/webhooks-journal/journal/2026-09/earliest', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      WebhooksJournalModel.getWebhooksJournalJournal202609EarliestWebhooksJournalJournal202603EarliestQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve earliest',
      description:
        'Retrieve the earliest entry from the webhooks journal for the specified version. This endpoint is useful for accessing the oldest records available in the journal, which can be helpful for auditing or historical data analysis.',
      operationId:
        'get-/webhooks-journal/journal/2026-09/earliest_/webhooks-journal/journal/2026-03/earliest',
    },
  })
  .get('/webhooks-journal/journal/2026-09/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      WebhooksJournalModel.getWebhooksJournalJournal202609LatestWebhooksJournalJournal202603LatestQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve latest journal',
      description:
        'Retrieve the latest entries from the webhooks journal for the specified portal. This endpoint is useful for accessing the most recent webhook events processed by your HubSpot account. It allows you to filter the results by the portal ID to ensure you are retrieving data relevant to a specific installation.',
      operationId:
        'get-/webhooks-journal/journal/2026-09/latest_/webhooks-journal/journal/2026-03/latest',
    },
  })
  .get('/webhooks-journal/journal/2026-09/offset/:offset/next', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalJournal202609OffsetOffsetNextWebhooksJournalJournal202603OffsetOffsetNextParams,
    query:
      WebhooksJournalModel.getWebhooksJournalJournal202609OffsetOffsetNextWebhooksJournalJournal202603OffsetOffsetNextQuery,
    response: { 200: 'JournalFetchResponse', 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve Next Batch',
      description:
        'Retrieve the next batch of webhook journal entries starting from a specified offset. This endpoint is useful for paginating through large sets of webhook data, allowing you to continue fetching entries from where you last left off.',
      operationId:
        'get-/webhooks-journal/journal/2026-09/offset/{offset}/next_/webhooks-journal/journal/2026-03/offset/{offset}/next',
    },
  })
  .get('/webhooks-journal/journal/2026-09/status/:statusId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalJournal202609StatusStatusIdWebhooksJournalJournal202603StatusStatusIdParams,
    response: { 200: 'SnapshotStatusResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve status',
      description:
        'Retrieve the status of a specific webhook journal snapshot entry using its snapshot ID. This endpoint is useful for checking the current state of a webhooks journal snapshot, such as whether it is pending, in progress, successful, failed, or expired.',
      operationId:
        'get-/webhooks-journal/journal/2026-09/status/{statusId}_/webhooks-journal/journal/2026-03/status/{statusId}',
    },
  })
  .post('/webhooks-journal/snapshots/2026-09/crm', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CrmObjectSnapshotBatchRequest',
    response: { 200: 'CrmObjectSnapshotBatchResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Create Snapshot',
      description:
        'Create a batch of CRM object snapshots for the specified portal. This endpoint allows you to capture the state of CRM objects at a specific point in time, which can be useful for auditing or historical analysis. The request requires a list of CRM object snapshot requests, each specifying the portal ID, object ID, object type ID, and properties to include in the snapshot.',
      operationId:
        'post-/webhooks-journal/snapshots/2026-09/crm_/webhooks-journal/snapshots/2026-03/crm',
    },
  })
  .get('/webhooks-journal/subscriptions/2026-09', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponseSubscriptionResponseNoPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get Existing Subscriptions',
      description: 'Fetch existing subscriptions for the authenticated app',
      operationId:
        'get-/webhooks-journal/subscriptions/2026-09_/webhooks-journal/subscriptions/2026-03',
    },
  })
  .post('/webhooks-journal/subscriptions/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubscriptionUpsertRequest',
    response: { 200: 'SubscriptionResponse1', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Upsert Subscription',
      description:
        'Create or update an existing subscription by specifying the fields and shapes of what events you need to listen to. Full documentation on potential subscription types can be found on the overview documentation page. ',
      operationId:
        'post-/webhooks-journal/subscriptions/2026-09_/webhooks-journal/subscriptions/2026-03',
    },
  })
  .post('/webhooks-journal/subscriptions/2026-09/filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FilterCreateRequest',
    response: { 200: 'FilterCreateResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Create Filter',
      description:
        'Create a new filter for a webhook subscription in your HubSpot account. This endpoint allows you to define specific conditions that a webhook event must meet to trigger the subscription. It is useful for managing and customizing the behavior of webhook subscriptions based on specific criteria.',
      operationId:
        'post-/webhooks-journal/subscriptions/2026-09/filters_/webhooks-journal/subscriptions/2026-03/filters',
    },
  })
  .get(
    '/webhooks-journal/subscriptions/2026-09/filters/subscription/:subscriptionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WebhooksJournalModel.getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdWebhooksJournalSubscriptions202603FiltersSubscriptionSubscriptionIdParams,
      response: {
        200: WebhooksJournalModel.getWebhooksJournalSubscriptions202609FiltersSubscriptionSubscriptionIdWebhooksJournalSubscriptions202603FiltersSubscriptionSubscriptionIdResponse200,
        default: t.Void(),
      },
      detail: {
        tags: ['Basic'],
        summary: 'Retrieve Filters',
        description:
          'Retrieve the filters associated with a specific webhook subscription in the HubSpot account. This endpoint is useful for obtaining detailed information about the filters applied to a given subscription, identified by its subscription ID.',
        operationId:
          'get-/webhooks-journal/subscriptions/2026-09/filters/subscription/{subscriptionId}_/webhooks-journal/subscriptions/2026-03/filters/subscription/{subscriptionId}',
      },
    },
  )
  .get('/webhooks-journal/subscriptions/2026-09/filters/:filterId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalSubscriptions202609FiltersFilterIdWebhooksJournalSubscriptions202603FiltersFilterIdParams,
    response: { 200: 'FilterResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve filter',
      description:
        'Retrieve details of a specific filter associated with a webhook subscription in the HubSpot account. This endpoint is useful for accessing the configuration and conditions of a filter by its unique identifier.',
      operationId:
        'get-/webhooks-journal/subscriptions/2026-09/filters/{filterId}_/webhooks-journal/subscriptions/2026-03/filters/{filterId}',
    },
  })
  .delete('/webhooks-journal/subscriptions/2026-09/filters/:filterId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.deleteWebhooksJournalSubscriptions202609FiltersFilterIdWebhooksJournalSubscriptions202603FiltersFilterIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete filter',
      description:
        'Delete a specific filter associated with a webhook journal subscription. This operation is useful for managing and cleaning up filters that are no longer needed in your subscription setup. The endpoint requires the unique identifier of the filter to be deleted.',
      operationId:
        'delete-/webhooks-journal/subscriptions/2026-09/filters/{filterId}_/webhooks-journal/subscriptions/2026-03/filters/{filterId}',
    },
  })
  .delete('/webhooks-journal/subscriptions/2026-09/portals/:portalId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.deleteWebhooksJournalSubscriptions202609PortalsPortalIdWebhooksJournalSubscriptions202603PortalsPortalIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete subscription',
      description:
        'Delete a webhook journal subscription for a specific portal. This operation removes the subscription associated with the given portalId, and no content is returned upon successful deletion.',
      operationId:
        'delete-/webhooks-journal/subscriptions/2026-09/portals/{portalId}_/webhooks-journal/subscriptions/2026-03/portals/{portalId}',
    },
  })
  .get('/webhooks-journal/subscriptions/2026-09/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.getWebhooksJournalSubscriptions202609SubscriptionIdWebhooksJournalSubscriptions202603SubscriptionIdParams,
    response: { 200: 'SubscriptionResponse1', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve subscription',
      description:
        "Retrieve details of a specific webhook subscription using its unique identifier. This endpoint is useful for obtaining information about a particular subscription's configuration and status within the HubSpot account.",
      operationId:
        'get-/webhooks-journal/subscriptions/2026-09/{subscriptionId}_/webhooks-journal/subscriptions/2026-03/{subscriptionId}',
    },
  })
  .delete('/webhooks-journal/subscriptions/2026-09/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      WebhooksJournalModel.deleteWebhooksJournalSubscriptions202609SubscriptionIdWebhooksJournalSubscriptions202603SubscriptionIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete subscription',
      description:
        'Delete a specific webhook journal subscription using its unique identifier. This operation is useful for managing and cleaning up subscriptions that are no longer needed or relevant.',
      operationId:
        'delete-/webhooks-journal/subscriptions/2026-09/{subscriptionId}_/webhooks-journal/subscriptions/2026-03/{subscriptionId}',
    },
  })
