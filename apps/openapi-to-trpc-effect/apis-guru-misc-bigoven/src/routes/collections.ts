import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ test: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BigOvenModelAPI2CollectionInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
