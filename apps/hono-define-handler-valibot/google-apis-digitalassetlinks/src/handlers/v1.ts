import { Hono } from 'hono'
import {
  postV1AssetlinksBulkCheckHandler,
  getV1AssetlinksCheckHandler,
  getV1StatementsListHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/assetlinks:bulkCheck',
    postV1AssetlinksBulkCheckHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assetlinks:check',
    getV1AssetlinksCheckHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/statements:list',
    getV1StatementsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
