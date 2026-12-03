import { Hono } from 'hono'
import {
  getActionDeleteCacheParameterGroupHandler,
  postActionDeleteCacheParameterGroupHandler,
} from '../routes'

export const actionDeleteCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=DeleteCacheParameterGroup',
    getActionDeleteCacheParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCacheParameterGroup',
    postActionDeleteCacheParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
