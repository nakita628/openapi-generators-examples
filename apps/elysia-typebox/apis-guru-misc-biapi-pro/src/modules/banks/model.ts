import { t, type UnwrapSchema } from 'elysia'
import {
  ConnectionSchema,
  ConnectorSchema,
  ConnectorLogoSchema,
  ConnectorSourceSchema,
  ConnectorSourceFieldSchema,
} from '../../components/schemas'

export const BanksModel = {
  getBanksQuery: t.Object({ expand: t.Optional(t.String()) }),
  getBanksResponse200: t.Object({
    banks: t.Array(ConnectorSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  postBanksCategoriesQuery: t.Object({ expand: t.Optional(t.String()) }),
  postBanksCategoriesBody: t.Form({
    name: t.String({ description: 'name of the category to be created' }),
  }),
  postBanksCategoriesById_categoryParams: t.Object({
    id_category: t.Integer({ maximum: 9007199254740991 }),
  }),
  postBanksCategoriesById_categoryQuery: t.Object({ expand: t.Optional(t.String()) }),
  postBanksCategoriesById_categoryBody: t.Form({
    name: t.String({ description: 'new name for the supplied category' }),
  }),
  deleteBanksCategoriesById_categoryParams: t.Object({
    id_category: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteBanksCategoriesById_categoryQuery: t.Object({ expand: t.Optional(t.String()) }),
  getBanksById_connectorParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBanksById_connectorQuery: t.Object({ expand: t.Optional(t.String()) }),
  getBanksById_connectorConnectionsParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBanksById_connectorConnectionsQuery: t.Object({
    method: t.Optional(t.String()),
    n: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    occurences: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    source: t.Optional(t.String()),
    minutes_without_sync: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    expand: t.Optional(t.String()),
  }),
  getBanksById_connectorConnectionsResponse200: t.Object({
    connections: t.Array(ConnectionSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getBanksById_connectorLogosParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBanksById_connectorLogosQuery: t.Object({ expand: t.Optional(t.String()) }),
  getBanksById_connectorLogosResponse200: t.Object({
    connectorlogos: t.Array(ConnectorLogoSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getBanksById_connectorLogosMainParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBanksById_connectorLogosMainQuery: t.Object({ expand: t.Optional(t.String()) }),
  getBanksById_connectorLogosMainResponse200: t.Object({
    connectorlogos: t.Array(ConnectorLogoSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getBanksById_connectorLogosThumbnailParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBanksById_connectorLogosThumbnailQuery: t.Object({ expand: t.Optional(t.String()) }),
  getBanksById_connectorLogosThumbnailResponse200: t.Object({
    connectorlogos: t.Array(ConnectorLogoSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getBanksById_connectorSourcesParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBanksById_connectorSourcesQuery: t.Object({ expand: t.Optional(t.String()) }),
  getBanksById_connectorSourcesResponse200: t.Object({
    sources: t.Array(ConnectorSourceSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getBanksById_connectorSourcesById_connector_sourceFieldsParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
    id_connector_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBanksById_connectorSourcesById_connector_sourceFieldsQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getBanksById_connectorSourcesById_connector_sourceFieldsResponse200: t.Object({
    source_fields: t.Array(ConnectorSourceFieldSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getBanksById_connectorSourcesById_connector_sourceParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
    id_connector_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  getBanksById_connectorSourcesById_connector_sourceQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
} as const

export type BanksModel = { [k in keyof typeof BanksModel]: UnwrapSchema<(typeof BanksModel)[k]> }
