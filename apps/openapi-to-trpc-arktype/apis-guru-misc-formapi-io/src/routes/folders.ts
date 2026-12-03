import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(type({ 'parent_folder_id?': 'string' }))
    .output(
      type(
        type({
          'id?': 'string',
          'name?': 'string',
          'parent_folder_id?': 'string | null',
          'path?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(type({ folder: type({ name: 'string', 'parent_folder_id?': 'string' }) }))
    .output(
      type({
        'id?': 'string',
        'name?': 'string',
        'parent_folder_id?': 'string | null',
        'path?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderId: t.procedure
    .input(type({ folder_id: 'string' }))
    .output(
      type({
        'id?': 'string',
        'name?': 'string',
        'parent_folder_id?': 'string | null',
        'path?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdMove: t.procedure
    .input(type({ folder_id: 'string', 'parent_folder_id?': 'string' }))
    .output(
      type({
        'id?': 'string',
        'name?': 'string',
        'parent_folder_id?': 'string | null',
        'path?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFoldersFolderIdRename: t.procedure
    .input(type({ folder_id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
