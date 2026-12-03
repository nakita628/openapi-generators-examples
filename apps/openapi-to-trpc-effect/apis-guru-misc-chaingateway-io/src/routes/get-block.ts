import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBlockRequestSchema, GetBlockSchema } from '../components'

const t = initTRPC.create()

export const getBlockRouter = t.router({
  postGetBlock: t.procedure
    .input(Schema.toStandardSchemaV1(GetBlockRequestSchema))
    .output(Schema.toStandardSchemaV1(GetBlockSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
