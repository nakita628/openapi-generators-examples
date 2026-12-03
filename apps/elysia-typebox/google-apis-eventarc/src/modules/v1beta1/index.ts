import { Elysia } from 'elysia'
import {
  CloudRunServiceSchema,
  DestinationSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListTriggersResponseSchema,
  LocationSchema,
  MatchingCriteriaSchema,
  OperationSchema,
  PubsubSchema,
  StatusSchema,
  TransportSchema,
  TriggerSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    CloudRunService: CloudRunServiceSchema,
    Destination: DestinationSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListTriggersResponse: ListTriggersResponseSchema,
    Location: LocationSchema,
    MatchingCriteria: MatchingCriteriaSchema,
    Operation: OperationSchema,
    Pubsub: PubsubSchema,
    Status: StatusSchema,
    Transport: TransportSchema,
    Trigger: TriggerSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.eventarcProjectsLocationsTriggersGetParams,
    query: V1beta1Model.eventarcProjectsLocationsTriggersGetQuery,
    response: { 200: 'Trigger' },
    detail: {
      tags: ['projects'],
      description: 'Get a single trigger.',
      operationId: 'eventarc.projects.locations.triggers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.eventarcProjectsLocationsTriggersDeleteParams,
    query: V1beta1Model.eventarcProjectsLocationsTriggersDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Delete a single trigger.',
      operationId: 'eventarc.projects.locations.triggers.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.eventarcProjectsLocationsTriggersPatchParams,
    query: V1beta1Model.eventarcProjectsLocationsTriggersPatchQuery,
    body: 'Trigger',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Update a single trigger.',
      operationId: 'eventarc.projects.locations.triggers.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.eventarcProjectsLocationsListParams,
    query: V1beta1Model.eventarcProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'eventarc.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.eventarcProjectsLocationsOperationsListParams,
    query: V1beta1Model.eventarcProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'eventarc.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/triggers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.eventarcProjectsLocationsTriggersListParams,
    query: V1beta1Model.eventarcProjectsLocationsTriggersListQuery,
    response: { 200: 'ListTriggersResponse' },
    detail: {
      tags: ['projects'],
      description: 'List triggers.',
      operationId: 'eventarc.projects.locations.triggers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/triggers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.eventarcProjectsLocationsTriggersCreateParams,
    query: V1beta1Model.eventarcProjectsLocationsTriggersCreateQuery,
    body: 'Trigger',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Create a new trigger in a particular project and location.',
      operationId: 'eventarc.projects.locations.triggers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
