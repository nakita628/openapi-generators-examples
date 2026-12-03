import { Hono } from 'hono'
import { getActionCreateSubnetHandler, postActionCreateSubnetHandler } from '../routes'

export const actionCreateSubnetHandler = new Hono()
  .get(
    '/#Action=CreateSubnet',
    getActionCreateSubnetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateSubnet',
    postActionCreateSubnetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
