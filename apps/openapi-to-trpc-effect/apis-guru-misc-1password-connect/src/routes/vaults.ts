import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileSchema, FullItemSchema, ItemSchema, PatchSchema, VaultSchema } from '../components'

const t = initTRPC.create()

export const vaultsRouter = t.router({
  getVaults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['name eq "Some Vault Name"'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VaultSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VaultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['title eq "Some Item Name"'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultsVaultUuidItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          body: FullItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FullItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FullItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          body: FullItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FullItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          body: PatchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FullItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isUUID()),
          itemUuid: Schema.String.check(Schema.isUUID()),
          inline_files: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFilesFileUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isUUID()),
          itemUuid: Schema.String.check(Schema.isUUID()),
          fileUuid: Schema.String.check(Schema.isUUID()),
          inline_files: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFilesFileUuidContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isUUID()),
          itemUuid: Schema.String.check(Schema.isUUID()),
          fileUuid: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
