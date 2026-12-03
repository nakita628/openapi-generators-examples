import { Hono } from 'hono'
import {
  getActionProvisionPublicIpv4PoolCidrHandler,
  postActionProvisionPublicIpv4PoolCidrHandler,
} from '../routes'

export const actionProvisionPublicIpv4PoolCidrHandler = new Hono()
  .get(
    '/#Action=ProvisionPublicIpv4PoolCidr',
    getActionProvisionPublicIpv4PoolCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ProvisionPublicIpv4PoolCidr',
    postActionProvisionPublicIpv4PoolCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
