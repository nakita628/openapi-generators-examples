import { Hono } from 'hono'
import { getCrmCheckCarVinHandler } from '../routes'

export const crmCheckHandler = new Hono().get(
  '/crm_check/car/:vin',
  getCrmCheckCarVinHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
