import { Hono } from 'hono'
import { getPermissionGroupMaxResultsHandler } from '../routes'

export const permissionGroupMaxResultsHandler = new Hono().get(
  '/permission-group#maxResults',
  getPermissionGroupMaxResultsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
