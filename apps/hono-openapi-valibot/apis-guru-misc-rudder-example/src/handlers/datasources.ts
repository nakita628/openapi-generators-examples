import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(
                    v.literal('getAllDataSources'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ datasources: v.array(DatasourceSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('createDataSource'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.object({ datasources: v.array(DatasourceSchema) }),
                    v.description('Information about the data sources'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('ReloadAllDatasourcesAllNodes'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'Data for all nodes, for all configured data sources are going to be updated',
                      ],
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('ReloadOneDatasourceAllNodes'),
                    v.description('The id of the action'),
                  ),
                  data: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        "Data for all nodes, for the 'test-data-source' data source are going to be updated",
                      ],
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    ),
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
                v.object({
                  action: v.pipe(v.literal('getDataSource'), v.description('The id of the action')),
                  data: v.object({ datasources: v.array(DatasourceSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    ),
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
                v.object({
                  action: v.pipe(
                    v.literal('updateDataSource'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ datasources: v.array(DatasourceSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    ),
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
                v.object({
                  action: v.pipe(
                    v.literal('deleteDataSource'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ datasources: v.array(DatasourceSchema) }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
