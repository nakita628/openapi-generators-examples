import { Elysia, t } from 'elysia'
import { ActionGetvpntunnelreplacementstatusModel } from './model'

export const actionGetvpntunnelreplacementstatus = new Elysia()
  .get('/#Action=GetVpnTunnelReplacementStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetvpntunnelreplacementstatusModel.GET_GetVpnTunnelReplacementStatusQuery,
    headers: ActionGetvpntunnelreplacementstatusModel.GET_GetVpnTunnelReplacementStatusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Get details of available tunnel endpoint maintenance.',
      operationId: 'GET_GetVpnTunnelReplacementStatus',
    },
  })
  .post('/#Action=GetVpnTunnelReplacementStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetvpntunnelreplacementstatusModel.POST_GetVpnTunnelReplacementStatusQuery,
    headers: ActionGetvpntunnelreplacementstatusModel.POST_GetVpnTunnelReplacementStatusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Get details of available tunnel endpoint maintenance.',
      operationId: 'POST_GetVpnTunnelReplacementStatus',
    },
  })
