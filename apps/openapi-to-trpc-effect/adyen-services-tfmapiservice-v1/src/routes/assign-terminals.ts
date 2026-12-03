import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssignTerminalsRequestSchema, AssignTerminalsResponseSchema } from '../components'

const t = initTRPC.create()

export const assignTerminalsRouter = t.router({
  postAssignTerminals: t.procedure
    .input(Schema.toStandardSchemaV1(AssignTerminalsRequestSchema))
    .output(Schema.toStandardSchemaV1(AssignTerminalsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
