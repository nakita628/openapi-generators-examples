import { Hono } from 'hono'
import { postListImageScanFindingAggregationsHandler } from '../routes'

export const listImageScanFindingAggregationsHandler = new Hono().post(
  '/ListImageScanFindingAggregations',
  postListImageScanFindingAggregationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
