import { Hono } from 'hono'
import { getCreatorRolesHandler } from '../routes'

export const creatorRolesHandler = new Hono().get(
  '/creator-roles',
  getCreatorRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
