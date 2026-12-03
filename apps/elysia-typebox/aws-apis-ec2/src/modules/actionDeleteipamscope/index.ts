import { Elysia, t } from 'elysia'
import { ActionDeleteipamscopeModel } from './model'

export const actionDeleteipamscope = new Elysia()
  .get('/#Action=DeleteIpamScope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteipamscopeModel.GET_DeleteIpamScopeQuery,
    headers: ActionDeleteipamscopeModel.GET_DeleteIpamScopeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Delete the scope for an IPAM. You cannot delete the default scopes.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/delete-scope-ipam.html">Delete a scope</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'GET_DeleteIpamScope',
    },
  })
  .post('/#Action=DeleteIpamScope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteipamscopeModel.POST_DeleteIpamScopeQuery,
    headers: ActionDeleteipamscopeModel.POST_DeleteIpamScopeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Delete the scope for an IPAM. You cannot delete the default scopes.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/delete-scope-ipam.html">Delete a scope</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
      operationId: 'POST_DeleteIpamScope',
    },
  })
