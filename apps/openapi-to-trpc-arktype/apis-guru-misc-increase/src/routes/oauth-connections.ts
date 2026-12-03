import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OauthConnectionListSchema, OauthConnectionSchema } from '../components'

const t = initTRPC.create()

export const oauthConnectionsRouter = t.router({
  getOauthConnections: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      }),
    )
    .output(OauthConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthConnectionsOauthConnectionId: t.procedure
    .input(
      type({
        oauth_connection_id: type('string').describe('The identifier of the OAuth Connection.'),
      }),
    )
    .output(OauthConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
