import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const collectionsExportRouter = t.router({
  postCollectionsExport: t.procedure
    .input(type({ 'format?': "'outline-markdown' | 'json' | 'html' | 'okf'", id: 'string.uuid' }))
    .output(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
