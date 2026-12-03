import { Elysia, t } from 'elysia'
import { PhotoResultSchema } from '../../components/schemas'
import { PhotosModel } from './model'

export const photos = new Elysia()
  .model({ PhotoResult: PhotoResultSchema })
  .post('/photos', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhotosModel.upload_photoBody,
    response: { 200: 'PhotoResult', 400: t.Void() },
    detail: { tags: ['photos'], summary: 'Create a photo', operationId: 'upload_photo' },
  })
  .get('/photos/multiple', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhotosModel.get_photos_by_idsQuery,
    response: { 200: PhotosModel.get_photos_by_idsResponse200, 400: t.Void() },
    detail: {
      tags: ['photos'],
      summary: 'Retrieve multiple photos',
      operationId: 'get_photos_by_ids',
    },
  })
  .delete('/photos/:photo_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhotosModel.delete_photoParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['photos'], summary: 'Delete a photo', operationId: 'delete_photo' },
  })
  .post('/photos/:photo_id/rotate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PhotosModel.rotate_photoParams,
    query: PhotosModel.rotate_photoQuery,
    response: { 200: 'PhotoResult', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['photos'], summary: 'Rotate a photo', operationId: 'rotate_photo' },
  })
