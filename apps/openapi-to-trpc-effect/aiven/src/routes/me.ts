import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CheckPasswordStrengthExistingUserRequestBodySchema,
  CheckPasswordStrengthExistingUserResponseSchema,
  TwoFactorAuthConfigureOTPRequestBodySchema,
  TwoFactorAuthConfigureOTPResponseSchema,
  TwoFactorAuthConfigureRequestBodySchema,
  TwoFactorAuthConfigureResponseSchema,
  UserAccountInvitesAcceptResponseSchema,
  UserAccountInvitesListResponseSchema,
  UserAccountInvitesRejectResponseSchema,
  UserAuthenticationMethodDeleteResponseSchema,
  UserAuthenticationMethodsListResponseSchema,
  UserExpireTokensResponseSchema,
  UserInfoResponseSchema,
  UserLogoutResponseSchema,
  UserPasswordChangeRequestBodySchema,
  UserPasswordChangeResponseSchema,
  UserUpdateRequestBodySchema,
  UserUpdateResponseSchema,
  ValidateReferralCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  postMePasswordStrength: t.procedure
    .input(Schema.toStandardSchemaV1(CheckPasswordStrengthExistingUserRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CheckPasswordStrengthExistingUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMe2fa: t.procedure
    .input(Schema.toStandardSchemaV1(TwoFactorAuthConfigureRequestBodySchema))
    .output(Schema.toStandardSchemaV1(TwoFactorAuthConfigureResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMe2faOtp: t.procedure
    .input(Schema.toStandardSchemaV1(TwoFactorAuthConfigureOTPRequestBodySchema))
    .output(Schema.toStandardSchemaV1(TwoFactorAuthConfigureOTPResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeAccountInvitesAccept: t.procedure
    .output(Schema.toStandardSchemaV1(UserAccountInvitesAcceptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAccountInvites: t.procedure
    .output(Schema.toStandardSchemaV1(UserAccountInvitesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeAccountInvitesReject: t.procedure
    .output(Schema.toStandardSchemaV1(UserAccountInvitesRejectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeAuthenticationMethodsUserAuthenticationMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_authentication_method_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(UserAuthenticationMethodDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAuthenticationMethods: t.procedure
    .output(Schema.toStandardSchemaV1(UserAuthenticationMethodsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeExpireTokens: t.procedure
    .output(Schema.toStandardSchemaV1(UserExpireTokensResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMe: t.procedure.output(Schema.toStandardSchemaV1(UserInfoResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMe: t.procedure
    .input(Schema.toStandardSchemaV1(UserUpdateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeLogout: t.procedure
    .output(Schema.toStandardSchemaV1(UserLogoutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMePassword: t.procedure
    .input(Schema.toStandardSchemaV1(UserPasswordChangeRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserPasswordChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeReferralValidationReferralCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ referral_code: Schema.String })))
    .output(Schema.toStandardSchemaV1(ValidateReferralCodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
