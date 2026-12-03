import { Hono } from 'hono'
import {
  getActionDescribeCacheParameterGroupsHandler,
  postActionDescribeCacheParameterGroupsHandler,
} from '../routes'

export const actionDescribeCacheParameterGroupsHandler = new Hono()
  .get(
    '/#Action=DescribeCacheParameterGroups',
    getActionDescribeCacheParameterGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCacheParameterGroups',
    postActionDescribeCacheParameterGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
