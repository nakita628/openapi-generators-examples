import { Hono } from 'hono'
import {
  getActionGetNetworkInsightsAccessScopeContentHandler,
  postActionGetNetworkInsightsAccessScopeContentHandler,
} from '../routes'

export const actionGetNetworkInsightsAccessScopeContentHandler = new Hono()
  .get(
    '/#Action=GetNetworkInsightsAccessScopeContent',
    getActionGetNetworkInsightsAccessScopeContentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetNetworkInsightsAccessScopeContent',
    postActionGetNetworkInsightsAccessScopeContentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
