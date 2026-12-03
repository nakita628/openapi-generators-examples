import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetupBeneficiaryRequestSchema, SetupBeneficiaryResponseSchema } from '../components'

const t = initTRPC.create()

export const setupBeneficiaryRouter = t.router({
  postSetupBeneficiary: t.procedure
    .input(Schema.toStandardSchemaV1(SetupBeneficiaryRequestSchema))
    .output(Schema.toStandardSchemaV1(SetupBeneficiaryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
