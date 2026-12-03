import { Hono } from 'hono'
import { postRestoreDomainAccessHandler } from '../routes'

export const restoreDomainAccessHandler = new Hono().post(
  '/restoreDomainAccess',
  postRestoreDomainAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
