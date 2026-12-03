import { Hono } from 'hono'
import {
  getChangeRequestsChangeRequestIdHandler,
  postChangeRequestsChangeRequestIdHandler,
  deleteChangeRequestsChangeRequestIdHandler,
  postChangeRequestsChangeRequestIdAcceptHandler,
} from '../routes'

export const changeRequestsHandler = new Hono()
  .get(
    '/changeRequests/:changeRequestId',
    getChangeRequestsChangeRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/changeRequests/:changeRequestId',
    postChangeRequestsChangeRequestIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/changeRequests/:changeRequestId',
    deleteChangeRequestsChangeRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/changeRequests/:changeRequestId/accept',
    postChangeRequestsChangeRequestIdAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
