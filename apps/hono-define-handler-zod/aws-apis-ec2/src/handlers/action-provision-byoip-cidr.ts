import { Hono } from 'hono'
import { getActionProvisionByoipCidrHandler, postActionProvisionByoipCidrHandler } from '../routes'

export const actionProvisionByoipCidrHandler = new Hono()
  .get(
    '/#Action=ProvisionByoipCidr',
    getActionProvisionByoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ProvisionByoipCidr',
    postActionProvisionByoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
