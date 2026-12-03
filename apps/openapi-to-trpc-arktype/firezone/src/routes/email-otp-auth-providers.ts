import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmailOTPAuthProviderListResponseSchema,
  EmailOTPAuthProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const emailOtpAuthProvidersRouter = t.router({
  getEmailOtpAuthProviders: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
      }),
    )
    .output(EmailOTPAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailOtpAuthProvidersId: t.procedure
    .input(type({ id: 'string' }))
    .output(EmailOTPAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
