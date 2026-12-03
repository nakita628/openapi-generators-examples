import { Hono } from 'hono'
import {
  getPredictionsHandler,
  postPredictionsHandler,
  getPredictionsPredictionIdHandler,
  postPredictionsPredictionIdCancelHandler,
} from '../routes'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    getPredictionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/predictions',
    postPredictionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/predictions/:prediction_id',
    getPredictionsPredictionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/predictions/:prediction_id/cancel',
    postPredictionsPredictionIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
