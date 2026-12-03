import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CheckPasswordStrengthNewUserRequestBodySchema,
  UserPasswordResetRequestBodySchema,
  UserPasswordResetRequestRequestBodySchema,
} from '../components'

export const userHandler = new Hono()
  .post(
    '/user/password_strength',
    sValidator('json', CheckPasswordStrengthNewUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/:user_id', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/password_reset/:verification_code',
    sValidator('param', z.object({ verification_code: z.string() })),
    sValidator('json', UserPasswordResetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/password_reset_request',
    sValidator('json', UserPasswordResetRequestRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/verify_email/:verification_code',
    sValidator('param', z.object({ verification_code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/credit_code/:credit_code',
    sValidator('param', z.object({ credit_code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
