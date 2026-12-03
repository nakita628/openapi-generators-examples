import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetLogsSchema, UpdateStderrLogsSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  postLogsStderr: t.procedure.input(UpdateStderrLogsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLogsStream: t.procedure
    .input(GetLogsSchema)
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogsStream: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
