import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DatasourceSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getAllDataSources', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ datasources: Type.Array(DatasourceSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('createDataSource', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object(
                      { datasources: Type.Array(DatasourceSchema) },
                      { description: 'Information about the data sources' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
    validator('json', toStandardSchemaV1(DatasourceSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('ReloadAllDatasourcesAllNodes', {
                      description: 'The id of the action',
                    }),
                    data: Type.String({
                      examples: [
                        'Data for all nodes, for all configured data sources are going to be updated',
                      ],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('ReloadOneDatasourceAllNodes', {
                      description: 'The id of the action',
                    }),
                    data: Type.String({
                      examples: [
                        "Data for all nodes, for the 'test-data-source' data source are going to be updated",
                      ],
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({ datasourceId: Type.String({ examples: ['test-data-source'] }) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getDataSource', { description: 'The id of the action' }),
                    data: Type.Object({ datasources: Type.Array(DatasourceSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({ datasourceId: Type.String({ examples: ['test-data-source'] }) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateDataSource', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ datasources: Type.Array(DatasourceSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({ datasourceId: Type.String({ examples: ['test-data-source'] }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(DatasourceSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('deleteDataSource', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ datasources: Type.Array(DatasourceSchema) }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(
        Type.Object({ datasourceId: Type.String({ examples: ['test-data-source'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
