import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { EventLogCollectionSchema, EventLogSchema } from '../components'

const t = initTRPC.create()

export const eventLogsRouter = t.router({
  getEventLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventLogCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventLogsEventLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_log_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
