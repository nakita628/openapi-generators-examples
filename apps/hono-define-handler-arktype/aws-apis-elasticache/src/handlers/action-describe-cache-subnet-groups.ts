import { Hono } from 'hono'
import {
  getActionDescribeCacheSubnetGroupsHandler,
  postActionDescribeCacheSubnetGroupsHandler,
} from '../routes'

export const actionDescribeCacheSubnetGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeCacheSubnetGroups',
    getActionDescribeCacheSubnetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCacheSubnetGroups',
    postActionDescribeCacheSubnetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
