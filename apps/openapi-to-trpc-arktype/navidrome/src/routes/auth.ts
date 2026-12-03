import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CredentialsRequestSchema,
  GrantCreatedSchema,
  GrantListSchema,
  LogoutResponseSchema,
  PasswordChangeRequestSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  getAuthGrants: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 2000',
      }),
    )
    .output(GrantListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGrantsId: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogout: t.procedure.output(LogoutResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthLogin: t.procedure
    .input(CredentialsRequestSchema)
    .output(GrantCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthSetup: t.procedure
    .input(CredentialsRequestSchema)
    .output(GrantCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthPassword: t.procedure.input(PasswordChangeRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
