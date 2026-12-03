import { Hono } from 'hono'
import {
  getActionCreateCacheSubnetGroupHandler,
  postActionCreateCacheSubnetGroupHandler,
} from '../routes'

export const actionCreateCacheSubnetGroupHandler = new Hono()
  .get(
    '/#Action=CreateCacheSubnetGroup',
    getActionCreateCacheSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCacheSubnetGroup',
    postActionCreateCacheSubnetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
