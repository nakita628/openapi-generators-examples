import { Hono } from 'hono'
import {
  getDataRequestsDataRequestIdHandler,
  putDataRequestsDataRequestIdHandler,
  postDataRequestsDataRequestIdTokensHandler,
} from '../routes'

export const dataRequestsHandler = new Hono()
  .get(
    '/data_requests/:data_request_id',
    getDataRequestsDataRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data_requests/:data_request_id',
    putDataRequestsDataRequestIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data_requests/:data_request_id/tokens',
    postDataRequestsDataRequestIdTokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
