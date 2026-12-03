import { Hono } from 'hono'
import { getDeltaPreviewCommitsHandler, postDeltaPreviewCommitsHandler } from '../routes'

export const deltaHandler = new Hono()
  .get(
    '/delta/preview/commits',
    getDeltaPreviewCommitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/delta/preview/commits',
    postDeltaPreviewCommitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
