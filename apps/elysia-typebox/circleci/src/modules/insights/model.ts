import { t, type UnwrapSchema } from 'elysia'

export const InsightsModel = {
  getProjectWorkflowsPageDataParams: t.Object({ 'project-slug': t.String() }),
  getProjectWorkflowsPageDataQuery: t.Object({
    'reporting-window': t.Optional(
      t.UnionEnum(
        ['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'],
        { default: undefined },
      ),
    ),
    branches: t.Optional(t.ObjectString({})),
    'workflow-names': t.Optional(t.ObjectString({})),
  }),
  getProjectWorkflowsPageDataResponse200: t.Object({
    org_id: t.Optional(t.Unknown()),
    project_id: t.Optional(t.Unknown()),
    project_data: t.Optional(
      t.Object(
        {
          metrics: t.Object(
            {
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              total_duration_secs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Total duration, in seconds.',
              }),
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The total credits consumed over the current timeseries interval.',
              }),
              success_rate: t.Number({ format: 'float' }),
              throughput: t.Number({
                format: 'float',
                description: 'The average number of runs per day.',
              }),
            },
            { description: 'Metrics aggregated across all workflows and branches for a project.' },
          ),
          trends: t.Object(
            {
              total_runs: t.Number({
                format: 'float',
                description: 'The trend value for total number of runs.',
              }),
              total_duration_secs: t.Number({
                format: 'float',
                description: 'Trend value for total duration.',
              }),
              total_credits_used: t.Number({
                format: 'float',
                description: 'The trend value for total credits consumed.',
              }),
              success_rate: t.Number({
                format: 'float',
                description: 'The trend value for the success rate.',
              }),
              throughput: t.Number({
                format: 'float',
                description: 'Trend value for the average number of runs per day.',
              }),
            },
            {
              description:
                'Metric trends aggregated across all workflows and branches for a project.',
            },
          ),
        },
        { description: 'Metrics and trends data aggregated for a given project.' },
      ),
    ),
    project_workflow_data: t.Optional(
      t.Array(
        t.Object({
          workflow_name: t.String({
            example: 'build-and-test',
            description: 'The name of the workflow.',
          }),
          metrics: t.Object(
            {
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The total credits consumed over the current timeseries interval.',
              }),
              p95_duration_secs: t.Number({
                format: 'float',
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              success_rate: t.Number({ format: 'float' }),
            },
            { description: 'Metrics aggregated across a workflow or branchfor a project.' },
          ),
          trends: t.Object(
            {
              total_credits_used: t.Number({
                format: 'float',
                description: 'The trend value for total credits consumed.',
              }),
              p95_duration_secs: t.Number({
                format: 'float',
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: t.Number({
                format: 'float',
                description: 'The trend value for total number of runs.',
              }),
              success_rate: t.Number({
                format: 'float',
                description: 'The trend value for the success rate.',
              }),
            },
            { description: 'Trends aggregated across a workflow or branch for a project.' },
          ),
        }),
        { description: 'A list of metrics and trends data for workflows for a given project.' },
      ),
    ),
    project_workflow_branch_data: t.Optional(
      t.Array(
        t.Object({
          workflow_name: t.String({
            example: 'build-and-test',
            description: 'The name of the workflow.',
          }),
          branch: t.String({
            example: 'main',
            description: "The VCS branch of a workflow's trigger.",
          }),
          metrics: t.Object(
            {
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The total credits consumed over the current timeseries interval.',
              }),
              p95_duration_secs: t.Number({
                format: 'float',
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              success_rate: t.Number({ format: 'float' }),
            },
            { description: 'Metrics aggregated across a workflow or branchfor a project.' },
          ),
          trends: t.Object(
            {
              total_credits_used: t.Number({
                format: 'float',
                description: 'The trend value for total credits consumed.',
              }),
              p95_duration_secs: t.Number({
                format: 'float',
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: t.Number({
                format: 'float',
                description: 'The trend value for total number of runs.',
              }),
              success_rate: t.Number({
                format: 'float',
                description: 'The trend value for the success rate.',
              }),
            },
            { description: 'Trends aggregated across a workflow or branch for a project.' },
          ),
        }),
        { description: 'A list of metrics and trends data for branches for a given project.' },
      ),
    ),
    all_branches: t.Optional(
      t.Array(
        t.String({ example: 'main', description: "The VCS branch of a workflow's trigger." }),
        { description: 'A list of all the branches for a given project.' },
      ),
    ),
    all_workflows: t.Optional(
      t.Array(t.String({ example: 'build-and-test', description: 'The name of the workflow.' }), {
        description: 'A list of all the workflows for a given project.',
      }),
    ),
  }),
  getProjectWorkflowsPageDataResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getProjectWorkflowsPageDataByFiltersParams: t.Object({ 'project-slug': t.String() }),
  getProjectWorkflowsPageDataByFiltersBody: t.Object(
    {
      'reporting-window': t.Optional(
        t.UnionEnum(
          ['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'],
          {
            example: 'last-90-days',
            description:
              'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
            default: undefined,
          },
        ),
      ),
      branches: t.Optional(
        t.Array(t.String(), {
          example: ['main', 'feature'],
          description:
            "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
        }),
      ),
      'workflow-names': t.Optional(
        t.Array(t.String(), {
          example: ['build', 'test-and-deploy'],
          description:
            'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
        }),
      ),
    },
    { description: 'Filters for the project summary metrics and trends.' },
  ),
  getProjectWorkflowsPageDataByFiltersResponse200: t.Object({
    org_id: t.Optional(t.Unknown()),
    project_id: t.Optional(t.Unknown()),
    project_data: t.Optional(
      t.Object(
        {
          metrics: t.Object(
            {
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              total_duration_secs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Total duration, in seconds.',
              }),
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The total credits consumed over the current timeseries interval.',
              }),
              success_rate: t.Number({ format: 'float' }),
              throughput: t.Number({
                format: 'float',
                description: 'The average number of runs per day.',
              }),
            },
            { description: 'Metrics aggregated across all workflows and branches for a project.' },
          ),
          trends: t.Object(
            {
              total_runs: t.Number({
                format: 'float',
                description: 'The trend value for total number of runs.',
              }),
              total_duration_secs: t.Number({
                format: 'float',
                description: 'Trend value for total duration.',
              }),
              total_credits_used: t.Number({
                format: 'float',
                description: 'The trend value for total credits consumed.',
              }),
              success_rate: t.Number({
                format: 'float',
                description: 'The trend value for the success rate.',
              }),
              throughput: t.Number({
                format: 'float',
                description: 'Trend value for the average number of runs per day.',
              }),
            },
            {
              description:
                'Metric trends aggregated across all workflows and branches for a project.',
            },
          ),
        },
        { description: 'Metrics and trends data aggregated for a given project.' },
      ),
    ),
    project_workflow_data: t.Optional(
      t.Array(
        t.Object({
          workflow_name: t.String({
            example: 'build-and-test',
            description: 'The name of the workflow.',
          }),
          metrics: t.Object(
            {
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The total credits consumed over the current timeseries interval.',
              }),
              p95_duration_secs: t.Number({
                format: 'float',
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              success_rate: t.Number({ format: 'float' }),
            },
            { description: 'Metrics aggregated across a workflow or branchfor a project.' },
          ),
          trends: t.Object(
            {
              total_credits_used: t.Number({
                format: 'float',
                description: 'The trend value for total credits consumed.',
              }),
              p95_duration_secs: t.Number({
                format: 'float',
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: t.Number({
                format: 'float',
                description: 'The trend value for total number of runs.',
              }),
              success_rate: t.Number({
                format: 'float',
                description: 'The trend value for the success rate.',
              }),
            },
            { description: 'Trends aggregated across a workflow or branch for a project.' },
          ),
        }),
        { description: 'A list of metrics and trends data for workflows for a given project.' },
      ),
    ),
    project_workflow_branch_data: t.Optional(
      t.Array(
        t.Object({
          workflow_name: t.String({
            example: 'build-and-test',
            description: 'The name of the workflow.',
          }),
          branch: t.String({
            example: 'main',
            description: "The VCS branch of a workflow's trigger.",
          }),
          metrics: t.Object(
            {
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The total credits consumed over the current timeseries interval.',
              }),
              p95_duration_secs: t.Number({
                format: 'float',
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              success_rate: t.Number({ format: 'float' }),
            },
            { description: 'Metrics aggregated across a workflow or branchfor a project.' },
          ),
          trends: t.Object(
            {
              total_credits_used: t.Number({
                format: 'float',
                description: 'The trend value for total credits consumed.',
              }),
              p95_duration_secs: t.Number({
                format: 'float',
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: t.Number({
                format: 'float',
                description: 'The trend value for total number of runs.',
              }),
              success_rate: t.Number({
                format: 'float',
                description: 'The trend value for the success rate.',
              }),
            },
            { description: 'Trends aggregated across a workflow or branch for a project.' },
          ),
        }),
        { description: 'A list of metrics and trends data for branches for a given project.' },
      ),
    ),
    all_branches: t.Optional(
      t.Array(
        t.String({ example: 'main', description: "The VCS branch of a workflow's trigger." }),
        { description: 'A list of all the branches for a given project.' },
      ),
    ),
    all_workflows: t.Optional(
      t.Array(t.String({ example: 'build-and-test', description: 'The name of the workflow.' }), {
        description: 'A list of all the workflows for a given project.',
      }),
    ),
  }),
  getProjectWorkflowsPageDataByFiltersResponsedefault: t.Object({
    message: t.Optional(t.String()),
  }),
  getJobTimeseriesParams: t.Object({ 'project-slug': t.String(), 'workflow-name': t.String() }),
  getJobTimeseriesQuery: t.Object({
    branch: t.Optional(t.String()),
    granularity: t.Optional(t.UnionEnum(['daily', 'hourly'], { default: undefined })),
    'start-date': t.Optional(t.Date()),
    'end-date': t.Optional(t.Date()),
  }),
  getJobTimeseriesResponse200: t.Object(
    {
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
      items: t.Array(
        t.Object({
          name: t.String({ example: 'build-and-test', description: 'The name of the workflow.' }),
          min_started_at: t.Date({
            description: 'The start time for the earliest execution included in the metrics.',
          }),
          max_ended_at: t.Date({
            description: 'The end time of the last execution included in the metrics.',
          }),
          timestamp: t.Date({ description: 'The start of the interval for timeseries metrics.' }),
          metrics: t.Object(
            {
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              failed_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of failed runs.',
              }),
              successful_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of successful runs.',
              }),
              throughput: t.Number({
                format: 'float',
                description: 'The average number of runs per day.',
              }),
              median_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The median credits consumed over the current timeseries interval.',
              }),
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The total credits consumed over the current timeseries interval.',
              }),
              duration_metrics: t.Object(
                {
                  min: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The minimum duration, in seconds, among a group of runs.',
                  }),
                  median: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The median duration, in seconds, among a group of runs.',
                  }),
                  max: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The max duration, in seconds, among a group of runs.',
                  }),
                  p95: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The 95th percentile duration, in seconds, among a group of runs.',
                  }),
                  total: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The total duration, in seconds, added across a group of runs.',
                  }),
                },
                { description: 'Metrics relating to the duration of runs for a workflow.' },
              ),
            },
            { description: "Metrics relating to a workflow's runs." },
          ),
        }),
        { description: 'Aggregate metrics for a workflow at a time granularity' },
      ),
    },
    { description: 'Project level timeseries metrics response' },
  ),
  getJobTimeseriesResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getOrgSummaryDataParams: t.Object({ 'org-slug': t.String() }),
  getOrgSummaryDataQuery: t.Object({
    'reporting-window': t.Optional(
      t.UnionEnum(
        ['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'],
        { default: undefined },
      ),
    ),
    'project-names': t.Optional(t.ObjectString({})),
  }),
  getOrgSummaryDataResponse200: t.Object(
    {
      org_data: t.Object(
        {
          metrics: t.Object(
            {
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              total_duration_secs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Total duration, in seconds.',
              }),
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The total credits consumed over the current timeseries interval.',
              }),
              success_rate: t.Number({ format: 'float' }),
              throughput: t.Number({
                format: 'float',
                description: 'The average number of runs per day.',
              }),
            },
            { description: 'Metrics for a single org metrics.' },
          ),
          trends: t.Object(
            {
              total_runs: t.Number({
                format: 'float',
                description: 'The trend value for total number of runs.',
              }),
              total_duration_secs: t.Number({
                format: 'float',
                description: 'Trend value for total duration.',
              }),
              total_credits_used: t.Number({
                format: 'float',
                description: 'The trend value for total credits consumed.',
              }),
              success_rate: t.Number({
                format: 'float',
                description: 'The trend value for the success rate.',
              }),
              throughput: t.Number({
                format: 'float',
                description: 'Trend value for the average number of runs per day.',
              }),
            },
            { description: 'Trends for a single org.' },
          ),
        },
        { description: 'Aggregated metrics for an org, with trends.' },
      ),
      org_project_data: t.Array(
        t.Object({
          project_name: t.String({
            example: 'api-preview-docs',
            description: 'The name of the project.',
          }),
          metrics: t.Object(
            {
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The total credits consumed over the current timeseries interval.',
              }),
              total_duration_secs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Total duration, in seconds.',
              }),
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              success_rate: t.Number({ format: 'float' }),
            },
            { description: 'Metrics for a single project, across all branches.' },
          ),
          trends: t.Object(
            {
              total_credits_used: t.Number({
                format: 'float',
                description: 'The trend value for total credits consumed.',
              }),
              total_duration_secs: t.Number({
                format: 'float',
                description: 'Trend value for total duration.',
              }),
              total_runs: t.Number({
                format: 'float',
                description: 'The trend value for total number of runs.',
              }),
              success_rate: t.Number({
                format: 'float',
                description: 'The trend value for the success rate.',
              }),
            },
            { description: 'Trends for a single project, across all branches.' },
          ),
        }),
        { description: 'Metrics for a single project, across all branches' },
      ),
      all_projects: t.Array(t.String(), {
        description: 'A list of all the project names in the organization.',
      }),
    },
    { description: 'Summary metrics with trends for the entire org, and for each project.' },
  ),
  getOrgSummaryDataResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getAllInsightsBranchesParams: t.Object({ 'project-slug': t.String() }),
  getAllInsightsBranchesQuery: t.Object({ 'workflow-name': t.Optional(t.String()) }),
  getAllInsightsBranchesResponse200: t.Object(
    {
      org_id: t.Unknown(),
      project_id: t.Unknown(),
      branches: t.Array(
        t.String({ example: 'main', description: "The VCS branch of a workflow's trigger." }),
        { description: 'A list of all the branches for a given project.' },
      ),
    },
    { description: 'Project branches response.' },
  ),
  getAllInsightsBranchesResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getFlakyTestsParams: t.Object({ 'project-slug': t.String() }),
  getFlakyTestsResponse200: t.Object(
    {
      'flaky-tests': t.Array(
        t.Object({
          'time-wasted': t.Optional(
            t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
          ),
          'workflow-created-at': t.String({
            description: 'The date and time when workflow was created.',
          }),
          'workflow-id': t.Unknown(),
          classname: t.String({ description: 'The class the test belongs to.' }),
          'pipeline-number': t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The number of the pipeline.',
          }),
          'workflow-name': t.String({ description: 'The name of the workflow.' }),
          'test-name': t.String({ description: 'The name of the test.' }),
          'job-name': t.String({ description: 'The name of the job.' }),
          'job-number': t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The number of the job.',
          }),
          'times-flaked': t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The number of times the test flaked.',
          }),
          source: t.String({ description: 'The source of the test.' }),
          file: t.String({ description: 'The file the test belongs to.' }),
        }),
        {
          description:
            'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
        },
      ),
      'total-flaky-tests': t.Number({
        format: 'double',
        example: 5,
        description:
          'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
      }),
    },
    { description: 'Flaky tests response' },
  ),
  getFlakyTestsResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getProjectWorkflowMetricsParams: t.Object({ 'project-slug': t.String() }),
  getProjectWorkflowMetricsQuery: t.Object({
    'page-token': t.Optional(t.String()),
    'all-branches': t.Optional(t.Boolean()),
    branch: t.Optional(t.String()),
    'reporting-window': t.Optional(
      t.UnionEnum(
        ['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'],
        { default: undefined },
      ),
    ),
  }),
  getProjectWorkflowMetricsResponse200: t.Object(
    {
      items: t.Array(
        t.Object({
          name: t.String({ example: 'build-and-test', description: 'The name of the workflow.' }),
          metrics: t.Object(
            {
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              successful_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of successful runs.',
              }),
              mttr: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The mean time to recovery (mean time between failures and their next success) in seconds.',
              }),
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
              }),
              failed_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of failed runs.',
              }),
              success_rate: t.Number({ format: 'float' }),
              duration_metrics: t.Object(
                {
                  min: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The minimum duration, in seconds, among a group of runs.',
                  }),
                  mean: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The mean duration, in seconds, among a group of runs.',
                  }),
                  median: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The median duration, in seconds, among a group of runs.',
                  }),
                  p95: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The 95th percentile duration, in seconds, among a group of runs.',
                  }),
                  max: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The max duration, in seconds, among a group of runs.',
                  }),
                  standard_deviation: t.Number({
                    format: 'float',
                    description: 'The standard deviation, in seconds, among a group of runs.',
                  }),
                },
                { description: 'Metrics relating to the duration of runs for a workflow.' },
              ),
              total_recoveries: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of recovered workflow executions per day.',
              }),
              throughput: t.Number({
                format: 'float',
                description: 'The average number of runs per day.',
              }),
            },
            { description: "Metrics relating to a workflow's runs." },
          ),
          window_start: t.Date({
            description: 'The timestamp of the first build within the requested reporting window.',
          }),
          window_end: t.Date({
            description: 'The timestamp of the last build within the requested reporting window.',
          }),
          project_id: t.Unknown(),
        }),
        { description: 'Workflow summary metrics.' },
      ),
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    },
    { description: 'Paginated workflow summary metrics.' },
  ),
  getProjectWorkflowMetricsResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getProjectWorkflowRunsParams: t.Object({
    'project-slug': t.String(),
    'workflow-name': t.String(),
  }),
  getProjectWorkflowRunsQuery: t.Object({
    'all-branches': t.Optional(t.Boolean()),
    branch: t.Optional(t.String()),
    'page-token': t.Optional(t.String()),
    'start-date': t.Optional(t.Date()),
    'end-date': t.Optional(t.Date()),
  }),
  getProjectWorkflowRunsResponse200: t.Object(
    {
      items: t.Array(
        t.Object({
          id: t.String({ format: 'uuid', description: 'The unique ID of the workflow.' }),
          branch: t.String({
            example: 'main',
            description: "The VCS branch of a Workflow's trigger.",
          }),
          duration: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The duration in seconds of a run.',
          }),
          created_at: t.Date({ description: 'The date and time the workflow was created.' }),
          stopped_at: t.Date({ description: 'The date and time the workflow stopped.' }),
          credits_used: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description:
              'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
          }),
          status: t.UnionEnum(['success', 'failed', 'error', 'canceled', 'unauthorized'], {
            description: 'Workflow status.',
            default: undefined,
          }),
          is_approval: t.Boolean({
            example: false,
            description:
              'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
          }),
        }),
        { description: 'Recent workflow runs.' },
      ),
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    },
    { description: 'Paginated recent workflow runs.' },
  ),
  getProjectWorkflowRunsResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getProjectWorkflowJobMetricsParams: t.Object({
    'project-slug': t.String(),
    'workflow-name': t.String(),
  }),
  getProjectWorkflowJobMetricsQuery: t.Object({
    'page-token': t.Optional(t.String()),
    'all-branches': t.Optional(t.Boolean()),
    branch: t.Optional(t.String()),
    'reporting-window': t.Optional(
      t.UnionEnum(
        ['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'],
        { default: undefined },
      ),
    ),
    'job-name': t.Optional(t.String()),
  }),
  getProjectWorkflowJobMetricsResponse200: t.Object(
    {
      items: t.Array(
        t.Object({
          name: t.String({ description: 'The name of the job.' }),
          metrics: t.Object(
            {
              total_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
              failed_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of failed runs.',
              }),
              successful_runs: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of successful runs.',
              }),
              duration_metrics: t.Object(
                {
                  min: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The minimum duration, in seconds, among a group of runs.',
                  }),
                  mean: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The mean duration, in seconds, among a group of runs.',
                  }),
                  median: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The median duration, in seconds, among a group of runs.',
                  }),
                  p95: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The 95th percentile duration, in seconds, among a group of runs.',
                  }),
                  max: t.Integer({
                    format: 'int64',
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'The max duration, in seconds, among a group of runs.',
                  }),
                  standard_deviation: t.Number({
                    format: 'float',
                    description: 'The standard deviation, in seconds, among a group of runs.',
                  }),
                },
                { description: 'Metrics relating to the duration of runs for a workflow job.' },
              ),
              success_rate: t.Number({ format: 'float' }),
              total_credits_used: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description:
                  'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
              }),
              throughput: t.Number({
                format: 'float',
                description: 'The average number of runs per day.',
              }),
            },
            { description: "Metrics relating to a workflow job's runs." },
          ),
          window_start: t.Date({
            description: 'The timestamp of the first build within the requested reporting window.',
          }),
          window_end: t.Date({
            description: 'The timestamp of the last build within the requested reporting window.',
          }),
        }),
        { description: 'Job summary metrics.' },
      ),
      next_page_token: t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    },
    { description: 'Paginated workflow job summary metrics.' },
  ),
  getProjectWorkflowJobMetricsResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getWorkflowSummaryParams: t.Object({ 'project-slug': t.String(), 'workflow-name': t.String() }),
  getWorkflowSummaryQuery: t.Object({
    'all-branches': t.Optional(t.Boolean()),
    branch: t.Optional(t.String()),
  }),
  getWorkflowSummaryResponse200: t.Object(
    {
      metrics: t.Object(
        {
          total_runs: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description:
              'The total number of runs, including runs that are still on-hold or running.',
          }),
          successful_runs: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The number of successful runs.',
          }),
          mttr: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description:
              'The mean time to recovery (mean time between failures and their next success) in seconds.',
          }),
          total_credits_used: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description:
              'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
          }),
          failed_runs: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The number of failed runs.',
          }),
          success_rate: t.Number({ format: 'float' }),
          completed_runs: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The number of runs that ran to completion within the aggregation window',
          }),
          window_start: t.Date({
            description: 'The timestamp of the first build within the requested reporting window.',
          }),
          duration_metrics: t.Object(
            {
              min: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The minimum duration, in seconds, among a group of runs.',
              }),
              mean: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The mean duration, in seconds, among a group of runs.',
              }),
              median: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The median duration, in seconds, among a group of runs.',
              }),
              p95: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The 95th percentile duration, in seconds, among a group of runs.',
              }),
              max: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The max duration, in seconds, among a group of runs.',
              }),
              standard_deviation: t.Number({
                format: 'float',
                description: 'The standard deviation, in seconds, among a group of runs.',
              }),
            },
            { description: 'Metrics relating to the duration of runs for a workflow.' },
          ),
          window_end: t.Date({
            description: 'The timestamp of the last build within the requested reporting window.',
          }),
          throughput: t.Number({
            format: 'float',
            description: 'The average number of runs per day.',
          }),
        },
        { description: 'Metrics aggregated across a workflow for a given time window.' },
      ),
      trends: t.Object(
        {
          total_runs: t.Number({
            format: 'float',
            description: 'The trend value for total number of runs.',
          }),
          failed_runs: t.Number({
            format: 'float',
            description: 'The trend value for number of failed runs.',
          }),
          success_rate: t.Number({
            format: 'float',
            description: 'The trend value for the success rate.',
          }),
          p95_duration_secs: t.Number({
            format: 'float',
            description:
              'Trend value for the 95th percentile duration for a workflow for a given time window.',
          }),
          median_duration_secs: t.Number({
            format: 'float',
            description:
              'Trend value for the 50th percentile duration for a workflow for a given time window.',
          }),
          total_credits_used: t.Number({
            format: 'float',
            description: 'The trend value for total credits consumed.',
          }),
          mttr: t.Number({
            format: 'float',
            description:
              'trend for mean time to recovery (mean time between failures and their next success).',
          }),
          throughput: t.Number({
            format: 'float',
            description: 'Trend value for the average number of runs per day.',
          }),
        },
        { description: 'Trends for aggregated metrics across a workflow for a given time window.' },
      ),
      workflow_names: t.Array(t.String(), {
        description: 'A list of all the workflow names for a given project.',
      }),
    },
    { description: 'Workflow level aggregated metrics and trends response' },
  ),
  getWorkflowSummaryResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getProjectWorkflowTestMetricsParams: t.Object({
    'project-slug': t.String(),
    'workflow-name': t.String(),
  }),
  getProjectWorkflowTestMetricsQuery: t.Object({
    branch: t.Optional(t.String()),
    'all-branches': t.Optional(t.Boolean()),
  }),
  getProjectWorkflowTestMetricsResponse200: t.Object(
    {
      average_test_count: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The average number of tests executed per run',
      }),
      most_failed_tests: t.Array(
        t.Object({
          p95_duration: t.Number({
            format: 'double',
            description: 'The 95th percentile duration, in seconds, among a group of test runs.',
          }),
          total_runs: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The total number of times the test was run.',
          }),
          classname: t.String({ description: 'The class the test belongs to.' }),
          failed_runs: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The number of times the test failed',
          }),
          flaky: t.Boolean({ description: 'Whether the test is flaky.' }),
          source: t.String({ description: 'The source of the test.' }),
          file: t.String({ description: 'The file the test belongs to.' }),
          job_name: t.String({ description: 'The name of the job.' }),
          test_name: t.String({ description: 'The name of the test.' }),
        }),
        { description: 'Metrics for the most frequently failing tests' },
      ),
      most_failed_tests_extra: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'The number of tests with the same success rate being omitted from most_failed_tests',
      }),
      slowest_tests: t.Array(
        t.Object({
          p95_duration: t.Number({
            format: 'double',
            description: 'The 95th percentile duration, in seconds, among a group of test runs.',
          }),
          total_runs: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The total number of times the test was run.',
          }),
          classname: t.String({ description: 'The class the test belongs to.' }),
          failed_runs: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The number of times the test failed',
          }),
          flaky: t.Boolean({ description: 'Whether the test is flaky.' }),
          source: t.String({ description: 'The source of the test.' }),
          file: t.String({ description: 'The file the test belongs to.' }),
          job_name: t.String({ description: 'The name of the job.' }),
          test_name: t.String({ description: 'The name of the test.' }),
        }),
        { description: 'Metrics for the slowest running tests' },
      ),
      slowest_tests_extra: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'The number of tests with the same duration rate being omitted from slowest_tests',
      }),
      total_test_runs: t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'The total number of test runs',
      }),
      test_runs: t.Array(
        t.Object({
          pipeline_number: t.Integer({
            format: 'int64',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'The number of the pipeline associated with the provided test counts',
          }),
          workflow_id: t.Unknown(),
          success_rate: t.Number({
            format: 'float',
            description: 'The success rate calculated from test counts',
          }),
          test_counts: t.Object(
            {
              error: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of tests with the error status',
              }),
              failure: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of tests with the failure status',
              }),
              skipped: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of tests with the skipped status',
              }),
              success: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The number of tests with the success status',
              }),
              total: t.Integer({
                format: 'int64',
                minimum: 0,
                maximum: 9007199254740991,
                description: 'The total number of tests',
              }),
            },
            { description: 'Test counts for a given pipeline number' },
          ),
        }),
        { description: 'Test counts grouped by pipeline number and workflow id' },
      ),
    },
    { description: 'Project level test metrics response' },
  ),
  getProjectWorkflowTestMetricsResponsedefault: t.Object({ message: t.Optional(t.String()) }),
} as const

export type InsightsModel = {
  [k in keyof typeof InsightsModel]: UnwrapSchema<(typeof InsightsModel)[k]>
}
