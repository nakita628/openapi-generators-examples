import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FullItemSchema, PatchSchema } from '../components'

export const vaultsHandler = new Hono()
  .get(
    '/vaults',
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['name eq "Some Vault Name"'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid',
    sValidator('param', z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items',
    sValidator('param', z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) })),
    sValidator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['title eq "Some Item Name"'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vaults/:vaultUuid/items',
    sValidator('param', z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) })),
    sValidator('json', FullItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      z.object({
        vaultUuid: z.string().regex(/^[\da-z]{26}$/),
        itemUuid: z.string().regex(/^[\da-z]{26}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      z.object({
        vaultUuid: z.string().regex(/^[\da-z]{26}$/),
        itemUuid: z.string().regex(/^[\da-z]{26}$/),
      }),
    ),
    sValidator('json', FullItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      z.object({
        vaultUuid: z.string().regex(/^[\da-z]{26}$/),
        itemUuid: z.string().regex(/^[\da-z]{26}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vaults/:vaultUuid/items/:itemUuid',
    sValidator(
      'param',
      z.object({
        vaultUuid: z.string().regex(/^[\da-z]{26}$/),
        itemUuid: z.string().regex(/^[\da-z]{26}$/),
      }),
    ),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files',
    sValidator('param', z.object({ vaultUuid: z.uuid(), itemUuid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        inline_files: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid',
    sValidator('param', z.object({ vaultUuid: z.uuid(), itemUuid: z.uuid(), fileUuid: z.uuid() })),
    sValidator(
      'query',
      z.object({
        inline_files: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid/content',
    sValidator(
      'param',
      z.object({ vaultUuid: z.uuid(), itemUuid: z.uuid(), fileUuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
