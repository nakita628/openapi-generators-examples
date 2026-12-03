import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTerminalDetailsRequestSchema, GetTerminalDetailsResponseSchema } from '../components'

const t = initTRPC.create()

export const getTerminalDetailsRouter = t.router({
  postGetTerminalDetails: t.procedure
    .input(Schema.toStandardSchemaV1(GetTerminalDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTerminalDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
