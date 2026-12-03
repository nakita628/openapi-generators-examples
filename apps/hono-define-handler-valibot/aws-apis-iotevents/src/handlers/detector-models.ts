import { Hono } from 'hono'
import {
  getDetectorModelsHandler,
  postDetectorModelsHandler,
  getDetectorModelsDetectorModelNameHandler,
  postDetectorModelsDetectorModelNameHandler,
  deleteDetectorModelsDetectorModelNameHandler,
  getDetectorModelsDetectorModelNameVersionsHandler,
} from '../routes'

export const detectorModelsHandler = new Hono()
  .get(
    '/detector-models',
    getDetectorModelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector-models',
    postDetectorModelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector-models/:detectorModelName',
    getDetectorModelsDetectorModelNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detector-models/:detectorModelName',
    postDetectorModelsDetectorModelNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/detector-models/:detectorModelName',
    deleteDetectorModelsDetectorModelNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detector-models/:detectorModelName/versions',
    getDetectorModelsDetectorModelNameVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
