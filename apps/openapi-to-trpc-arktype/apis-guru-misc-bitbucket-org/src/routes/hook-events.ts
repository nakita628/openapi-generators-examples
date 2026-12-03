import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginatedHookEventsSchema, SubjectTypesSchema } from '../components'

const t = initTRPC.create()

export const hookEventsRouter = t.router({
  getHookEvents: t.procedure.output(SubjectTypesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHookEventsSubjectType: t.procedure
    .input(type({ subject_type: "'repository' | 'workspace'" }))
    .output(PaginatedHookEventsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
