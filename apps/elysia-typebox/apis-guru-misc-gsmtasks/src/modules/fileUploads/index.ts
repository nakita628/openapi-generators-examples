import { Elysia, t } from 'elysia'
import {
  BlankEnumSchema,
  NullEnumSchema,
  S3FileUploadSchema,
  SourceEnumSchema,
} from '../../components/schemas'
import { FileUploadsModel } from './model'

export const fileUploads = new Elysia()
  .model({
    BlankEnum: BlankEnumSchema,
    NullEnum: NullEnumSchema,
    S3FileUpload: S3FileUploadSchema,
    SourceEnum: SourceEnumSchema,
  })
  .get('/file_uploads', ({ query }) => { throw new Error('Not implemented') }, {
    query: FileUploadsModel.file_uploads_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['file_uploads'],
      operationId: 'file_uploads_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/file_uploads', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FileUploadsModel.file_uploads_createQuery,
    body: 'S3FileUpload',
    response: { 201: t.Void() },
    detail: {
      tags: ['file_uploads'],
      operationId: 'file_uploads_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/file_uploads/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FileUploadsModel.file_uploads_retrieveParams,
    query: FileUploadsModel.file_uploads_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['file_uploads'],
      operationId: 'file_uploads_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
