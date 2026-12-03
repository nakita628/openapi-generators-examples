import { Hono } from 'hono'
import {
  getActionEnableReachabilityAnalyzerOrganizationSharingHandler,
  postActionEnableReachabilityAnalyzerOrganizationSharingHandler,
} from '../routes'

export const actionEnableReachabilityAnalyzerOrganizationSharingHandler = new Hono()
  .get(
    '/#Action=EnableReachabilityAnalyzerOrganizationSharing',
    getActionEnableReachabilityAnalyzerOrganizationSharingHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=EnableReachabilityAnalyzerOrganizationSharing',
    postActionEnableReachabilityAnalyzerOrganizationSharingHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
