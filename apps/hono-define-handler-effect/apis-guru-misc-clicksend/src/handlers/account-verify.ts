import { Hono } from 'hono'
import {
  putAccountVerifySendHandler,
  putAccountVerifyVerifyActivationTokenHandler,
} from '../routes'

export const accountVerifyHandler = new Hono()
  .put(
    '/account-verify/send',
    putAccountVerifySendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account-verify/verify/:activation_token',
    putAccountVerifyVerifyActivationTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
