import { Elysia } from 'elysia'
import {
  AppEngineHttpTargetSchema,
  AppEngineRoutingSchema,
  EmptySchema,
  HttpTargetSchema,
  JobSchema,
  ListJobsResponseSchema,
  ListLocationsResponseSchema,
  LocationSchema,
  OAuthTokenSchema,
  OidcTokenSchema,
  PubsubTargetSchema,
  RetryConfigSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AppEngineHttpTarget: AppEngineHttpTargetSchema,
    AppEngineRouting: AppEngineRoutingSchema,
    Empty: EmptySchema,
    HttpTarget: HttpTargetSchema,
    Job: JobSchema,
    ListJobsResponse: ListJobsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    Location: LocationSchema,
    OAuthToken: OAuthTokenSchema,
    OidcToken: OidcTokenSchema,
    PubsubTarget: PubsubTargetSchema,
    RetryConfig: RetryConfigSchema,
    Status: StatusSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudschedulerProjectsLocationsJobsGetParams,
    query: V1beta1Model.cloudschedulerProjectsLocationsJobsGetQuery,
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description: 'Gets a job.',
      operationId: 'cloudscheduler.projects.locations.jobs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudschedulerProjectsLocationsJobsDeleteParams,
    query: V1beta1Model.cloudschedulerProjectsLocationsJobsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a job.',
      operationId: 'cloudscheduler.projects.locations.jobs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudschedulerProjectsLocationsJobsPatchParams,
    query: V1beta1Model.cloudschedulerProjectsLocationsJobsPatchQuery,
    body: 'Job',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a job. If successful, the updated Job is returned. If the job does not exist, `NOT_FOUND` is returned. If UpdateJob does not successfully return, it is possible for the job to be in an Job.State.UPDATE_FAILED state. A job in this state may not be executed. If this happens, retry the UpdateJob request until a successful response is received.',
      operationId: 'cloudscheduler.projects.locations.jobs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudschedulerProjectsLocationsListParams,
    query: V1beta1Model.cloudschedulerProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'cloudscheduler.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudschedulerProjectsLocationsJobsListParams,
    query: V1beta1Model.cloudschedulerProjectsLocationsJobsListQuery,
    response: { 200: 'ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists jobs.',
      operationId: 'cloudscheduler.projects.locations.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/jobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudschedulerProjectsLocationsJobsCreateParams,
    query: V1beta1Model.cloudschedulerProjectsLocationsJobsCreateQuery,
    body: 'Job',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description: 'Creates a job.',
      operationId: 'cloudscheduler.projects.locations.jobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
