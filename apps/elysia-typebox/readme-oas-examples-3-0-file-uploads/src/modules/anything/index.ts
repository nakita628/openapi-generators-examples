import { Elysia, t } from 'elysia'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .post('/anything/image-png', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['image/png'],
      summary: '`image/png` uploads',
      description:
        'Support for a `requestBody` with an `image/png` media type to upload a single image binary.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
      operationId: 'postAnythingImagePng',
    },
  })
  .put('/anything/multipart-formdata', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.putAnythingMultipartFormdataBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['multipart/form-data'],
      summary: 'Multiple files',
      description:
        'Support for a `requestBody` with a `multipart/form-data` containing multiple files.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
      operationId: 'putAnythingMultipartFormdata',
    },
  })
  .post('/anything/multipart-formdata', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingMultipartFormdataBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['multipart/form-data'],
      summary: 'Single file',
      description:
        'Support for a `requestBody` with a `multipart/form-data` media type.\n\nhttps://swagger.io/docs/specification/describing-request-body/file-upload/',
      operationId: 'postAnythingMultipartFormdata',
    },
  })
