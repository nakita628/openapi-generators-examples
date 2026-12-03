import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providers: Schema.Array(ConnectorSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersIdConnectorConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_connector: Schema.Number.check(Schema.isInt()),
          range: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
  getProvidersIdConnectorLogos: t.procedure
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
  getProvidersIdConnectorLogosMain: t.procedure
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
  getProvidersIdConnectorLogosThumbnail: t.procedure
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
  getProvidersIdConnectorSources: t.procedure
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
  getProvidersIdConnectorSourcesIdConnectorSourceFields: t.procedure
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
  getProvidersIdConnectorSourcesIdSource: t.procedure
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
  getProvidersIdProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_provider: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
