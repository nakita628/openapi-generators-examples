import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const intermediatePathHandler = new Hono()
  .post(
    '/:intermediatePath/:authorizableId.ks.html',
    sValidator('param', z.object({ intermediatePath: z.string(), authorizableId: z.string() })),
    sValidator(
      'query',
      z.object({
        ':operation': z.string().exactOptional(),
        currentPassword: z.string().exactOptional(),
        newPassword: z.string().exactOptional(),
        rePassword: z.string().exactOptional(),
        keyPassword: z.string().exactOptional(),
        keyStorePass: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        newAlias: z.string().exactOptional(),
        removeAlias: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        'cert-chain': z.file().exactOptional(),
        keyStore: z.file().exactOptional(),
        pk: z.file().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId.ks.json',
    sValidator('param', z.object({ intermediatePath: z.string(), authorizableId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId/keystore/store.p12',
    sValidator('param', z.object({ intermediatePath: z.string(), authorizableId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
