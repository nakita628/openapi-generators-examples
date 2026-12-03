import { Hono } from 'hono'
import { getDatasetVersionFieldsHandler, postDatasetVersionRecordsHandler } from '../routes'

export const datasetHandler = new Hono()
  .get(
    '/:dataset/:version/fields',
    getDatasetVersionFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:dataset/:version/records',
    postDatasetVersionRecordsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
