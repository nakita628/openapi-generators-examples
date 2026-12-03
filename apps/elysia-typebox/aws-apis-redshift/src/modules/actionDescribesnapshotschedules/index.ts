import { Elysia, t } from 'elysia'
import { ActionDescribesnapshotschedulesModel } from './model'

export const actionDescribesnapshotschedules = new Elysia()
  .get('/#Action=DescribeSnapshotSchedules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesnapshotschedulesModel.GET_DescribeSnapshotSchedulesQuery,
    headers: ActionDescribesnapshotschedulesModel.GET_DescribeSnapshotSchedulesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of snapshot schedules. ',
      operationId: 'GET_DescribeSnapshotSchedules',
    },
  })
  .post('/#Action=DescribeSnapshotSchedules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesnapshotschedulesModel.POST_DescribeSnapshotSchedulesQuery,
    headers: ActionDescribesnapshotschedulesModel.POST_DescribeSnapshotSchedulesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of snapshot schedules. ',
      operationId: 'POST_DescribeSnapshotSchedules',
    },
  })
