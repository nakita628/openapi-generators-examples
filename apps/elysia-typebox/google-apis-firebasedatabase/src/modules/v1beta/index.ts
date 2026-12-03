import { Elysia } from 'elysia'
import {
  DatabaseInstanceSchema,
  ListDatabaseInstancesResponseSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    DatabaseInstance: DatabaseInstanceSchema,
    ListDatabaseInstancesResponse: ListDatabaseInstancesResponseSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.firebasedatabaseProjectsLocationsInstancesGetParams,
    query: V1betaModel.firebasedatabaseProjectsLocationsInstancesGetQuery,
    response: { 200: 'DatabaseInstance' },
    detail: {
      tags: ['projects'],
      description: 'Gets the DatabaseInstance identified by the specified resource name.',
      operationId: 'firebasedatabase.projects.locations.instances.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .delete('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.firebasedatabaseProjectsLocationsInstancesDeleteParams,
    query: V1betaModel.firebasedatabaseProjectsLocationsInstancesDeleteQuery,
    response: { 200: 'DatabaseInstance' },
    detail: {
      tags: ['projects'],
      description:
        'Marks a DatabaseInstance to be deleted. The DatabaseInstance will be set to the DELETED state for 20 days, and will be purged within 30 days. The default database cannot be deleted. IDs for deleted database instances may never be recovered or re-used. The Database may only be deleted if it is already in a DISABLED state.',
      operationId: 'firebasedatabase.projects.locations.instances.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.firebasedatabaseProjectsLocationsInstancesListParams,
    query: V1betaModel.firebasedatabaseProjectsLocationsInstancesListQuery,
    response: { 200: 'ListDatabaseInstancesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists each DatabaseInstance associated with the specified parent project. The list items are returned in no particular order, but will be a consistent view of the database instances when additional requests are made with a `pageToken`. The resulting list contains instances in any STATE. The list results may be stale by a few seconds. Use GetDatabaseInstance for consistent reads.',
      operationId: 'firebasedatabase.projects.locations.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.firebasedatabaseProjectsLocationsInstancesCreateParams,
    query: V1betaModel.firebasedatabaseProjectsLocationsInstancesCreateQuery,
    body: 'DatabaseInstance',
    response: { 200: 'DatabaseInstance' },
    detail: {
      tags: ['projects'],
      description:
        'Requests that a new DatabaseInstance be created. The state of a successfully created DatabaseInstance is ACTIVE. Only available for projects on the Blaze plan. Projects can be upgraded using the Cloud Billing API https://cloud.google.com/billing/reference/rest/v1/projects/updateBillingInfo. Note that it might take a few minutes for billing enablement state to propagate to Firebase systems.',
      operationId: 'firebasedatabase.projects.locations.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
