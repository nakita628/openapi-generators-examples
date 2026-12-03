import { Hono } from 'hono'
import { getActionDeleteFlowLogsHandler, postActionDeleteFlowLogsHandler } from '../routes'

export const actionDeleteFlowLogsHandler = new Hono()
  .get(
    '/#Action=DeleteFlowLogs',
    getActionDeleteFlowLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteFlowLogs',
    postActionDeleteFlowLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
