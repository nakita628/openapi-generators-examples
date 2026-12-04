import { t, type UnwrapSchema } from 'elysia'
import { BaseVirtualFolderSchema } from '../../components/schemas'

export const FoldersModel = {
  get_foldersQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  get_foldersResponse200: t.Array(BaseVirtualFolderSchema),
  add_folderQuery: t.Object({
    confidential_data: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_folder_by_nameParams: t.Object({ name: t.String() }),
  get_folder_by_nameQuery: t.Object({
    confidential_data: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  update_folderParams: t.Object({ name: t.String() }),
  delete_folderParams: t.Object({ name: t.String() }),
} as const

export type FoldersModel = {
  [k in keyof typeof FoldersModel]: UnwrapSchema<(typeof FoldersModel)[k]>
}
