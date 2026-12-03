import { Elysia, t } from 'elysia'
import { ActionModifydbproxyendpointModel } from './model'

export const actionModifydbproxyendpoint = new Elysia()
  .get('/#Action=ModifyDBProxyEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbproxyendpointModel.GET_ModifyDBProxyEndpointQuery,
    headers: ActionModifydbproxyendpointModel.GET_ModifyDBProxyEndpointHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Changes the settings for an existing DB proxy endpoint.',
      operationId: 'GET_ModifyDBProxyEndpoint',
    },
  })
  .post('/#Action=ModifyDBProxyEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbproxyendpointModel.POST_ModifyDBProxyEndpointQuery,
    headers: ActionModifydbproxyendpointModel.POST_ModifyDBProxyEndpointHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Changes the settings for an existing DB proxy endpoint.',
      operationId: 'POST_ModifyDBProxyEndpoint',
    },
  })
