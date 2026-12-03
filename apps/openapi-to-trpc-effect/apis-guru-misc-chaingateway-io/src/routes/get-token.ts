import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTokenRequestSchema, GetTokenSchema } from '../components'

const t = initTRPC.create()

export const getTokenRouter = t.router({
  postGetToken: t.procedure
    .input(Schema.toStandardSchemaV1(GetTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
