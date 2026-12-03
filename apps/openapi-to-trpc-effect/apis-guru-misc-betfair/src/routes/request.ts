import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AllRequestTypesExampleSchema } from '../components'

const t = initTRPC.create()

export const requestRouter = t.router({
  postRequest: t.procedure
    .input(Schema.toStandardSchemaV1(AllRequestTypesExampleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
