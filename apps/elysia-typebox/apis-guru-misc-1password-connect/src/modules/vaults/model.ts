import { t, type UnwrapSchema } from 'elysia'
import { FileSchema, ItemSchema, VaultSchema } from '../../components/schemas'

export const VaultsModel = {
  GetVaultsQuery: t.Object({
    filter: t.Optional(t.String({ example: 'name eq "Some Vault Name"' })),
  }),
  GetVaultsResponse200: t.Array(VaultSchema),
  GetVaultByIdParams: t.Object({ vaultUuid: t.String({ pattern: '^[\\da-z]{26}$' }) }),
  GetVaultItemsParams: t.Object({ vaultUuid: t.String({ pattern: '^[\\da-z]{26}$' }) }),
  GetVaultItemsQuery: t.Object({
    filter: t.Optional(t.String({ example: 'title eq "Some Item Name"' })),
  }),
  GetVaultItemsResponse200: t.Array(ItemSchema),
  CreateVaultItemParams: t.Object({ vaultUuid: t.String({ pattern: '^[\\da-z]{26}$' }) }),
  GetVaultItemByIdParams: t.Object({
    vaultUuid: t.String({ pattern: '^[\\da-z]{26}$' }),
    itemUuid: t.String({ pattern: '^[\\da-z]{26}$' }),
  }),
  UpdateVaultItemParams: t.Object({
    vaultUuid: t.String({ pattern: '^[\\da-z]{26}$' }),
    itemUuid: t.String({ pattern: '^[\\da-z]{26}$' }),
  }),
  DeleteVaultItemParams: t.Object({
    vaultUuid: t.String({ pattern: '^[\\da-z]{26}$' }),
    itemUuid: t.String({ pattern: '^[\\da-z]{26}$' }),
  }),
  PatchVaultItemParams: t.Object({
    vaultUuid: t.String({ pattern: '^[\\da-z]{26}$' }),
    itemUuid: t.String({ pattern: '^[\\da-z]{26}$' }),
  }),
  GetItemFilesParams: t.Object({
    vaultUuid: t.String({ format: 'uuid' }),
    itemUuid: t.String({ format: 'uuid' }),
  }),
  GetItemFilesQuery: t.Object({ inline_files: t.Optional(t.Boolean({ example: true })) }),
  GetItemFilesResponse200: t.Array(FileSchema),
  GetDetailsOfFileByIdParams: t.Object({
    vaultUuid: t.String({ format: 'uuid' }),
    itemUuid: t.String({ format: 'uuid' }),
    fileUuid: t.String({ format: 'uuid' }),
  }),
  GetDetailsOfFileByIdQuery: t.Object({ inline_files: t.Optional(t.Boolean({ example: true })) }),
  DownloadFileByIDParams: t.Object({
    vaultUuid: t.String({ format: 'uuid' }),
    itemUuid: t.String({ format: 'uuid' }),
    fileUuid: t.String(),
  }),
} as const

export type VaultsModel = { [k in keyof typeof VaultsModel]: UnwrapSchema<(typeof VaultsModel)[k]> }
