import { Elysia, t } from 'elysia'
import { ActionDisassociateglobalreplicationgroupModel } from './model'

export const actionDisassociateglobalreplicationgroup = new Elysia()
  .get('/#Action=DisassociateGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociateglobalreplicationgroupModel.GET_DisassociateGlobalReplicationGroupQuery,
    headers:
      ActionDisassociateglobalreplicationgroupModel.GET_DisassociateGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Remove a secondary cluster from the Global datastore using the Global datastore name. The secondary cluster will no longer receive updates from the primary cluster, but will remain as a standalone cluster in that Amazon region.',
      operationId: 'GET_DisassociateGlobalReplicationGroup',
    },
  })
  .post('/#Action=DisassociateGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociateglobalreplicationgroupModel.POST_DisassociateGlobalReplicationGroupQuery,
    headers:
      ActionDisassociateglobalreplicationgroupModel.POST_DisassociateGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Remove a secondary cluster from the Global datastore using the Global datastore name. The secondary cluster will no longer receive updates from the primary cluster, but will remain as a standalone cluster in that Amazon region.',
      operationId: 'POST_DisassociateGlobalReplicationGroup',
    },
  })
