import { Hono } from 'hono'
import {
  getActionDeleteCacheSubnetGroupHandler,
  postActionDeleteCacheSubnetGroupHandler,
} from '../routes'

export const actionDeleteCacheSubnetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteCacheSubnetGroup',
    getActionDeleteCacheSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCacheSubnetGroup',
    postActionDeleteCacheSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
