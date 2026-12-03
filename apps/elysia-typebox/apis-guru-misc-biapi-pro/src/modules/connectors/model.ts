import { t, type UnwrapSchema } from 'elysia'
import {
  ConnectorSchema,
  ConnectorLogoSchema,
  ConnectorSourceSchema,
  ConnectorSourceFieldSchema,
} from '../../components/schemas'

export const ConnectorsModel = {
  getConnectorsQuery: t.Object({ expand: t.Optional(t.String()) }),
  getConnectorsResponse200: t.Object({
    connectors: t.Array(ConnectorSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  putConnectorsQuery: t.Object({ expand: t.Optional(t.String()) }),
  putConnectorsBody: t.Form({
    hidden: t.Optional(
      t.BooleanString({ description: 'to enable  or disable connector (bank or provider)' }),
    ),
  }),
  postConnectorsQuery: t.Object({ expand: t.Optional(t.String()) }),
  postConnectorsBody: t.Form({
    comment: t.Optional(t.String({ description: 'Optionnal comment' })),
    email: t.Optional(t.String({ description: 'Email of the user' })),
    login: t.String({ description: 'Users login' }),
    name: t.String({ description: 'Name of the bank or provider' }),
    password: t.String({ description: 'Users password' }),
    sendmail: t.Optional(t.BooleanString({ description: 'if set, send an email to user' })),
    types: t.Optional(t.String({ description: 'Type of connector, eg. banks or providers' })),
    url: t.Optional(t.String({ description: 'Url of the bank' })),
  }),
  getConnectorsById_connectorParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getConnectorsById_connectorQuery: t.Object({ expand: t.Optional(t.String()) }),
  putConnectorsById_connectorParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  putConnectorsById_connectorQuery: t.Object({ expand: t.Optional(t.String()) }),
  putConnectorsById_connectorBody: t.Form({
    auth_mechanism: t.Optional(
      t.String({ description: 'the authentication mechanism to use for this connector' }),
    ),
    hidden: t.Optional(
      t.BooleanString({ description: 'to enable  or disable connector (bank or provider)' }),
    ),
    id_categories: t.Optional(
      t.String({
        description:
          'one or several comma separated categories to map to the given connector (or null to map no category)',
      }),
    ),
    sync_frequency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Allows you to overload global sync_frequency param',
      }),
    ),
  }),
  getConnectorsById_connectorLogosParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getConnectorsById_connectorLogosQuery: t.Object({ expand: t.Optional(t.String()) }),
  getConnectorsById_connectorLogosResponse200: t.Object({
    connectorlogos: t.Array(ConnectorLogoSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  putConnectorsById_connectorLogosParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  putConnectorsById_connectorLogosQuery: t.Object({ expand: t.Optional(t.String()) }),
  postConnectorsById_connectorLogosParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  postConnectorsById_connectorLogosQuery: t.Object({ expand: t.Optional(t.String()) }),
  getConnectorsById_connectorLogosMainParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getConnectorsById_connectorLogosMainQuery: t.Object({ expand: t.Optional(t.String()) }),
  getConnectorsById_connectorLogosMainResponse200: t.Object({
    connectorlogos: t.Array(ConnectorLogoSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getConnectorsById_connectorLogosThumbnailParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getConnectorsById_connectorLogosThumbnailQuery: t.Object({ expand: t.Optional(t.String()) }),
  getConnectorsById_connectorLogosThumbnailResponse200: t.Object({
    connectorlogos: t.Array(ConnectorLogoSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  putConnectorsById_connectorLogosById_logoParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
    id_logo: t.Integer({ maximum: 9007199254740991 }),
  }),
  putConnectorsById_connectorLogosById_logoQuery: t.Object({ expand: t.Optional(t.String()) }),
  deleteConnectorsById_connectorLogosById_logoParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
    id_logo: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteConnectorsById_connectorLogosById_logoQuery: t.Object({ expand: t.Optional(t.String()) }),
  getConnectorsById_connectorSourcesParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  getConnectorsById_connectorSourcesQuery: t.Object({ expand: t.Optional(t.String()) }),
  getConnectorsById_connectorSourcesResponse200: t.Object({
    sources: t.Array(ConnectorSourceSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  putConnectorsById_connectorSourcesParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
  }),
  putConnectorsById_connectorSourcesQuery: t.Object({ expand: t.Optional(t.String()) }),
  putConnectorsById_connectorSourcesBody: t.Form({
    disabled_capabilities: t.Optional(
      t.String({
        description: 'list (json format) of capabilities the sources will be disabled for',
      }),
    ),
    unavailable_capabilities: t.Optional(
      t.String({
        description: 'list (json format) of capabilities the sources will be unavailable for',
      }),
    ),
  }),
  getConnectorsById_connectorSourcesById_connector_sourceFieldsParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
    id_connector_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  getConnectorsById_connectorSourcesById_connector_sourceFieldsQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getConnectorsById_connectorSourcesById_connector_sourceFieldsResponse200: t.Object({
    source_fields: t.Array(ConnectorSourceFieldSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getConnectorsById_connectorSourcesById_connector_sourceParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
    id_connector_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  getConnectorsById_connectorSourcesById_connector_sourceQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  putConnectorsById_connectorSourcesById_connector_sourceParams: t.Object({
    id_connector: t.Integer({ maximum: 9007199254740991 }),
    id_connector_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  putConnectorsById_connectorSourcesById_connector_sourceQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  putConnectorsById_connectorSourcesById_connector_sourceBody: t.Form({
    auth_mechanism: t.Optional(
      t.String({ description: 'the authentication mechanism to use for this connector source' }),
    ),
    disabled: t.Optional(t.BooleanString({ description: 'to enable or disable connector source' })),
    disabled_capabilities: t.Optional(
      t.String({
        description: 'list (json format) of capabilities this source will be disabled for',
      }),
    ),
    unavailable: t.Optional(
      t.BooleanString({
        description: 'to enable or disable the source (can only be edited by BI employees)',
      }),
    ),
    unavailable_capabilities: t.Optional(
      t.String({
        description: 'list (json format) of capabilities this source will be unavailable for',
      }),
    ),
  }),
} as const

export type ConnectorsModel = {
  [k in keyof typeof ConnectorsModel]: UnwrapSchema<(typeof ConnectorsModel)[k]>
}
