import { Hono } from 'hono'
import {
  postDetectorsDeleteHandler,
  postDetectorsHandler,
  getDetectorsDetectorModelNameKeyValuesIndexHandler,
  getDetectorsDetectorModelNameHandler,
} from '../routes'

export const detectorsHandler = new Hono()
  .post(
    '/detectors/delete',
    postDetectorsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/detectors',
    postDetectorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detectors/:detectorModelName/keyValues/',
    getDetectorsDetectorModelNameKeyValuesIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detectors/:detectorModelName',
    getDetectorsDetectorModelNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
