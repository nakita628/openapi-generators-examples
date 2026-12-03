import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectionLogSchema, ConnectionSchema, ConnectionSourceSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connections: Schema.Array(ConnectionSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsIdConnectionLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connection: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          min_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          max_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          period: Schema.optionalKey(Schema.String),
          id_user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          id_connector: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          connector_uuid: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
          id_source: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          id_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionlogs: Schema.Array(ConnectionLogSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsIdConnectionSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connection: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sources: Schema.Array(ConnectionSourceSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connection: Schema.Number.check(Schema.isInt()),
          id_source: Schema.Number.check(Schema.isInt()),
          background: Schema.optionalKey(Schema.Boolean),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connection: Schema.Number.check(Schema.isInt()),
          id_source: Schema.Number.check(Schema.isInt()),
          background: Schema.optionalKey(Schema.Boolean),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connection: Schema.Number.check(Schema.isInt()),
          id_source: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
