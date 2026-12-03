import { Hono } from 'hono'
import { getAssessmentFrameworkShareRequestsRequestTypeHandler } from '../routes'

export const assessmentFrameworkShareRequestsRequestTypeHandler = new Hono().get(
  '/assessmentFrameworkShareRequests#requestType',
  getAssessmentFrameworkShareRequestsRequestTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
