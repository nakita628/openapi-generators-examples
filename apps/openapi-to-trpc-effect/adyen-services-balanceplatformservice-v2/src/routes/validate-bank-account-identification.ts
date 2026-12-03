import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BankAccountIdentificationValidationRequestSchema } from '../components'

const t = initTRPC.create()

export const validateBankAccountIdentificationRouter = t.router({
  postValidateBankAccountIdentification: t.procedure
    .input(Schema.toStandardSchemaV1(BankAccountIdentificationValidationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
