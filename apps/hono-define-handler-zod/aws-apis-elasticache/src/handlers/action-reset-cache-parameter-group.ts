import { Hono } from 'hono'
import {
  getActionResetCacheParameterGroupHandler,
  postActionResetCacheParameterGroupHandler,
} from '../routes'

export const actionResetCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=ResetCacheParameterGroup',
    getActionResetCacheParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResetCacheParameterGroup',
    postActionResetCacheParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
