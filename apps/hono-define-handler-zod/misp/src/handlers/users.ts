import { Hono } from 'hono'
import {
  postUsersInitiatePasswordResetUserIdFirstTimeResetHandler,
  deleteUsersTotpDeleteUserIdHandler,
} from '../routes'

export const usersHandler = new Hono()
  .post(
    '/users/initiatePasswordReset/:userId/:firstTimeReset',
    postUsersInitiatePasswordResetUserIdFirstTimeResetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/totp_delete/:userId',
    deleteUsersTotpDeleteUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
