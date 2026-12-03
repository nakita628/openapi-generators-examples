import { Elysia } from 'elysia'
import { UploadsJsonModel } from './model'

export const uploadsJson = new Elysia().post('/uploads.json', ({ body }) => { throw new Error('Not implemented') }, {
  body: UploadsJsonModel.createUploadBody,
  response: { 200: UploadsJsonModel.createUploadResponse200 },
  detail: { tags: ['Uploads'], summary: 'Creates an upload', operationId: 'createUpload' },
})
