import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.Search_Query,
    response: { 200: 'Ibl' },
    detail: { tags: ['Search'], summary: 'Search', description: 'Search', operationId: 'Search_' },
  })
