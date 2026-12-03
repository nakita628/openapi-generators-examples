import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const addPresetRouter = t.router({
  postAddPreset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PresetSchema.annotate({
          description:
            '新しいプリセット。プリセットIDが既存のものと重複している場合は、新規のプリセットIDが採番されます。',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
