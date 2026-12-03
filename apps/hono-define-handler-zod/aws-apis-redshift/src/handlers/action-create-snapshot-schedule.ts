import { Hono } from 'hono'
import {
  getActionCreateSnapshotScheduleHandler,
  postActionCreateSnapshotScheduleHandler,
} from '../routes'

export const actionCreateSnapshotScheduleHandler = new Hono()
  .get(
    '/#Action=CreateSnapshotSchedule',
    getActionCreateSnapshotScheduleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateSnapshotSchedule',
    postActionCreateSnapshotScheduleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
