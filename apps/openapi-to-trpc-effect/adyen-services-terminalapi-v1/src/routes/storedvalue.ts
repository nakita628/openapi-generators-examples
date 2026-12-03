import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StoredValueRequestSchema, StoredValueResponseSchema } from '../components'

const t = initTRPC.create()

export const storedvalueRouter = t.router({
  postStoredvalue: t.procedure
    .input(Schema.toStandardSchemaV1(StoredValueRequestSchema))
    .output(Schema.toStandardSchemaV1(StoredValueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
