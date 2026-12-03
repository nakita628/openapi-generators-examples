import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { FullItemSchema, PatchSchema } from '../components'

export const vaultsHandler = new Hono()
  .get(
    '/vaults',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['name eq "Some Vault Name"'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid',
    tbValidator('param', Type.Object({ vaultUuid: Type.String({ pattern: '^[\\da-z]{26}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items',
    tbValidator('param', Type.Object({ vaultUuid: Type.String({ pattern: '^[\\da-z]{26}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['title eq "Some Item Name"'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vaults/:vaultUuid/items',
    tbValidator('param', Type.Object({ vaultUuid: Type.String({ pattern: '^[\\da-z]{26}$' }) })),
    tbValidator('json', FullItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid',
    tbValidator(
      'param',
      Type.Object({
        vaultUuid: Type.String({ pattern: '^[\\da-z]{26}$' }),
        itemUuid: Type.String({ pattern: '^[\\da-z]{26}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vaults/:vaultUuid/items/:itemUuid',
    tbValidator(
      'param',
      Type.Object({
        vaultUuid: Type.String({ pattern: '^[\\da-z]{26}$' }),
        itemUuid: Type.String({ pattern: '^[\\da-z]{26}$' }),
      }),
    ),
    tbValidator('json', FullItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vaults/:vaultUuid/items/:itemUuid',
    tbValidator(
      'param',
      Type.Object({
        vaultUuid: Type.String({ pattern: '^[\\da-z]{26}$' }),
        itemUuid: Type.String({ pattern: '^[\\da-z]{26}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vaults/:vaultUuid/items/:itemUuid',
    tbValidator(
      'param',
      Type.Object({
        vaultUuid: Type.String({ pattern: '^[\\da-z]{26}$' }),
        itemUuid: Type.String({ pattern: '^[\\da-z]{26}$' }),
      }),
    ),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files',
    tbValidator(
      'param',
      Type.Object({
        vaultUuid: Type.String({ format: 'uuid' }),
        itemUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        inline_files: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid',
    tbValidator(
      'param',
      Type.Object({
        vaultUuid: Type.String({ format: 'uuid' }),
        itemUuid: Type.String({ format: 'uuid' }),
        fileUuid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        inline_files: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid/content',
    tbValidator(
      'param',
      Type.Object({
        vaultUuid: Type.String({ format: 'uuid' }),
        itemUuid: Type.String({ format: 'uuid' }),
        fileUuid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
