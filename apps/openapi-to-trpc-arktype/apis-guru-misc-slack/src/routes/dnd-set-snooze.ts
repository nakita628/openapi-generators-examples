import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dndSetSnoozeRouter = t.router({
  postDndSetSnooze: t.procedure
    .output(
      type({
        ok: DefsOkTrueSchema,
        snooze_enabled: 'boolean',
        snooze_endtime: 'number.integer',
        snooze_remaining: 'number.integer',
        '+': 'reject',
      }).describe('Schema for successful response from dnd.setSnooze method'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
