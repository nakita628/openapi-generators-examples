import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getAllDataSources').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('createDataSource').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }).annotate({
                      description: 'Information about the data sources',
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create a data source',
      tags: ['🧩 Data sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(DatasourceSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('ReloadAllDatasourcesAllNodes').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      jsonSchemaExamples: [
                        'Data for all nodes, for all configured data sources are going to be updated',
                      ],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('ReloadOneDatasourceAllNodes').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      jsonSchemaExamples: [
                        "Data for all nodes, for the 'test-data-source' data source are going to be updated",
                      ],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getDataSource').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateDataSource').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasourceSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('deleteDataSource').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
