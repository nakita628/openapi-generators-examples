import { Hono } from 'hono'
import { getPredictionsHandler, postPredictionsHandler, patchPredictionsHandler } from '../routes'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    getPredictionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/predictions',
    postPredictionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/predictions',
    patchPredictionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
