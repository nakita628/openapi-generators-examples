import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  MediaResourceSchema,
  PaginationMetaSchema,
  UpdateMediaRequestSchema,
  UploadMediaRequestSchema,
} from '../../components/schemas'
import { MediaModel } from './model'

export const media = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    MediaResource: MediaResourceSchema,
    PaginationMeta: PaginationMetaSchema,
    UpdateMediaRequest: UpdateMediaRequestSchema,
    UploadMediaRequest: UploadMediaRequestSchema,
  })
  .get('/media', () => { throw new Error('Not implemented') }, {
    response: { 200: MediaModel.listMediaResponse200, default: 'Errors' },
    detail: {
      tags: ['Media Storage API'],
      summary: 'List uploaded media',
      description: 'Returns a list of stored media files.',
      operationId: 'listMedia',
    },
  })
  .post('/media', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadMediaRequest',
    response: { 201: MediaModel.createMediaResponse201, default: 'Errors' },
    detail: {
      tags: ['Media Storage API'],
      summary: 'Upload media',
      description: 'Upload media file to Telnyx so it can be used with other Telnyx services',
      operationId: 'createMedia',
    },
  })
  .get('/media/:media_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.getMediaParams,
    response: { 200: MediaModel.getMediaResponse200, default: 'Errors' },
    detail: {
      tags: ['Media Storage API'],
      summary: 'Retrieve stored media',
      description: 'Returns the information about a stored media file.',
      operationId: 'getMedia',
    },
  })
  .put('/media/:media_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MediaModel.updateMediaParams,
    body: 'UpdateMediaRequest',
    response: { 200: MediaModel.updateMediaResponse200, default: 'Errors' },
    detail: {
      tags: ['Media Storage API'],
      summary: 'Update stored media',
      description: 'Updates a stored media file.',
      operationId: 'updateMedia',
    },
  })
  .delete('/media/:media_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.deleteMediaParams,
    response: { 204: t.Void(), default: 'Errors' },
    detail: {
      tags: ['Media Storage API'],
      summary: 'Deletes stored media',
      description: 'Deletes a stored media file.',
      operationId: 'deleteMedia',
    },
  })
  .get('/media/:media_name/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.downloadMediaParams,
    response: { 200: t.Void(), default: 'Errors' },
    detail: {
      tags: ['Media Storage API'],
      summary: 'Download stored media',
      description: 'Downloads a stored media file.',
      operationId: 'downloadMedia',
    },
  })
