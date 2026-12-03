import { Hono } from 'hono'
import {
  getActionDescribeCacheSecurityGroupsHandler,
  postActionDescribeCacheSecurityGroupsHandler,
} from '../routes'

export const actionDescribeCacheSecurityGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeCacheSecurityGroups',
    getActionDescribeCacheSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCacheSecurityGroups',
    postActionDescribeCacheSecurityGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
