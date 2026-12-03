import { Hono } from 'hono'
import {
  getActionDeprovisionPublicIpv4PoolCidrHandler,
  postActionDeprovisionPublicIpv4PoolCidrHandler,
} from '../routes'

export const actionDeprovisionPublicIpv4PoolCidrHandler = new Hono()
  .get(
    '/#Action=DeprovisionPublicIpv4PoolCidr',
    getActionDeprovisionPublicIpv4PoolCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeprovisionPublicIpv4PoolCidr',
    postActionDeprovisionPublicIpv4PoolCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
