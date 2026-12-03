import { Hono } from 'hono'
import { getActionDeleteSubnetHandler, postActionDeleteSubnetHandler } from '../routes'

export const actionDeleteSubnetHandler = new Hono()
  .get(
    '/#Action=DeleteSubnet',
    getActionDeleteSubnetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSubnet',
    postActionDeleteSubnetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
