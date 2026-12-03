import { Hono } from 'hono'
import {
  getDatasourcesHandler,
  putDatasourcesHandler,
  postDatasourcesReloadHandler,
  postDatasourcesReloadDatasourceIdHandler,
  getDatasourcesDatasourceIdHandler,
  postDatasourcesDatasourceIdHandler,
  deleteDatasourcesDatasourceIdHandler,
} from '../routes'

export const datasourcesHandler = new Hono()
  .get(
    '/datasources',
    getDatasourcesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/datasources',
    putDatasourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasources/reload',
    postDatasourcesReloadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasources/reload/:datasourceId',
    postDatasourcesReloadDatasourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasources/:datasourceId',
    getDatasourcesDatasourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasources/:datasourceId',
    postDatasourcesDatasourceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/datasources/:datasourceId',
    deleteDatasourcesDatasourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
