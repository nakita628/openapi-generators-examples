import { Hono } from 'hono'
import {
  getActionCreateNetworkInsightsPathHandler,
  postActionCreateNetworkInsightsPathHandler,
} from '../routes'

export const actionCreateNetworkInsightsPathHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInsightsPath',
    getActionCreateNetworkInsightsPathHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateNetworkInsightsPath',
    postActionCreateNetworkInsightsPathHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
