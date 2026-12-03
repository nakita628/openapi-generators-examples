import { Hono } from 'hono'
import {
  getInsightsHandler,
  getInsightsAssessmentsAssessmentIdHandler,
  getInsightsControlsByAssessmentControlDomainIdAssessmentIdHandler,
  getInsightsControlDomainsHandler,
  getInsightsControlDomainsByAssessmentAssessmentIdHandler,
  getInsightsControlsControlDomainIdHandler,
} from '../routes'

export const insightsHandler = new Hono()
  .get(
    '/insights',
    getInsightsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/assessments/:assessmentId',
    getInsightsAssessmentsAssessmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/controls-by-assessment#controlDomainId&assessmentId',
    getInsightsControlsByAssessmentControlDomainIdAssessmentIdHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/insights/control-domains',
    getInsightsControlDomainsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/control-domains-by-assessment#assessmentId',
    getInsightsControlDomainsByAssessmentAssessmentIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/controls#controlDomainId',
    getInsightsControlsControlDomainIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
