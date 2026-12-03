import { Hono } from 'hono'
import { getActionDeleteDhcpOptionsHandler, postActionDeleteDhcpOptionsHandler } from '../routes'

export const actionDeleteDhcpOptionsHandler = new Hono()
  .get(
    '/#Action=DeleteDhcpOptions',
    getActionDeleteDhcpOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDhcpOptions',
    postActionDeleteDhcpOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
