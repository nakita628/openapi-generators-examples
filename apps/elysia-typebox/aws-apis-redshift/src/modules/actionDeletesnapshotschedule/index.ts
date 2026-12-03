import { Elysia, t } from 'elysia'
import { ActionDeletesnapshotscheduleModel } from './model'

export const actionDeletesnapshotschedule = new Elysia()
  .get('/#Action=DeleteSnapshotSchedule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesnapshotscheduleModel.GET_DeleteSnapshotScheduleQuery,
    headers: ActionDeletesnapshotscheduleModel.GET_DeleteSnapshotScheduleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a snapshot schedule.',
      operationId: 'GET_DeleteSnapshotSchedule',
    },
  })
  .post('/#Action=DeleteSnapshotSchedule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesnapshotscheduleModel.POST_DeleteSnapshotScheduleQuery,
    headers: ActionDeletesnapshotscheduleModel.POST_DeleteSnapshotScheduleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a snapshot schedule.',
      operationId: 'POST_DeleteSnapshotSchedule',
    },
  })
