import { Elysia, t } from 'elysia'
import {
  AppInfoSchema,
  AttendanceCountersSchema,
  BatchInputMarketingEventCreateRequestParamsSchema,
  BatchInputMarketingEventEmailSubscriberSchema,
  BatchInputMarketingEventExternalUniqueIdentifierSchema,
  BatchInputMarketingEventPublicObjectIdDeleteRequestSchema,
  BatchInputMarketingEventPublicUpdateRequestFullV2Schema,
  BatchInputMarketingEventSubscriberSchema,
  BatchResponseMarketingEventPublicDefaultResponseSchema,
  BatchResponseMarketingEventPublicDefaultResponseV2Schema,
  BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema,
  BatchResponseSubscriberEmailResponseSchema,
  BatchResponseSubscriberVidResponseSchema,
  CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema,
  CollectionResponseSearchPublicResponseWrapperNoPagingSchema,
  CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema,
  CollectionResponseWithTotalParticipationBreakdownSchema,
  CollectionResponseWithTotalPublicListSchema,
  ContactAssociationSchema,
  CrmPropertyWrapperSchema,
  ErrorDetailSchema,
  EventDetailSettingsSchema,
  EventDetailSettingsUrlSchema,
  ForwardPagingSchema,
  MarketingEventAssociationSchema,
  MarketingEventCompleteRequestParamsSchema,
  MarketingEventCreateRequestParamsSchema,
  MarketingEventDefaultResponseSchema,
  MarketingEventEmailSubscriberSchema,
  MarketingEventExternalUniqueIdentifierSchema,
  MarketingEventIdentifiersResponseSchema,
  MarketingEventPublicDefaultResponseSchema,
  MarketingEventPublicDefaultResponseV2Schema,
  MarketingEventPublicObjectIdDeleteRequestSchema,
  MarketingEventPublicReadResponseSchema,
  MarketingEventPublicReadResponseV2Schema,
  MarketingEventPublicUpdateRequestFullV2Schema,
  MarketingEventPublicUpdateRequestV2Schema,
  MarketingEventSubscriberSchema,
  MarketingEventUpdateRequestParamsSchema,
  MaskedSubstringSchema,
  MaskedSubstringsSchema,
  NextPageSchema,
  PagingSchema,
  ParticipationAssociationsSchema,
  ParticipationBreakdownSchema,
  ParticipationPropertiesSchema,
  PreviousPageSchema,
  PropertyValueSchema,
  PublicListSchema,
  SearchPublicResponseWrapperSchema,
  StandardErrorSchema,
  SubscriberEmailResponseSchema,
  SubscriberVidResponseSchema,
} from '../../components/schemas'
import { MarketingModel } from './model'

