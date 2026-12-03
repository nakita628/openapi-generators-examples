import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeregisterAccountResponseSchema,
  DeregisterOrganizationAdminAccountResponseSchema,
  GetAccountStatusResponseSchema,
  GetOrganizationAdminAccountResponseSchema,
  RegisterAccountResponseSchema,
  RegisterOrganizationAdminAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  postAccountDeregisterAccount: t.procedure.output(DeregisterAccountResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountDeregisterOrganizationAdminAccount: t.procedure
    .input(
      type({
        'adminAccountId?': type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe(' The identifier for the administrator account. '),
      }),
    )
    .output(DeregisterOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountStatus: t.procedure.output(GetAccountStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountOrganizationAdminAccount: t.procedure
    .output(GetOrganizationAdminAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterAccount: t.procedure
    .input(
      type({
        'kmsKey?': type('string')
          .and(/^arn:.*:kms:.*|DEFAULT/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(' The KMS key details. '),
        'delegatedAdminAccount?': type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe(' The delegated administrator account for Audit Manager. '),
      }),
    )
    .output(RegisterAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterOrganizationAdminAccount: t.procedure
    .input(
      type({
        adminAccountId: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe(' The identifier for the delegated administrator account. '),
      }),
    )
    .output(RegisterOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
