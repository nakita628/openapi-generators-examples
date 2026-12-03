import { Hono } from 'hono'
import {
  getSitesSiteIdGatewaysIdHandler,
  putSitesSiteIdGatewaysIdHandler,
  deleteSitesSiteIdGatewaysIdHandler,
  patchSitesSiteIdGatewaysIdHandler,
  deleteSitesSiteIdGatewayTokensIdHandler,
  getSitesHandler,
  postSitesHandler,
  getSitesIdHandler,
  putSitesIdHandler,
  deleteSitesIdHandler,
  patchSitesIdHandler,
  postSitesSiteIdGatewayTokensHandler,
  deleteSitesSiteIdGatewayTokensHandler,
  getSitesSiteIdGatewaysHandler,
  postSitesSiteIdGatewaysHandler,
  postSitesSiteIdGatewaysGatewayIdTokenRotateHandler,
  postSitesSiteIdGatewaysGatewayIdTokenHandler,
} from '../routes'

export const sitesHandler = new Hono()
  .get(
    '/sites/:site_id/gateways/:id',
    getSitesSiteIdGatewaysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:site_id/gateways/:id',
    putSitesSiteIdGatewaysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/gateways/:id',
    deleteSitesSiteIdGatewaysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sites/:site_id/gateways/:id',
    patchSitesSiteIdGatewaysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/gateway_tokens/:id',
    deleteSitesSiteIdGatewayTokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites',
    getSitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites',
    postSitesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:id',
    getSitesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:id',
    putSitesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:id',
    deleteSitesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sites/:id',
    patchSitesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/gateway_tokens',
    postSitesSiteIdGatewayTokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:site_id/gateway_tokens',
    deleteSitesSiteIdGatewayTokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:site_id/gateways',
    getSitesSiteIdGatewaysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/gateways',
    postSitesSiteIdGatewaysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token/rotate',
    postSitesSiteIdGatewaysGatewayIdTokenRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites/:site_id/gateways/:gateway_id/token',
    postSitesSiteIdGatewaysGatewayIdTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
