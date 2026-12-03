import { Hono } from 'hono'
import { getActionDetectStackDriftHandler, postActionDetectStackDriftHandler } from '../routes'

export const actionDetectStackDriftHandler = new Hono()
  .get(
    '/#Action=DetectStackDrift',
    getActionDetectStackDriftHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetectStackDrift',
    postActionDetectStackDriftHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
