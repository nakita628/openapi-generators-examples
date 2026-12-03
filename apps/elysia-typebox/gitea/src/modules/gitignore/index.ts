import { Elysia } from 'elysia'
import { APIErrorSchema, GitignoreTemplateInfoSchema } from '../../components/schemas'
import { GitignoreModel } from './model'

export const gitignore = new Elysia()
  .model({ APIError: APIErrorSchema, GitignoreTemplateInfo: GitignoreTemplateInfoSchema })
  .get('/gitignore/templates', () => { throw new Error('Not implemented') }, {
    response: { 200: GitignoreModel.listGitignoresTemplatesResponse200 },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Returns a list of all gitignore templates',
      operationId: 'listGitignoresTemplates',
    },
  })
  .get('/gitignore/templates/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: GitignoreModel.getGitignoreTemplateInfoParams,
    response: { 200: 'GitignoreTemplateInfo', default: 'APIError' },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Returns information about a gitignore template',
      operationId: 'getGitignoreTemplateInfo',
    },
  })
