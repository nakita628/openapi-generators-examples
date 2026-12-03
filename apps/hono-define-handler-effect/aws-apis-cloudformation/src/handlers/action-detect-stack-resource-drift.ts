import { Hono } from 'hono'
import {
  getActionDetectStackResourceDriftHandler,
  postActionDetectStackResourceDriftHandler,
} from '../routes'

export const actionDetectStackResourceDriftHandler = new Hono()
  .get(
    '/#Action=DetectStackResourceDrift',
    getActionDetectStackResourceDriftHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetectStackResourceDrift',
    postActionDetectStackResourceDriftHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
