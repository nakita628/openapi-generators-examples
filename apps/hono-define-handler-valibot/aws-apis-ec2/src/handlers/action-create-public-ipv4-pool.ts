import { Hono } from 'hono'
import {
  getActionCreatePublicIpv4PoolHandler,
  postActionCreatePublicIpv4PoolHandler,
} from '../routes'

export const actionCreatePublicIpv4PoolHandler = new Hono()
  .get(
    '/#Action=CreatePublicIpv4Pool',
    getActionCreatePublicIpv4PoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreatePublicIpv4Pool',
    postActionCreatePublicIpv4PoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
