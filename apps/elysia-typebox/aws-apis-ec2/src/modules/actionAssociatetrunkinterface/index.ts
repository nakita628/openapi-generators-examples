import { Elysia, t } from 'elysia'
import { ActionAssociatetrunkinterfaceModel } from './model'

export const actionAssociatetrunkinterface = new Elysia()
  .get('/#Action=AssociateTrunkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatetrunkinterfaceModel.GET_AssociateTrunkInterfaceQuery,
    headers: ActionAssociatetrunkinterfaceModel.GET_AssociateTrunkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Associates a branch network interface with a trunk network interface.</p> <p>Before you create the association, run the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html">create-network-interface</a> command and set <code>--interface-type</code> to <code>trunk</code>. You must also create a network interface for each branch network interface that you want to associate with the trunk network interface.</p>',
      operationId: 'GET_AssociateTrunkInterface',
    },
  })
  .post('/#Action=AssociateTrunkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatetrunkinterfaceModel.POST_AssociateTrunkInterfaceQuery,
    headers: ActionAssociatetrunkinterfaceModel.POST_AssociateTrunkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Associates a branch network interface with a trunk network interface.</p> <p>Before you create the association, run the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html">create-network-interface</a> command and set <code>--interface-type</code> to <code>trunk</code>. You must also create a network interface for each branch network interface that you want to associate with the trunk network interface.</p>',
      operationId: 'POST_AssociateTrunkInterface',
    },
  })
