import { Hono } from 'hono'
import {
  postGeomarksCopyHandler,
  postGeomarksNewHandler,
  getGeomarksGeomarkIdFileFormatExtensionHandler,
  getGeomarksGeomarkIdBoundingBoxFileFormatExtensionHandler,
  getGeomarksGeomarkIdFeatureFileFormatExtensionHandler,
  getGeomarksGeomarkIdPartsFileFormatExtensionHandler,
  getGeomarksGeomarkIdPointFileFormatExtensionHandler,
} from '../routes'

export const geomarksHandler = new Hono()
  .post(
    '/geomarks/copy',
    postGeomarksCopyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/geomarks/new',
    postGeomarksNewHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geomarks/:geomarkId.:fileFormatExtension',
    getGeomarksGeomarkIdFileFormatExtensionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geomarks/:geomarkId/boundingBox.:fileFormatExtension',
    getGeomarksGeomarkIdBoundingBoxFileFormatExtensionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geomarks/:geomarkId/feature.:fileFormatExtension',
    getGeomarksGeomarkIdFeatureFileFormatExtensionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geomarks/:geomarkId/parts.:fileFormatExtension',
    getGeomarksGeomarkIdPartsFileFormatExtensionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geomarks/:geomarkId/point.:fileFormatExtension',
    getGeomarksGeomarkIdPointFileFormatExtensionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
