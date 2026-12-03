import { Hono } from 'hono'
import { putAddonHandler, deleteAddonHandler, getAddonAddonKeyClientKeyHandler } from '../routes'

export const addonHandler = new Hono()
  .put(
    '/addon',
    putAddonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/addon',
    deleteAddonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/addon/:addon_key/client-key',
    getAddonAddonKeyClientKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