export const marketing = new Elysia()
  .model({
    AppInfo: AppInfoSchema,
    AttendanceCounters: AttendanceCountersSchema,
    BatchInputMarketingEventCreateRequestParams: BatchInputMarketingEventCreateRequestParamsSchema,
    BatchInputMarketingEventEmailSubscriber: BatchInputMarketingEventEmailSubscriberSchema,
    BatchInputMarketingEventExternalUniqueIdentifier:
      BatchInputMarketingEventExternalUniqueIdentifierSchema,
    BatchInputMarketingEventPublicObjectIdDeleteRequest:
      BatchInputMarketingEventPublicObjectIdDeleteRequestSchema,
    BatchInputMarketingEventPublicUpdateRequestFullV2:
      BatchInputMarketingEventPublicUpdateRequestFullV2Schema,
    BatchInputMarketingEventSubscriber: BatchInputMarketingEventSubscriberSchema,
    BatchResponseMarketingEventPublicDefaultResponse:
      BatchResponseMarketingEventPublicDefaultResponseSchema,
    BatchResponseMarketingEventPublicDefaultResponseV2:
      BatchResponseMarketingEventPublicDefaultResponseV2Schema,
    BatchResponseMarketingEventPublicDefaultResponseV2WithErrors:
      BatchResponseMarketingEventPublicDefaultResponseV2WithErrorsSchema,
    BatchResponseSubscriberEmailResponse: BatchResponseSubscriberEmailResponseSchema,
    BatchResponseSubscriberVidResponse: BatchResponseSubscriberVidResponseSchema,
    CollectionResponseMarketingEventPublicReadResponseV2ForwardPaging:
      CollectionResponseMarketingEventPublicReadResponseV2ForwardPagingSchema,
    CollectionResponseSearchPublicResponseWrapperNoPaging:
      CollectionResponseSearchPublicResponseWrapperNoPagingSchema,
    CollectionResponseWithTotalMarketingEventIdentifiersResponse:
      CollectionResponseWithTotalMarketingEventIdentifiersResponseSchema,
    CollectionResponseWithTotalParticipationBreakdown:
      CollectionResponseWithTotalParticipationBreakdownSchema,
    CollectionResponseWithTotalPublicList: CollectionResponseWithTotalPublicListSchema,
    ContactAssociation: ContactAssociationSchema,
    CrmPropertyWrapper: CrmPropertyWrapperSchema,
    ErrorDetail: ErrorDetailSchema,
    EventDetailSettings: EventDetailSettingsSchema,
    EventDetailSettingsUrl: EventDetailSettingsUrlSchema,
    ForwardPaging: ForwardPagingSchema,
    MarketingEventAssociation: MarketingEventAssociationSchema,
    MarketingEventCompleteRequestParams: MarketingEventCompleteRequestParamsSchema,
    MarketingEventCreateRequestParams: MarketingEventCreateRequestParamsSchema,
    MarketingEventDefaultResponse: MarketingEventDefaultResponseSchema,
    MarketingEventEmailSubscriber: MarketingEventEmailSubscriberSchema,
    MarketingEventExternalUniqueIdentifier: MarketingEventExternalUniqueIdentifierSchema,
    MarketingEventIdentifiersResponse: MarketingEventIdentifiersResponseSchema,
    MarketingEventPublicDefaultResponse: MarketingEventPublicDefaultResponseSchema,
    MarketingEventPublicDefaultResponseV2: MarketingEventPublicDefaultResponseV2Schema,
    MarketingEventPublicObjectIdDeleteRequest: MarketingEventPublicObjectIdDeleteRequestSchema,
    MarketingEventPublicReadResponse: MarketingEventPublicReadResponseSchema,
    MarketingEventPublicReadResponseV2: MarketingEventPublicReadResponseV2Schema,
    MarketingEventPublicUpdateRequestFullV2: MarketingEventPublicUpdateRequestFullV2Schema,
    MarketingEventPublicUpdateRequestV2: MarketingEventPublicUpdateRequestV2Schema,
    MarketingEventSubscriber: MarketingEventSubscriberSchema,
    MarketingEventUpdateRequestParams: MarketingEventUpdateRequestParamsSchema,
    MaskedSubstring: MaskedSubstringSchema,
    MaskedSubstrings: MaskedSubstringsSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    ParticipationAssociations: ParticipationAssociationsSchema,
    ParticipationBreakdown: ParticipationBreakdownSchema,
    ParticipationProperties: ParticipationPropertiesSchema,
    PreviousPage: PreviousPageSchema,
    PropertyValue: PropertyValueSchema,
    PublicList: PublicListSchema,
    SearchPublicResponseWrapper: SearchPublicResponseWrapperSchema,
    StandardError: StandardErrorSchema,
    SubscriberEmailResponse: SubscriberEmailResponseSchema,
    SubscriberVidResponse: SubscriberVidResponseSchema,
  })
  .get('/marketing/marketing-events/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getMarketingMarketingEvents202609MarketingMarketingEventsV3Query,
    response: {
      200: 'CollectionResponseMarketingEventPublicReadResponseV2ForwardPaging',
      default: t.Void(),
    },
    detail: {
      tags: ['Basic'],
      summary: 'List',
      description:
        'Retrieve a list of marketing events for the specified API version. This endpoint supports pagination to navigate through large sets of data. Use this to access marketing event details in a paginated format.',
      operationId: 'get-/marketing/marketing-events/2026-09_/marketing/marketing-events/v3',
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    },
  })
  .get(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsGetAllByExternalAccountAndEventIdsParams,
      response: { 200: 'CollectionResponseWithTotalPublicList', default: t.Void() },
      detail: {
        tags: ['List Associations'],
        summary: 'Get lists associated with a marketing event',
        description:
          'Gets lists associated with a marketing event by external account id and external event id',
        operationId:
          'get-/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists_getAllByExternalAccountAndEventIds',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdAssociateByExternalAccountAndEventIdsParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['List Associations'],
        summary: 'Associate a list with a marketing event',
        description:
          'Associates a list with a marketing event by external account id, external event id, and ILS list id',
        operationId:
          'put-/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists/{listId}_associateByExternalAccountAndEventIds',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdDisassociateByExternalAccountAndEventIdsParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['List Associations'],
        summary: 'Disassociate a list from a marketing event',
        description:
          'Disassociates a list from a marketing event by external account id, external event id, and ILS list id',
        operationId:
          'delete-/marketing/marketing-events/2026-09/associations/{externalAccountId}/{externalEventId}/lists/{listId}_disassociateByExternalAccountAndEventIds',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/lists',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.getMarketingMarketingEvents202609AssociationsMarketingEventIdListsGetAllByMarketingEventIdParams,
      response: { 200: 'CollectionResponseWithTotalPublicList', default: t.Void() },
      detail: {
        tags: ['List Associations'],
        summary: 'Get lists associated with a marketing event',
        description: 'Gets lists associated with a marketing event by marketing event id',
        operationId:
          'get-/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists_getAllByMarketingEventId',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/lists/:listId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdAssociateByMarketingEventIdParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['List Associations'],
        summary: 'Associate a list with a marketing event',
        description:
          'Associates a list with a marketing event by marketing event id and ILS list id',
        operationId:
          'put-/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists/{listId}_associateByMarketingEventId',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/lists/:listId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdDisassociateByMarketingEventIdParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['List Associations'],
        summary: 'Disassociate a list from a marketing event',
        description:
          'Disassociates a list from a marketing event by marketing event id and ILS list id',
        operationId:
          'delete-/marketing/marketing-events/2026-09/associations/{marketingEventId}/lists/{listId}_disassociateByMarketingEventId',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/create',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateRecordByContactIdsParams,
      query:
        MarketingModel.postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateRecordByContactIdsQuery,
      body: 'BatchInputMarketingEventSubscriber',
      response: { 200: 'BatchResponseSubscriberVidResponse', default: t.Void() },
      detail: {
        tags: ['Event Attendees'],
        summary: 'Record Participants by ContactId with Marketing Event External Ids',
        description:
          'Records the participation of multiple HubSpot contacts in a Marketing Event using their HubSpot contact IDs.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
        operationId:
          'post-/marketing/marketing-events/2026-09/attendance/{externalEventId}/{subscriberState}/create_recordByContactIds',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/email-create',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateRecordByContactEmailsParams,
      query:
        MarketingModel.postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateRecordByContactEmailsQuery,
      body: 'BatchInputMarketingEventEmailSubscriber',
      response: { 200: 'BatchResponseSubscriberEmailResponse', default: t.Void() },
      detail: {
        tags: ['Event Attendees'],
        summary: 'Record Participants by Email with Marketing Event External Ids',
        description:
          'Records the participation of multiple HubSpot contacts in a Marketing Event using their email addresses.\n\nIf a contact does not exist, it will be automatically created. The contactProperties field is used exclusively for creating new contacts and will not update properties of existing contacts.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
        operationId:
          'post-/marketing/marketing-events/2026-09/attendance/{externalEventId}/{subscriberState}/email-create_recordByContactEmails',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .post('/marketing/marketing-events/2026-09/batch/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputMarketingEventPublicObjectIdDeleteRequest',
    response: { default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Delete Multiple Marketing Events by ObjectId',
      description:
        'Deletes multiple Marketing Events from the portal based on their objectId, if they exist.\n\nResponses:\n204: Returned if all specified Marketing Events were successfully deleted.\n207: Returned if some objectIds did not correspond to any existing Marketing Events.',
      operationId: 'post-/marketing/marketing-events/2026-09/batch/archive_archiveByObjectId',
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    },
  })
  .post('/marketing/marketing-events/2026-09/batch/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputMarketingEventPublicUpdateRequestFullV2',
    response: {
      200: 'BatchResponseMarketingEventPublicDefaultResponseV2',
      207: 'BatchResponseMarketingEventPublicDefaultResponseV2WithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Update Multiple Marketing Events by ObjectId',
      description:
        'Updates multiple Marketing Events on the portal based on their objectId, if they exist.',
      operationId: 'post-/marketing/marketing-events/2026-09/batch/update_updateByObjectId',
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    },
  })
  .post('/marketing/marketing-events/2026-09/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarketingEventCreateRequestParams',
    response: { 200: 'MarketingEventDefaultResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create a marketing event',
      description: 'Creates a new marketing event in HubSpot',
      operationId: 'post-/marketing/marketing-events/2026-09/events_create',
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    },
  })
  .post('/marketing/marketing-events/2026-09/events/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputMarketingEventExternalUniqueIdentifier',
    response: { default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Delete Multiple Marketing Events by External Ids',
      description:
        'Deletes multiple Marketing Events based on externalAccountId, externalEventId, and appId.\n\nOnly Marketing Events created by the same apps will be deleted; events from other apps cannot be removed by this endpoint. ',
      operationId: 'post-/marketing/marketing-events/2026-09/events/delete_archive',
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    },
  })
  .get('/marketing/marketing-events/2026-09/events/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getMarketingMarketingEvents202609EventsSearchDoSearchQuery,
    response: { 200: 'CollectionResponseSearchPublicResponseWrapperNoPaging', default: t.Void() },
    detail: {
      tags: ['Identifiers'],
      summary: 'Find App-Specific Marketing Events by External Event Id',
      description:
        'Retrieves Marketing Events where the externalEventId matches the value provided in the request, limited to events created by the app making the request.\n\nMarketing Events created by other apps will not be included in the results.',
      operationId: 'get-/marketing/marketing-events/2026-09/events/search_doSearch',
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    },
  })
  .post('/marketing/marketing-events/2026-09/events/upsert', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputMarketingEventCreateRequestParams',
    response: { 200: 'BatchResponseMarketingEventPublicDefaultResponse', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Create or Update Multiple Marketing Events',
      description:
        'Upserts multiple Marketing Events. If a Marketing Event with the specified ID already exists, it will be updated; otherwise, a new event will be created.\n\nOnly Marketing Events originally created by the same app can be updated.',
      operationId: 'post-/marketing/marketing-events/2026-09/events/upsert_upsert',
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    },
  })
  .get('/marketing/marketing-events/2026-09/events/:externalEventId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingMarketingEvents202609EventsExternalEventIdGetDetailsParams,
    query: MarketingModel.getMarketingMarketingEvents202609EventsExternalEventIdGetDetailsQuery,
    response: { 200: 'MarketingEventPublicReadResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get Marketing Event by External IDs',
      description:
        'Returns the details of a Marketing Event with the specified externalAccountId, externalEventId, if it exists.\n\nOnly Marketing Events created by the same app making the request can be retrieved.',
      operationId: 'get-/marketing/marketing-events/2026-09/events/{externalEventId}_getDetails',
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    },
  })
  .put('/marketing/marketing-events/2026-09/events/:externalEventId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.putMarketingMarketingEvents202609EventsExternalEventIdUpsertParams,
    body: 'MarketingEventCreateRequestParams',
    response: { 200: 'MarketingEventPublicDefaultResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create or update a marketing event',
      description:
        'Upserts a marketing event If there is an existing marketing event with the specified ID, it will be updated; otherwise a new event will be created.',
      operationId: 'put-/marketing/marketing-events/2026-09/events/{externalEventId}_upsert',
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    },
  })
  .delete(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: MarketingModel.deleteMarketingMarketingEvents202609EventsExternalEventIdArchiveParams,
      query: MarketingModel.deleteMarketingMarketingEvents202609EventsExternalEventIdArchiveQuery,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Delete Marketing Event by External Ids',
        description:
          'Deletes the existing Marketing Event with the specified externalAccountId, externalEventId, if it exists.\n\nOnly Marketing Events created by the same app can be deleted.',
        operationId: 'delete-/marketing/marketing-events/2026-09/events/{externalEventId}_archive',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .patch(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: MarketingModel.patchMarketingMarketingEvents202609EventsExternalEventIdUpdateParams,
      query: MarketingModel.patchMarketingMarketingEvents202609EventsExternalEventIdUpdateQuery,
      body: 'MarketingEventUpdateRequestParams',
      response: { 200: 'MarketingEventPublicDefaultResponse', default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Update Marketing Event by External IDs',
        description:
          'Updates the details of an existing Marketing Event identified by its externalAccountId, externalEventId if it exists.\n\nOnly Marketing Events created by the same app can be updated.',
        operationId: 'patch-/marketing/marketing-events/2026-09/events/{externalEventId}_update',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/cancel',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.postMarketingMarketingEvents202609EventsExternalEventIdCancelCancelParams,
      query:
        MarketingModel.postMarketingMarketingEvents202609EventsExternalEventIdCancelCancelQuery,
      response: { 200: 'MarketingEventDefaultResponse', default: t.Void() },
      detail: {
        tags: ['Event Status'],
        summary: 'Mark a marketing event as cancelled',
        description: 'Mark a marketing event as cancelled.',
        operationId:
          'post-/marketing/marketing-events/2026-09/events/{externalEventId}/cancel_cancel',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/complete',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.postMarketingMarketingEvents202609EventsExternalEventIdCompleteCompleteParams,
      query:
        MarketingModel.postMarketingMarketingEvents202609EventsExternalEventIdCompleteCompleteQuery,
      body: 'MarketingEventCompleteRequestParams',
      response: { 200: 'MarketingEventDefaultResponse', default: t.Void() },
      detail: {
        tags: ['Event Status'],
        summary: 'Mark a marketing event as completed',
        description: 'Mark a marketing event as completed',
        operationId:
          'post-/marketing/marketing-events/2026-09/events/{externalEventId}/complete_complete',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/email-upsert',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertUpsertByContactEmailParams,
      query:
        MarketingModel.postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertUpsertByContactEmailQuery,
      body: 'BatchInputMarketingEventEmailSubscriber',
      response: { default: t.Void() },
      detail: {
        tags: ['Subscriber State Changes'],
        summary: 'Record a subscriber state by contact email',
        description:
          'Record a subscriber state between multiple HubSpot contacts and a marketing event, using contact email addresses. Note that the contact must already exist in HubSpot; a contact will not be created. The contactProperties field is used only when creating a new contact. These properties will not update existing contacts. ',
        operationId:
          'post-/marketing/marketing-events/2026-09/events/{externalEventId}/{subscriberState}/email-upsert_upsertByContactEmail',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/upsert',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertUpsertByContactIdParams,
      query:
        MarketingModel.postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertUpsertByContactIdQuery,
      body: 'BatchInputMarketingEventSubscriber',
      response: { default: t.Void() },
      detail: {
        tags: ['Subscriber State Changes'],
        summary: 'Record a subscriber state by contact ID',
        description:
          'Record a subscriber state between multiple HubSpot contacts and a marketing event, using HubSpot contact IDs. Note that the contact must already exist in HubSpot; a contact will not be created.',
        operationId:
          'post-/marketing/marketing-events/2026-09/events/{externalEventId}/{subscriberState}/upsert_upsertByContactId',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/contacts/:contactIdentifier/breakdown',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownGetParticipationsBreakdownByContactIdParams,
      query:
        MarketingModel.getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownGetParticipationsBreakdownByContactIdQuery,
      response: { 200: 'CollectionResponseWithTotalParticipationBreakdown', default: t.Void() },
      detail: {
        tags: ['Participant State'],
        summary: 'Read participations breakdown by Contact identifier',
        description: "Read Contact's participations by identifier - email or internal id.",
        operationId:
          'get-/marketing/marketing-events/2026-09/participations/contacts/{contactIdentifier}/breakdown_getParticipationsBreakdownByContactId',
        security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
      },
    },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdGetParticipationsCountersByEventExternalIdParams,
      response: { 200: 'AttendanceCounters', default: t.Void() },
      detail: {
        tags: ['Participant State'],
        summary: 'Read participations counters by Marketing Event external identifier',
        description:
          "Read Marketing event's participations counters by externalAccountId and externalEventId pair.",
        operationId:
          'get-/marketing/marketing-events/2026-09/participations/{externalAccountId}/{externalEventId}_getParticipationsCountersByEventExternalId',
        security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
      },
    },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId/breakdown',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownGetParticipationsBreakdownByExternalEventIdParams,
      query:
        MarketingModel.getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownGetParticipationsBreakdownByExternalEventIdQuery,
      response: { 200: 'CollectionResponseWithTotalParticipationBreakdown', default: t.Void() },
      detail: {
        tags: ['Participant State'],
        summary: 'Read participations breakdown by Marketing Event external identifier',
        description:
          "Read Marketing event's participations breakdown with optional filters by externalAccountId and externalEventId pair.",
        operationId:
          'get-/marketing/marketing-events/2026-09/participations/{externalAccountId}/{externalEventId}/breakdown_getParticipationsBreakdownByExternalEventId',
        security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
      },
    },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.getMarketingMarketingEvents202609ParticipationsMarketingEventIdGetParticipationsCountersByMarketingEventIdParams,
      response: { 200: 'AttendanceCounters', default: t.Void() },
      detail: {
        tags: ['Participant State'],
        summary: 'Read participations counters by Marketing Event internal identifier',
        description:
          "Read Marketing event's participations counters by internal identifier marketingEventId.",
        operationId:
          'get-/marketing/marketing-events/2026-09/participations/{marketingEventId}_getParticipationsCountersByMarketingEventId',
        security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
      },
    },
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/breakdown',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownGetParticipationsBreakdownByMarketingEventIdParams,
      query:
        MarketingModel.getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownGetParticipationsBreakdownByMarketingEventIdQuery,
      response: { 200: 'CollectionResponseWithTotalParticipationBreakdown', default: t.Void() },
      detail: {
        tags: ['Participant State'],
        summary: 'Read participations breakdown by Marketing Event internal identifier',
        description:
          "Read Marketing event's participations breakdown with optional filters by internal identifier marketingEventId.",
        operationId:
          'get-/marketing/marketing-events/2026-09/participations/{marketingEventId}/breakdown_getParticipationsBreakdownByMarketingEventId',
        security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
      },
    },
  )
  .get('/marketing/marketing-events/2026-09/:externalEventId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingMarketingEvents202609AppIdSettingsGetAllParams,
    response: { 200: 'EventDetailSettings', default: t.Void() },
    detail: {
      tags: ['Settings'],
      summary: 'Retrieve the application settings',
      description: 'Retrieve the current settings for the application.',
      operationId: 'get-/marketing/marketing-events/2026-09/{appId}/settings_getAll',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post('/marketing/marketing-events/2026-09/:externalEventId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.postMarketingMarketingEvents202609AppIdSettingsUpdateParams,
    body: 'EventDetailSettingsUrl',
    response: { 200: 'EventDetailSettings', default: t.Void() },
    detail: {
      tags: ['Settings'],
      summary: 'Update the application settings',
      description: 'Create or update the current settings for the application.',
      operationId: 'post-/marketing/marketing-events/2026-09/{appId}/settings_update',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get('/marketing/marketing-events/2026-09/:externalEventId/identifiers', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      MarketingModel.getMarketingMarketingEvents202609ExternalEventIdIdentifiersSearchPortalEventsParams,
    response: {
      200: 'CollectionResponseWithTotalMarketingEventIdentifiersResponse',
      default: t.Void(),
    },
    detail: {
      tags: ['Identifiers'],
      summary: 'Find Marketing Events by External Event Id',
      description:
        'This endpoint searches the portal for all Marketing Events whose externalEventId matches the value provided in the request.\n\nIt retrieves the objectId and additional event details for each matching Marketing Event.\n\nSince multiple Marketing Events can have the same externalEventId, the endpoint returns all matching results.\n\nNote: Marketing Events become searchable by externalEventId a few minutes after creation.',
      operationId:
        'get-/marketing/marketing-events/2026-09/{externalEventId}/identifiers_searchPortalEvents',
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    },
  })
  .get('/marketing/marketing-events/2026-09/:externalEventId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingMarketingEvents202609ObjectIdGetByObjectIdParams,
    response: { 200: 'MarketingEventPublicReadResponseV2', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get Marketing Event by objectId',
      description:
        'Returns the details of a Marketing Event with the specified objectId, if it exists.',
      operationId: 'get-/marketing/marketing-events/2026-09/{objectId}_getByObjectId',
      security: [{ oauth2: ['crm.objects.marketing_events.read'] }],
    },
  })
  .delete('/marketing/marketing-events/2026-09/:externalEventId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.deleteMarketingMarketingEvents202609ObjectIdArchiveByObjectIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete Marketing Event by objectId',
      description:
        'Deletes the existing Marketing Event with the specified objectId, if it exists.',
      operationId: 'delete-/marketing/marketing-events/2026-09/{objectId}_archiveByObjectId',
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    },
  })
  .patch('/marketing/marketing-events/2026-09/:externalEventId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.patchMarketingMarketingEvents202609ObjectIdUpdateByObjectIdParams,
    body: 'MarketingEventPublicUpdateRequestV2',
    response: { 200: 'MarketingEventPublicDefaultResponseV2', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update Marketing Event by objectId',
      description:
        'Updates the details of an existing Marketing Event identified by its objectId, if it exists.',
      operationId: 'patch-/marketing/marketing-events/2026-09/{objectId}_updateByObjectId',
      security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
    },
  })
  .post(
    '/marketing/marketing-events/2026-09/:externalEventId/attendance/:subscriberState/create',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateRecordByContactIdParams,
      body: 'BatchInputMarketingEventSubscriber',
      response: { 200: 'BatchResponseSubscriberVidResponse', default: t.Void() },
      detail: {
        tags: ['Event Attendees'],
        summary: 'Record Participants by ContactId with Marketing Event Object Id',
        description:
          'Records the participation of multiple HubSpot contacts in a Marketing Event using their HubSpot contact IDs.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
        operationId:
          'post-/marketing/marketing-events/2026-09/{objectId}/attendance/{subscriberState}/create_recordByContactId',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
  .post(
    '/marketing/marketing-events/2026-09/:externalEventId/attendance/:subscriberState/email-create',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateRecordByEmailParams,
      body: 'BatchInputMarketingEventEmailSubscriber',
      response: { 200: 'BatchResponseSubscriberEmailResponse', default: t.Void() },
      detail: {
        tags: ['Event Attendees'],
        summary: 'Record Participants by Email with Marketing Event Object Id',
        description:
          'Records the participation of multiple HubSpot contacts in a Marketing Event using their email addresses.\n\nIf a contact does not exist, it will be automatically created. The contactProperties field is used exclusively for creating new contacts and will not update properties of existing contacts.\n\nAdditional Functionality:\n- Adds a timeline event to the contacts.\n\nAllowed Properties:\nFor the state "attend":\n- joinedAt\n- leftAt',
        operationId:
          'post-/marketing/marketing-events/2026-09/{objectId}/attendance/{subscriberState}/email-create_recordByEmail',
        security: [{ oauth2: ['crm.objects.marketing_events.write'] }],
      },
    },
  )
