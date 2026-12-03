import { Hono } from 'hono'
import {
  getUserIdDataSourcesHandler,
  postUserIdDataSourcesHandler,
  getUserIdDataSourcesDataSourceIdHandler,
  putUserIdDataSourcesDataSourceIdHandler,
  deleteUserIdDataSourcesDataSourceIdHandler,
  getUserIdDataSourcesDataSourceIdDataPointChangesHandler,
  getUserIdDataSourcesDataSourceIdDatasetsDatasetIdHandler,
  deleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdHandler,
  patchUserIdDataSourcesDataSourceIdDatasetsDatasetIdHandler,
  postUserIdDatasetAggregateHandler,
  getUserIdSessionsHandler,
  putUserIdSessionsSessionIdHandler,
  deleteUserIdSessionsSessionIdHandler,
} from '../routes'

export const userIdHandler = new Hono()
  .get(
    '/:userId/dataSources',
    getUserIdDataSourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:userId/dataSources',
    postUserIdDataSourcesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/dataSources/:dataSourceId',
    getUserIdDataSourcesDataSourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:userId/dataSources/:dataSourceId',
    putUserIdDataSourcesDataSourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:userId/dataSources/:dataSourceId',
    deleteUserIdDataSourcesDataSourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/dataSources/:dataSourceId/dataPointChanges',
    getUserIdDataSourcesDataSourceIdDataPointChangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/dataSources/:dataSourceId/datasets/:datasetId',
    getUserIdDataSourcesDataSourceIdDatasetsDatasetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:userId/dataSources/:dataSourceId/datasets/:datasetId',
    deleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:userId/dataSources/:dataSourceId/datasets/:datasetId',
    patchUserIdDataSourcesDataSourceIdDatasetsDatasetIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:userId/dataset:aggregate',
    postUserIdDatasetAggregateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:userId/sessions',
    getUserIdSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:userId/sessions/:sessionId',
    putUserIdSessionsSessionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:userId/sessions/:sessionId',
    deleteUserIdSessionsSessionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
