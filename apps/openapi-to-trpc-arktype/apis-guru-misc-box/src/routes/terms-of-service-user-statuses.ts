import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TermsOfServiceUserStatusSchema, TermsOfServiceUserStatusesSchema } from '../components'

const t = initTRPC.create()

export const termsOfServiceUserStatusesRouter = t.router({
  getTermsOfServiceUserStatuses: t.procedure
    .input(type({ tos_id: 'string', 'user_id?': 'string' }))
    .output(TermsOfServiceUserStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTermsOfServiceUserStatuses: t.procedure
    .input(
      type({
        is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
        tos: type({
          id: type('string').describe('The ID of terms of service'),
          type: type("'terms_of_service'").describe('The type of object.'),
        }).describe('The terms of service to set the status for.'),
        user: type({
          id: type('string').describe('The ID of user'),
          type: type("'user'").describe('The type of object.'),
        }).describe('The user to set the status for.'),
      }),
    )
    .output(TermsOfServiceUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTermsOfServiceUserStatusesTermsOfServiceUserStatusId: t.procedure
    .input(
      type({
        terms_of_service_user_status_id: 'string',
        is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
      }),
    )
    .output(TermsOfServiceUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
