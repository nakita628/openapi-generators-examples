import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FolderLockSchema, FolderLocksSchema } from '../components'

const t = initTRPC.create()

export const folderLocksRouter = t.router({
  getFolderLocks: t.procedure
    .input(type({ folder_id: 'string' }))
    .output(FolderLocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolderLocks: t.procedure
    .input(
      type({
        folder: type({
          id: type('string').describe('The ID of the folder.'),
          type: type('string').describe(
            'The content type the lock is being applied to. Only `folder`\nis supported.',
          ),
        }).describe('The folder to apply the lock to.'),
        'locked_operations?': type({
          delete: type('boolean').describe('Whether deleting the folder should be locked.'),
          move: type('boolean').describe('Whether moving the folder should be locked.'),
        }).describe(
          'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
        ),
      }),
    )
    .output(FolderLockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFolderLocksFolderLockId: t.procedure
    .input(type({ folder_lock_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
