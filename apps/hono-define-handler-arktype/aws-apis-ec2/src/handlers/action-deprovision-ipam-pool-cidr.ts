import { Hono } from 'hono'
import {
  getActionDeprovisionIpamPoolCidrHandler,
  postActionDeprovisionIpamPoolCidrHandler,
} from '../routes'

export const actionDeprovisionIpamPoolCidrHandler = new Hono()
  .get(
    '/#Action=DeprovisionIpamPoolCidr',
    getActionDeprovisionIpamPoolCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeprovisionIpamPoolCidr',
    postActionDeprovisionIpamPoolCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
