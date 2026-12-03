import { initTRPC, TRPCError } from '@trpc/server'
import { ValidateAccountNameRequestSchema, ValidateAccountNameResponseSchema } from '../components'

const t = initTRPC.create()

export const accountNameValidationRouter = t.router({
  postAccountNameValidation: t.procedure
    .input(ValidateAccountNameRequestSchema)
    .output(ValidateAccountNameResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
