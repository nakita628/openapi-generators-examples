import { Elysia, t } from 'elysia'
import {
  BlobSchema,
  IdReadOnlySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeLastAccessedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../../components/schemas'
import { BlobsModel } from './model'

export const blobs = new Elysia()
  .model({
    Blob: BlobSchema,
    IdReadOnly: IdReadOnlySchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    TimeCreated: TimeCreatedSchema,
    TimeLastAccessed: TimeLastAccessedSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
  })
  .get('/blobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: BlobsModel.getBlobsQuery,
    response: { 200: BlobsModel.getBlobsResponse200 },
    detail: {
      tags: ['blobs'],
      summary: 'Get all binary large objects (blob)',
      operationId: 'getBlobs',
    },
  })
  .post('/blobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Blob',
    response: { 201: 'ResponseDefaultResource' },
    detail: {
      tags: ['blobs'],
      summary: 'Create binary large object (blob) metadata',
      operationId: 'addBlob',
    },
  })
  .get('/blobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlobsModel.getBlobMetadataByIdParams,
    response: { 200: 'Blob' },
    detail: {
      tags: ['blobs'],
      summary: 'Get binary large object (blob)',
      operationId: 'getBlobMetadataById',
    },
  })
  .delete('/blobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlobsModel.deleteBlobParams,
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['blobs'],
      summary: 'Delete binary large object (blob)',
      operationId: 'deleteBlob',
    },
  })
  .get('/blobs/:id/download/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlobsModel.getBlobByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['blobs'],
      summary: 'Download a binary large object (blob)',
      operationId: 'getBlobById',
    },
  })
  .post('/blobs/:id/upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BlobsModel.uploadBlobByIdParams,
    body: BlobsModel.uploadBlobByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['blobs'],
      summary: 'Create binary large object (blob)',
      operationId: 'uploadBlobById',
    },
  })
