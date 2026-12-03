import { Hono } from 'hono'
import { postBulkUsVerificationsHandler, postBulkIntlVerificationsHandler } from '../routes'

export const bulkHandler = new Hono()
  .post(
    '/bulk/us_verifications',
    postBulkUsVerificationsHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bulk/intl_verifications',
    postBulkIntlVerificationsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
