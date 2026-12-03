import { Hono } from 'hono'
import { getInstitutionalHoldersHandler } from '../routes'

export const institutionalHoldersHandler = new Hono().get(
  '/institutional_holders',
  getInstitutionalHoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
