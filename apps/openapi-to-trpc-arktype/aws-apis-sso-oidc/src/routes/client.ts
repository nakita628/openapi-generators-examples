import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RegisterClientResponseSchema, ScopeSchema } from '../components'

const t = initTRPC.create()

export const clientRouter = t.router({
  postClientRegister: t.procedure
    .input(
      type({
        clientName: type('string').describe('The friendly name of the client.'),
        clientType: type('string').describe(
          'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
        ),
        'scopes?': type(ScopeSchema)
          .array()
          .describe(
            'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
          ),
      }),
    )
    .output(RegisterClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
