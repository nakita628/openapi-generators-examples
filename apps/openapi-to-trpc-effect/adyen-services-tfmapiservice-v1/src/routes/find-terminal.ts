import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FindTerminalRequestSchema, FindTerminalResponseSchema } from '../components'

const t = initTRPC.create()

export const findTerminalRouter = t.router({
  postFindTerminal: t.procedure
    .input(Schema.toStandardSchemaV1(FindTerminalRequestSchema))
    .output(Schema.toStandardSchemaV1(FindTerminalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
