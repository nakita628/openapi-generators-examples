import { Hono } from 'hono'
import {
  postExportsInfoHandler,
  postExportsListHandler,
  postExportsRejectsHandler,
  postExportsWhitelistHandler,
  postExportsAllowlistHandler,
  postExportsActivityHandler,
} from '../routes'

export const exportsHandler = new Hono()
  .post(
    '/exports/info',
    postExportsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/list',
    postExportsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/rejects',
    postExportsRejectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/whitelist',
    postExportsWhitelistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/allowlist',
    postExportsAllowlistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/exports/activity',
    postExportsActivityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
