import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiCoreDtoClickStreamHitListPageSchema } from '../components'

const t = initTRPC.create()

export const hitsRouter = t.router({
  getHits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeframe: Schema.Literals([
            'yesterday',
            'last7',
            'last30',
            'lastmonth',
            'currentmonth',
            'previousmonth',
            'last90',
            'last120',
            'last180',
            'custom',
          ]),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.String),
          fromDay: Schema.optionalKey(Schema.String),
          toDay: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(
            Schema.Literals(['spiders', 'uniques', 'nonuniques', 'conversions']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCoreDtoClickStreamHitListPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
