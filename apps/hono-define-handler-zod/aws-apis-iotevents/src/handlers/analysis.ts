import { Hono } from 'hono'
import {
  getAnalysisDetectorModelsAnalysisIdHandler,
  getAnalysisDetectorModelsAnalysisIdResultsHandler,
  postAnalysisDetectorModelsIndexHandler,
} from '../routes'

export const analysisHandler = new Hono()
  .get(
    '/analysis/detector-models/:analysisId',
    getAnalysisDetectorModelsAnalysisIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analysis/detector-models/:analysisId/results',
    getAnalysisDetectorModelsAnalysisIdResultsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/analysis/detector-models/',
    postAnalysisDetectorModelsIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
