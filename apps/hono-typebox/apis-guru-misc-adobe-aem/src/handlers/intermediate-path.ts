import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const intermediatePathHandler = new Hono()
  .post(
    '/:intermediatePath/:authorizableId.ks.html',
    tbValidator(
      'param',
      Type.Object({ intermediatePath: Type.String(), authorizableId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ':operation': Type.Optional(Type.String()),
        currentPassword: Type.Optional(Type.String()),
        newPassword: Type.Optional(Type.String()),
        rePassword: Type.Optional(Type.String()),
        keyPassword: Type.Optional(Type.String()),
        keyStorePass: Type.Optional(Type.String()),
        alias: Type.Optional(Type.String()),
        newAlias: Type.Optional(Type.String()),
        removeAlias: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        'cert-chain': Type.Optional(Type.String()),
        keyStore: Type.Optional(Type.String()),
        pk: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId.ks.json',
    tbValidator(
      'param',
      Type.Object({ intermediatePath: Type.String(), authorizableId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId/keystore/store.p12',
    tbValidator(
      'param',
      Type.Object({ intermediatePath: Type.String(), authorizableId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
