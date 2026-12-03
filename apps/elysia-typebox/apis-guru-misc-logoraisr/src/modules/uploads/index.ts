import { Elysia, t } from 'elysia'
import { FileResponseSchema } from '../../components/schemas'
import { UploadsModel } from './model'

export const uploads = new Elysia()
  .model({ FileResponse: FileResponseSchema })
  .post('/uploads', ({ body }) => { throw new Error('Not implemented') }, {
    body: UploadsModel.uploads_createBody,
    response: { 201: 'FileResponse', 400: t.Void() },
    detail: {
      tags: ['uploads'],
      summary: 'Upload a new image',
      description: 'This POST-Method uploads a new file on the server.',
      operationId: 'uploads_create',
    },
  })
