import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CheckPasswordStrengthNewUserRequestBodySchema,
  CheckPasswordStrengthNewUserResponseSchema,
  UserPasswordResetRequestRequestBodySchema,
  UserPasswordResetRequestResponseSchema,
  UserPasswordResetResponseSchema,
  UserVerifyEmailResponseSchema,
  ValidateCreditCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUserPasswordStrength: t.procedure
    .input(CheckPasswordStrengthNewUserRequestBodySchema)
    .output(CheckPasswordStrengthNewUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure.input(type({ user_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserPasswordResetVerificationCode: t.procedure
    .input(
      type({
        verification_code: 'string',
        new_password: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('New password'),
      }),
    )
    .output(UserPasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserPasswordResetRequest: t.procedure
    .input(UserPasswordResetRequestRequestBodySchema)
    .output(UserPasswordResetRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserVerifyEmailVerificationCode: t.procedure
    .input(type({ verification_code: 'string' }))
    .output(UserVerifyEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCreditCodeCreditCode: t.procedure
    .input(type({ credit_code: 'string' }))
    .output(ValidateCreditCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
