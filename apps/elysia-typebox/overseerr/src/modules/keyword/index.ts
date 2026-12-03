import { Elysia } from 'elysia'
import { KeywordSchema } from '../../components/schemas'
import { KeywordModel } from './model'

export const keyword = new Elysia()
  .model({ Keyword: KeywordSchema })
  .get('/keyword/:keywordId', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeywordModel.getKeywordByKeywordIdParams,
    response: { 200: 'Keyword' },
    detail: {
      tags: ['other'],
      summary: 'Get keyword',
      description: 'Returns a single keyword in JSON format.\n',
      operationId: 'getKeywordByKeywordId',
    },
  })
