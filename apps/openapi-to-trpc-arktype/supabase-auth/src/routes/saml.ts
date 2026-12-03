import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const samlRouter = t.router({
  getSamlMetadata: t.procedure.input(type({ 'download?': 'boolean' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSamlAcs: t.procedure
    .input(
      type({
        'RelayState?': type(
          type('string.url').describe(
            'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
          ),
        ).or(
          type('string.uuid').describe(
            'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
          ),
        ),
        'SAMLArt?': 'string',
        'SAMLResponse?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
