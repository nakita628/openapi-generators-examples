import { Hono } from 'hono'
import {
  getProfilesProfileIdHandler,
  optionsProfilesProfileIdHandler,
  patchProfilesProfileIdHandler,
} from '../routes'

export const profilesHandler = new Hono()
  .get(
    '/profiles/:profileId',
    getProfilesProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/profiles/:profileId',
    optionsProfilesProfileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/profiles/:profileId',
    patchProfilesProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
