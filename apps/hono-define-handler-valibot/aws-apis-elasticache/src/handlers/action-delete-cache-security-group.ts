import { Hono } from 'hono'
import {
  getActionDeleteCacheSecurityGroupHandler,
  postActionDeleteCacheSecurityGroupHandler,
} from '../routes'

export const actionDeleteCacheSecurityGroupHandler = new Hono()
  .get(
    '/#Action=DeleteCacheSecurityGroup',
    getActionDeleteCacheSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCacheSecurityGroup',
    postActionDeleteCacheSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
