import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndEndSnoozeRouter = t.router({
  postDndEndSnooze: t.procedure
    .output(
      type({
        dnd_enabled: 'boolean',
        next_dnd_end_ts: 'number.integer',
        next_dnd_start_ts: 'number.integer',
        ok: DefsOkTrueSchema,
        snooze_enabled: 'boolean',
        '+': 'reject',
      }).describe('Schema for successful response from dnd.endSnooze method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
