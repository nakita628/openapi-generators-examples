import { Elysia } from 'elysia'
import { UploadModel } from './model'

export const upload = new Elysia().post('/upload', ({ body }) => { throw new Error('Not implemented') }, {
  body: UploadModel.uploadPhotoBody,
  response: { 200: UploadModel.uploadPhotoResponse200 },
  detail: {
    tags: ['Public'],
    description: 'Uploads a new photo to Flickr',
    operationId: 'uploadPhoto',
  },
})
