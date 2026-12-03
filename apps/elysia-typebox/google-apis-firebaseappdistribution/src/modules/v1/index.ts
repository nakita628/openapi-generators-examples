import { Elysia } from 'elysia'
import {
  GdataBlobstore2InfoSchema,
  GdataCompositeMediaSchema,
  GdataContentTypeInfoSchema,
  GdataDiffChecksumsResponseSchema,
  GdataDiffDownloadResponseSchema,
  GdataDiffUploadRequestSchema,
  GdataDiffUploadResponseSchema,
  GdataDiffVersionResponseSchema,
  GdataDownloadParametersSchema,
  GdataMediaSchema,
  GdataObjectIdSchema,
  GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema,
  GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema,
  GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema,
  GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema,
  GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema,
  GoogleFirebaseAppdistroV1FeedbackReportSchema,
  GoogleFirebaseAppdistroV1GroupSchema,
  GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema,
  GoogleFirebaseAppdistroV1ListGroupsResponseSchema,
  GoogleFirebaseAppdistroV1ListReleasesResponseSchema,
  GoogleFirebaseAppdistroV1ListTestersResponseSchema,
  GoogleFirebaseAppdistroV1ReleaseSchema,
  GoogleFirebaseAppdistroV1ReleaseNotesSchema,
  GoogleFirebaseAppdistroV1TesterSchema,
  GoogleFirebaseAppdistroV1UploadReleaseRequestSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GdataBlobstore2Info: GdataBlobstore2InfoSchema,
    GdataCompositeMedia: GdataCompositeMediaSchema,
    GdataContentTypeInfo: GdataContentTypeInfoSchema,
    GdataDiffChecksumsResponse: GdataDiffChecksumsResponseSchema,
    GdataDiffDownloadResponse: GdataDiffDownloadResponseSchema,
    GdataDiffUploadRequest: GdataDiffUploadRequestSchema,
    GdataDiffUploadResponse: GdataDiffUploadResponseSchema,
    GdataDiffVersionResponse: GdataDiffVersionResponseSchema,
    GdataDownloadParameters: GdataDownloadParametersSchema,
    GdataMedia: GdataMediaSchema,
    GdataObjectId: GdataObjectIdSchema,
    GoogleFirebaseAppdistroV1BatchAddTestersRequest:
      GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema,
    GoogleFirebaseAppdistroV1BatchAddTestersResponse:
      GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema,
    GoogleFirebaseAppdistroV1BatchDeleteReleasesRequest:
      GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema,
    GoogleFirebaseAppdistroV1BatchRemoveTestersRequest:
      GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema,
    GoogleFirebaseAppdistroV1BatchRemoveTestersResponse:
      GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema,
    GoogleFirebaseAppdistroV1FeedbackReport: GoogleFirebaseAppdistroV1FeedbackReportSchema,
    GoogleFirebaseAppdistroV1Group: GoogleFirebaseAppdistroV1GroupSchema,
    GoogleFirebaseAppdistroV1ListFeedbackReportsResponse:
      GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema,
    GoogleFirebaseAppdistroV1ListGroupsResponse: GoogleFirebaseAppdistroV1ListGroupsResponseSchema,
    GoogleFirebaseAppdistroV1ListReleasesResponse:
      GoogleFirebaseAppdistroV1ListReleasesResponseSchema,
    GoogleFirebaseAppdistroV1ListTestersResponse:
      GoogleFirebaseAppdistroV1ListTestersResponseSchema,
    GoogleFirebaseAppdistroV1Release: GoogleFirebaseAppdistroV1ReleaseSchema,
    GoogleFirebaseAppdistroV1ReleaseNotes: GoogleFirebaseAppdistroV1ReleaseNotesSchema,
    GoogleFirebaseAppdistroV1Tester: GoogleFirebaseAppdistroV1TesterSchema,
    GoogleFirebaseAppdistroV1UploadReleaseRequest:
      GoogleFirebaseAppdistroV1UploadReleaseRequestSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .post('/v1/:project/releases:upload', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionMediaUploadParams,
    query: V1Model.firebaseappdistributionMediaUploadQuery,
    body: 'GoogleFirebaseAppdistroV1UploadReleaseRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['media'],
      description:
        'Uploads a binary. Uploading a binary can result in a new release being created, an update to an existing release, or a no-op if a release with the same binary already exists.',
      operationId: 'firebaseappdistribution.media.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:project', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsGroupsGetParams,
    query: V1Model.firebaseappdistributionProjectsGroupsGetQuery,
    response: { 200: 'GoogleFirebaseAppdistroV1Group' },
    detail: {
      tags: ['projects'],
      description: 'Get a group.',
      operationId: 'firebaseappdistribution.projects.groups.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:project', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsGroupsDeleteParams,
    query: V1Model.firebaseappdistributionProjectsGroupsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Delete a group.',
      operationId: 'firebaseappdistribution.projects.groups.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:project', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsTestersPatchParams,
    query: V1Model.firebaseappdistributionProjectsTestersPatchQuery,
    body: 'GoogleFirebaseAppdistroV1Tester',
    response: { 200: 'GoogleFirebaseAppdistroV1Tester' },
    detail: {
      tags: ['projects'],
      description:
        'Update a tester. If the testers joins a group they gain access to all releases that the group has access to.',
      operationId: 'firebaseappdistribution.projects.testers.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:project/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsAppsReleasesOperationsListParams,
    query: V1Model.firebaseappdistributionProjectsAppsReleasesOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'firebaseappdistribution.projects.apps.releases.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:project/feedbackReports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsAppsReleasesFeedbackReportsListParams,
    query: V1Model.firebaseappdistributionProjectsAppsReleasesFeedbackReportsListQuery,
    response: { 200: 'GoogleFirebaseAppdistroV1ListFeedbackReportsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists feedback reports. By default, sorts by `createTime` in descending order.',
      operationId: 'firebaseappdistribution.projects.apps.releases.feedbackReports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:project/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsGroupsListParams,
    query: V1Model.firebaseappdistributionProjectsGroupsListQuery,
    response: { 200: 'GoogleFirebaseAppdistroV1ListGroupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List groups.',
      operationId: 'firebaseappdistribution.projects.groups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:project/groups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsGroupsCreateParams,
    query: V1Model.firebaseappdistributionProjectsGroupsCreateQuery,
    body: 'GoogleFirebaseAppdistroV1Group',
    response: { 200: 'GoogleFirebaseAppdistroV1Group' },
    detail: {
      tags: ['projects'],
      description: 'Create a group.',
      operationId: 'firebaseappdistribution.projects.groups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:project/releases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsAppsReleasesListParams,
    query: V1Model.firebaseappdistributionProjectsAppsReleasesListQuery,
    response: { 200: 'GoogleFirebaseAppdistroV1ListReleasesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists releases. By default, sorts by `createTime` in descending order.',
      operationId: 'firebaseappdistribution.projects.apps.releases.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:project/releases:batchDelete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsAppsReleasesBatchDeleteParams,
    query: V1Model.firebaseappdistributionProjectsAppsReleasesBatchDeleteQuery,
    body: 'GoogleFirebaseAppdistroV1BatchDeleteReleasesRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes releases. A maximum of 100 releases can be deleted per request.',
      operationId: 'firebaseappdistribution.projects.apps.releases.batchDelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:project/testers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsTestersListParams,
    query: V1Model.firebaseappdistributionProjectsTestersListQuery,
    response: { 200: 'GoogleFirebaseAppdistroV1ListTestersResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists testers and their resource ids.',
      operationId: 'firebaseappdistribution.projects.testers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:project/testers:batchAdd', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsTestersBatchAddParams,
    query: V1Model.firebaseappdistributionProjectsTestersBatchAddQuery,
    body: 'GoogleFirebaseAppdistroV1BatchAddTestersRequest',
    response: { 200: 'GoogleFirebaseAppdistroV1BatchAddTestersResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Batch adds testers. This call adds testers for the specified emails if they don't already exist. Returns all testers specified in the request, including newly created and previously existing testers. This action is idempotent.",
      operationId: 'firebaseappdistribution.projects.testers.batchAdd',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:project/testers:batchRemove', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.firebaseappdistributionProjectsTestersBatchRemoveParams,
    query: V1Model.firebaseappdistributionProjectsTestersBatchRemoveQuery,
    body: 'GoogleFirebaseAppdistroV1BatchRemoveTestersRequest',
    response: { 200: 'GoogleFirebaseAppdistroV1BatchRemoveTestersResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Batch removes testers. If found, this call deletes testers for the specified emails. Returns all deleted testers.',
      operationId: 'firebaseappdistribution.projects.testers.batchRemove',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
