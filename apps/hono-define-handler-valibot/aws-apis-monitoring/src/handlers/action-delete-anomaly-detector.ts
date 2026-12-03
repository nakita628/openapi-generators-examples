import { Hono } from 'hono'
import {
  getActionDeleteAnomalyDetectorHandler,
  postActionDeleteAnomalyDetectorHandler,
} from '../routes'

export const actionDeleteAnomalyDetectorHandler = new Hono()
  .get(
    '/#Action=DeleteAnomalyDetector',
    getActionDeleteAnomalyDetectorHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteAnomalyDetector',
    postActionDeleteAnomalyDetectorHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
