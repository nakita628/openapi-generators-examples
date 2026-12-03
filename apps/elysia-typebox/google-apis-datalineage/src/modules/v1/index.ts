import { Elysia } from 'elysia'
import {
  GoogleCloudDatacatalogLineageV1EntityReferenceSchema,
  GoogleCloudDatacatalogLineageV1EventLinkSchema,
  GoogleCloudDatacatalogLineageV1LineageEventSchema,
  GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema,
  GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema,
  GoogleCloudDatacatalogLineageV1ListRunsResponseSchema,
  GoogleCloudDatacatalogLineageV1OriginSchema,
  GoogleCloudDatacatalogLineageV1ProcessSchema,
  GoogleCloudDatacatalogLineageV1RunSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudDatacatalogLineageV1EntityReference:
      GoogleCloudDatacatalogLineageV1EntityReferenceSchema,
    GoogleCloudDatacatalogLineageV1EventLink: GoogleCloudDatacatalogLineageV1EventLinkSchema,
    GoogleCloudDatacatalogLineageV1LineageEvent: GoogleCloudDatacatalogLineageV1LineageEventSchema,
    GoogleCloudDatacatalogLineageV1ListLineageEventsResponse:
      GoogleCloudDatacatalogLineageV1ListLineageEventsResponseSchema,
    GoogleCloudDatacatalogLineageV1ListProcessesResponse:
      GoogleCloudDatacatalogLineageV1ListProcessesResponseSchema,
    GoogleCloudDatacatalogLineageV1ListRunsResponse:
      GoogleCloudDatacatalogLineageV1ListRunsResponseSchema,
    GoogleCloudDatacatalogLineageV1Origin: GoogleCloudDatacatalogLineageV1OriginSchema,
    GoogleCloudDatacatalogLineageV1Process: GoogleCloudDatacatalogLineageV1ProcessSchema,
    GoogleCloudDatacatalogLineageV1Run: GoogleCloudDatacatalogLineageV1RunSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datalineageProjectsLocationsProcessesRunsLineageEventsGetParams,
    query: V1Model.datalineageProjectsLocationsProcessesRunsLineageEventsGetQuery,
    response: { 200: 'GoogleCloudDatacatalogLineageV1LineageEvent' },
    detail: {
      tags: ['projects'],
      description: 'Gets details of a specified lineage event.',
      operationId: 'datalineage.projects.locations.processes.runs.lineageEvents.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datalineageProjectsLocationsProcessesRunsLineageEventsDeleteParams,
    query: V1Model.datalineageProjectsLocationsProcessesRunsLineageEventsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes the lineage event with the specified name.',
      operationId: 'datalineage.projects.locations.processes.runs.lineageEvents.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datalineageProjectsLocationsProcessesRunsPatchParams,
    query: V1Model.datalineageProjectsLocationsProcessesRunsPatchQuery,
    body: 'GoogleCloudDatacatalogLineageV1Run',
    response: { 200: 'GoogleCloudDatacatalogLineageV1Run' },
    detail: {
      tags: ['projects'],
      description: 'Updates a run.',
      operationId: 'datalineage.projects.locations.processes.runs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datalineageProjectsLocationsOperationsListParams,
    query: V1Model.datalineageProjectsLocationsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'datalineage.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/lineageEvents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datalineageProjectsLocationsProcessesRunsLineageEventsListParams,
    query: V1Model.datalineageProjectsLocationsProcessesRunsLineageEventsListQuery,
    response: { 200: 'GoogleCloudDatacatalogLineageV1ListLineageEventsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists lineage events in the given project and location. The list order is not defined.',
      operationId: 'datalineage.projects.locations.processes.runs.lineageEvents.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/lineageEvents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datalineageProjectsLocationsProcessesRunsLineageEventsCreateParams,
    query: V1Model.datalineageProjectsLocationsProcessesRunsLineageEventsCreateQuery,
    body: 'GoogleCloudDatacatalogLineageV1LineageEvent',
    response: { 200: 'GoogleCloudDatacatalogLineageV1LineageEvent' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new lineage event.',
      operationId: 'datalineage.projects.locations.processes.runs.lineageEvents.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/processes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datalineageProjectsLocationsProcessesListParams,
    query: V1Model.datalineageProjectsLocationsProcessesListQuery,
    response: { 200: 'GoogleCloudDatacatalogLineageV1ListProcessesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'List processes in the given project and location. List order is descending by insertion time.',
      operationId: 'datalineage.projects.locations.processes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/processes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datalineageProjectsLocationsProcessesCreateParams,
    query: V1Model.datalineageProjectsLocationsProcessesCreateQuery,
    body: 'GoogleCloudDatacatalogLineageV1Process',
    response: { 200: 'GoogleCloudDatacatalogLineageV1Process' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new process.',
      operationId: 'datalineage.projects.locations.processes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datalineageProjectsLocationsProcessesRunsListParams,
    query: V1Model.datalineageProjectsLocationsProcessesRunsListQuery,
    response: { 200: 'GoogleCloudDatacatalogLineageV1ListRunsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists runs in the given project and location. List order is descending by `start_time`.',
      operationId: 'datalineage.projects.locations.processes.runs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/runs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datalineageProjectsLocationsProcessesRunsCreateParams,
    query: V1Model.datalineageProjectsLocationsProcessesRunsCreateQuery,
    body: 'GoogleCloudDatacatalogLineageV1Run',
    response: { 200: 'GoogleCloudDatacatalogLineageV1Run' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new run.',
      operationId: 'datalineage.projects.locations.processes.runs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
