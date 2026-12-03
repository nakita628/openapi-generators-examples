import { Hono } from 'hono'
import { getAssessmentFrameworksFrameworkTypeHandler } from '../routes'

export const assessmentFrameworksFrameworkTypeHandler = new Hono().get(
  '/assessmentFrameworks#frameworkType',
  getAssessmentFrameworksFrameworkTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
