import { t, type UnwrapSchema } from 'elysia'

export const FolderLocksModel = {
  get_folder_locksQuery: t.Object({ folder_id: t.String() }),
  post_folder_locksBody: t.Object({
    folder: t.Object(
      {
        id: t.String({ example: '1234567890', description: 'The ID of the folder.' }),
        type: t.String({
          example: 'folder',
          description:
            'The content type the lock is being applied to. Only `folder`\nis supported.',
        }),
      },
      { description: 'The folder to apply the lock to.' },
    ),
    locked_operations: t.Optional(
      t.Object(
        {
          delete: t.Boolean({
            example: true,
            description: 'Whether deleting the folder should be locked.',
          }),
          move: t.Boolean({
            example: true,
            description: 'Whether moving the folder should be locked.',
          }),
        },
        {
          description:
            'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
        },
      ),
    ),
  }),
  delete_folder_locks_idParams: t.Object({ folder_lock_id: t.String() }),
} as const

export type FolderLocksModel = {
  [k in keyof typeof FolderLocksModel]: UnwrapSchema<(typeof FolderLocksModel)[k]>
}
