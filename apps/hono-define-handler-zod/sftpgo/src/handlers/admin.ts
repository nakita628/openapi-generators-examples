import { Hono } from 'hono'
import {
  putAdminChangepwdHandler,
  getAdminProfileHandler,
  putAdminProfileHandler,
  getAdmin2faRecoverycodesHandler,
  postAdmin2faRecoverycodesHandler,
  getAdminTotpConfigsHandler,
  postAdminTotpGenerateHandler,
  postAdminTotpValidateHandler,
  postAdminTotpSaveHandler,
} from '../routes'

export const adminHandler = new Hono()
  .put(
    '/admin/changepwd',
    putAdminChangepwdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/profile',
    getAdminProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/profile',
    putAdminProfileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/2fa/recoverycodes',
    getAdmin2faRecoverycodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/2fa/recoverycodes',
    postAdmin2faRecoverycodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/totp/configs',
    getAdminTotpConfigsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/totp/generate',
    postAdminTotpGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/totp/validate',
    postAdminTotpValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/totp/save',
    postAdminTotpSaveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
