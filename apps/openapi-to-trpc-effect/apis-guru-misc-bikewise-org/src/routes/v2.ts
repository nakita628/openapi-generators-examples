import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Incidents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          occurred_before: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          occurred_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          incident_type: Schema.optionalKey(
            Schema.Literals([
              'crash',
              'hazard',
              'theft',
              'unconfirmed',
              'infrastructure_issue',
              'chop_shop',
            ]),
          ),
          proximity: Schema.optionalKey(Schema.String),
          proximity_square: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2IncidentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Locations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          occurred_before: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          occurred_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          incident_type: Schema.optionalKey(
            Schema.Literals([
              'crash',
              'hazard',
              'theft',
              'unconfirmed',
              'infrastructure_issue',
              'chop_shop',
            ]),
          ),
          proximity: Schema.optionalKey(Schema.String),
          proximity_square: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          query: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          all: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsMarkers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          occurred_before: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          occurred_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          incident_type: Schema.optionalKey(
            Schema.Literals([
              'crash',
              'hazard',
              'theft',
              'unconfirmed',
              'infrastructure_issue',
              'chop_shop',
            ]),
          ),
          proximity: Schema.optionalKey(Schema.String),
          proximity_square: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          query: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          all: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
