import { Hono } from 'hono'
import { getActionPutAnomalyDetectorHandler, postActionPutAnomalyDetectorHandler } from '../routes'

export const actionPutAnomalyDetectorHandler = new Hono()
  .get(
    '/#Action=PutAnomalyDetector',
    getActionPutAnomalyDetectorHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutAnomalyDetector',
    postActionPutAnomalyDetectorHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
