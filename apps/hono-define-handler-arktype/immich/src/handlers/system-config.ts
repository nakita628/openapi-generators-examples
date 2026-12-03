import { Hono } from 'hono'
import {
  getSystemConfigHandler,
  putSystemConfigHandler,
  getSystemConfigDefaultsHandler,
  getSystemConfigStorageTemplateOptionsHandler,
} from '../routes'

export const systemConfigHandler = new Hono()
  .get(
    '/system-config',
    getSystemConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/system-config',
    putSystemConfigHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system-config/defaults',
    getSystemConfigDefaultsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system-config/storage-template-options',
    getSystemConfigStorageTemplateOptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
