import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExportProjectResultSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsProjectId: t.procedure
    .input(type({ projectId: type('string').describe(' Unique project identifier. ') }))
    .output(ExportProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
