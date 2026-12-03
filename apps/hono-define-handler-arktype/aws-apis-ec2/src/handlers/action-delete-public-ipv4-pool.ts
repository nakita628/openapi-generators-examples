import { Hono } from 'hono'
import {
  getActionDeletePublicIpv4PoolHandler,
  postActionDeletePublicIpv4PoolHandler,
} from '../routes'

export const actionDeletePublicIpv4PoolHandler = new Hono()
  .get(
    '/#Action=DeletePublicIpv4Pool',
    getActionDeletePublicIpv4PoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeletePublicIpv4Pool',
    postActionDeletePublicIpv4PoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
