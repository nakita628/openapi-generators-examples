import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const intermediatePathHandler = new Hono()
  .post(
    '/:intermediatePath/:authorizableId.ks.html',
    sValidator('param', v.object({ intermediatePath: v.string(), authorizableId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          ':operation': v.string(),
          currentPassword: v.string(),
          newPassword: v.string(),
          rePassword: v.string(),
          keyPassword: v.string(),
          keyStorePass: v.string(),
          alias: v.string(),
          newAlias: v.string(),
          removeAlias: v.string(),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(v.object({ 'cert-chain': v.file(), keyStore: v.file(), pk: v.file() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId.ks.json',
    sValidator('param', v.object({ intermediatePath: v.string(), authorizableId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId/keystore/store.p12',
    sValidator('param', v.object({ intermediatePath: v.string(), authorizableId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
