import { Hono } from 'hono'
import { getEnterprisesEnterpriseIdDevicePinnersHandler } from '../routes'

export const enterprisesHandler = new Hono().get(
  '/enterprises/:enterprise_id/device_pinners',
  getEnterprisesEnterpriseIdDevicePinnersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
