import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const rtmConnectRouter = t.router({
  getRtmConnect: t.procedure
    .input(
      type({ token: 'string', 'batch_presence_aware?': 'boolean', 'presence_sub?': 'boolean' }),
    )
    .output(
      type({
        ok: DefsOkTrueSchema,
        self: type({ id: DefsUserIdSchema, name: 'string', '+': 'reject' }),
        team: type({ domain: 'string', id: DefsTeamSchema, name: 'string', '+': 'reject' }),
        url: 'string.url',
        '+': 'reject',
      }).describe('Schema for successful response from rtm.connect method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
