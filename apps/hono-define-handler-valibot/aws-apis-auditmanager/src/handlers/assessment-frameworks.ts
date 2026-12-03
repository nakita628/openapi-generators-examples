import { Hono } from 'hono'
import {
  postAssessmentFrameworksHandler,
  getAssessmentFrameworksFrameworkIdHandler,
  putAssessmentFrameworksFrameworkIdHandler,
  deleteAssessmentFrameworksFrameworkIdHandler,
  postAssessmentFrameworksFrameworkIdShareRequestsHandler,
} from '../routes'

export const assessmentFrameworksHandler = new Hono()
  .post(
    '/assessmentFrameworks',
    postAssessmentFrameworksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assessmentFrameworks/:frameworkId',
    getAssessmentFrameworksFrameworkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/assessmentFrameworks/:frameworkId',
    putAssessmentFrameworksFrameworkIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assessmentFrameworks/:frameworkId',
    deleteAssessmentFrameworksFrameworkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assessmentFrameworks/:frameworkId/shareRequests',
    postAssessmentFrameworksFrameworkIdShareRequestsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
