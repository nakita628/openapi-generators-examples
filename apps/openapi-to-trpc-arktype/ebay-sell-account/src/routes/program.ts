import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProgramSchema, ProgramsSchema } from '../components'

const t = initTRPC.create()

export const programRouter = t.router({
  getProgramGetOptedInPrograms: t.procedure.output(ProgramsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProgramOptIn: t.procedure
    .input(ProgramSchema.describe('Program being opted-in to.'))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProgramOptOut: t.procedure
    .input(ProgramSchema.describe('Program being opted-out of.'))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
