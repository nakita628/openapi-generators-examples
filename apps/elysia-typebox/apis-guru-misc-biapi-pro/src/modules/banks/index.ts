import { Elysia } from 'elysia'
import {
  ConnectionSchema,
  ConnectorSchema,
  ConnectorCategorySchema,
  ConnectorLogoSchema,
  ConnectorSourceSchema,
  ConnectorSourceFieldSchema,
} from '../../components/schemas'
import { BanksModel } from './model'

export const banks = new Elysia()
  .model({
    Connection: ConnectionSchema,
    Connector: ConnectorSchema,
    ConnectorCategory: ConnectorCategorySchema,
    ConnectorLogo: ConnectorLogoSchema,
    ConnectorSource: ConnectorSourceSchema,
    ConnectorSourceField: ConnectorSourceFieldSchema,
  })
  .get('/banks', ({ query }) => { throw new Error('Not implemented') }, {
    query: BanksModel.getBanksQuery,
    response: { 200: BanksModel.getBanksResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connectors',
      operationId: 'getBanks',
    },
  })
  .post('/banks/categories', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BanksModel.postBanksCategoriesQuery,
    body: BanksModel.postBanksCategoriesBody,
    response: { 200: 'ConnectorCategory' },
    detail: {
      tags: ['Banks'],
      summary: 'Create bank categories',
      description: 'It requires the name of the category to be created<br><br>',
      operationId: 'postBanksCategories',
    },
  })
  .post('/banks/categories/:id_category', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BanksModel.postBanksCategoriesById_categoryParams,
    query: BanksModel.postBanksCategoriesById_categoryQuery,
    body: BanksModel.postBanksCategoriesById_categoryBody,
    response: { 200: 'ConnectorCategory' },
    detail: {
      tags: ['Banks'],
      summary: 'Edit a bank categories',
      description: 'Edit the name for the supplied category.<br><br>',
      operationId: 'postBanksCategoriesById_category',
    },
  })
  .delete('/banks/categories/:id_category', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BanksModel.deleteBanksCategoriesById_categoryParams,
    query: BanksModel.deleteBanksCategoriesById_categoryQuery,
    response: { 200: 'ConnectorCategory' },
    detail: {
      tags: ['Banks'],
      summary: 'Delete the supplied category',
      operationId: 'deleteBanksCategoriesById_category',
    },
  })
  .get('/banks/:id_connector', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BanksModel.getBanksById_connectorParams,
    query: BanksModel.getBanksById_connectorQuery,
    response: { 200: 'Connector' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get a connector',
      operationId: 'getBanksById_connector',
    },
  })
  .get('/banks/:id_connector/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BanksModel.getBanksById_connectorConnectionsParams,
    query: BanksModel.getBanksById_connectorConnectionsQuery,
    response: { 200: BanksModel.getBanksById_connectorConnectionsResponse200 },
    detail: {
      tags: ['Banks', 'Connections'],
      summary:
        'Get a subset of id_connection for a given bank. Different selection methode are possible',
      description:
        "By default, it selects a set of 3 connections with the 'diversity' method<br><br>",
      operationId: 'getBanksById_connectorConnections',
    },
  })
  .get('/banks/:id_connector/logos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BanksModel.getBanksById_connectorLogosParams,
    query: BanksModel.getBanksById_connectorLogosQuery,
    response: { 200: BanksModel.getBanksById_connectorLogosResponse200 },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      operationId: 'getBanksById_connectorLogos',
    },
  })
  .get('/banks/:id_connector/logos/main', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BanksModel.getBanksById_connectorLogosMainParams,
    query: BanksModel.getBanksById_connectorLogosMainQuery,
    response: { 200: BanksModel.getBanksById_connectorLogosMainResponse200 },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      operationId: 'getBanksById_connectorLogosMain',
    },
  })
  .get('/banks/:id_connector/logos/thumbnail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BanksModel.getBanksById_connectorLogosThumbnailParams,
    query: BanksModel.getBanksById_connectorLogosThumbnailQuery,
    response: { 200: BanksModel.getBanksById_connectorLogosThumbnailResponse200 },
    detail: {
      tags: ['Banks', 'Providers'],
      summary: 'Get all links to the files associated with this connector.',
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      operationId: 'getBanksById_connectorLogosThumbnail',
    },
  })
  .get('/banks/:id_connector/sources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BanksModel.getBanksById_connectorSourcesParams,
    query: BanksModel.getBanksById_connectorSourcesQuery,
    response: { 200: BanksModel.getBanksById_connectorSourcesResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get list of connector sources',
      operationId: 'getBanksById_connectorSources',
    },
  })
  .get('/banks/:id_connector/sources/:id_connector_source/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BanksModel.getBanksById_connectorSourcesById_connector_sourceFieldsParams,
    query: BanksModel.getBanksById_connectorSourcesById_connector_sourceFieldsQuery,
    response: {
      200: BanksModel.getBanksById_connectorSourcesById_connector_sourceFieldsResponse200,
    },
    detail: {
      tags: ['Connections', 'Banks'],
      summary: 'Get fields specific to a domain and a source',
      operationId: 'getBanksById_connectorSourcesById_connector_sourceFields',
    },
  })
  .get('/banks/:id_connector/sources/:id_connector_source', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BanksModel.getBanksById_connectorSourcesById_connector_sourceParams,
    query: BanksModel.getBanksById_connectorSourcesById_connector_sourceQuery,
    response: { 200: 'ConnectorSource' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get the connector source',
      operationId: 'getBanksById_connectorSourcesById_connector_source',
    },
  })
