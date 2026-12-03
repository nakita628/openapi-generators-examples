import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UpdateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const updateProjectIdRouter = t.router({
  postUpdateProjectId: t.procedure
    .input(
      type({
        projectId: type('string').describe(' Unique project identifier. '),
        'contents?': type('string').describe(' Binary file data. '),
      }),
    )
    .output(UpdateProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
