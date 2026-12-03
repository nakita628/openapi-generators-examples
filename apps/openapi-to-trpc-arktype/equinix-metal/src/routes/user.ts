import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthTokenListSchema,
  AuthTokenSchema,
  RecoveryCodeListSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure
    .input(type({ 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUser: t.procedure
    .input(
      type({
        'include?': 'string[]',
        'exclude?': 'string[]',
        'customdata?': type({}),
        'first_name?': 'string',
        'last_name?': 'string',
        'password?': 'string',
        'phone_number?': 'string',
        'timezone?': 'string',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserApiKeys: t.procedure
    .input(type({ 'search?': 'string', 'include?': 'string[]' }))
    .output(AuthTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserApiKeys: t.procedure
    .input(type({ 'include?': 'string[]', 'description?': 'string', 'read_only?': 'boolean' }))
    .output(AuthTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserApiKeysId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserOtpApp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserOtpApp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserOtpRecoveryCodes: t.procedure.output(RecoveryCodeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserOtpRecoveryCodes: t.procedure.output(RecoveryCodeListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserOtpSms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUserOtpSms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserOtpSmsReceive: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserOtpVerifyOtp: t.procedure.input(type({ otp: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
