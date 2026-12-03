import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const addPresetRouter = t.router({
  postAddPreset: t.procedure
    .input(
      PresetSchema.describe(
        '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
      ),
    )
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
