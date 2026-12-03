import { Hono } from 'hono'
import { getBundleRecipientsHandler, postBundleRecipientsHandler } from '../routes'

export const bundleRecipientsHandler = new Hono()
  .get(
    '/bundle_recipients',
    getBundleRecipientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bundle_recipients',
    postBundleRecipientsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
