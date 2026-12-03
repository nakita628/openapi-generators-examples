import { Hono } from 'hono'
import { getApplicationsKeyComplianceHandler } from '../routes'

export const applicationsHandler = new Hono().get(
  '/applications/:key/compliance',
  getApplicationsKeyComplianceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
