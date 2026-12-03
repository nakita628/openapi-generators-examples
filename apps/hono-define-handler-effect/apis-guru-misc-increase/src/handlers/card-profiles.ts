import { Hono } from 'hono'
import {
  getCardProfilesHandler,
  postCardProfilesHandler,
  getCardProfilesCardProfileIdHandler,
} from '../routes'

export const cardProfilesHandler = new Hono()
  .get(
    '/card_profiles',
    getCardProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/card_profiles',
    postCardProfilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/card_profiles/:card_profile_id',
    getCardProfilesCardProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
