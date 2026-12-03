import { Hono } from 'hono'
import { getAppHandler, patchAppHandler } from '../routes'

export const appHandler = new Hono()
  .get(
    '/app',
    getAppHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/app',
    patchAppHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
