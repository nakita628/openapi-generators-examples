import { Elysia } from 'elysia'
import { AuthenticationErrorSchema } from '../../components/schemas'
import { TemplatesDescHtmlModel } from './model'

export const templatesDescHtml = new Elysia()
  .model({ AuthenticationError: AuthenticationErrorSchema })
  .post('/templates?desc=html', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesDescHtmlModel.createHTMLTemplateBody,
    response: {
      201: TemplatesDescHtmlModel.createHTMLTemplateResponse201,
      401: 'AuthenticationError',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Create a new HTML template',
      operationId: 'createHTMLTemplate',
      security: [{ api_token_basic: [] }],
    },
  })
