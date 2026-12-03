import { Elysia } from 'elysia'
import { AuthenticationErrorSchema } from '../../components/schemas'
import { TemplatesDescCachedUploadModel } from './model'

export const templatesDescCachedUpload = new Elysia()
  .model({ AuthenticationError: AuthenticationErrorSchema })
  .post('/templates?desc=cached_upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesDescCachedUploadModel.createPDFTemplateFromUploadBody,
    response: {
      201: TemplatesDescCachedUploadModel.createPDFTemplateFromUploadResponse201,
      401: 'AuthenticationError',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Create a new PDF template from a cached presign upload',
      operationId: 'createPDFTemplateFromUpload',
      security: [{ api_token_basic: [] }],
    },
  })
