import { Elysia } from 'elysia'
import { InsightsModel } from './model'

export const insights = new Elysia()
  .get('/insights/pages/:project-slug/summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.getProjectWorkflowsPageDataParams,
    query: InsightsModel.getProjectWorkflowsPageDataQuery,
    response: {
      200: InsightsModel.getProjectWorkflowsPageDataResponse200,
      default: InsightsModel.getProjectWorkflowsPageDataResponsedefault,
    },
    detail: {
      tags: ['Insights'],
      summary: "Get summary metrics and trends for a project across it's workflows and branches",
      description:
        'Get summary metrics and trends for a project at workflow and branch level.\n             Workflow runs going back at most 90 days are included in the aggregation window.\n             Trends are only supported upto last 30 days.\n             Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.',
      operationId: 'getProjectWorkflowsPageData',
    },
  })
  .post('/insights/pages/:project-slug/summary', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.getProjectWorkflowsPageDataByFiltersParams,
    body: InsightsModel.getProjectWorkflowsPageDataByFiltersBody,
    response: {
      200: InsightsModel.getProjectWorkflowsPageDataByFiltersResponse200,
      default: InsightsModel.getProjectWorkflowsPageDataByFiltersResponsedefault,
    },
    detail: {
      tags: ['Insights'],
      summary:
        'Get summary metrics and trends for a project across its workflows and branches, with the filters in the request body',
      description:
        'Same as getProjectWorkflowsPageData, but takes reporting-window, branches and workflow-names in a JSON request body instead of the query string.\n             Workflow runs going back at most 90 days are included in the aggregation window.\n             Trends are only supported upto last 30 days.\n             Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.',
      operationId: 'getProjectWorkflowsPageDataByFilters',
    },
  })
  .get(
    '/insights/time-series/:project-slug/workflows/:workflow-name/jobs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: InsightsModel.getJobTimeseriesParams,
      query: InsightsModel.getJobTimeseriesQuery,
      response: {
        200: InsightsModel.getJobTimeseriesResponse200,
        default: InsightsModel.getJobTimeseriesResponsedefault,
      },
      detail: {
        tags: ['Insights'],
        summary: 'Job timeseries data',
        description:
          'Get timeseries data for all jobs within a workflow. Hourly granularity data is only retained for 48 hours while daily granularity data is retained for 90 days.',
        operationId: 'getJobTimeseries',
      },
    },
  )
  .get('/insights/:org-slug/summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.getOrgSummaryDataParams,
    query: InsightsModel.getOrgSummaryDataQuery,
    response: {
      200: InsightsModel.getOrgSummaryDataResponse200,
      default: InsightsModel.getOrgSummaryDataResponsedefault,
    },
    detail: {
      tags: ['Insights'],
      summary: 'Get summary metrics with trends for the entire org, and for each project.',
      description:
        'Gets aggregated summary metrics with trends for the entire org.\n              Also gets aggregated metrics and trends for each project belonging to the org.',
      operationId: 'getOrgSummaryData',
    },
  })
  .get('/insights/:project-slug/branches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.getAllInsightsBranchesParams,
    query: InsightsModel.getAllInsightsBranchesQuery,
    response: {
      200: InsightsModel.getAllInsightsBranchesResponse200,
      default: InsightsModel.getAllInsightsBranchesResponsedefault,
    },
    detail: {
      tags: ['Insights'],
      summary: 'Get all branches for a project',
      description:
        'Get a list of all branches for a specified project. The list will only contain branches currently available within Insights. The maximum number of branches returned by this endpoint is 5,000.',
      operationId: 'getAllInsightsBranches',
    },
  })
  .get('/insights/:project-slug/flaky-tests', ({ params }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.getFlakyTestsParams,
    response: {
      200: InsightsModel.getFlakyTestsResponse200,
      default: InsightsModel.getFlakyTestsResponsedefault,
    },
    detail: {
      tags: ['Insights'],
      summary: 'Get flaky tests for a project',
      description:
        'Get a list of flaky tests for a given project. Flaky tests are branch agnostic.\n             A flaky test is a test that passed and failed in the same commit.',
      operationId: 'getFlakyTests',
    },
  })
  .get('/insights/:project-slug/workflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.getProjectWorkflowMetricsParams,
    query: InsightsModel.getProjectWorkflowMetricsQuery,
    response: {
      200: InsightsModel.getProjectWorkflowMetricsResponse200,
      default: InsightsModel.getProjectWorkflowMetricsResponsedefault,
    },
    detail: {
      tags: ['Insights'],
      summary: "Get summary metrics for a project's workflows",
      description:
        "Get summary metrics for a project's workflows.  Workflow runs going back at most 90 days are included in the aggregation window. Metrics are refreshed daily, and thus may not include executions from the last 24 hours.  Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.",
      operationId: 'getProjectWorkflowMetrics',
    },
  })
  .get('/insights/:project-slug/workflows/:workflow-name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.getProjectWorkflowRunsParams,
    query: InsightsModel.getProjectWorkflowRunsQuery,
    response: {
      200: InsightsModel.getProjectWorkflowRunsResponse200,
      default: InsightsModel.getProjectWorkflowRunsResponsedefault,
    },
    detail: {
      tags: ['Insights'],
      summary: 'Get recent runs of a workflow',
      description:
        'Get recent runs of a workflow. Runs going back at most 90 days are returned. Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.',
      operationId: 'getProjectWorkflowRuns',
    },
  })
  .get('/insights/:project-slug/workflows/:workflow-name/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.getProjectWorkflowJobMetricsParams,
    query: InsightsModel.getProjectWorkflowJobMetricsQuery,
    response: {
      200: InsightsModel.getProjectWorkflowJobMetricsResponse200,
      default: InsightsModel.getProjectWorkflowJobMetricsResponsedefault,
    },
    detail: {
      tags: ['Insights'],
      summary: "Get summary metrics for a project workflow's jobs.",
      description:
        "Get summary metrics for a project workflow's jobs. Job runs going back at most 90 days are included in the aggregation window. Metrics are refreshed daily, and thus may not include executions from the last 24 hours. Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.",
      operationId: 'getProjectWorkflowJobMetrics',
    },
  })
  .get('/insights/:project-slug/workflows/:workflow-name/summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.getWorkflowSummaryParams,
    query: InsightsModel.getWorkflowSummaryQuery,
    response: {
      200: InsightsModel.getWorkflowSummaryResponse200,
      default: InsightsModel.getWorkflowSummaryResponsedefault,
    },
    detail: {
      tags: ['Insights'],
      summary: 'Get metrics and trends for workflows',
      description:
        'Get the metrics and trends for a particular workflow on a single branch or all branches',
      operationId: 'getWorkflowSummary',
    },
  })
  .get('/insights/:project-slug/workflows/:workflow-name/test-metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.getProjectWorkflowTestMetricsParams,
    query: InsightsModel.getProjectWorkflowTestMetricsQuery,
    response: {
      200: InsightsModel.getProjectWorkflowTestMetricsResponse200,
      default: InsightsModel.getProjectWorkflowTestMetricsResponsedefault,
    },
    detail: {
      tags: ['Insights'],
      summary: "Get test metrics for a project's workflows",
      description:
        "Get test metrics for a project's workflows. Currently tests metrics are calculated based on 10 most recent workflow runs.",
      operationId: 'getProjectWorkflowTestMetrics',
    },
  })
