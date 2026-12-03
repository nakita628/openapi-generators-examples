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
        tos: type({
          type: type("'terms_of_service'").describe('The type of object.'),
          id: type('string').describe('The ID of terms of service.'),
        }).describe('The terms of service to set the status for.'),
        user: type({
          type: type("'user'").describe('The type of object.'),
          id: type('string').describe('The ID of user.'),
        }).describe('The user to set the status for.'),
        is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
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
