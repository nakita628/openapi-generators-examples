import { Hono } from 'hono'
import { getOrganizationsHandler, postOrganizationsHandler } from '../routes'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    getOrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organizations',
    postOrganizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
