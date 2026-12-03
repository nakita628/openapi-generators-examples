import { Elysia } from 'elysia'
import {
  CapacitySchema,
  CursorSchema,
  DeliveryConfigSchema,
  EmptySchema,
  ExportConfigSchema,
  ListOperationsResponseSchema,
  ListPartitionCursorsResponseSchema,
  ListReservationTopicsResponseSchema,
  ListReservationsResponseSchema,
  ListSubscriptionsResponseSchema,
  ListTopicSubscriptionsResponseSchema,
  ListTopicsResponseSchema,
  OperationSchema,
  PartitionConfigSchema,
  PartitionCursorSchema,
  PubSubConfigSchema,
  ReservationSchema,
  ReservationConfigSchema,
  RetentionConfigSchema,
  StatusSchema,
  SubscriptionSchema,
  TopicSchema,
  TopicPartitionsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Capacity: CapacitySchema,
    Cursor: CursorSchema,
    DeliveryConfig: DeliveryConfigSchema,
    Empty: EmptySchema,
    ExportConfig: ExportConfigSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListPartitionCursorsResponse: ListPartitionCursorsResponseSchema,
    ListReservationTopicsResponse: ListReservationTopicsResponseSchema,
    ListReservationsResponse: ListReservationsResponseSchema,
    ListSubscriptionsResponse: ListSubscriptionsResponseSchema,
    ListTopicSubscriptionsResponse: ListTopicSubscriptionsResponseSchema,
    ListTopicsResponse: ListTopicsResponseSchema,
    Operation: OperationSchema,
    PartitionConfig: PartitionConfigSchema,
    PartitionCursor: PartitionCursorSchema,
    PubSubConfig: PubSubConfigSchema,
    Reservation: ReservationSchema,
    ReservationConfig: ReservationConfigSchema,
    RetentionConfig: RetentionConfigSchema,
    Status: StatusSchema,
    Subscription: SubscriptionSchema,
    Topic: TopicSchema,
    TopicPartitions: TopicPartitionsSchema,
  })
  .get('/v1/admin/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsTopicsGetParams,
    query: V1Model.pubsubliteAdminProjectsLocationsTopicsGetQuery,
    response: { 200: 'Topic' },
    detail: {
      tags: ['admin'],
      description: 'Returns the topic configuration.',
      operationId: 'pubsublite.admin.projects.locations.topics.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/admin/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsTopicsDeleteParams,
    query: V1Model.pubsubliteAdminProjectsLocationsTopicsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['admin'],
      description: 'Deletes the specified topic.',
      operationId: 'pubsublite.admin.projects.locations.topics.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/admin/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsTopicsPatchParams,
    query: V1Model.pubsubliteAdminProjectsLocationsTopicsPatchQuery,
    body: 'Topic',
    response: { 200: 'Topic' },
    detail: {
      tags: ['admin'],
      description: 'Updates properties of the specified topic.',
      operationId: 'pubsublite.admin.projects.locations.topics.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/admin/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsOperationsListParams,
    query: V1Model.pubsubliteAdminProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['admin'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'pubsublite.admin.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/admin/:parent/partitions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsTopicsGetPartitionsParams,
    query: V1Model.pubsubliteAdminProjectsLocationsTopicsGetPartitionsQuery,
    response: { 200: 'TopicPartitions' },
    detail: {
      tags: ['admin'],
      description: 'Returns the partition information for the requested topic.',
      operationId: 'pubsublite.admin.projects.locations.topics.getPartitions',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/admin/:parent/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsTopicsSubscriptionsListParams,
    query: V1Model.pubsubliteAdminProjectsLocationsTopicsSubscriptionsListQuery,
    response: { 200: 'ListTopicSubscriptionsResponse' },
    detail: {
      tags: ['admin'],
      description: 'Lists the subscriptions attached to the specified topic.',
      operationId: 'pubsublite.admin.projects.locations.topics.subscriptions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/admin/:parent/topics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsReservationsTopicsListParams,
    query: V1Model.pubsubliteAdminProjectsLocationsReservationsTopicsListQuery,
    response: { 200: 'ListReservationTopicsResponse' },
    detail: {
      tags: ['admin'],
      description: 'Lists the topics attached to the specified reservation.',
      operationId: 'pubsublite.admin.projects.locations.reservations.topics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/admin/:parent/reservations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsReservationsListParams,
    query: V1Model.pubsubliteAdminProjectsLocationsReservationsListQuery,
    response: { 200: 'ListReservationsResponse' },
    detail: {
      tags: ['admin'],
      description: 'Returns the list of reservations for the given project.',
      operationId: 'pubsublite.admin.projects.locations.reservations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/admin/:parent/reservations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsReservationsCreateParams,
    query: V1Model.pubsubliteAdminProjectsLocationsReservationsCreateQuery,
    body: 'Reservation',
    response: { 200: 'Reservation' },
    detail: {
      tags: ['admin'],
      description: 'Creates a new reservation.',
      operationId: 'pubsublite.admin.projects.locations.reservations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/admin/:parent/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsSubscriptionsListParams,
    query: V1Model.pubsubliteAdminProjectsLocationsSubscriptionsListQuery,
    response: { 200: 'ListSubscriptionsResponse' },
    detail: {
      tags: ['admin'],
      description: 'Returns the list of subscriptions for the given project.',
      operationId: 'pubsublite.admin.projects.locations.subscriptions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/admin/:parent/subscriptions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsSubscriptionsCreateParams,
    query: V1Model.pubsubliteAdminProjectsLocationsSubscriptionsCreateQuery,
    body: 'Subscription',
    response: { 200: 'Subscription' },
    detail: {
      tags: ['admin'],
      description: 'Creates a new subscription.',
      operationId: 'pubsublite.admin.projects.locations.subscriptions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/admin/:parent/topics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsTopicsListParams,
    query: V1Model.pubsubliteAdminProjectsLocationsTopicsListQuery,
    response: { 200: 'ListTopicsResponse' },
    detail: {
      tags: ['admin'],
      description: 'Returns the list of topics for the given project.',
      operationId: 'pubsublite.admin.projects.locations.topics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/admin/:parent/topics', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteAdminProjectsLocationsTopicsCreateParams,
    query: V1Model.pubsubliteAdminProjectsLocationsTopicsCreateQuery,
    body: 'Topic',
    response: { 200: 'Topic' },
    detail: {
      tags: ['admin'],
      description: 'Creates a new topic.',
      operationId: 'pubsublite.admin.projects.locations.topics.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/cursor/:parent/cursors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pubsubliteCursorProjectsLocationsSubscriptionsCursorsListParams,
    query: V1Model.pubsubliteCursorProjectsLocationsSubscriptionsCursorsListQuery,
    response: { 200: 'ListPartitionCursorsResponse' },
    detail: {
      tags: ['cursor'],
      description: 'Returns all committed cursor information for a subscription.',
      operationId: 'pubsublite.cursor.projects.locations.subscriptions.cursors.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
