import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OAuthClientSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthClientsInfoRouter = t.router({
  postOauthClientsInfo: t.procedure
    .input(
      type({
        'id?': type('string.uuid').describe('Unique identifier for the OAuth client.'),
        'clientId?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
          ),
      }),
    )
    .output(type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
