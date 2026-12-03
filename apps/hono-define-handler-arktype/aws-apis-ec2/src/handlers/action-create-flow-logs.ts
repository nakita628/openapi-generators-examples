import { Hono } from 'hono'
import { getActionCreateFlowLogsHandler, postActionCreateFlowLogsHandler } from '../routes'

export const actionCreateFlowLogsHandler = new Hono()
  .get(
    '/#Action=CreateFlowLogs',
    getActionCreateFlowLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateFlowLogs',
    postActionCreateFlowLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
