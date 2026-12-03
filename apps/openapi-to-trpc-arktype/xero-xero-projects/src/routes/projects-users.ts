import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProjectUsersSchema } from '../components'

const t = initTRPC.create()

export const ProjectsUsersRouter = t.router({
  getProjectsUsers: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'pageSize?': 'number.integer >= 1 & number.integer <= 500',
      }),
    )
    .output(ProjectUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
