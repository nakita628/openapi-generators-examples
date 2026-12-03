import { Hono } from 'hono'
import {
  getActionMoveByoipCidrToIpamHandler,
  postActionMoveByoipCidrToIpamHandler,
} from '../routes'

export const actionMoveByoipCidrToIpamHandler = new Hono()
  .get(
    '/#Action=MoveByoipCidrToIpam',
    getActionMoveByoipCidrToIpamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=MoveByoipCidrToIpam',
    postActionMoveByoipCidrToIpamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
