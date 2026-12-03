import { Elysia } from 'elysia'
import {
  AdhocprofilesV1AdHocProfilesDiffRequestSchema,
  AdhocprofilesV1AdHocProfilesDiffResponseSchema,
  AdhocprofilesV1AdHocProfilesGetRequestSchema,
  AdhocprofilesV1AdHocProfilesGetResponseSchema,
  AdhocprofilesV1AdHocProfilesListRequestSchema,
  AdhocprofilesV1AdHocProfilesListResponseSchema,
  AdhocprofilesV1AdHocProfilesProfileMetadataSchema,
  AdhocprofilesV1AdHocProfilesUploadRequestSchema,
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
} from '../../components/schemas'
import { AdhocprofilesV1AdhocprofileserviceModel } from './model'

export const adhocprofilesV1Adhocprofileservice = new Elysia()
  .model({
    AdhocprofilesV1AdHocProfilesDiffRequest: AdhocprofilesV1AdHocProfilesDiffRequestSchema,
    AdhocprofilesV1AdHocProfilesDiffResponse: AdhocprofilesV1AdHocProfilesDiffResponseSchema,
    AdhocprofilesV1AdHocProfilesGetRequest: AdhocprofilesV1AdHocProfilesGetRequestSchema,
    AdhocprofilesV1AdHocProfilesGetResponse: AdhocprofilesV1AdHocProfilesGetResponseSchema,
    AdhocprofilesV1AdHocProfilesListRequest: AdhocprofilesV1AdHocProfilesListRequestSchema,
    AdhocprofilesV1AdHocProfilesListResponse: AdhocprofilesV1AdHocProfilesListResponseSchema,
    AdhocprofilesV1AdHocProfilesProfileMetadata: AdhocprofilesV1AdHocProfilesProfileMetadataSchema,
    AdhocprofilesV1AdHocProfilesUploadRequest: AdhocprofilesV1AdHocProfilesUploadRequestSchema,
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
  })
  .post('/adhocprofiles.v1.AdHocProfileService/Diff', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdhocprofilesV1AdhocprofileserviceModel.adhocprofilesV1AdHocProfileServiceDiffHeaders,
    body: 'AdhocprofilesV1AdHocProfilesDiffRequest',
    response: { 200: 'AdhocprofilesV1AdHocProfilesDiffResponse', default: 'ConnectError' },
    detail: {
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary: 'Computes a diff flamegraph from two previously uploaded profiles.',
      description: 'Computes a diff flamegraph from two previously uploaded profiles.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.Diff',
    },
  })
  .post('/adhocprofiles.v1.AdHocProfileService/Get', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdhocprofilesV1AdhocprofileserviceModel.adhocprofilesV1AdHocProfileServiceGetHeaders,
    body: 'AdhocprofilesV1AdHocProfilesGetRequest',
    response: { 200: 'AdhocprofilesV1AdHocProfilesGetResponse', default: 'ConnectError' },
    detail: {
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary:
        'Retrieves a profile from the underlying store by id and an optional sample type. The response is similar to the one  for the upload method.',
      description:
        'Retrieves a profile from the underlying store by id and an optional sample type. The response is similar to the one\n for the upload method.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.Get',
    },
  })
  .post('/adhocprofiles.v1.AdHocProfileService/List', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdhocprofilesV1AdhocprofileserviceModel.adhocprofilesV1AdHocProfileServiceListHeaders,
    body: 'AdhocprofilesV1AdHocProfilesListRequest',
    response: { 200: 'AdhocprofilesV1AdHocProfilesListResponse', default: 'ConnectError' },
    detail: {
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary: 'Retrieves a list of profiles found in the underlying store.',
      description: 'Retrieves a list of profiles found in the underlying store.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.List',
    },
  })
  .post('/adhocprofiles.v1.AdHocProfileService/Upload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      AdhocprofilesV1AdhocprofileserviceModel.adhocprofilesV1AdHocProfileServiceUploadHeaders,
    body: 'AdhocprofilesV1AdHocProfilesUploadRequest',
    response: { 200: 'AdhocprofilesV1AdHocProfilesGetResponse', default: 'ConnectError' },
    detail: {
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary:
        'Upload a profile to the underlying store. The request contains a name and a base64 encoded pprof file. The response  contains a generated unique identifier, a flamegraph and a list of found sample types within the profile.',
      description:
        'Upload a profile to the underlying store. The request contains a name and a base64 encoded pprof file. The response\n contains a generated unique identifier, a flamegraph and a list of found sample types within the profile.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.Upload',
    },
  })
