import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountResponseSchema, GetAllAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      type({
        'provider?': "'messenger' | 'viber_service_msg' | 'whatsapp'",
        'page_number?': 'number.integer',
        'page_size?': 'number.integer',
      }),
    )
    .output(
      type({
        '_embedded?': type(GetAllAccountResponseSchema).array(),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'last?': type({ 'href?': 'string' }),
          'next?': type({ 'href?': 'string' }),
          'prev?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'page_number?': 'number.integer',
        'page_size?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProviderExternalIdApplications: t.procedure
    .input(
      type({
        provider: "'messenger' | 'viber_service_msg' | 'whatsapp'",
        external_id: 'string',
        application: type('string').describe(
          'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
        ),
      }),
    )
    .output(AccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProviderExternalIdApplicationsApplicationId: t.procedure
    .input(
      type({
        provider: "'messenger' | 'viber_service_msg' | 'whatsapp'",
        external_id: 'string',
        application_id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
