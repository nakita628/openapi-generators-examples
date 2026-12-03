import { Elysia } from 'elysia'
import { MediaFileObjectSchema } from '../../components/schemas'
import { MediaModel } from './model'

export const media = new Elysia()
  .model({ MediaFileObject: MediaFileObjectSchema })
  .get('/media', () => { throw new Error('Not implemented') }, {
    response: { 200: MediaModel.getMediaResponse200 },
    detail: {
      tags: ['Media'],
      description: 'handles retrieval of uploaded media.',
      operationId: 'getMedia',
    },
  })
  .post('/media', ({ body }) => { throw new Error('Not implemented') }, {
    body: MediaModel.uploadMediaBody,
    response: { 200: MediaModel.uploadMediaResponse200 },
    detail: {
      tags: ['Media'],
      description: 'handles media file uploads.',
      operationId: 'uploadMedia',
    },
  })
  .get('/media/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.getMediaByIdParams,
    response: { 200: MediaModel.getMediaByIdResponse200 },
    detail: {
      tags: ['Media'],
      description: 'handles retrieval of uploaded media.',
      operationId: 'getMediaById',
    },
  })
  .delete('/media/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.deleteMediaByIdParams,
    response: { 200: MediaModel.deleteMediaByIdResponse200 },
    detail: {
      tags: ['Media'],
      description: 'handles deletion of uploaded media.',
      operationId: 'deleteMediaById',
    },
  })
