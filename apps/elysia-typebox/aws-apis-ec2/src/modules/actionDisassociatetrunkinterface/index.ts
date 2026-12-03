import { Elysia, t } from 'elysia'
import { ActionDisassociatetrunkinterfaceModel } from './model'

export const actionDisassociatetrunkinterface = new Elysia()
  .get('/#Action=DisassociateTrunkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociatetrunkinterfaceModel.GET_DisassociateTrunkInterfaceQuery,
    headers: ActionDisassociatetrunkinterfaceModel.GET_DisassociateTrunkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Removes an association between a branch network interface with a trunk network interface.</p>',
      operationId: 'GET_DisassociateTrunkInterface',
    },
  })
  .post('/#Action=DisassociateTrunkInterface', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociatetrunkinterfaceModel.POST_DisassociateTrunkInterfaceQuery,
    headers: ActionDisassociatetrunkinterfaceModel.POST_DisassociateTrunkInterfaceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Removes an association between a branch network interface with a trunk network interface.</p>',
      operationId: 'POST_DisassociateTrunkInterface',
    },
  })
