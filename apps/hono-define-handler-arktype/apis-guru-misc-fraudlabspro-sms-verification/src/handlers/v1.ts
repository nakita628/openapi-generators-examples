import { Hono } from 'hono'
import { getV1VerificationResultHandler, postV1VerificationSendHandler } from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/verification/result',
    getV1VerificationResultHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/verification/send',
    postV1VerificationSendHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
