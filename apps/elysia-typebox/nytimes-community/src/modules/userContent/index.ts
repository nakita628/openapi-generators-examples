import { Elysia } from 'elysia'
import { UserContentModel } from './model'

export const userContent = new Elysia()
  .get('/user-content/by-date.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserContentModel.GETUserContentByDateJsonQuery,
    response: { 200: UserContentModel.GETUserContentByDateJsonResponse200 },
    detail: {
      tags: [],
      summary: 'Comments by Date',
      operationId: 'GET_user-content-by-date-json',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/user-content/recent.json', () => { throw new Error('Not implemented') }, {
    response: { 200: UserContentModel.GETUserContentRecentJsonResponse200 },
    detail: {
      tags: [],
      summary: 'Recent User Comments',
      operationId: 'GET_user-content-recent-json',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/user-content/url.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserContentModel.GETUserContentUrlJsonQuery,
    response: { 200: UserContentModel.GETUserContentUrlJsonResponse200 },
    detail: {
      tags: [],
      summary: 'Comments by URL',
      operationId: 'GET_user-content-url-json',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/user-content/user.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserContentModel.GETUserContentUserJsonQuery,
    response: { 200: UserContentModel.GETUserContentUserJsonResponse200 },
    detail: {
      tags: [],
      summary: 'Comments by User',
      operationId: 'GET_user-content-user-json',
      security: [{ 'api-key': [] }],
    },
  })
