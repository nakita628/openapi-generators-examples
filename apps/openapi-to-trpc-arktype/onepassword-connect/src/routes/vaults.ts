import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileSchema, FullItemSchema, ItemSchema, PatchSchema, VaultSchema } from '../components'

const t = initTRPC.create()

export const vaultsRouter = t.router({
  getVaults: t.procedure
    .input(type({ 'filter?': 'string' }))
    .output(type(VaultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuid: t.procedure
    .input(type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) }))
    .output(VaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItems: t.procedure
    .input(type({ vaultUuid: type('string').and(/^[\da-z]{26}$/), 'filter?': 'string' }))
    .output(type(ItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultsVaultUuidItems: t.procedure
    .input(type({ vaultUuid: type('string').and(/^[\da-z]{26}$/), body: FullItemSchema }))
    .output(FullItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      type({
        vaultUuid: type('string').and(/^[\da-z]{26}$/),
        itemUuid: type('string').and(/^[\da-z]{26}$/),
      }),
    )
    .output(FullItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      type({
        vaultUuid: type('string').and(/^[\da-z]{26}$/),
        itemUuid: type('string').and(/^[\da-z]{26}$/),
        body: FullItemSchema,
      }),
    )
    .output(FullItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      type({
        vaultUuid: type('string').and(/^[\da-z]{26}$/),
        itemUuid: type('string').and(/^[\da-z]{26}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      type({
        vaultUuid: type('string').and(/^[\da-z]{26}$/),
        itemUuid: type('string').and(/^[\da-z]{26}$/),
        body: PatchSchema,
      }),
    )
    .output(FullItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFiles: t.procedure
    .input(type({ vaultUuid: 'string.uuid', itemUuid: 'string.uuid', 'inline_files?': 'boolean' }))
    .output(type(FileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFilesFileUuid: t.procedure
    .input(
      type({
        vaultUuid: 'string.uuid',
        itemUuid: 'string.uuid',
        fileUuid: 'string.uuid',
        'inline_files?': 'boolean',
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFilesFileUuidContent: t.procedure
    .input(type({ vaultUuid: 'string.uuid', itemUuid: 'string.uuid', fileUuid: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
