import { Hono } from 'hono'
import { getActionListDomainNamesHandler, postActionListDomainNamesHandler } from '../routes'

export const actionListDomainNamesHandler = new Hono()
  .get(
    '/#Action=ListDomainNames',
    getActionListDomainNamesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListDomainNames',
    postActionListDomainNamesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
