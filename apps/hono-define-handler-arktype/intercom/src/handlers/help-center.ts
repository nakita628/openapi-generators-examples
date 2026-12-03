import { Hono } from 'hono'
import {
  getHelpCenterHelpCentersHelpCenterIdRedirectsHandler,
  postHelpCenterHelpCentersHelpCenterIdRedirectsHandler,
  getHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler,
  deleteHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler,
  getHelpCenterCollectionsHandler,
  postHelpCenterCollectionsHandler,
  getHelpCenterCollectionsCollectionIdHandler,
  putHelpCenterCollectionsCollectionIdHandler,
  deleteHelpCenterCollectionsCollectionIdHandler,
  getHelpCenterHelpCentersHelpCenterIdHandler,
  getHelpCenterHelpCentersHandler,
} from '../routes'

export const helpCenterHandler = new Hono()
  .get(
    '/help_center/help_centers/:help_center_id/redirects',
    getHelpCenterHelpCentersHelpCenterIdRedirectsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/help_center/help_centers/:help_center_id/redirects',
    postHelpCenterHelpCentersHelpCenterIdRedirectsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/help_center/help_centers/:help_center_id/redirects/:id',
    getHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/help_center/help_centers/:help_center_id/redirects/:id',
    deleteHelpCenterHelpCentersHelpCenterIdRedirectsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/help_center/collections',
    getHelpCenterCollectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/help_center/collections',
    postHelpCenterCollectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/help_center/collections/:collection_id',
    getHelpCenterCollectionsCollectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/help_center/collections/:collection_id',
    putHelpCenterCollectionsCollectionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/help_center/collections/:collection_id',
    deleteHelpCenterCollectionsCollectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/help_center/help_centers/:help_center_id',
    getHelpCenterHelpCentersHelpCenterIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/help_center/help_centers',
    getHelpCenterHelpCentersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
