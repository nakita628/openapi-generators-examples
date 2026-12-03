import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
} from '../components'

const t = initTRPC.create()

export const connectorsRouter = t.router({
  getConnectors: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type({
        connectors: type(ConnectorSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectors: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectors: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnector: t.procedure
    .input(type({ id_connector: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorsIdConnector: t.procedure
    .input(type({ id_connector: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorLogos: t.procedure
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
  putConnectorsIdConnectorLogos: t.procedure
    .input(type({ id_connector: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectorsIdConnectorLogos: t.procedure
    .input(type({ id_connector: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorLogosMain: t.procedure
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
  getConnectorsIdConnectorLogosThumbnail: t.procedure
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
  putConnectorsIdConnectorLogosIdLogo: t.procedure
    .input(type({ id_connector: 'number.integer', id_logo: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorsIdConnectorLogosIdLogo: t.procedure
    .input(type({ id_connector: 'number.integer', id_logo: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorSources: t.procedure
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
  putConnectorsIdConnectorSources: t.procedure
    .input(type({ id_connector: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorsIdConnectorSourcesIdConnectorSourceFields: t.procedure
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
  getConnectorsIdConnectorSourcesIdSource: t.procedure
    .input(
      type({ id_connector: 'number.integer', id_source: 'number.integer', 'expand?': 'string' }),
    )
    .output(ConnectorSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorsIdConnectorSourcesIdSource: t.procedure
    .input(
      type({ id_connector: 'number.integer', id_source: 'number.integer', 'expand?': 'string' }),
    )
    .output(ConnectorSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
