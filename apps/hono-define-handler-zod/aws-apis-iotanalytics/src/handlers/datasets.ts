import { Hono } from 'hono'
import {
  getDatasetsHandler,
  postDatasetsHandler,
  getDatasetsDatasetNameContentHandler,
  postDatasetsDatasetNameContentHandler,
  deleteDatasetsDatasetNameContentHandler,
  getDatasetsDatasetNameHandler,
  putDatasetsDatasetNameHandler,
  deleteDatasetsDatasetNameHandler,
  getDatasetsDatasetNameContentsHandler,
} from '../routes'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    getDatasetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasets',
    postDatasetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/:datasetName/content',
    getDatasetsDatasetNameContentHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasets/:datasetName/content',
    postDatasetsDatasetNameContentHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/datasets/:datasetName/content',
    deleteDatasetsDatasetNameContentHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/:datasetName',
    getDatasetsDatasetNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/datasets/:datasetName',
    putDatasetsDatasetNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/datasets/:datasetName',
    deleteDatasetsDatasetNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/:datasetName/contents',
    getDatasetsDatasetNameContentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
