import { Hono } from 'hono'
import {
  getActionCreateNetworkInsightsAccessScopeHandler,
  postActionCreateNetworkInsightsAccessScopeHandler,
} from '../routes'

export const actionCreateNetworkInsightsAccessScopeHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInsightsAccessScope',
    getActionCreateNetworkInsightsAccessScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateNetworkInsightsAccessScope',
    postActionCreateNetworkInsightsAccessScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
