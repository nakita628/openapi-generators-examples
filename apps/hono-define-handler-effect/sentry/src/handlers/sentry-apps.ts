import { Hono } from 'hono'
import {
  getSentryAppsSentryAppIdOrSlugIndexHandler,
  putSentryAppsSentryAppIdOrSlugIndexHandler,
  deleteSentryAppsSentryAppIdOrSlugIndexHandler,
} from '../routes'

export const sentryAppsHandler = new Hono()
  .get(
    '/sentry-apps/:sentry_app_id_or_slug/',
    getSentryAppsSentryAppIdOrSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sentry-apps/:sentry_app_id_or_slug/',
    putSentryAppsSentryAppIdOrSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sentry-apps/:sentry_app_id_or_slug/',
    deleteSentryAppsSentryAppIdOrSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
