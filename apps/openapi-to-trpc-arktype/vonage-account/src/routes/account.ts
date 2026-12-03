import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountBalanceSchema,
  AccountSettingsSchema,
  RegisterEmailResponseSchema,
  SuccessSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountGetBalance: t.procedure
    .input(type({ api_key: 'string', api_secret: 'string' }))
    .output(AccountBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterSender: t.procedure
    .input(
      type({
        api_key: 'string',
        api_secret: 'string',
        'application_ids?': type({}).describe(
          "An optional array of additional ApplicationID's that the value is to be assigned to.",
        ),
        'name?': type('string').describe('An optional name to be attached to this binding'),
        provider: type("'email'").describe(
          'The delivery method by which the value would be assigned. Always `email`',
        ),
        value: type('string.email').describe('The email adress to attach to the application(s)'),
      }),
    )
    .output(RegisterEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSettings: t.procedure
    .input(type({ api_key: 'string', api_secret: 'string' }))
    .output(AccountSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTopUp: t.procedure
    .input(type({ api_key: 'string', api_secret: 'string' }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
