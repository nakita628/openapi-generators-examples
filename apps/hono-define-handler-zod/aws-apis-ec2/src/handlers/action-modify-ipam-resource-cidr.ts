import { Hono } from 'hono'
import {
  getActionModifyIpamResourceCidrHandler,
  postActionModifyIpamResourceCidrHandler,
} from '../routes'

export const actionModifyIpamResourceCidrHandler = new Hono()
  .get(
    '/#Action=ModifyIpamResourceCidr',
    getActionModifyIpamResourceCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyIpamResourceCidr',
    postActionModifyIpamResourceCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
