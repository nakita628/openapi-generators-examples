import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const indexPhpHandler = new Hono().post(
  '/index.php/apps/federatedfilesharing/createFederatedShare',
  tbValidator(
    'json',
    Type.Object({
      shareWith: Type.String({ description: 'Username to share with' }),
      token: Type.String({ description: 'Token of the share' }),
      password: Type.Optional(Type.String({ description: 'Password of the share', default: '' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
