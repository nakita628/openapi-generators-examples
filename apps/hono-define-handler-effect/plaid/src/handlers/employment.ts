import { Hono } from 'hono'
import { postEmploymentVerificationGetHandler } from '../routes'

export const employmentHandler = new Hono().post(
  '/employment/verification/get',
  postEmploymentVerificationGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
