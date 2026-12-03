import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SuspendAccountHolderRequestSchema,
  SuspendAccountHolderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const suspendAccountHolderRouter = t.router({
  postSuspendAccountHolder: t.procedure
    .input(Schema.toStandardSchemaV1(SuspendAccountHolderRequestSchema))
    .output(Schema.toStandardSchemaV1(SuspendAccountHolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
