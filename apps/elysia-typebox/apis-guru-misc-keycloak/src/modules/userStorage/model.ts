import { t, type UnwrapSchema } from 'elysia'

export const UserStorageModel = {
  getByRealmUserStorageByParentIdNameParams: t.Object({ realm: t.String(), parentId: t.String() }),
  getByRealmUserStorageByParentIdNameResponse2XX: t.Object({}),
  postByRealmUserStorageByParentIdRemoveImportedUsersParams: t.Object({
    realm: t.String(),
    parentId: t.String(),
  }),
  postByRealmUserStorageByParentIdSyncParams: t.Object({ realm: t.String(), parentId: t.String() }),
  postByRealmUserStorageByParentIdSyncQuery: t.Object({ action: t.Optional(t.String()) }),
  postByRealmUserStorageByParentIdUnlinkUsersParams: t.Object({
    realm: t.String(),
    parentId: t.String(),
  }),
  postByRealmUserStorageByParentIdMappersByIdSyncParams: t.Object({
    realm: t.String(),
    parentId: t.String(),
    id: t.String(),
  }),
  postByRealmUserStorageByParentIdMappersByIdSyncQuery: t.Object({
    direction: t.Optional(t.String()),
  }),
} as const

export type UserStorageModel = {
  [k in keyof typeof UserStorageModel]: UnwrapSchema<(typeof UserStorageModel)[k]>
}
