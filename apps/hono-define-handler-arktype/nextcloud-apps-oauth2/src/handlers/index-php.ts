import { Hono } from 'hono'
import {
  getIndexPhpAppsOauth2AuthorizeHandler,
  postIndexPhpAppsOauth2ApiV1TokenHandler,
} from '../routes'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/oauth2/authorize',
    getIndexPhpAppsOauth2AuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/index.php/apps/oauth2/api/v1/token',
    postIndexPhpAppsOauth2ApiV1TokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
