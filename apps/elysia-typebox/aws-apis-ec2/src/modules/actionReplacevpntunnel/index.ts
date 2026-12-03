import { Elysia, t } from 'elysia'
import { ActionReplacevpntunnelModel } from './model'

export const actionReplacevpntunnel = new Elysia()
  .get('/#Action=ReplaceVpnTunnel', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReplacevpntunnelModel.GET_ReplaceVpnTunnelQuery,
    headers: ActionReplacevpntunnelModel.GET_ReplaceVpnTunnelHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Trigger replacement of specified VPN tunnel.',
      operationId: 'GET_ReplaceVpnTunnel',
    },
  })
  .post('/#Action=ReplaceVpnTunnel', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionReplacevpntunnelModel.POST_ReplaceVpnTunnelQuery,
    headers: ActionReplacevpntunnelModel.POST_ReplaceVpnTunnelHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Trigger replacement of specified VPN tunnel.',
      operationId: 'POST_ReplaceVpnTunnel',
    },
  })
