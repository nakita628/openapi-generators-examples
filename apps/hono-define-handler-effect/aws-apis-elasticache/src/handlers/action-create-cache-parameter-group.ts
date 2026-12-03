import { Hono } from 'hono'
import {
  getActionCreateCacheParameterGroupHandler,
  postActionCreateCacheParameterGroupHandler,
} from '../routes'

export const actionCreateCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=CreateCacheParameterGroup',
    getActionCreateCacheParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCacheParameterGroup',
    postActionCreateCacheParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
