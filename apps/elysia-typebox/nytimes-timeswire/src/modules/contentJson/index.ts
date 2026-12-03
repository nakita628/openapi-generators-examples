import { Elysia } from 'elysia'
import { ArticleSchema } from '../../components/schemas'
import { ContentJsonModel } from './model'

export const contentJson = new Elysia()
  .model({ Article: ArticleSchema })
  .get('/content.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContentJsonModel.getContentJsonQuery,
    response: { 200: ContentJsonModel.getContentJsonResponse200 },
    detail: { tags: [], operationId: 'getContent.json' },
  })
