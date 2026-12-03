import { Elysia } from 'elysia'
import { AuthenticationErrorSchema } from '../../components/schemas'
import { CustomFilesModel } from './model'

export const customFiles = new Elysia()
  .model({ AuthenticationError: AuthenticationErrorSchema })
  .post('/custom_files', ({ body }) => { throw new Error('Not implemented') }, {
    body: CustomFilesModel.createCustomFileFromUploadBody,
    response: {
      201: CustomFilesModel.createCustomFileFromUploadResponse201,
      401: 'AuthenticationError',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Create a new custom file from a cached presign upload',
      operationId: 'createCustomFileFromUpload',
      security: [{ api_token_basic: [] }],
    },
  })
