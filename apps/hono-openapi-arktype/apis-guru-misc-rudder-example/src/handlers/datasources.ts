import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DatasourceSchema } from '../components'

export const datasourcesHandler = new Hono()
  .get(
    '/datasources',
    describeRoute({
      description: 'Get the configuration of all present data sources',
      operationId: 'getAllDataSources',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'getAllDataSources'").describe('The id of the action'),
                  data: type({ datasources: type(DatasourceSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Data sources information',
        },
      },
      summary: 'List all data sources',
      tags: ['🧩 Data sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datasources',
    describeRoute({
      description: 'Create a new data source',
      operationId: 'createDataSource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'createDataSource'").describe('The id of the action'),
                  data: type({ datasources: type(DatasourceSchema).array() }).describe(
                    'Information about the data sources',
                  ),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create a data source',
      tags: ['🧩 Data sources'],
    }),
    validator('json', DatasourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/reload',
    describeRoute({
      description: 'Update properties from all data source on all nodes. The call is asynchronous.',
      operationId: 'ReloadAllDatasourcesAllNodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'ReloadAllDatasourcesAllNodes'").describe('The id of the action'),
                  data: 'string',
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Data source reloaded',
        },
      },
      summary: 'Update properties from data sources',
      tags: ['🧩 Data sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/reload/:datasourceId',
    describeRoute({
      description: 'Update properties from all data source on all nodes. The call is asynchronous.',
      operationId: 'ReloadOneDatasourceAllNodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'ReloadOneDatasourceAllNodes'").describe('The id of the action'),
                  data: 'string',
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Data source reloaded',
        },
      },
      summary: 'Update properties from data sources',
      tags: ['🧩 Data sources'],
    }),
    validator('param', type({ datasourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasources/:datasourceId',
    describeRoute({
      description: 'Get the configuration of a data source',
      operationId: 'getDataSource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'getDataSource'").describe('The id of the action'),
                  data: type({ datasources: type(DatasourceSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Data source information',
        },
      },
      summary: 'Get data source configuration',
      tags: ['🧩 Data sources'],
    }),
    validator('param', type({ datasourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasources/:datasourceId',
    describeRoute({
      description: 'Update the configuration of a data source',
      operationId: 'updateDataSource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'updateDataSource'").describe('The id of the action'),
                  data: type({ datasources: type(DatasourceSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Data source information',
        },
      },
      summary: 'Update a data source configuration',
      tags: ['🧩 Data sources'],
    }),
    validator('param', type({ datasourceId: 'string' })),
    validator('json', DatasourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasources/:datasourceId',
    describeRoute({
      description: 'Delete a data source configuration',
      operationId: 'deleteDataSource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'deleteDataSource'").describe('The id of the action'),
                  data: type({ datasources: type(DatasourceSchema).array() }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Data source information',
        },
      },
      summary: 'Delete a data source',
      tags: ['🧩 Data sources'],
    }),
    validator('param', type({ datasourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
