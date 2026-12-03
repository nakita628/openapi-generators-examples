import { Elysia, t } from 'elysia'
import { CookiesModel } from './model'

export const cookies = new Elysia()
  .get('/cookies', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Cookies'], summary: 'Returns cookie data.', operationId: 'getCookies' },
  })
  .get('/cookies/delete', ({ query }) => { throw new Error('Not implemented') }, {
    query: CookiesModel.getCookiesDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Cookies'],
      summary: 'Deletes cookie(s) as provided by the query string and redirects to cookie list.',
      operationId: 'getCookiesDelete',
    },
  })
  .get('/cookies/set', ({ query }) => { throw new Error('Not implemented') }, {
    query: CookiesModel.getCookiesSetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Cookies'],
      summary: 'Sets cookie(s) as provided by the query string and redirects to cookie list.',
      operationId: 'getCookiesSet',
    },
  })
  .get('/cookies/set/:name/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: CookiesModel.getCookiesSetByNameByValueParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Cookies'],
      summary: 'Sets a cookie and redirects to cookie list.',
      operationId: 'getCookiesSetByNameByValue',
    },
  })
