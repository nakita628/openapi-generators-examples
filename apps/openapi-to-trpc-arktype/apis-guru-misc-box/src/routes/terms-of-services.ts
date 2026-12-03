import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TaskSchema, TermsOfServiceSchema, TermsOfServicesSchema } from '../components'

const t = initTRPC.create()

export const termsOfServicesRouter = t.router({
  getTermsOfServices: t.procedure
    .input(type({ 'tos_type?': "'external' | 'managed'" }))
    .output(TermsOfServicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTermsOfServices: t.procedure
    .input(
      type({
        status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
        text: type('string').describe(
          'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
        ),
        'tos_type?': type("'external' | 'managed'").describe(
          'The type of user to set the terms of\nservice for.',
        ),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTermsOfServicesTermsOfServiceId: t.procedure
    .input(type({ terms_of_service_id: 'string' }))
    .output(TermsOfServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTermsOfServicesTermsOfServiceId: t.procedure
    .input(
      type({
        terms_of_service_id: 'string',
        status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
        text: type('string').describe(
          'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
        ),
      }),
    )
    .output(TermsOfServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
