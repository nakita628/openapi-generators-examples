import { Hono } from 'hono'
import { postGetEffectivePermissionsForPathHandler } from '../routes'

export const getEffectivePermissionsForPathHandler = new Hono().post(
  '/GetEffectivePermissionsForPath',
  postGetEffectivePermissionsForPathHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
