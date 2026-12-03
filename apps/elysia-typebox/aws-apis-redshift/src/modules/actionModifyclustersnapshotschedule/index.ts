import { Elysia, t } from 'elysia'
import { ActionModifyclustersnapshotscheduleModel } from './model'

export const actionModifyclustersnapshotschedule = new Elysia()
  .get('/#Action=ModifyClusterSnapshotSchedule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclustersnapshotscheduleModel.GET_ModifyClusterSnapshotScheduleQuery,
    headers: ActionModifyclustersnapshotscheduleModel.GET_ModifyClusterSnapshotScheduleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies a snapshot schedule for a cluster.',
      operationId: 'GET_ModifyClusterSnapshotSchedule',
    },
  })
  .post('/#Action=ModifyClusterSnapshotSchedule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclustersnapshotscheduleModel.POST_ModifyClusterSnapshotScheduleQuery,
    headers: ActionModifyclustersnapshotscheduleModel.POST_ModifyClusterSnapshotScheduleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies a snapshot schedule for a cluster.',
      operationId: 'POST_ModifyClusterSnapshotSchedule',
    },
  })
