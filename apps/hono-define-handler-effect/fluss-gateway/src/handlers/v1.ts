import { Hono } from 'hono'
import {
  getV1ClustersHandler,
  getV1ClustersClusterDatabasesHandler,
  postV1ClustersClusterDatabasesHandler,
  deleteV1ClustersClusterDatabasesDatabaseHandler,
  getV1ClustersClusterDatabasesDatabaseTablesHandler,
  postV1ClustersClusterDatabasesDatabaseTablesHandler,
  getV1ClustersClusterDatabasesDatabaseTablesTableHandler,
  deleteV1ClustersClusterDatabasesDatabaseTablesTableHandler,
  patchV1ClustersClusterDatabasesDatabaseTablesTableHandler,
  getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsHandler,
  postV1ClustersClusterDatabasesDatabaseTablesTablePartitionsHandler,
  deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionHandler,
  postV1ClustersClusterDatabasesDatabaseTablesTableRecordsHandler,
  getV1OpenapiJsonHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/clusters',
    getV1ClustersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters/:cluster/databases',
    getV1ClustersClusterDatabasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/clusters/:cluster/databases',
    postV1ClustersClusterDatabasesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database',
    deleteV1ClustersClusterDatabasesDatabaseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables',
    getV1ClustersClusterDatabasesDatabaseTablesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables',
    postV1ClustersClusterDatabasesDatabaseTablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    getV1ClustersClusterDatabasesDatabaseTablesTableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    deleteV1ClustersClusterDatabasesDatabaseTablesTableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/clusters/:cluster/databases/:database/tables/:table',
    patchV1ClustersClusterDatabasesDatabaseTablesTableHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions',
    postV1ClustersClusterDatabasesDatabaseTablesTablePartitionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/clusters/:cluster/databases/:database/tables/:table/partitions/:partition',
    deleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/clusters/:cluster/databases/:database/tables/:table/records',
    postV1ClustersClusterDatabasesDatabaseTablesTableRecordsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/openapi.json',
    getV1OpenapiJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
