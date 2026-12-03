import { initTRPC, TRPCError } from '@trpc/server'
import { ShuttleSubjectMappingImportCreateRequestSchema } from '../components'

const t = initTRPC.create()

export const shuttleSubjectMappingImportsRouter = t.router({
  postShuttleSubjectMappingImports: t.procedure
    .input(ShuttleSubjectMappingImportCreateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
