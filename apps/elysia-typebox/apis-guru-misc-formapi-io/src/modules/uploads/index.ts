import { Elysia } from 'elysia'
import { AuthenticationErrorSchema } from '../../components/schemas'
import { UploadsModel } from './model'

export const uploads = new Elysia()
  .model({ AuthenticationError: AuthenticationErrorSchema })
  .get('/uploads/presign', () => { throw new Error('Not implemented') }, {
    response: { 200: UploadsModel.getPresignUrlResponse200, 401: 'AuthenticationError' },
    detail: {
      tags: ['PDF'],
      summary: 'Get a presigned URL so that you can upload a file to our AWS S3 bucket',
      operationId: 'getPresignUrl',
      security: [{ api_token_basic: [] }],
    },
  })
