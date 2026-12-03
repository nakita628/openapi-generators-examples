import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CheckPasswordStrengthNewUserRequestBodySchema,
  UserPasswordResetRequestBodySchema,
  UserPasswordResetRequestRequestBodySchema,
} from '../components'

export const userHandler = new Hono()
  .post(
    '/user/password_strength',
    tbValidator('json', CheckPasswordStrengthNewUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/password_reset/:verification_code',
    tbValidator('param', Type.Object({ verification_code: Type.String() })),
    tbValidator('json', UserPasswordResetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/password_reset_request',
    tbValidator('json', UserPasswordResetRequestRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/verify_email/:verification_code',
    tbValidator('param', Type.Object({ verification_code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/credit_code/:credit_code',
    tbValidator('param', Type.Object({ credit_code: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
