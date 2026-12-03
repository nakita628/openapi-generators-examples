import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const updatePresetRouter = t.router({
  postUpdatePreset: t.procedure
    .input(
      PresetSchema.describe(
        '更新するプリセット。プリセットIDが更新対象と一致している必要があります。',
      ),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
