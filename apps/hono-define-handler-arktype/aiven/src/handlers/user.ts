import { Hono } from 'hono'
import {
  postUserPasswordStrengthHandler,
  deleteUserUserIdHandler,
  postUserPasswordResetVerificationCodeHandler,
  postUserPasswordResetRequestHandler,
  postUserVerifyEmailVerificationCodeHandler,
  getUserCreditCodeCreditCodeHandler,
} from '../routes'

export const userHandler = new Hono()
  .post(
    '/user/password_strength',
    postUserPasswordStrengthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/:user_id',
    deleteUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/password_reset/:verification_code',
    postUserPasswordResetVerificationCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/password_reset_request',
    postUserPasswordResetRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/verify_email/:verification_code',
    postUserVerifyEmailVerificationCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/credit_code/:credit_code',
    getUserCreditCodeCreditCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
