import { Hono } from 'hono'
import { postCaAccountServiceIdSignHandler } from '../routes'

export const caHandler = new Hono().post(
  '/ca/:account/:service_id/sign',
  postCaAccountServiceIdSignHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
)
