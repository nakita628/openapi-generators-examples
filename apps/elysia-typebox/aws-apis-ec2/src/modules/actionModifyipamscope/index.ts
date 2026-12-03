import { Elysia, t } from 'elysia'
import { ActionModifyipamscopeModel } from './model'

export const actionModifyipamscope = new Elysia()
  .get('/#Action=ModifyIpamScope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyipamscopeModel.GET_ModifyIpamScopeQuery,
    headers: ActionModifyipamscopeModel.GET_ModifyIpamScopeHeaders,
    response: { 200: t.Void() },
    detail: { tags: [], description: 'Modify an IPAM scope.', operationId: 'GET_ModifyIpamScope' },
  })
  .post('/#Action=ModifyIpamScope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyipamscopeModel.POST_ModifyIpamScopeQuery,
    headers: ActionModifyipamscopeModel.POST_ModifyIpamScopeHeaders,
    response: { 200: t.Void() },
    detail: { tags: [], description: 'Modify an IPAM scope.', operationId: 'POST_ModifyIpamScope' },
  })
