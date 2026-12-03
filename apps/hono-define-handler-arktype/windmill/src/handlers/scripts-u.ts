import { Hono } from 'hono'
import { getScriptsUTokenedRawWorkspaceTokenPathHandler } from '../routes'

export const scriptsUHandler = new Hono().get(
  '/scripts_u/tokened_raw/:workspace/:token/:path',
  getScriptsUTokenedRawWorkspaceTokenPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
