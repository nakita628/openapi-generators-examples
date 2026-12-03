import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const dialogOpenRouter = t.router({
  getDialogOpen: t.procedure
    .input(type({ dialog: 'string', trigger_id: 'string' }))
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response from dialog.open method',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
