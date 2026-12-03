import { Hono } from 'hono'
import { getActionCreateDhcpOptionsHandler, postActionCreateDhcpOptionsHandler } from '../routes'

export const actionCreateDhcpOptionsHandler = new Hono()
  .get(
    '/#Action=CreateDhcpOptions',
    getActionCreateDhcpOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDhcpOptions',
    postActionCreateDhcpOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
