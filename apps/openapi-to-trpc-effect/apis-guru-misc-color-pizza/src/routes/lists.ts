import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDescriptionSchema } from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listDescriptions: Schema.optionalKey(
            Schema.Struct({
              basic: Schema.optionalKey(ListDescriptionSchema),
              bestOf: Schema.optionalKey(ListDescriptionSchema),
              chineseTraditional: Schema.optionalKey(ListDescriptionSchema),
              default: Schema.optionalKey(ListDescriptionSchema),
              french: Schema.optionalKey(ListDescriptionSchema),
              html: Schema.optionalKey(ListDescriptionSchema),
              japaneseTraditional: Schema.optionalKey(ListDescriptionSchema),
              leCorbusier: Schema.optionalKey(ListDescriptionSchema),
              nbsIscc: Schema.optionalKey(ListDescriptionSchema),
              ntc: Schema.optionalKey(ListDescriptionSchema),
              osxcrayons: Schema.optionalKey(ListDescriptionSchema),
              ral: Schema.optionalKey(ListDescriptionSchema),
              ridgway: Schema.optionalKey(ListDescriptionSchema),
              risograph: Schema.optionalKey(ListDescriptionSchema),
              sanzoWadaI: Schema.optionalKey(ListDescriptionSchema),
              thesaurus: Schema.optionalKey(ListDescriptionSchema),
              werner: Schema.optionalKey(ListDescriptionSchema),
              wikipedia: Schema.optionalKey(ListDescriptionSchema),
              windows: Schema.optionalKey(ListDescriptionSchema),
              x11: Schema.optionalKey(ListDescriptionSchema),
              xkcd: Schema.optionalKey(ListDescriptionSchema),
            }),
          ),
          localAvailableColorNameLists: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
