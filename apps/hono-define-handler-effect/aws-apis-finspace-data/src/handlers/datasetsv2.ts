import { Hono } from 'hono'
import {
  getDatasetsv2Handler,
  postDatasetsv2Handler,
  getDatasetsv2DatasetIdHandler,
  putDatasetsv2DatasetIdHandler,
  deleteDatasetsv2DatasetIdHandler,
} from '../routes'

export const datasetsv2Handler = new Hono()
  .get(
    '/datasetsv2',
    getDatasetsv2Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasetsv2',
    postDatasetsv2Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasetsv2/:datasetId',
    getDatasetsv2DatasetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/datasetsv2/:datasetId',
    putDatasetsv2DatasetIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/datasetsv2/:datasetId',
    deleteDatasetsv2DatasetIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
