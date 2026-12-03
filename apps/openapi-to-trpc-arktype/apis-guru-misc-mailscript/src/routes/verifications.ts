import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddEmailVerificationRequestSchema,
  AddSmsVerificationRequestSchema,
  AddVerificationResponseSchema,
  GetAllVerificationsResponseSchema,
  VerifyEmailRequestSchema,
  VerifySmsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const verificationsRouter = t.router({
  getVerifications: t.procedure.output(GetAllVerificationsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVerifications: t.procedure
    .input(type(AddEmailVerificationRequestSchema).or(AddSmsVerificationRequestSchema))
    .output(AddVerificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsVerificationVerify: t.procedure
    .input(
      type({
        verification: 'string',
        body: type(VerifyEmailRequestSchema).or(VerifySmsRequestSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
