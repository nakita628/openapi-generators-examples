import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CategoryRatedAreasSchema, MetaSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const locationRouter = t.router({
  getLocationAnalyticsCategoryRatedAreas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ latitude: Schema.Number, longitude: Schema.Number }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CategoryRatedAreasSchema)),
          meta: Schema.optionalKey(MetaSchema),
          warnings: Schema.optionalKey(Schema.Array(WarningSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
