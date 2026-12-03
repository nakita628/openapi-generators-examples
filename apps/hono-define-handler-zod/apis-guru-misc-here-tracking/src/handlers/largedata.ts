import { Hono } from 'hono'
import {
  postLargedataV4Handler,
  getLargedataV4DevicesTrackingIdMetadataHandler,
  getLargedataV4HealthHandler,
  getLargedataV4VersionHandler,
  postLargedataV4DataIdHandler,
  deleteLargedataV4DataIdHandler,
  getLargedataV4DataIdDataHandler,
  getLargedataV4DataIdMetadataHandler,
  getLargedataV4DataIdPartsHandler,
  putLargedataV4DataIdPartsPartNumberHandler,
} from '../routes'

export const largedataHandler = new Hono()
  .post(
    '/largedata/v4',
    postLargedataV4Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/largedata/v4/devices/:trackingId/metadata',
    getLargedataV4DevicesTrackingIdMetadataHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/largedata/v4/health',
    getLargedataV4HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/largedata/v4/version',
    getLargedataV4VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/largedata/v4/:dataId',
    postLargedataV4DataIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/largedata/v4/:dataId',
    deleteLargedataV4DataIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/largedata/v4/:dataId/data',
    getLargedataV4DataIdDataHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/largedata/v4/:dataId/metadata',
    getLargedataV4DataIdMetadataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/largedata/v4/:dataId/parts',
    getLargedataV4DataIdPartsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/largedata/v4/:dataId/parts/:partNumber',
    putLargedataV4DataIdPartsPartNumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
