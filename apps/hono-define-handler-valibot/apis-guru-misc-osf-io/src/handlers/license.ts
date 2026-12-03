import { Hono } from 'hono'
import { getLicenseLicenseIdIndexHandler } from '../routes'

export const licenseHandler = new Hono().get(
  '/license/:license_id/',
  getLicenseLicenseIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
