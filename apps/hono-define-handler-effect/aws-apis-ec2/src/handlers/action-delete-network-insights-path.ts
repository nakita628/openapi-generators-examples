import { Hono } from 'hono'
import {
  getActionDeleteNetworkInsightsPathHandler,
  postActionDeleteNetworkInsightsPathHandler,
} from '../routes'

export const actionDeleteNetworkInsightsPathHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkInsightsPath',
    getActionDeleteNetworkInsightsPathHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteNetworkInsightsPath',
    postActionDeleteNetworkInsightsPathHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
