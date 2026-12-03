import { Hono } from 'hono'
import { postDeactivateAnomalyDetectorHandler } from '../routes'

export const deactivateAnomalyDetectorHandler = new Hono().post(
  '/DeactivateAnomalyDetector',
  postDeactivateAnomalyDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
