import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndInfoRouter = t.router({
  getDndInfo: t.procedure
    .input(type({ 'token?': 'string', 'user?': 'string' }))
    .output(
      type({
        dnd_enabled: 'boolean',
        next_dnd_end_ts: 'number.integer',
        next_dnd_start_ts: 'number.integer',
        ok: DefsOkTrueSchema,
        'snooze_enabled?': 'boolean',
        'snooze_endtime?': 'number.integer',
        'snooze_remaining?': 'number.integer',
        '+': 'reject',
      }).describe('Schema for successful response from dnd.info method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
