import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  DebuginfoV1alpha1DeleteDebuginfoRequestSchema,
  DebuginfoV1alpha1DeleteDebuginfoResponseSchema,
  DebuginfoV1alpha1FileMetadataSchema,
  DebuginfoV1alpha1FileMetadataTypeSchema,
  DebuginfoV1alpha1ListDebuginfoRequestSchema,
  DebuginfoV1alpha1ListDebuginfoResponseSchema,
  DebuginfoV1alpha1ObjectMetadataSchema,
  DebuginfoV1alpha1ObjectMetadataStateSchema,
  DebuginfoV1alpha1ShouldInitiateUploadRequestSchema,
  DebuginfoV1alpha1ShouldInitiateUploadResponseSchema,
  DebuginfoV1alpha1UploadFinishedRequestSchema,
  DebuginfoV1alpha1UploadFinishedResponseSchema,
  GoogleProtobufTimestampSchema,
} from '../../components/schemas'
import { DebuginfoV1alpha1DebuginfoserviceModel } from './model'

export const debuginfoV1alpha1Debuginfoservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    DebuginfoV1alpha1DeleteDebuginfoRequest: DebuginfoV1alpha1DeleteDebuginfoRequestSchema,
    DebuginfoV1alpha1DeleteDebuginfoResponse: DebuginfoV1alpha1DeleteDebuginfoResponseSchema,
    DebuginfoV1alpha1FileMetadata: DebuginfoV1alpha1FileMetadataSchema,
    DebuginfoV1alpha1FileMetadataType: DebuginfoV1alpha1FileMetadataTypeSchema,
    DebuginfoV1alpha1ListDebuginfoRequest: DebuginfoV1alpha1ListDebuginfoRequestSchema,
    DebuginfoV1alpha1ListDebuginfoResponse: DebuginfoV1alpha1ListDebuginfoResponseSchema,
    DebuginfoV1alpha1ObjectMetadata: DebuginfoV1alpha1ObjectMetadataSchema,
    DebuginfoV1alpha1ObjectMetadataState: DebuginfoV1alpha1ObjectMetadataStateSchema,
    DebuginfoV1alpha1ShouldInitiateUploadRequest:
      DebuginfoV1alpha1ShouldInitiateUploadRequestSchema,
    DebuginfoV1alpha1ShouldInitiateUploadResponse:
      DebuginfoV1alpha1ShouldInitiateUploadResponseSchema,
    DebuginfoV1alpha1UploadFinishedRequest: DebuginfoV1alpha1UploadFinishedRequestSchema,
    DebuginfoV1alpha1UploadFinishedResponse: DebuginfoV1alpha1UploadFinishedResponseSchema,
    GoogleProtobufTimestamp: GoogleProtobufTimestampSchema,
  })
  .post('/debuginfo.v1alpha1.DebuginfoService/DeleteDebuginfo', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      DebuginfoV1alpha1DebuginfoserviceModel.debuginfoV1alpha1DebuginfoServiceDeleteDebuginfoHeaders,
    body: 'DebuginfoV1alpha1DeleteDebuginfoRequest',
    response: { 200: 'DebuginfoV1alpha1DeleteDebuginfoResponse', default: 'ConnectError' },
    detail: {
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'DeleteDebuginfo',
      operationId: 'debuginfo.v1alpha1.DebuginfoService.DeleteDebuginfo',
    },
  })
  .post('/debuginfo.v1alpha1.DebuginfoService/ListDebuginfo', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      DebuginfoV1alpha1DebuginfoserviceModel.debuginfoV1alpha1DebuginfoServiceListDebuginfoHeaders,
    body: 'DebuginfoV1alpha1ListDebuginfoRequest',
    response: { 200: 'DebuginfoV1alpha1ListDebuginfoResponse', default: 'ConnectError' },
    detail: {
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'ListDebuginfo',
      operationId: 'debuginfo.v1alpha1.DebuginfoService.ListDebuginfo',
    },
  })
  .post('/debuginfo.v1alpha1.DebuginfoService/ShouldInitiateUpload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      DebuginfoV1alpha1DebuginfoserviceModel.debuginfoV1alpha1DebuginfoServiceShouldInitiateUploadHeaders,
    body: 'DebuginfoV1alpha1ShouldInitiateUploadRequest',
    response: { 200: 'DebuginfoV1alpha1ShouldInitiateUploadResponse', default: 'ConnectError' },
    detail: {
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'ShouldInitiateUpload',
      operationId: 'debuginfo.v1alpha1.DebuginfoService.ShouldInitiateUpload',
    },
  })
  .post('/debuginfo.v1alpha1.DebuginfoService/UploadFinished', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      DebuginfoV1alpha1DebuginfoserviceModel.debuginfoV1alpha1DebuginfoServiceUploadFinishedHeaders,
    body: 'DebuginfoV1alpha1UploadFinishedRequest',
    response: { 200: 'DebuginfoV1alpha1UploadFinishedResponse', default: 'ConnectError' },
    detail: {
      tags: ['debuginfo.v1alpha1.DebuginfoService'],
      summary: 'UploadFinished',
      operationId: 'debuginfo.v1alpha1.DebuginfoService.UploadFinished',
    },
  })
