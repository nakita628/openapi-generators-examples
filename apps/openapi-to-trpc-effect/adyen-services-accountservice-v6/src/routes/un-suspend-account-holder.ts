import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UnSuspendAccountHolderRequestSchema,
  UnSuspendAccountHolderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const unSuspendAccountHolderRouter = t.router({
  postUnSuspendAccountHolder: t.procedure
    .input(Schema.toStandardSchemaV1(UnSuspendAccountHolderRequestSchema))
    .output(Schema.toStandardSchemaV1(UnSuspendAccountHolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
