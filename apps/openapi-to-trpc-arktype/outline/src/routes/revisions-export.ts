import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const revisionsExportRouter = t.router({
  postRevisionsExport: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the revision.') }))
    .output(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
