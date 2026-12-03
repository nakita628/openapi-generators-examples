import { Hono } from 'hono'
import {
  getActionDetectStackSetDriftHandler,
  postActionDetectStackSetDriftHandler,
} from '../routes'

export const actionDetectStackSetDriftHandler = new Hono()
  .get(
    '/#Action=DetectStackSetDrift',
    getActionDetectStackSetDriftHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetectStackSetDrift',
    postActionDetectStackSetDriftHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
