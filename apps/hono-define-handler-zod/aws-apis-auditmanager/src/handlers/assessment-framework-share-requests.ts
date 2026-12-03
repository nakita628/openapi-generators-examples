import { Hono } from 'hono'
import {
  deleteAssessmentFrameworkShareRequestsRequestIdRequestTypeHandler,
  putAssessmentFrameworkShareRequestsRequestIdHandler,
} from '../routes'

export const assessmentFrameworkShareRequestsHandler = new Hono()
  .delete(
    '/assessmentFrameworkShareRequests/:requestId#requestType',
    deleteAssessmentFrameworkShareRequestsRequestIdRequestTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/assessmentFrameworkShareRequests/:requestId',
    putAssessmentFrameworkShareRequestsRequestIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
