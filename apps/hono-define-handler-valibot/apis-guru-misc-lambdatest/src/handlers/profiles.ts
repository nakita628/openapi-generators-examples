import { Hono } from 'hono'
import { getProfilesHandler } from '../routes'

export const profilesHandler = new Hono().get(
  '/profiles',
  getProfilesHandler(async (c) => { throw new Error('Not implemented') }),
)
