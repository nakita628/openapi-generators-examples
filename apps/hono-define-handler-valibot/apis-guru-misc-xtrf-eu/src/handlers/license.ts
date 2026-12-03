import { Hono } from 'hono'
import { getLicenseHandler, postLicenseRefreshHandler } from '../routes'

export const licenseHandler = new Hono()
  .get(
    '/license',
    getLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/license/refresh',
    postLicenseRefreshHandler(async (c) => { throw new Error('Not implemented') }),
  )
