import { Hono } from 'hono'
import { getVerificationHandler, putVerificationHandler, postVerificationHandler } from '../routes'

export const verificationHandler = new Hono()
  .get(
    '/verification',
    getVerificationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/verification',
    putVerificationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/verification',
    postVerificationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
