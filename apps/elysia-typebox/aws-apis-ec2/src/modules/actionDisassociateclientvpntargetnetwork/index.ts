import { Elysia, t } from 'elysia'
import { ActionDisassociateclientvpntargetnetworkModel } from './model'

export const actionDisassociateclientvpntargetnetwork = new Elysia()
  .get('/#Action=DisassociateClientVpnTargetNetwork', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociateclientvpntargetnetworkModel.GET_DisassociateClientVpnTargetNetworkQuery,
    headers:
      ActionDisassociateclientvpntargetnetworkModel.GET_DisassociateClientVpnTargetNetworkHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Disassociates a target network from the specified Client VPN endpoint. When you disassociate the last target network from a Client VPN, the following happens:</p> <ul> <li> <p>The route that was automatically added for the VPC is deleted</p> </li> <li> <p>All active client connections are terminated</p> </li> <li> <p>New client connections are disallowed</p> </li> <li> <p>The Client VPN endpoint's status changes to <code>pending-associate</code> </p> </li> </ul>",
      operationId: 'GET_DisassociateClientVpnTargetNetwork',
    },
  })
  .post('/#Action=DisassociateClientVpnTargetNetwork', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociateclientvpntargetnetworkModel.POST_DisassociateClientVpnTargetNetworkQuery,
    headers:
      ActionDisassociateclientvpntargetnetworkModel.POST_DisassociateClientVpnTargetNetworkHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Disassociates a target network from the specified Client VPN endpoint. When you disassociate the last target network from a Client VPN, the following happens:</p> <ul> <li> <p>The route that was automatically added for the VPC is deleted</p> </li> <li> <p>All active client connections are terminated</p> </li> <li> <p>New client connections are disallowed</p> </li> <li> <p>The Client VPN endpoint's status changes to <code>pending-associate</code> </p> </li> </ul>",
      operationId: 'POST_DisassociateClientVpnTargetNetwork',
    },
  })
