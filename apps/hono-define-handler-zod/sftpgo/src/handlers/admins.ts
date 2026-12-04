import { Hono } from 'hono'
import {
  getAdminsHandler,
  postAdminsHandler,
  getAdminsUsernameHandler,
  putAdminsUsernameHandler,
  deleteAdminsUsernameHandler,
  putAdminsUsername2faDisableHandler,
  postAdminsUsernameForgotPasswordHandler,
  postAdminsUsernameResetPasswordHandler,
} from '../routes'

export const adminsHandler = new Hono()
  .get(
    '/admins',
    getAdminsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admins',
    postAdminsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admins/:username',
    getAdminsUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admins/:username',
    putAdminsUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admins/:username',
    deleteAdminsUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admins/:username/2fa/disable',
    putAdminsUsername2faDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admins/:username/forgot-password',
    postAdminsUsernameForgotPasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admins/:username/reset-password',
    postAdminsUsernameResetPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
