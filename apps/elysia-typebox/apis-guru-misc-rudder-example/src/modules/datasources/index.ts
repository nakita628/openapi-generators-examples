import { Elysia } from 'elysia'
import { DatasourceSchema } from '../../components/schemas'
import { DatasourcesModel } from './model'

export const datasources = new Elysia()
  .model({ Datasource: DatasourceSchema })
  .get('/datasources', () => { throw new Error('Not implemented') }, {
    response: { 200: DatasourcesModel.getAllDataSourcesResponse200 },
    detail: {
      tags: ['🧩 Data sources'],
      summary: 'List all data sources',
      description: 'Get the configuration of all present data sources',
      operationId: 'getAllDataSources',
    },
  })
  .put('/datasources', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Datasource',
    response: { 200: DatasourcesModel.createDataSourceResponse200 },
    detail: {
      tags: ['🧩 Data sources'],
      summary: 'Create a data source',
      description: 'Create a new data source',
      operationId: 'createDataSource',
    },
  })
  .post('/datasources/reload', () => { throw new Error('Not implemented') }, {
    response: { 200: DatasourcesModel.ReloadAllDatasourcesAllNodesResponse200 },
    detail: {
      tags: ['🧩 Data sources'],
      summary: 'Update properties from data sources',
      description: 'Update properties from all data source on all nodes. The call is asynchronous.',
      operationId: 'ReloadAllDatasourcesAllNodes',
    },
  })
  .post('/datasources/reload/:datasourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.ReloadOneDatasourceAllNodesParams,
    response: { 200: DatasourcesModel.ReloadOneDatasourceAllNodesResponse200 },
    detail: {
      tags: ['🧩 Data sources'],
      summary: 'Update properties from data sources',
      description: 'Update properties from all data source on all nodes. The call is asynchronous.',
      operationId: 'ReloadOneDatasourceAllNodes',
    },
  })
  .get('/datasources/:datasourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.getDataSourceParams,
    response: { 200: DatasourcesModel.getDataSourceResponse200 },
    detail: {
      tags: ['🧩 Data sources'],
      summary: 'Get data source configuration',
      description: 'Get the configuration of a data source',
      operationId: 'getDataSource',
    },
  })
  .post('/datasources/:datasourceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.updateDataSourceParams,
    body: 'Datasource',
    response: { 200: DatasourcesModel.updateDataSourceResponse200 },
    detail: {
      tags: ['🧩 Data sources'],
      summary: 'Update a data source configuration',
      description: 'Update the configuration of a data source',
      operationId: 'updateDataSource',
    },
  })
  .delete('/datasources/:datasourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasourcesModel.deleteDataSourceParams,
    response: { 200: DatasourcesModel.deleteDataSourceResponse200 },
    detail: {
      tags: ['🧩 Data sources'],
      summary: 'Delete a data source',
      description: 'Delete a data source configuration',
      operationId: 'deleteDataSource',
    },
  })
