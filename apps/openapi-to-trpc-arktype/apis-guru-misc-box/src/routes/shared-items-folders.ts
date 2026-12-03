import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FolderSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsFoldersRouter = t.router({
  getSharedItemsFolders: t.procedure
    .input(type({ 'fields?': 'string[]' }))
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
