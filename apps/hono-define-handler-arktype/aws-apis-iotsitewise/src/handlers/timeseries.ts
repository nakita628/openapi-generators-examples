import { Hono } from 'hono'
import {
  postTimeseriesAssociateAliasAssetIdPropertyIdHandler,
  postTimeseriesDeleteIndexHandler,
  getTimeseriesDescribeIndexHandler,
  postTimeseriesDisassociateAliasAssetIdPropertyIdHandler,
  getTimeseriesIndexHandler,
} from '../routes'

export const timeseriesHandler = new Hono()
  .post(
    '/timeseries/associate/#alias&assetId&propertyId',
    postTimeseriesAssociateAliasAssetIdPropertyIdHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/timeseries/delete/',
    postTimeseriesDeleteIndexHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timeseries/describe/',
    getTimeseriesDescribeIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/timeseries/disassociate/#alias&assetId&propertyId',
    postTimeseriesDisassociateAliasAssetIdPropertyIdHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/timeseries/',
    getTimeseriesIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
