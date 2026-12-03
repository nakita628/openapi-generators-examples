import { Elysia } from 'elysia'
import {
  ConnectorSchema,
  ConnectorLogoSchema,
  ConnectorSourceSchema,
  ConnectorSourceFieldSchema,
} from '../../components/schemas'
import { ConnectorsModel } from './model'

export const connectors = new Elysia()
  .model({
    Connector: ConnectorSchema,
    ConnectorLogo: ConnectorLogoSchema,
    ConnectorSource: ConnectorSourceSchema,
    ConnectorSourceField: ConnectorSourceFieldSchema,
  })
  .get('/connectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectorsModel.getConnectorsQuery,
    response: { 200: ConnectorsModel.getConnectorsResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connectors',
      operationId: 'getConnectors',
    },
  })
  .put('/connectors', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ConnectorsModel.putConnectorsQuery,
    body: ConnectorsModel.putConnectorsBody,
    response: { 200: 'Connector' },
    detail: {
      tags: ['Banks'],
      summary: 'Enable/disable several connectors',
      operationId: 'putConnectors',
    },
  })
  .post('/connectors', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ConnectorsModel.postConnectorsQuery,
    body: ConnectorsModel.postConnectorsBody,
    response: { 200: 'Connector' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Request a new connector',
      description: 'Send a request to add a new connector<br><br>',
      operationId: 'postConnectors',
    },
  })
  .get('/connectors/:id_connector', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.getConnectorsById_connectorParams,
    query: ConnectorsModel.getConnectorsById_connectorQuery,
    response: { 200: 'Connector' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get a connector',
      operationId: 'getConnectorsById_connector',
    },
  })
  .put('/connectors/:id_connector', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.putConnectorsById_connectorParams,
    query: ConnectorsModel.putConnectorsById_connectorQuery,
    body: ConnectorsModel.putConnectorsById_connectorBody,
    response: { 200: 'Connector' },
    detail: {
      tags: ['Banks'],
      summary: 'Edit the provided connector',
      description: '<br><br>',
      operationId: 'putConnectorsById_connector',
    },
  })
  .get('/connectors/:id_connector/logos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.getConnectorsById_connectorLogosParams,
    query: ConnectorsModel.getConnectorsById_connectorLogosQuery,
    response: { 200: ConnectorsModel.getConnectorsById_connectorLogosResponse200 },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      operationId: 'getConnectorsById_connectorLogos',
    },
  })
  .put('/connectors/:id_connector/logos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.putConnectorsById_connectorLogosParams,
    query: ConnectorsModel.putConnectorsById_connectorLogosQuery,
    response: { 200: 'ConnectorLogo' },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Create or Update a connector Logo',
      description:
        'This endpoint creates or update a connector logo. This logo is a mapping between a file (/file route) and a connector (/connectors route) or a provider (/providers route).<br><br>Form params: - id_file (integer): The id of the file to link with that connector.<br><br>',
      operationId: 'putConnectorsById_connectorLogos',
    },
  })
  .post('/connectors/:id_connector/logos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.postConnectorsById_connectorLogosParams,
    query: ConnectorsModel.postConnectorsById_connectorLogosQuery,
    response: { 200: 'ConnectorLogo' },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Create a connector Logo',
      description:
        'This endpoint creates a connector logo. You can either pass a file to as a parameter to insert and link it with the connector or pass an id_file to link a connector with an existing file. Will fail if the file is already linked with that connector.<br><br>Form params: - id_file (integer): The id of the file to link with that connector. - img (string): Path to the image to link with that connector.<br><br>',
      operationId: 'postConnectorsById_connectorLogos',
    },
  })
  .get('/connectors/:id_connector/logos/main', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.getConnectorsById_connectorLogosMainParams,
    query: ConnectorsModel.getConnectorsById_connectorLogosMainQuery,
    response: { 200: ConnectorsModel.getConnectorsById_connectorLogosMainResponse200 },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      operationId: 'getConnectorsById_connectorLogosMain',
    },
  })
  .get('/connectors/:id_connector/logos/thumbnail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.getConnectorsById_connectorLogosThumbnailParams,
    query: ConnectorsModel.getConnectorsById_connectorLogosThumbnailQuery,
    response: { 200: ConnectorsModel.getConnectorsById_connectorLogosThumbnailResponse200 },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      operationId: 'getConnectorsById_connectorLogosThumbnail',
    },
  })
  .put('/connectors/:id_connector/logos/:id_logo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.putConnectorsById_connectorLogosById_logoParams,
    query: ConnectorsModel.putConnectorsById_connectorLogosById_logoQuery,
    response: { 200: 'ConnectorLogo' },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Create or Update a connector Logo.',
      description:
        'This endpoint creates or update a connector logo. This logo is a mapping between a file (/file route) and a connector (/connectors route) or a provider (/providers route).<br><br>Form params: - id_file (integer): The id of the file to link with that connector.<br><br>',
      operationId: 'putConnectorsById_connectorLogosById_logo',
    },
  })
  .delete('/connectors/:id_connector/logos/:id_logo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.deleteConnectorsById_connectorLogosById_logoParams,
    query: ConnectorsModel.deleteConnectorsById_connectorLogosById_logoQuery,
    response: { 200: 'ConnectorLogo' },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Delete a single Logo object.',
      operationId: 'deleteConnectorsById_connectorLogosById_logo',
    },
  })
  .get('/connectors/:id_connector/sources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.getConnectorsById_connectorSourcesParams,
    query: ConnectorsModel.getConnectorsById_connectorSourcesQuery,
    response: { 200: ConnectorsModel.getConnectorsById_connectorSourcesResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connector sources',
      operationId: 'getConnectorsById_connectorSources',
    },
  })
  .put('/connectors/:id_connector/sources', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.putConnectorsById_connectorSourcesParams,
    query: ConnectorsModel.putConnectorsById_connectorSourcesQuery,
    body: ConnectorsModel.putConnectorsById_connectorSourcesBody,
    response: { 200: 'ConnectorSource' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Edit several connector sources',
      operationId: 'putConnectorsById_connectorSources',
    },
  })
  .get('/connectors/:id_connector/sources/:id_connector_source/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.getConnectorsById_connectorSourcesById_connector_sourceFieldsParams,
    query: ConnectorsModel.getConnectorsById_connectorSourcesById_connector_sourceFieldsQuery,
    response: {
      200: ConnectorsModel.getConnectorsById_connectorSourcesById_connector_sourceFieldsResponse200,
    },
    detail: {
      tags: ['Connections', 'Banks'],
      summary: 'Get fields specific to a domain and a source',
      operationId: 'getConnectorsById_connectorSourcesById_connector_sourceFields',
    },
  })
  .get('/connectors/:id_connector/sources/:id_connector_source', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.getConnectorsById_connectorSourcesById_connector_sourceParams,
    query: ConnectorsModel.getConnectorsById_connectorSourcesById_connector_sourceQuery,
    response: { 200: 'ConnectorSource' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get the connector source',
      operationId: 'getConnectorsById_connectorSourcesById_connector_source',
    },
  })
  .put('/connectors/:id_connector/sources/:id_connector_source', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ConnectorsModel.putConnectorsById_connectorSourcesById_connector_sourceParams,
    query: ConnectorsModel.putConnectorsById_connectorSourcesById_connector_sourceQuery,
    body: ConnectorsModel.putConnectorsById_connectorSourcesById_connector_sourceBody,
    response: { 200: 'ConnectorSource' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Edit the provided connector source',
      operationId: 'putConnectorsById_connectorSourcesById_connector_source',
    },
  })
