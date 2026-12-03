import { Hono } from 'hono'
import {
  postSentryAppInstallationsUuidExternalIssueActionsIndexHandler,
  getSentryAppInstallationsUuidExternalRequestsIndexHandler,
  postSentryAppInstallationsUuidExternalIssuesIndexHandler,
  deleteSentryAppInstallationsUuidExternalIssuesExternalIssueIdIndexHandler,
} from '../routes'

export const sentryAppInstallationsHandler = new Hono()
  .post(
    '/sentry-app-installations/:uuid/external-issue-actions/',
    postSentryAppInstallationsUuidExternalIssueActionsIndexHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sentry-app-installations/:uuid/external-requests/',
    getSentryAppInstallationsUuidExternalRequestsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sentry-app-installations/:uuid/external-issues/',
    postSentryAppInstallationsUuidExternalIssuesIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sentry-app-installations/:uuid/external-issues/:external_issue_id/',
    deleteSentryAppInstallationsUuidExternalIssuesExternalIssueIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
