import { Elysia, t } from 'elysia'
import { ActionModifysnapshotscheduleModel } from './model'

export const actionModifysnapshotschedule = new Elysia()
  .get('/#Action=ModifySnapshotSchedule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifysnapshotscheduleModel.GET_ModifySnapshotScheduleQuery,
    headers: ActionModifysnapshotscheduleModel.GET_ModifySnapshotScheduleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
      operationId: 'GET_ModifySnapshotSchedule',
    },
  })
  .post('/#Action=ModifySnapshotSchedule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifysnapshotscheduleModel.POST_ModifySnapshotScheduleQuery,
    headers: ActionModifysnapshotscheduleModel.POST_ModifySnapshotScheduleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
      operationId: 'POST_ModifySnapshotSchedule',
    },
  })
