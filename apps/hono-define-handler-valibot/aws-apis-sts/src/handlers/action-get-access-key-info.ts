import { Hono } from 'hono'
import { getActionGetAccessKeyInfoHandler, postActionGetAccessKeyInfoHandler } from '../routes'

export const actionGetAccessKeyInfoHandler = new Hono()
  .get(
    '/#Action=GetAccessKeyInfo',
    getActionGetAccessKeyInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetAccessKeyInfo',
    postActionGetAccessKeyInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
