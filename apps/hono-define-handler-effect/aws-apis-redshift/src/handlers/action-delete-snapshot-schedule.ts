import { Hono } from 'hono'
import {
  getActionDeleteSnapshotScheduleHandler,
  postActionDeleteSnapshotScheduleHandler,
} from '../routes'

export const actionDeleteSnapshotScheduleHandler = new Hono()
  .get(
    '/#Action=DeleteSnapshotSchedule',
    getActionDeleteSnapshotScheduleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSnapshotSchedule',
    postActionDeleteSnapshotScheduleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
