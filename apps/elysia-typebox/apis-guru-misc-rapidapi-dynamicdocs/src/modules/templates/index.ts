import { Elysia, t } from 'elysia'
import { TemplatesModel } from './model'

export const templates = new Elysia().post(
  '/templates/:template-token/compile',
  ({ params, query, headers, body }) => { throw new Error('Not implemented') },
  {
    params: TemplatesModel.compileParams,
    query: TemplatesModel.compileQuery,
    headers: TemplatesModel.compileHeaders,
    body: TemplatesModel.compileBody,
    response: { 200: TemplatesModel.compileResponse200, 401: t.Void() },
    detail: {
      tags: ['PDF Generation'],
      summary: 'Compile New Document PDF',
      description: 'Compile a PDF document from a specific template',
      operationId: 'compile',
    },
  },
)
