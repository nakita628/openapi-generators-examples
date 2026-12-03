import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PlanSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
