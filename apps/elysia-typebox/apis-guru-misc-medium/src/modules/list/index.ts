import { Elysia } from 'elysia'
import { ListModel } from './model'

export const list = new Elysia()
  .get('/list/:list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListModel.getListByList_idParams,
    response: { 200: ListModel.getListByList_idResponse200 },
    detail: {
      tags: ['List'],
      summary: 'Get List Info',
      description:
        'Returns the list-related information such as *id, name, author, description,  thumbnail image url, creation datetime, last article inserted datetime,  number of articles in the list, claps, voters, and comments/responses*.\n',
      operationId: 'getListByList_id',
    },
  })
  .get('/list/:list_id/articles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListModel.getListByList_idArticlesParams,
    response: { 200: ListModel.getListByList_idArticlesResponse200 },
    detail: {
      tags: ['List'],
      summary: 'Get List Articles',
      description: 'Returns an array of `articles_ids` present in the given Medium List.\n',
      operationId: 'getListByList_idArticles',
    },
  })
  .get('/list/:list_id/responses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListModel.getListByList_idResponsesParams,
    response: { 200: ListModel.getListByList_idResponsesResponse200 },
    detail: {
      tags: ['List'],
      summary: 'Get List Responses',
      description:
        'Returns an array of `response_ids` of the comments (same as `article_ids`) on the given Medium List.\n',
      operationId: 'getListByList_idResponses',
    },
  })
