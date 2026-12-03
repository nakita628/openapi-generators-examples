import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StoredValueStatusChangeRequestSchema,
  StoredValueStatusChangeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const changeStatusRouter = t.router({
  postChangeStatus: t.procedure
    .input(Schema.toStandardSchemaV1(StoredValueStatusChangeRequestSchema))
    .output(Schema.toStandardSchemaV1(StoredValueStatusChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
