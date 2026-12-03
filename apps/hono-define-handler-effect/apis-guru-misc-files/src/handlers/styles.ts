import { Hono } from 'hono'
import { getStylesPathHandler, deleteStylesPathHandler, patchStylesPathHandler } from '../routes'

export const stylesHandler = new Hono()
  .get(
    '/styles/:path',
    getStylesPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/styles/:path',
    deleteStylesPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/styles/:path',
    patchStylesPathHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
