import { Hono } from 'hono'
import { postIndexPhpOcmSharesHandler, postIndexPhpOcmNotificationsHandler } from '../routes'

export const indexPhpHandler = new Hono()
  .post(
    '/index.php/ocm/shares',
    postIndexPhpOcmSharesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/index.php/ocm/notifications',
    postIndexPhpOcmNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
