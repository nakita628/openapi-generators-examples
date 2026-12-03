import { Hono } from 'hono'
import {
  getActionRevokeCacheSecurityGroupIngressHandler,
  postActionRevokeCacheSecurityGroupIngressHandler,
} from '../routes'

export const actionRevokeCacheSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=RevokeCacheSecurityGroupIngress',
    getActionRevokeCacheSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RevokeCacheSecurityGroupIngress',
    postActionRevokeCacheSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
