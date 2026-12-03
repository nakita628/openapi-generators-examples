import { Hono } from 'hono'
import { postBackTestAnomalyDetectorHandler } from '../routes'

export const backTestAnomalyDetectorHandler = new Hono().post(
  '/BackTestAnomalyDetector',
  postBackTestAnomalyDetectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
