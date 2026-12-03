import { Hono } from 'hono'
import { postCreateAnomalyDetectorHandler } from '../routes'

export const createAnomalyDetectorHandler = new Hono().post(
  '/CreateAnomalyDetector',
  postCreateAnomalyDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
