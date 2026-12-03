import { Hono } from 'hono'
import {
  getAppsUGuestEntryByCustomPathCustomPathHandler,
  getAppsUPublicAppByCustomPathCustomPathHandler,
  getAppsUEmbedTokenByCustomPathCustomPathHandler,
} from '../routes'

export const appsUHandler = new Hono()
  .get(
    '/apps_u/guest_entry_by_custom_path/:custom_path',
    getAppsUGuestEntryByCustomPathCustomPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps_u/public_app_by_custom_path/:custom_path',
    getAppsUPublicAppByCustomPathCustomPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps_u/embed_token_by_custom_path/:custom_path',
    getAppsUEmbedTokenByCustomPathCustomPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
