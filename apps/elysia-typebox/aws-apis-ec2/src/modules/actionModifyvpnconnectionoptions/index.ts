import { Elysia, t } from 'elysia'
import { ActionModifyvpnconnectionoptionsModel } from './model'

export const actionModifyvpnconnectionoptions = new Elysia()
  .get('/#Action=ModifyVpnConnectionOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpnconnectionoptionsModel.GET_ModifyVpnConnectionOptionsQuery,
    headers: ActionModifyvpnconnectionoptionsModel.GET_ModifyVpnConnectionOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the connection options for your Site-to-Site VPN connection.</p> <p>When you modify the VPN connection options, the VPN endpoint IP addresses on the Amazon Web Services side do not change, and the tunnel options do not change. Your VPN connection will be temporarily unavailable for a brief period while the VPN connection is updated.</p>',
      operationId: 'GET_ModifyVpnConnectionOptions',
    },
  })
  .post('/#Action=ModifyVpnConnectionOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpnconnectionoptionsModel.POST_ModifyVpnConnectionOptionsQuery,
    headers: ActionModifyvpnconnectionoptionsModel.POST_ModifyVpnConnectionOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the connection options for your Site-to-Site VPN connection.</p> <p>When you modify the VPN connection options, the VPN endpoint IP addresses on the Amazon Web Services side do not change, and the tunnel options do not change. Your VPN connection will be temporarily unavailable for a brief period while the VPN connection is updated.</p>',
      operationId: 'POST_ModifyVpnConnectionOptions',
    },
  })
