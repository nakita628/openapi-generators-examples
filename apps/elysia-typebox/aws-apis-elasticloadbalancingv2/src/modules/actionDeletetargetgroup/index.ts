import { Elysia, t } from 'elysia'
import { ActionDeletetargetgroupModel } from './model'

export const actionDeletetargetgroup = new Elysia()
  .get('/#Action=DeleteTargetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetargetgroupModel.GET_DeleteTargetGroupQuery,
    headers: ActionDeletetargetgroupModel.GET_DeleteTargetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>',
      operationId: 'GET_DeleteTargetGroup',
    },
  })
  .post('/#Action=DeleteTargetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetargetgroupModel.POST_DeleteTargetGroupQuery,
    headers: ActionDeletetargetgroupModel.POST_DeleteTargetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>',
      operationId: 'POST_DeleteTargetGroup',
    },
  })
