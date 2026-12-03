import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConnectionSchema,
  ConnectorCategorySchema,
  ConnectorLogoSchema,
  ConnectorSchema,
  ConnectorSourceFieldSchema,
  ConnectorSourceSchema,
} from '../components'

const t = initTRPC.create()

export const banksRouter = t.router({
  getBanks: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type({
        banks: type(ConnectorSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBanksCategories: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(ConnectorCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBanksCategoriesIdCategory: t.procedure
    .input(type({ id_category: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBanksCategoriesIdCategory: t.procedure
    .input(type({ id_category: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdBank: t.procedure
    .input(type({ id_bank: 'number.integer', 'expand?': 'string' }))
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorConnections: t.procedure
    .input(
      type({
        id_connector: 'number.integer',
        'method?': 'string',
        'n?': 'number.integer',
        'type?': 'number.integer',
        'occurences?': 'number.integer',
        'source?': 'string',
        'minutes_without_sync?': 'number.integer',
        'expand?': 'string',
      }),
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
  getBanksIdConnectorLogos: t.procedure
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
  getBanksIdConnectorLogosMain: t.procedure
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
  getBanksIdConnectorLogosThumbnail: t.procedure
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
  getBanksIdConnectorSources: t.procedure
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
  getBanksIdConnectorSourcesIdConnectorSourceFields: t.procedure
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
  getBanksIdConnectorSourcesIdSource: t.procedure
    .input(
      type({ id_connector: 'number.integer', id_source: 'number.integer', 'expand?': 'string' }),
    )
    .output(ConnectorSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
