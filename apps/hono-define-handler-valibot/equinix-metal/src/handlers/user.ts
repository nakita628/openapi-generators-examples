import { Hono } from 'hono'
import {
  getUserHandler,
  putUserHandler,
  getUserApiKeysHandler,
  postUserApiKeysHandler,
  deleteUserApiKeysIdHandler,
  postUserOtpAppHandler,
  deleteUserOtpAppHandler,
  getUserOtpRecoveryCodesHandler,
  postUserOtpRecoveryCodesHandler,
  postUserOtpSmsHandler,
  deleteUserOtpSmsHandler,
  postUserOtpSmsReceiveHandler,
  postUserOtpVerifyOtpHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user',
    getUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user',
    putUserHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/api-keys',
    getUserApiKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/api-keys',
    postUserApiKeysHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/api-keys/:id',
    deleteUserApiKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/otp/app',
    postUserOtpAppHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/otp/app',
    deleteUserOtpAppHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/otp/recovery-codes',
    getUserOtpRecoveryCodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/otp/recovery-codes',
    postUserOtpRecoveryCodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/otp/sms',
    postUserOtpSmsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/otp/sms',
    deleteUserOtpSmsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/otp/sms/receive',
    postUserOtpSmsReceiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/otp/verify/:otp',
    postUserOtpVerifyOtpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
