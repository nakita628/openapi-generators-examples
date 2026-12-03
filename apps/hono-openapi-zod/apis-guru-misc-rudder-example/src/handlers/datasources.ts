import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z
                    .literal('getAllDataSources')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ datasources: z.array(DatasourceSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('createDataSource')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .object({ datasources: z.array(DatasourceSchema) })
                    .meta({ description: 'Information about the data sources' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('ReloadAllDatasourcesAllNodes')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .string()
                    .meta({
                      examples: [
                        'Data for all nodes, for all configured data sources are going to be updated',
                      ],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('ReloadOneDatasourceAllNodes')
                    .meta({ description: 'The id of the action' }),
                  data: z
                    .string()
                    .meta({
                      examples: [
                        "Data for all nodes, for the 'test-data-source' data source are going to be updated",
                      ],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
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
                z.object({
                  action: z.literal('getDataSource').meta({ description: 'The id of the action' }),
                  data: z.object({ datasources: z.array(DatasourceSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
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
                z.object({
                  action: z
                    .literal('updateDataSource')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ datasources: z.array(DatasourceSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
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
                z.object({
                  action: z
                    .literal('deleteDataSource')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ datasources: z.array(DatasourceSchema) }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
