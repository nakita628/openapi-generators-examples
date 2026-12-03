import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .get('/v1/table', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listTablesQuery,
    response: { 200: V1Model.listTablesResponse200, 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'List Tables',
      description: 'List tables, optionally, with pagination.',
      operationId: 'listTables',
    },
  })
  .post('/v1/table/:name/create', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.createTableParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Create a new table',
      description: 'Create a new table',
      operationId: 'createTable',
    },
  })
  .post('/v1/table/:name/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1TableByNameQueryParams,
    body: V1Model.postV1TableByNameQueryBody,
    response: {
      200: V1Model.postV1TableByNameQueryResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Data'],
      summary: 'Vector Query',
      description: 'Vector Query',
      operationId: 'postV1TableByNameQuery',
    },
  })
  .post('/v1/table/:name/insert', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.insertDataParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Data'],
      summary: 'Insert new data.',
      description: 'Insert new data to the Table.',
      operationId: 'insertData',
    },
  })
  .post('/v1/table/:name/merge_insert', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mergeInsertParams,
    query: V1Model.mergeInsertQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Data'],
      summary: 'Merge Insert',
      description:
        'Create a "merge insert" operation This operation can add rows, update rows, and remove rows all in a single transaction. See python method `lancedb.table.Table.merge_insert` for examples.',
      operationId: 'mergeInsert',
    },
  })
  .post('/v1/table/:name/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDataParams,
    body: V1Model.deleteDataBody,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Data'],
      summary: 'Delete rows from a table',
      description: 'Delete rows from a table.',
      operationId: 'deleteData',
    },
  })
  .post('/v1/table/:name/drop', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.dropTableParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Drop a table',
      description: 'Drop a table',
      operationId: 'dropTable',
    },
  })
  .post('/v1/table/:name/describe', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.describeTableParams,
    response: { 200: V1Model.describeTableResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Describe a table',
      description: 'Describe a table and return Table Information.',
      operationId: 'describeTable',
    },
  })
  .post('/v1/table/:name/index/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.listIndexesParams,
    response: { 200: V1Model.listIndexesResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'List indexes of a table',
      description: 'List indexes of a table',
      operationId: 'listIndexes',
    },
  })
  .post('/v1/table/:name/create_index', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createIndexParams,
    body: V1Model.createIndexBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Create vector index on a Table',
      description: 'Create vector index on a Table',
      operationId: 'createIndex',
    },
  })
  .post('/v1/table/:name/create_scalar_index', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createScalarIndexParams,
    body: V1Model.createScalarIndexBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Create a scalar index on a table',
      description: 'Create a scalar index on a table',
      operationId: 'createScalarIndex',
    },
  })
  .post('/v1/table/:name/index/:index_name/drop', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.dropIndexParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tables'],
      summary: 'Drop an index from the table',
      description: 'Drop an index from the table',
      operationId: 'dropIndex',
    },
  })
