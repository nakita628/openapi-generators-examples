import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const oauthAccessRouter = t.router({
  getOauthAccess: t.procedure
    .input(
      type({
        'client_id?': 'string',
        'client_secret?': 'string',
        'code?': 'string',
        'redirect_uri?': 'string',
        'single_channel?': 'boolean',
      }),
    )
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
