import { Hono } from 'hono'
import {
  postBusinessVerificationGetHandler,
  postBusinessVerificationCreateHandler,
} from '../routes'

export const businessVerificationHandler = new Hono()
  .post(
    '/business_verification/get',
    postBusinessVerificationGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_verification/create',
    postBusinessVerificationCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
