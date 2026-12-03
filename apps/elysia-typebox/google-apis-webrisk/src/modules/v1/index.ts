import { Elysia } from 'elysia'
import {
  GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema,
  GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema,
  GoogleCloudWebriskV1RawHashesSchema,
  GoogleCloudWebriskV1RawIndicesSchema,
  GoogleCloudWebriskV1RiceDeltaEncodingSchema,
  GoogleCloudWebriskV1SearchHashesResponseSchema,
  GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema,
  GoogleCloudWebriskV1SearchUrisResponseSchema,
  GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema,
  GoogleCloudWebriskV1SubmissionSchema,
  GoogleCloudWebriskV1ThreatEntryAdditionsSchema,
  GoogleCloudWebriskV1ThreatEntryRemovalsSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudWebriskV1ComputeThreatListDiffResponse:
      GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema,
    GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksum:
      GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema,
    GoogleCloudWebriskV1RawHashes: GoogleCloudWebriskV1RawHashesSchema,
    GoogleCloudWebriskV1RawIndices: GoogleCloudWebriskV1RawIndicesSchema,
    GoogleCloudWebriskV1RiceDeltaEncoding: GoogleCloudWebriskV1RiceDeltaEncodingSchema,
    GoogleCloudWebriskV1SearchHashesResponse: GoogleCloudWebriskV1SearchHashesResponseSchema,
    GoogleCloudWebriskV1SearchHashesResponseThreatHash:
      GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema,
    GoogleCloudWebriskV1SearchUrisResponse: GoogleCloudWebriskV1SearchUrisResponseSchema,
    GoogleCloudWebriskV1SearchUrisResponseThreatUri:
      GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema,
    GoogleCloudWebriskV1Submission: GoogleCloudWebriskV1SubmissionSchema,
    GoogleCloudWebriskV1ThreatEntryAdditions: GoogleCloudWebriskV1ThreatEntryAdditionsSchema,
    GoogleCloudWebriskV1ThreatEntryRemovals: GoogleCloudWebriskV1ThreatEntryRemovalsSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1/hashes:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.webriskHashesSearchQuery,
    response: { 200: 'GoogleCloudWebriskV1SearchHashesResponse' },
    detail: {
      tags: ['hashes'],
      description:
        'Gets the full hashes that match the requested hash prefix. This is used after a hash prefix is looked up in a threatList and there is a match. The client side threatList only holds partial hashes so the client must query this method to determine if there is a full hash match of a threat.',
      operationId: 'webrisk.hashes.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/threatLists:computeDiff', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.webriskThreatListsComputeDiffQuery,
    response: { 200: 'GoogleCloudWebriskV1ComputeThreatListDiffResponse' },
    detail: {
      tags: ['threatLists'],
      description:
        'Gets the most recent threat list diffs. These diffs should be applied to a local database of hashes to keep it up-to-date. If the local database is empty or excessively out-of-date, a complete snapshot of the database will be returned. This Method only updates a single ThreatList at a time. To update multiple ThreatList databases, this method needs to be called once for each list.',
      operationId: 'webrisk.threatLists.computeDiff',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/uris:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.webriskUrisSearchQuery,
    response: { 200: 'GoogleCloudWebriskV1SearchUrisResponse' },
    detail: {
      tags: ['uris'],
      description:
        'This method is used to check whether a URI is on a given threatList. Multiple threatLists may be searched in a single query. The response will list all requested threatLists the URI was found to match. If the URI is not found on any of the requested ThreatList an empty response will be returned.',
      operationId: 'webrisk.uris.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.webriskProjectsOperationsGetParams,
    query: V1Model.webriskProjectsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'webrisk.projects.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.webriskProjectsOperationsDeleteParams,
    query: V1Model.webriskProjectsOperationsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'webrisk.projects.operations.delete',
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.webriskProjectsOperationsListParams,
    query: V1Model.webriskProjectsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'webrisk.projects.operations.list',
    },
  })
  .post('/v1/:parent/submissions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.webriskProjectsSubmissionsCreateParams,
    query: V1Model.webriskProjectsSubmissionsCreateQuery,
    body: 'GoogleCloudWebriskV1Submission',
    response: { 200: 'GoogleCloudWebriskV1Submission' },
    detail: {
      tags: ['projects'],
      description:
        "Creates a Submission of a URI suspected of containing phishing content to be reviewed. If the result verifies the existence of malicious phishing content, the site will be added to the [Google's Social Engineering lists](https://support.google.com/webmasters/answer/6350487/) in order to protect users that could get exposed to this threat in the future. Only allowlisted projects can use this method during Early Access. Please reach out to Sales or your customer engineer to obtain access.",
      operationId: 'webrisk.projects.submissions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
