import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(CheckPasswordStrengthNewUserRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CheckPasswordStrengthNewUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserPasswordResetVerificationCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verification_code: Schema.String,
          new_password: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'New password' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPasswordResetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserPasswordResetRequest: t.procedure
    .input(Schema.toStandardSchemaV1(UserPasswordResetRequestRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserPasswordResetRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserVerifyEmailVerificationCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ verification_code: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserVerifyEmailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserCreditCodeCreditCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ credit_code: Schema.String })))
    .output(Schema.toStandardSchemaV1(ValidateCreditCodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
