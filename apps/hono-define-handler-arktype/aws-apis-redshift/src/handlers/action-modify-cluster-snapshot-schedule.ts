import { Hono } from 'hono'
import {
  getActionModifyClusterSnapshotScheduleHandler,
  postActionModifyClusterSnapshotScheduleHandler,
} from '../routes'

export const actionModifyClusterSnapshotScheduleHandler = new Hono()
  .get(
    '/#Action=ModifyClusterSnapshotSchedule',
    getActionModifyClusterSnapshotScheduleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyClusterSnapshotSchedule',
    postActionModifyClusterSnapshotScheduleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
