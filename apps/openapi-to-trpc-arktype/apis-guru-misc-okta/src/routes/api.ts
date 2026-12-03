import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Users: t.procedure.input(type({ 'q?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Users: t.procedure
    .input(
      type({
        'activate?': 'string',
        'groupIds?': 'string[]',
        'profile?': type({
          'email?': 'string',
          'firstName?': 'string',
          'lastName?': 'string',
          'login?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersUserId: t.procedure.input(type({ userId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'credentials?': type({
          'recovery_question?': type({ 'answer?': 'string', 'question?': 'string' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdAppLinks: t.procedure.input(type({ userId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersUserIdCredentialsChangePassword: t.procedure
    .input(
      type({
        userId: 'string',
        'newPassword?': type({ 'value?': 'string' }),
        'oldPassword?': type({ 'value?': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdCredentialsChangeRecoveryQuestion: t.procedure
    .input(
      type({
        userId: 'string',
        'password?': type({ 'value?': 'string' }),
        'recovery_question?': type({ 'answer?': 'string', 'question?': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdCredentialsForgotPassword: t.procedure
    .input(type({ userId: 'string', 'sendEmail?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdGroups: t.procedure.input(type({ userId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersUserIdLifecycleActivate: t.procedure
    .input(type({ userId: 'string', 'sendEmail?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleDeactivate: t.procedure
    .input(type({ userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleExpirePassword: t.procedure
    .input(type({ userId: 'string', 'tempPassword?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleResetFactors: t.procedure
    .input(type({ userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleResetPassword: t.procedure
    .input(type({ userId: 'string', 'sendEmail?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleSuspend: t.procedure
    .input(type({ userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleUnlock: t.procedure
    .input(type({ userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleUnsuspend: t.procedure
    .input(type({ userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdSessions: t.procedure.input(type({ userId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
