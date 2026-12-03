import { Hono } from 'hono'
import {
  getActionDeprovisionByoipCidrHandler,
  postActionDeprovisionByoipCidrHandler,
} from '../routes'

export const actionDeprovisionByoipCidrHandler = new Hono()
  .get(
    '/#Action=DeprovisionByoipCidr',
    getActionDeprovisionByoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeprovisionByoipCidr',
    postActionDeprovisionByoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
