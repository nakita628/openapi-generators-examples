import { t, type UnwrapSchema } from 'elysia'
import { FolderNodeSchema, WritableFolderSchema } from '../../components/schemas'

export const FolderModel = {
  folderListFoldersQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 500 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  folderListFoldersResponse200: t.Array(FolderNodeSchema),
  folderWritableFoldersResponse200: t.Array(WritableFolderSchema),
  folderDeleteQuery: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type FolderModel = { [k in keyof typeof FolderModel]: UnwrapSchema<(typeof FolderModel)[k]> }
