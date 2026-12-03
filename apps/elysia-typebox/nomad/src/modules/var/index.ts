import { Elysia, t } from 'elysia'
import { VariableSchema, VariableItemsSchema } from '../../components/schemas'
import { VarModel } from './model'

export const varModule = new Elysia()
  .model({ Variable: VariableSchema, VariableItems: VariableItemsSchema })
  .get('/var/:path', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: VarModel.GetVariableQueryParams,
    query: VarModel.GetVariableQueryQuery,
    headers: VarModel.GetVariableQueryHeaders,
    response: { 200: 'Variable', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Variables'],
      operationId: 'GetVariableQuery',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .put('/var/:path', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: VarModel.PutVariableParams,
    query: VarModel.PutVariableQuery,
    headers: VarModel.PutVariableHeaders,
    body: 'Variable',
    response: { 200: 'Variable', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Variables'],
      operationId: 'PutVariable',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .post('/var/:path', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: VarModel.PostVariableParams,
    query: VarModel.PostVariableQuery,
    headers: VarModel.PostVariableHeaders,
    body: 'Variable',
    response: { 200: 'Variable', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Variables'],
      operationId: 'PostVariable',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .delete('/var/:path', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: VarModel.DeleteVariableParams,
    query: VarModel.DeleteVariableQuery,
    headers: VarModel.DeleteVariableHeaders,
    body: 'Variable',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Variables'],
      operationId: 'DeleteVariable',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
