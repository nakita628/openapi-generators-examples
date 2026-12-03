import { Hono } from 'hono'
import { getPredictionsHandler, postPredictionsHandler, optionsPredictionsHandler } from '../routes'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    getPredictionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/predictions',
    postPredictionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/predictions',
    optionsPredictionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
