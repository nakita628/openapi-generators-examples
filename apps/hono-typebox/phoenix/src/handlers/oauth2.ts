import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/:idp_name/login',
    tbValidator(
      'param',
      Type.Object({ idp_name: Type.String({ pattern: '[a-z0-9_]+', minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ returnUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/:idp_name/login',
    tbValidator(
      'param',
      Type.Object({ idp_name: Type.String({ pattern: '[a-z0-9_]+', minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ returnUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/:idp_name/tokens',
    tbValidator(
      'param',
      Type.Object({ idp_name: Type.String({ pattern: '[a-z0-9_]+', minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        state: Type.String(),
        code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        error_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    tbValidator(
      'cookie',
      Type.Object({
        'phoenix-oauth2-state': Type.String(),
        'phoenix-oauth2-login-context': Type.Optional(Type.Union([Type.String(), Type.Null()])),
        'phoenix-oauth2-nonce': Type.String(),
        'phoenix-oauth2-code-verifier': Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
