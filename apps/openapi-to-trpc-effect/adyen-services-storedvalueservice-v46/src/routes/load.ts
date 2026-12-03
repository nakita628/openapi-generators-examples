import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StoredValueLoadRequestSchema, StoredValueLoadResponseSchema } from '../components'

const t = initTRPC.create()

export const loadRouter = t.router({
  postLoad: t.procedure
    .input(Schema.toStandardSchemaV1(StoredValueLoadRequestSchema))
    .output(Schema.toStandardSchemaV1(StoredValueLoadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
