import { Hono } from 'hono'
import {
  getDatasetsHandler,
  postDatasetsHandler,
  optionsDatasetsHandler,
  getDatasetsDatasetIdHandler,
  deleteDatasetsDatasetIdHandler,
  optionsDatasetsDatasetIdHandler,
  patchDatasetsDatasetIdHandler,
} from '../routes'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    getDatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasets',
    postDatasetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/datasets',
    optionsDatasetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/:datasetId',
    getDatasetsDatasetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/datasets/:datasetId',
    deleteDatasetsDatasetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/datasets/:datasetId',
    optionsDatasetsDatasetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/datasets/:datasetId',
    patchDatasetsDatasetIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
