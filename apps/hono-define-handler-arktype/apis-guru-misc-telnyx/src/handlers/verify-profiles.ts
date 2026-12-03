import { Hono } from 'hono'
import {
  getVerifyProfilesHandler,
  postVerifyProfilesHandler,
  getVerifyProfilesVerifyProfileIdHandler,
  deleteVerifyProfilesVerifyProfileIdHandler,
  patchVerifyProfilesVerifyProfileIdHandler,
} from '../routes'

export const verifyProfilesHandler = new Hono()
  .get(
    '/verify_profiles',
    getVerifyProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verify_profiles',
    postVerifyProfilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/verify_profiles/:verify_profile_id',
    getVerifyProfilesVerifyProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/verify_profiles/:verify_profile_id',
    deleteVerifyProfilesVerifyProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/verify_profiles/:verify_profile_id',
    patchVerifyProfilesVerifyProfileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
