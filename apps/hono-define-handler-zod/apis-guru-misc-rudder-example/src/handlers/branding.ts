import { Hono } from 'hono'
import { getBrandingHandler, postBrandingHandler, postBrandingReloadHandler } from '../routes'

export const brandingHandler = new Hono()
  .get(
    '/branding',
    getBrandingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/branding',
    postBrandingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/branding/reload',
    postBrandingReloadHandler(async (c) => { throw new Error('Not implemented') }),
  )
