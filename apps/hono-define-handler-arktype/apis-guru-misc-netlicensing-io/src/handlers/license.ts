import { Hono } from 'hono'
import {
  getLicenseHandler,
  postLicenseHandler,
  getLicenseLicenseNumberHandler,
  postLicenseLicenseNumberHandler,
  deleteLicenseLicenseNumberHandler,
} from '../routes'

export const licenseHandler = new Hono()
  .get(
    '/license',
    getLicenseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/license',
    postLicenseHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/license/:licenseNumber',
    getLicenseLicenseNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/license/:licenseNumber',
    postLicenseLicenseNumberHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/license/:licenseNumber',
    deleteLicenseLicenseNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
