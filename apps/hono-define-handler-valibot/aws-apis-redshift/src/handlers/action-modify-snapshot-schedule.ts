import { Hono } from 'hono'
import {
  getActionModifySnapshotScheduleHandler,
  postActionModifySnapshotScheduleHandler,
} from '../routes'

export const actionModifySnapshotScheduleHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotSchedule',
    getActionModifySnapshotScheduleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifySnapshotSchedule',
    postActionModifySnapshotScheduleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
