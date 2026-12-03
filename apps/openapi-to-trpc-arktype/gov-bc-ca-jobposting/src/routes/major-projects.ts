import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MajorProjectSchema } from '../components'

const t = initTRPC.create()

export const majorProjectsRouter = t.router({
  getMajorProjects: t.procedure.output(type(MajorProjectSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
