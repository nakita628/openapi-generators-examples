import { Hono } from 'hono'
import {
  getActionGetFlowLogsIntegrationTemplateHandler,
  postActionGetFlowLogsIntegrationTemplateHandler,
} from '../routes'

export const actionGetFlowLogsIntegrationTemplateHandler = new Hono()
  .get(
    '/#Action=GetFlowLogsIntegrationTemplate',
    getActionGetFlowLogsIntegrationTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetFlowLogsIntegrationTemplate',
    postActionGetFlowLogsIntegrationTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
