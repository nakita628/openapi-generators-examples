import { Hono } from 'hono'
import { getActionBundleInstanceHandler, postActionBundleInstanceHandler } from '../routes'

export const actionBundleInstanceHandler = new Hono()
  .get(
    '/#Action=BundleInstance',
    getActionBundleInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=BundleInstance',
    postActionBundleInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
