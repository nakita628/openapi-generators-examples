import { Hono } from 'hono'
import {
  getApiV1StatusCallHandler,
  getApiV1StatusSkuHandler,
  getApiV1VerifyNameHandler,
  getApiV1VerifyPhoneHandler,
  getApiV1VerifySkuHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/status/call',
    getApiV1StatusCallHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/status/sku',
    getApiV1StatusSkuHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/verify/name',
    getApiV1VerifyNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/verify/phone',
    getApiV1VerifyPhoneHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/verify/sku',
    getApiV1VerifySkuHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
