import { Hono } from 'hono'
import {
  getActionProvisionIpamPoolCidrHandler,
  postActionProvisionIpamPoolCidrHandler,
} from '../routes'

export const actionProvisionIpamPoolCidrHandler = new Hono()
  .get(
    '/#Action=ProvisionIpamPoolCidr',
    getActionProvisionIpamPoolCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ProvisionIpamPoolCidr',
    postActionProvisionIpamPoolCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
