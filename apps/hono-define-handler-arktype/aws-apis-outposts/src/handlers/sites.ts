import { Hono } from 'hono'
import {
  getSitesHandler,
  postSitesHandler,
  getSitesSiteIdHandler,
  deleteSitesSiteIdHandler,
  patchSitesSiteIdHandler,
  getSitesSiteIdAddressAddressTypeHandler,
  putSitesSiteIdAddressHandler,
  patchSitesSiteIdRackPhysicalPropertiesHandler,
} from '../routes'

export const sitesHandler = new Hono()
  .get(
    '/sites',
    getSitesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sites',
    postSitesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:SiteId',
    getSitesSiteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sites/:SiteId',
    deleteSitesSiteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sites/:SiteId',
    patchSitesSiteIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sites/:SiteId/address#AddressType',
    getSitesSiteIdAddressAddressTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sites/:SiteId/address',
    putSitesSiteIdAddressHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sites/:SiteId/rackPhysicalProperties',
    patchSitesSiteIdRackPhysicalPropertiesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
