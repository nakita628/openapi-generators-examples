import { Hono } from 'hono'
import { postDeleteAnomalyDetectorHandler } from '../routes'

export const deleteAnomalyDetectorHandler = new Hono().post(
  '/DeleteAnomalyDetector',
  postDeleteAnomalyDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
