import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          banks: Schema.Array(ConnectorSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBanksCategories: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ConnectorCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBanksCategoriesIdCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_category: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBanksCategoriesIdCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_category: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdBank: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_bank: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connector: Schema.Number.check(Schema.isInt()),
          method: Schema.optionalKey(Schema.String),
          n: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          occurences: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          source: Schema.optionalKey(Schema.String),
          minutes_without_sync: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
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
  getBanksIdConnectorLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connector: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorlogos: Schema.Array(ConnectorLogoSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorLogosMain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connector: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorlogos: Schema.Array(ConnectorLogoSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorLogosThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connector: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectorlogos: Schema.Array(ConnectorLogoSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connector: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sources: Schema.Array(ConnectorSourceSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorSourcesIdConnectorSourceFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connector: Schema.Number.check(Schema.isInt()),
          id_connector_source: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_fields: Schema.Array(ConnectorSourceFieldSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBanksIdConnectorSourcesIdSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connector: Schema.Number.check(Schema.isInt()),
          id_source: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
