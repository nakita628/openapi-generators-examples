import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AboutSchema } from '../components'

const t = initTRPC.create()

export const aboutRouter = t.router({
  getAbout: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ outputFormat: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(AboutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
