import { Hono } from 'hono'
import { postIntlVerificationsHandler } from '../routes'

export const intlVerificationsHandler = new Hono().post(
  '/intl_verifications',
  postIntlVerificationsHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
)
