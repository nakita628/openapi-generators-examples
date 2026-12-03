import { Hono } from 'hono'
import {
  getScriptsHubGetPathHandler,
  getScriptsHubGetFullPathHandler,
  getScriptsHubPickPathHandler,
  getScriptsHubTopHandler,
} from '../routes'

export const scriptsHandler = new Hono()
  .get(
    '/scripts/hub/get/:path',
    getScriptsHubGetPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/hub/get_full/:path',
    getScriptsHubGetFullPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/hub/pick/:path',
    getScriptsHubPickPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scripts/hub/top',
    getScriptsHubTopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
