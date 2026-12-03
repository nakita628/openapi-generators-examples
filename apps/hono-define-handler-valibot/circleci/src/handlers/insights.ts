import { Hono } from 'hono'
import {
  getInsightsPagesProjectSlugSummaryHandler,
  postInsightsPagesProjectSlugSummaryHandler,
  getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsHandler,
  getInsightsOrgSlugSummaryHandler,
  getInsightsProjectSlugBranchesHandler,
  getInsightsProjectSlugFlakyTestsHandler,
  getInsightsProjectSlugWorkflowsHandler,
  getInsightsProjectSlugWorkflowsWorkflowNameHandler,
  getInsightsProjectSlugWorkflowsWorkflowNameJobsHandler,
  getInsightsProjectSlugWorkflowsWorkflowNameSummaryHandler,
  getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsHandler,
} from '../routes'

export const insightsHandler = new Hono()
  .get(
    '/insights/pages/:project-slug/summary',
    getInsightsPagesProjectSlugSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/insights/pages/:project-slug/summary',
    postInsightsPagesProjectSlugSummaryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/time-series/:project-slug/workflows/:workflow-name/jobs',
    getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/insights/:org-slug/summary',
    getInsightsOrgSlugSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/:project-slug/branches',
    getInsightsProjectSlugBranchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/:project-slug/flaky-tests',
    getInsightsProjectSlugFlakyTestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/:project-slug/workflows',
    getInsightsProjectSlugWorkflowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name',
    getInsightsProjectSlugWorkflowsWorkflowNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/jobs',
    getInsightsProjectSlugWorkflowsWorkflowNameJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/summary',
    getInsightsProjectSlugWorkflowsWorkflowNameSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/test-metrics',
    getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
