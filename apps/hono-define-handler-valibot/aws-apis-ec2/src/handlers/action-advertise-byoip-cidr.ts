import { Hono } from 'hono'
import { getActionAdvertiseByoipCidrHandler, postActionAdvertiseByoipCidrHandler } from '../routes'

export const actionAdvertiseByoipCidrHandler = new Hono()
  .get(
    '/#Action=AdvertiseByoipCidr',
    getActionAdvertiseByoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AdvertiseByoipCidr',
    postActionAdvertiseByoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
