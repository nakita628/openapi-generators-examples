import { Hono } from 'hono'
import {
  getActionDeleteNetworkInsightsAccessScopeHandler,
  postActionDeleteNetworkInsightsAccessScopeHandler,
} from '../routes'

export const actionDeleteNetworkInsightsAccessScopeHandler = new Hono()
  .get(
    '/#Action=DeleteNetworkInsightsAccessScope',
    getActionDeleteNetworkInsightsAccessScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteNetworkInsightsAccessScope',
    postActionDeleteNetworkInsightsAccessScopeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
