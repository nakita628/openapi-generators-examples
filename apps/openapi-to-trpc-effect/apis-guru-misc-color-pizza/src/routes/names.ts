import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ColorSchema, PossibleListsSchema } from '../components'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, list: Schema.optionalKey(PossibleListsSchema) }),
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
