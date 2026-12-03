import { Hono } from 'hono'
import { getAssessmentReportsHandler, postAssessmentReportsIntegrityHandler } from '../routes'

export const assessmentReportsHandler = new Hono()
  .get(
    '/assessmentReports',
    getAssessmentReportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assessmentReports/integrity',
    postAssessmentReportsIntegrityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
