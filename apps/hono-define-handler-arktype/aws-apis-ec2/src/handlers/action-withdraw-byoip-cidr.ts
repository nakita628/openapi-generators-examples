import { Hono } from 'hono'
import { getActionWithdrawByoipCidrHandler, postActionWithdrawByoipCidrHandler } from '../routes'

export const actionWithdrawByoipCidrHandler = new Hono()
  .get(
    '/#Action=WithdrawByoipCidr',
    getActionWithdrawByoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=WithdrawByoipCidr',
    postActionWithdrawByoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
