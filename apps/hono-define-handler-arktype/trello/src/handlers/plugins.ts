import { Hono } from 'hono'
import {
  getPluginsIdIndexHandler,
  putPluginsIdIndexHandler,
  postPluginsIdPluginListingsHandler,
  getPluginsIdComplianceMemberPrivacyHandler,
  putPluginsIdPluginListingsIdListingHandler,
} from '../routes'

export const pluginsHandler = new Hono()
  .get(
    '/plugins/:id/',
    getPluginsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/plugins/:id/',
    putPluginsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/plugins/:idPlugin/listings',
    postPluginsIdPluginListingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plugins/:id/compliance/memberPrivacy',
    getPluginsIdComplianceMemberPrivacyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/plugins/:idPlugin/listings/:idListing',
    putPluginsIdPluginListingsIdListingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
