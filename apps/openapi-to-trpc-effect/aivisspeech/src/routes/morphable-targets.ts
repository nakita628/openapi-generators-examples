import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MorphableTargetInfoSchema } from '../components'

const t = initTRPC.create()

export const morphableTargetsRouter = t.router({
  postMorphableTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          core_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            }),
          ),
          body: Schema.Array(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Record(Schema.String, MorphableTargetInfoSchema)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
