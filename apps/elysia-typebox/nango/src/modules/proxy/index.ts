import { Elysia, t } from 'elysia'
import { ProxyModel } from './model'

export const proxy = new Elysia()
  .get('/proxy/:anyPath', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProxyModel.getProxyByAnyPathParams,
    query: ProxyModel.getProxyByAnyPathQuery,
    headers: ProxyModel.getProxyByAnyPathHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Proxy GET request',
      description: 'Make a GET request with the Proxy.',
      operationId: 'getProxyByAnyPath',
    },
  })
  .put('/proxy/:anyPath', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProxyModel.putProxyByAnyPathParams,
    headers: ProxyModel.putProxyByAnyPathHeaders,
    body: ProxyModel.putProxyByAnyPathBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Proxy PUT request',
      description: 'Make a PUT request with the Proxy.',
      operationId: 'putProxyByAnyPath',
    },
  })
  .post('/proxy/:anyPath', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProxyModel.postProxyByAnyPathParams,
    headers: ProxyModel.postProxyByAnyPathHeaders,
    body: ProxyModel.postProxyByAnyPathBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Proxy POST request',
      description: 'Make a POST request with the Proxy.',
      operationId: 'postProxyByAnyPath',
    },
  })
  .delete('/proxy/:anyPath', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProxyModel.deleteProxyByAnyPathParams,
    query: ProxyModel.deleteProxyByAnyPathQuery,
    headers: ProxyModel.deleteProxyByAnyPathHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Proxy DELETE request',
      description: 'Make a DELETE request with the Proxy.',
      operationId: 'deleteProxyByAnyPath',
    },
  })
  .patch('/proxy/:anyPath', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProxyModel.patchProxyByAnyPathParams,
    headers: ProxyModel.patchProxyByAnyPathHeaders,
    body: ProxyModel.patchProxyByAnyPathBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Proxy PATCH request',
      description: 'Make a PATCH request with the Proxy.',
      operationId: 'patchProxyByAnyPath',
    },
  })
