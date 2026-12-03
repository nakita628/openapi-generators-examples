import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConnectionSchema,
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
} from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type({
        providers: type(ConnectorSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorConnections: t.procedure
    .input(
      type({ id_connector: 'number.integer', 'range?': 'number.integer', 'expand?': 'string' }),
    )
    .output(
      type({
        connections: type(ConnectionSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorLogos: t.procedure
    .input(type({ id_connector: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorLogosMain: t.procedure
    .input(type({ id_connector: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorLogosThumbnail: t.procedure
    .input(type({ id_connector: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        connectorlogos: type(ConnectorLogoSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorSources: t.procedure
    .input(type({ id_connector: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        sources: type(ConnectorSourceSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorSourcesIdConnectorSourceFields: t.procedure
    .input(
      type({
        id_connector: 'number.integer',
        id_connector_source: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(
      type({
        source_fields: type(ConnectorSourceFieldSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorSourcesIdSource: t.procedure
    .input(
      type({ id_connector: 'number.integer', id_source: 'number.integer', 'expand?': 'string' }),
    )
    .output(ConnectorSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdProvider: t.procedure
    .input(type({ id_provider: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
