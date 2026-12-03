import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConnectionLogSchema, ConnectionSchema, ConnectionSourceSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type({
        connections: type(ConnectionSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsIdConnectionLogs: t.procedure
    .input(
      type({
        id_connection: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'period?': 'string',
        'id_user?': 'number.integer',
        'id_connector?': 'number.integer',
        'connector_uuid?': 'string',
        'error?': 'string',
        'id_source?': 'number.integer',
        'id_max?': 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(
      type({
        connectionlogs: type(ConnectionLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsIdConnectionSources: t.procedure
    .input(type({ id_connection: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        sources: type(ConnectionSourceSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      type({
        id_connection: 'number.integer',
        id_source: 'number.integer',
        'background?': 'boolean',
        'expand?': 'string',
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      type({
        id_connection: 'number.integer',
        id_source: 'number.integer',
        'background?': 'boolean',
        'expand?': 'string',
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      type({ id_connection: 'number.integer', id_source: 'number.integer', 'expand?': 'string' }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
