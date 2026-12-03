import { Hono } from 'hono'
import { postActivateAnomalyDetectorHandler } from '../routes'

export const activateAnomalyDetectorHandler = new Hono().post(
  '/ActivateAnomalyDetector',
  postActivateAnomalyDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
