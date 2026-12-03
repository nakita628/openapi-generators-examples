import { t, type UnwrapSchema } from 'elysia'

export const FoldersModel = {
  listFoldersQuery: t.Object({ parent_folder_id: t.Optional(t.String()) }),
  listFoldersResponse200: t.Array(
    t.Object(
      {
        id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        parent_folder_id: t.Optional(t.Union([t.String(), t.Null()])),
        path: t.Optional(t.String()),
      },
      { title: 'folder' },
    ),
    { title: 'folders' },
  ),
  createFolderBody: t.Object(
    { folder: t.Object({ name: t.String(), parent_folder_id: t.Optional(t.String()) }) },
    { example: { folder: { name: 'Folder 3' } }, title: 'create_folder_data' },
  ),
  createFolderResponse200: t.Object(
    {
      id: t.Optional(t.String()),
      name: t.Optional(t.String()),
      parent_folder_id: t.Optional(t.Union([t.String(), t.Null()])),
      path: t.Optional(t.String()),
    },
    { title: 'folder' },
  ),
  createFolderResponse422: t.Object(
    {
      id: t.Optional(t.String()),
      name: t.Optional(t.String()),
      parent_folder_id: t.Optional(t.Union([t.String(), t.Null()])),
      path: t.Optional(t.String()),
    },
    { title: 'folder' },
  ),
  deleteFolderParams: t.Object({ folder_id: t.String() }),
  deleteFolderResponse200: t.Object(
    {
      id: t.Optional(t.String()),
      name: t.Optional(t.String()),
      parent_folder_id: t.Optional(t.Union([t.String(), t.Null()])),
      path: t.Optional(t.String()),
    },
    { title: 'folder' },
  ),
  moveFolderToFolderParams: t.Object({ folder_id: t.String() }),
  moveFolderToFolderBody: t.Object(
    { parent_folder_id: t.Optional(t.String()) },
    { example: { parent_folder_id: 'fld_000000000000000002' }, title: 'move_folder_data' },
  ),
  moveFolderToFolderResponse200: t.Object(
    {
      id: t.Optional(t.String()),
      name: t.Optional(t.String()),
      parent_folder_id: t.Optional(t.Union([t.String(), t.Null()])),
      path: t.Optional(t.String()),
    },
    { title: 'folder' },
  ),
  renameFolderParams: t.Object({ folder_id: t.String() }),
  renameFolderBody: t.Object(
    { name: t.String() },
    { example: { name: 'Folder 3' }, title: 'rename_folder_data' },
  ),
} as const

export type FoldersModel = {
  [k in keyof typeof FoldersModel]: UnwrapSchema<(typeof FoldersModel)[k]>
}
