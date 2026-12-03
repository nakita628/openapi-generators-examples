import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const updatePresetRouter = t.router({
  postUpdatePreset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PresetSchema.annotate({
          description: '更新するプリセット。プリセットIDが更新対象と一致している必要があります。',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
