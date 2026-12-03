import { Hono } from 'hono'
import { getActionSuspendProcessesHandler, postActionSuspendProcessesHandler } from '../routes'

export const actionSuspendProcessesHandler = new Hono()
  .get(
    '/#Action=SuspendProcesses',
    getActionSuspendProcessesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SuspendProcesses',
    postActionSuspendProcessesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
