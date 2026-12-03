import { Hono } from 'hono'
import { getPredictHandler, postPredictHandler } from '../routes'

export const predictHandler = new Hono()
  .get(
    '/predict',
    getPredictHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/predict',
    postPredictHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
