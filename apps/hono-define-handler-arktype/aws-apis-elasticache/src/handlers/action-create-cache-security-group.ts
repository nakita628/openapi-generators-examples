import { Hono } from 'hono'
import {
  getActionCreateCacheSecurityGroupHandler,
  postActionCreateCacheSecurityGroupHandler,
} from '../routes'

export const actionCreateCacheSecurityGroupHandler = new Hono()
  .get(
    '/#Action=CreateCacheSecurityGroup',
    getActionCreateCacheSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCacheSecurityGroup',
    postActionCreateCacheSecurityGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
