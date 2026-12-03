import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAccountHolderStatusResponseSchema,
  UpdateAccountHolderStateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const updateAccountHolderStateRouter = t.router({
  postUpdateAccountHolderState: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAccountHolderStateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAccountHolderStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
