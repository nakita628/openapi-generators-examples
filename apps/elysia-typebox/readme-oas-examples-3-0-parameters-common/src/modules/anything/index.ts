import { Elysia, t } from 'elysia'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .get('/anything/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.getAnythingByIdParams,
    headers: AnythingModel.getAnythingByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: '[get] Summary',
      description: '[get] Description',
      operationId: 'getAnythingById',
    },
  })
  .post('/anything/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.postAnythingByIdParams,
    query: AnythingModel.postAnythingByIdQuery,
    headers: AnythingModel.postAnythingByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: '[post] Summary',
      description: '[post] Description',
      operationId: 'postAnythingById',
    },
  })
  .get('/anything/:id/:action', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.getAnythingByIdByActionParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: '[get] Summary',
      description: '[get] Description',
      operationId: 'getAnythingByIdByAction',
    },
  })
  .get('/anything/:id/:action/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.getAnythingByIdByActionByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: '[get] Summary',
      description: '[get] Description',
      operationId: 'getAnythingByIdByActionById',
    },
  })
  .get('/anything/:id/override', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.getAnythingByIdOverrideParams,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'getAnythingByIdOverride' },
  })
