import { Hono } from 'hono'
import { getOrganizationsHandler, putOrganizationsHandler } from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    getOrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organizations',
    putOrganizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
