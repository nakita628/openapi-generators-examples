import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeProjectResultSchema } from '../components'

const t = initTRPC.create()

export const projectProjectIdRouter = t.router({
  getProjectProjectId: t.procedure
    .input(
      type({
        projectId: type('string').describe(' Unique project identifier. '),
        'syncFromResources?': 'boolean',
      }),
    )
    .output(DescribeProjectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
