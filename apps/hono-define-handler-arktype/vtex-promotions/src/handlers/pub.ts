import { Hono } from 'hono'
import { postPubBundlesHandler } from '../routes'

export const pubHandler = new Hono().post(
  '/pub/bundles',
  postPubBundlesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
