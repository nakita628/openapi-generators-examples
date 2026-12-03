import { Elysia } from 'elysia'
import {
  ConnectionSchema,
  ConnectorSchema,
  ConnectorLogoSchema,
  ConnectorSourceSchema,
  ConnectorSourceFieldSchema,
} from '../../components/schemas'
import { ProvidersModel } from './model'

export const providers = new Elysia()
  .model({
    Connection: ConnectionSchema,
    Connector: ConnectorSchema,
    ConnectorLogo: ConnectorLogoSchema,
    ConnectorSource: ConnectorSourceSchema,
    ConnectorSourceField: ConnectorSourceFieldSchema,
  })
  .get('/providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.getProvidersQuery,
    response: { 200: ProvidersModel.getProvidersResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connectors',
      operationId: 'getProviders',
    },
  })
  .get('/providers/:id_connector/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getProvidersById_connectorConnectionsParams,
    query: ProvidersModel.getProvidersById_connectorConnectionsQuery,
    response: { 200: ProvidersModel.getProvidersById_connectorConnectionsResponse200 },
    detail: {
      tags: ['Banks', 'Connections'],
      summary: "Get a random subset of provider's id_connection",
      description: 'By default, it selects a set of 3 connections.<br><br>',
      operationId: 'getProvidersById_connectorConnections',
    },
  })
  .get('/providers/:id_connector/logos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getProvidersById_connectorLogosParams,
    query: ProvidersModel.getProvidersById_connectorLogosQuery,
    response: { 200: ProvidersModel.getProvidersById_connectorLogosResponse200 },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      operationId: 'getProvidersById_connectorLogos',
    },
  })
  .get('/providers/:id_connector/logos/main', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getProvidersById_connectorLogosMainParams,
    query: ProvidersModel.getProvidersById_connectorLogosMainQuery,
    response: { 200: ProvidersModel.getProvidersById_connectorLogosMainResponse200 },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      operationId: 'getProvidersById_connectorLogosMain',
    },
  })
  .get('/providers/:id_connector/logos/thumbnail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getProvidersById_connectorLogosThumbnailParams,
    query: ProvidersModel.getProvidersById_connectorLogosThumbnailQuery,
    response: { 200: ProvidersModel.getProvidersById_connectorLogosThumbnailResponse200 },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      operationId: 'getProvidersById_connectorLogosThumbnail',
    },
  })
  .get('/providers/:id_connector/sources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getProvidersById_connectorSourcesParams,
    query: ProvidersModel.getProvidersById_connectorSourcesQuery,
    response: { 200: ProvidersModel.getProvidersById_connectorSourcesResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connector sources',
      operationId: 'getProvidersById_connectorSources',
    },
  })
  .get('/providers/:id_connector/sources/:id_connector_source/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getProvidersById_connectorSourcesById_connector_sourceFieldsParams,
    query: ProvidersModel.getProvidersById_connectorSourcesById_connector_sourceFieldsQuery,
    response: {
      200: ProvidersModel.getProvidersById_connectorSourcesById_connector_sourceFieldsResponse200,
    },
    detail: {
      tags: ['Connections', 'Banks'],
      summary: 'Get fields specific to a domain and a source',
      operationId: 'getProvidersById_connectorSourcesById_connector_sourceFields',
    },
  })
  .get('/providers/:id_connector/sources/:id_connector_source', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getProvidersById_connectorSourcesById_connector_sourceParams,
    query: ProvidersModel.getProvidersById_connectorSourcesById_connector_sourceQuery,
    response: { 200: 'ConnectorSource' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get the connector source',
      operationId: 'getProvidersById_connectorSourcesById_connector_source',
    },
  })
  .get('/providers/:id_connector', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getProvidersById_connectorParams,
    query: ProvidersModel.getProvidersById_connectorQuery,
    response: { 200: 'Connector' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get a connector',
      operationId: 'getProvidersById_connector',
    },
  })
