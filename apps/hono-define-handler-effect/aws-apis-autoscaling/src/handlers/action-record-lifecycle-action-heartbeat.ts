import { Hono } from 'hono'
import {
  getActionRecordLifecycleActionHeartbeatHandler,
  postActionRecordLifecycleActionHeartbeatHandler,
} from '../routes'

export const actionRecordLifecycleActionHeartbeatHandler = new Hono()
  .get(
    '/#Action=RecordLifecycleActionHeartbeat',
    getActionRecordLifecycleActionHeartbeatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RecordLifecycleActionHeartbeat',
    postActionRecordLifecycleActionHeartbeatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
