import { Hono } from 'hono'
import {
  postDataStudioDataSource202609Handler,
  getDataStudioDataSource202609DatasourceIdHandler,
  putDataStudioDataSource202609DatasourceIdHandler,
  deleteDataStudioDataSource202609DatasourceIdHandler,
} from '../routes'

export const dataStudioHandler = new Hono()
  .post(
    '/data-studio/data-source/2026-09',
    postDataStudioDataSource202609Handler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data-studio/data-source/2026-09/:datasourceId',
    getDataStudioDataSource202609DatasourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data-studio/data-source/2026-09/:datasourceId',
    putDataStudioDataSource202609DatasourceIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data-studio/data-source/2026-09/:datasourceId',
    deleteDataStudioDataSource202609DatasourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
