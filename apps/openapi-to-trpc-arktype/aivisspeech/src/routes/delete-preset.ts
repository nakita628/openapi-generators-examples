import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const deletePresetRouter = t.router({
  postDeletePreset: t.procedure
    .input(type({ id: type('number.integer').describe('削除するプリセットのプリセットID') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
