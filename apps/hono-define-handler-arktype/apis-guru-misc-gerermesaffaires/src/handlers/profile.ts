import { Hono } from 'hono'
import {
  getProfileHandler,
  postProfileHandler,
  patchProfileHandler,
  patchProfileEmailHandler,
  getProfileIdFileHandler,
  patchProfileMobileHandler,
} from '../routes'

export const profileHandler = new Hono()
  .get(
    '/profile',
    getProfileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/profile',
    postProfileHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/profile',
    patchProfileHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/profile/email',
    patchProfileEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/profile/id-file',
    getProfileIdFileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/profile/mobile',
    patchProfileMobileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
