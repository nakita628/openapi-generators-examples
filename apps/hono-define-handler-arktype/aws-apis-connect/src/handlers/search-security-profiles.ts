import { Hono } from 'hono'
import { postSearchSecurityProfilesHandler } from '../routes'

export const searchSecurityProfilesHandler = new Hono().post(
  '/search-security-profiles',
  postSearchSecurityProfilesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
