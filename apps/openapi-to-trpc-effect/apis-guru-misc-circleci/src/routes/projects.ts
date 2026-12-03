import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProjectsSchema } from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure.output(Schema.toStandardSchemaV1(ProjectsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
