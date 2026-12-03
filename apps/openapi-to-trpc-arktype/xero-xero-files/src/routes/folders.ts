import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FolderSchema } from '../components'

const t = initTRPC.create()

export const FoldersRouter = t.router({
  getFolders: t.procedure
    .input(type({ 'sort?': "'Name' | 'Size' | 'CreatedDateUTC'" }))
    .output(type(FolderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolders: t.procedure
    .input(FolderSchema)
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoldersFolderId: t.procedure
    .input(type({ FolderId: 'string.uuid' }))
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFoldersFolderId: t.procedure
    .input(
      type({
        FolderId: 'string.uuid',
        'Name?': type('string').describe('The name of the folder'),
        'FileCount?': type('number.integer').describe('The number of files in the folder'),
        'Email?': type('string').describe(
          'The email address used to email files to the inbox. Only the inbox will have this element.',
        ),
        'IsInbox?': type('boolean').describe(
          'to indicate if the folder is the Inbox. The Inbox cannot be renamed or deleted.',
        ),
        'Id?': type('string.uuid').describe('Xero unique identifier for a folder  Files'),
        name: 'unknown',
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFoldersFolderId: t.procedure.input(type({ FolderId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
