import { t, type UnwrapSchema } from 'elysia'
import {
  ConnectionSchema,
  ConnectorSchema,
  ConnectorLogoSchema,
  ConnectorSourceSchema,
  ConnectorSourceFieldSchema,
} from '../../components/schemas'

export const ProvidersModel = {
  getProvidersQuery: t.Object({ expand: t.Optional(t.String()) }),
  getProvidersResponse200: t.Object({
    providers: t.Array(ConnectorSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getProvidersById_connectorConnectionsParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProvidersById_connectorConnectionsQuery: t.Object({
    range: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    expand: t.Optional(t.String()),
  }),
  getProvidersById_connectorConnectionsResponse200: t.Object({
    connections: t.Array(ConnectionSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getProvidersById_connectorLogosParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProvidersById_connectorLogosQuery: t.Object({ expand: t.Optional(t.String()) }),
  getProvidersById_connectorLogosResponse200: t.Object({
    connectorlogos: t.Array(ConnectorLogoSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getProvidersById_connectorLogosMainParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProvidersById_connectorLogosMainQuery: t.Object({ expand: t.Optional(t.String()) }),
  getProvidersById_connectorLogosMainResponse200: t.Object({
    connectorlogos: t.Array(ConnectorLogoSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getProvidersById_connectorLogosThumbnailParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProvidersById_connectorLogosThumbnailQuery: t.Object({ expand: t.Optional(t.String()) }),
  getProvidersById_connectorLogosThumbnailResponse200: t.Object({
    connectorlogos: t.Array(ConnectorLogoSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getProvidersById_connectorSourcesParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProvidersById_connectorSourcesQuery: t.Object({ expand: t.Optional(t.String()) }),
  getProvidersById_connectorSourcesResponse200: t.Object({
    sources: t.Array(ConnectorSourceSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getProvidersById_connectorSourcesById_connector_sourceFieldsParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
    id_connector_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProvidersById_connectorSourcesById_connector_sourceFieldsQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getProvidersById_connectorSourcesById_connector_sourceFieldsResponse200: t.Object({
    source_fields: t.Array(ConnectorSourceFieldSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getProvidersById_connectorSourcesById_connector_sourceParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
    id_connector_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProvidersById_connectorSourcesById_connector_sourceQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getProvidersById_connectorParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getProvidersById_connectorQuery: t.Object({ expand: t.Optional(t.String()) }),
} as const

export type ProvidersModel = {
  [k in keyof typeof ProvidersModel]: UnwrapSchema<(typeof ProvidersModel)[k]>
}
