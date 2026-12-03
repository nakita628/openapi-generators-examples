import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IdSchema } from '../components'

const t = initTRPC.create()

export const utilsRouter = t.router({
  getUtilsConvertLegacyIdId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(IdSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
