import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreatedResultSchema,
  FolderCreateBodySchema,
  FolderDeleteResultSchema,
  FolderNodeSchema,
  FolderUpdateBodySchema,
  FolderUpdateResultSchema,
  WritableFolderSchema,
} from '../components'

const t = initTRPC.create()

export const folderRouter = t.router({
  getFolderListFolders: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(FolderNodeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFolderWritableFolders: t.procedure.output(type(WritableFolderSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFolderCreate: t.procedure
    .input(FolderCreateBodySchema)
    .output(CreatedResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFolderUpdate: t.procedure
    .input(FolderUpdateBodySchema)
    .output(FolderUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFolderDelete: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(FolderDeleteResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
