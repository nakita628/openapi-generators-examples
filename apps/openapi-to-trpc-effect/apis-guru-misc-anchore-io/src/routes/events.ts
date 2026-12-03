import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { EventResponseSchema, EventsListSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_servicename: Schema.optionalKey(Schema.String),
          source_hostid: Schema.optionalKey(Schema.String),
          event_type: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-_.*]+$/))),
          resource_type: Schema.optionalKey(Schema.String),
          resource_id: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
