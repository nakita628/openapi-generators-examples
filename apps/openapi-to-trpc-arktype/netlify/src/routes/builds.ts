import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BuildSchema } from '../components'

const t = initTRPC.create()

export const buildsRouter = t.router({
  getBuildsBuildId: t.procedure
    .input(type({ build_id: 'string' }))
    .output(BuildSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildsBuildIdLog: t.procedure.input(type({ build_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBuildsBuildIdStart: t.procedure
    .input(
      type({
        build_id: 'string',
        'buildbot_version?': 'string',
        'build_version?': 'string',
        'task_id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
