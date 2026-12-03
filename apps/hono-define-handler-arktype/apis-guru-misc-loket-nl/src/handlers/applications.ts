import { Hono } from 'hono'
import {
  getApplicationsApplicationIdAuthorizationsHandler,
  getApplicationsApplicationIdLogoHandler,
} from '../routes'

export const applicationsHandler = new Hono()
  .get(
    '/applications/:applicationId/authorizations',
    getApplicationsApplicationIdAuthorizationsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:applicationId/logo',
    getApplicationsApplicationIdLogoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
