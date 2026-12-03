import { Hono } from 'hono'
import {
  postDatasourcesS3Handler,
  postDatasourcesS3StatisticsHandler,
  postDatasourcesSearchResourcesHandler,
} from '../routes'

export const datasourcesHandler = new Hono()
  .post(
    '/datasources/s3',
    postDatasourcesS3Handler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasources/s3/statistics',
    postDatasourcesS3StatisticsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasources/search-resources',
    postDatasourcesSearchResourcesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
