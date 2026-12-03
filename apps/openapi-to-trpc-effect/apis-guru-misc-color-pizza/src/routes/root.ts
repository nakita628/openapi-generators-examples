import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ColorSchema, PossibleListsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.optionalKey(PossibleListsSchema),
          values: Schema.optionalKey(Schema.String),
          noduplicates: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          colors: Schema.optionalKey(Schema.Array(ColorSchema)),
          paletteTitle: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
