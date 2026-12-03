import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedFolderObjectSchema, FolderSchema, PagesLinkSchema } from '../components'

const t = initTRPC.create()

export const foldersRouter = t.router({
  getFolders: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'parent_folder_id?': 'number.integer',
      }),
    )
    .output(
      type({
        'type?': "'list'",
        'data?': type(FolderSchema)
          .array()
          .describe(
            'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
          ),
        'total_count?': type('number.integer').describe('Total number of folders'),
        'pages?': PagesLinkSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(
      type({
        folder: type({
          name: type('string').describe('The name of the folder'),
          'description?': type('string').describe('The description of the folder'),
          'emoji?': type('string').describe('An emoji for the folder'),
          'parent_folder_id?': type('number.integer | null').describe(
            'The ID of the parent folder',
          ),
        }),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        folder: type({
          'name?': type('string').describe('The name of the folder'),
          'description?': type('string').describe('The description of the folder'),
          'emoji?': type('string').describe('An emoji for the folder'),
          'parent_folder_id?': type('number.integer | null').describe(
            'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
          ),
        }),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(DeletedFolderObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
