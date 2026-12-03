import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  MetaSchema,
  ResponseSchema,
  UploadMediaSchema,
  UploadMediaResponseSchema,
} from '../../components/schemas'
import { MediaModel } from './model'

export const media = new Elysia()
  .model({
    Error: ErrorSchema,
    Meta: MetaSchema,
    Response: ResponseSchema,
    UploadMedia: UploadMediaSchema,
    UploadMediaResponse: UploadMediaResponseSchema,
  })
  .post('/media', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UploadMediaResponse' },
    detail: { tags: ['Media'], summary: 'Upload-Media', operationId: 'UploadMedia' },
  })
  .get('/media/:MediaId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.DownloadMediaParams,
    response: { 200: t.Void() },
    detail: { tags: ['Media'], summary: 'Download-Media', operationId: 'DownloadMedia' },
  })
  .delete('/media/:MediaId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.DeleteMediaParams,
    response: { 200: t.Void() },
    detail: { tags: ['Media'], summary: 'Delete-Media', operationId: 'DeleteMedia' },
  })
