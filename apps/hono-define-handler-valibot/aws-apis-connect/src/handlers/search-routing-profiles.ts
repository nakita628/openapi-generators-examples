import { Hono } from 'hono'
import { postSearchRoutingProfilesHandler } from '../routes'

export const searchRoutingProfilesHandler = new Hono().post(
  '/search-routing-profiles',
  postSearchRoutingProfilesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
