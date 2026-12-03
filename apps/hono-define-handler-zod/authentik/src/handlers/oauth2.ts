import { Hono } from 'hono'
import {
  getOauth2AccessTokensIndexHandler,
  getOauth2AccessTokensIdIndexHandler,
  deleteOauth2AccessTokensIdIndexHandler,
  getOauth2AccessTokensIdUsedByIndexHandler,
  getOauth2AuthorizationCodesIndexHandler,
  getOauth2AuthorizationCodesIdIndexHandler,
  deleteOauth2AuthorizationCodesIdIndexHandler,
  getOauth2AuthorizationCodesIdUsedByIndexHandler,
  getOauth2RefreshTokensIndexHandler,
  getOauth2RefreshTokensIdIndexHandler,
  deleteOauth2RefreshTokensIdIndexHandler,
  getOauth2RefreshTokensIdUsedByIndexHandler,
} from '../routes'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/access_tokens/',
    getOauth2AccessTokensIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/access_tokens/:id/',
    getOauth2AccessTokensIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/oauth2/access_tokens/:id/',
    deleteOauth2AccessTokensIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/access_tokens/:id/used_by/',
    getOauth2AccessTokensIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/authorization_codes/',
    getOauth2AuthorizationCodesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/authorization_codes/:id/',
    getOauth2AuthorizationCodesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/oauth2/authorization_codes/:id/',
    deleteOauth2AuthorizationCodesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/authorization_codes/:id/used_by/',
    getOauth2AuthorizationCodesIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/refresh_tokens/',
    getOauth2RefreshTokensIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/refresh_tokens/:id/',
    getOauth2RefreshTokensIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/oauth2/refresh_tokens/:id/',
    deleteOauth2RefreshTokensIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/refresh_tokens/:id/used_by/',
    getOauth2RefreshTokensIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
