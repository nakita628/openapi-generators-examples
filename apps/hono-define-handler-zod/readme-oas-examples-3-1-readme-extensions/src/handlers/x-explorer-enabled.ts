import { Hono } from 'hono'
import { postXExplorerEnabledHandler, patchXExplorerEnabledHandler } from '../routes'

export const xExplorerEnabledHandler = new Hono()
  .post(
    '/x-explorer-enabled',
    postXExplorerEnabledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/x-explorer-enabled',
    patchXExplorerEnabledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
