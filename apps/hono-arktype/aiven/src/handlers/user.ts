import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .delete('/user/:user_id', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/password_reset/:verification_code',
    sValidator('param', type({ verification_code: 'string' })),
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
    sValidator('param', type({ verification_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/credit_code/:credit_code',
    sValidator('param', type({ credit_code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
