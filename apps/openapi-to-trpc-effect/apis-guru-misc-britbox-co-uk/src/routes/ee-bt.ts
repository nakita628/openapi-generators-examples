import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EeBtEligibilitySchema } from '../components'

const t = initTRPC.create()

export const eeBtRouter = t.router({
  getEeBtEligibility: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(EeBtEligibilitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
