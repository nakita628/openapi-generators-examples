import { Elysia, t } from 'elysia'
import { ActionSwitchoverreadreplicaModel } from './model'

export const actionSwitchoverreadreplica = new Elysia()
  .get('/#Action=SwitchoverReadReplica', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSwitchoverreadreplicaModel.GET_SwitchoverReadReplicaQuery,
    headers: ActionSwitchoverreadreplicaModel.GET_SwitchoverReadReplicaHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database.',
      operationId: 'GET_SwitchoverReadReplica',
    },
  })
  .post('/#Action=SwitchoverReadReplica', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSwitchoverreadreplicaModel.POST_SwitchoverReadReplicaQuery,
    headers: ActionSwitchoverreadreplicaModel.POST_SwitchoverReadReplicaHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database.',
      operationId: 'POST_SwitchoverReadReplica',
    },
  })
