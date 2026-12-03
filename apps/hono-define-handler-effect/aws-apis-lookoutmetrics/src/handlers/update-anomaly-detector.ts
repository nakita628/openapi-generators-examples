import { Hono } from 'hono'
import { postUpdateAnomalyDetectorHandler } from '../routes'

export const updateAnomalyDetectorHandler = new Hono().post(
  '/UpdateAnomalyDetector',
  postUpdateAnomalyDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
