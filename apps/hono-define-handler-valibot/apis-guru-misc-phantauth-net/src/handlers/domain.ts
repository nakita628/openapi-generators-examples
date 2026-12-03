import { Hono } from 'hono'
import { getDomainDomainnameHandler } from '../routes'

export const domainHandler = new Hono().get(
  '/domain/:domainname',
  getDomainDomainnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
