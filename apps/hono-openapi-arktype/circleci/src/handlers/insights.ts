import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const insightsHandler = new Hono()
  .get(
    '/insights/pages/:project-slug/summary',
    describeRoute({
      summary: "Get summary metrics and trends for a project across it's workflows and branches",
      description:
        'Get summary metrics and trends for a project at workflow and branch level.\n             Workflow runs going back at most 90 days are included in the aggregation window.\n             Trends are only supported upto last 30 days.\n             Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.',
      tags: ['Insights'],
      operationId: 'getProjectWorkflowsPageData',
      responses: {
        '200': {
          description: 'Aggregated summary metrics and trends by workflow and branches',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'org_id?': type('unknown').describe('The unique ID of the organization'),
                  'project_id?': type('unknown').describe('The unique ID of the project'),
                  'project_data?': type({
                    metrics: type({
                      total_runs: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe(
                          'The total number of runs, including runs that are still on-hold or running.',
                        ),
                      total_duration_secs: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('Total duration, in seconds.'),
                      total_credits_used: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe(
                          'The total credits consumed over the current timeseries interval.',
                        ),
                      success_rate: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      throughput: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The average number of runs per day.'),
                    }).describe(
                      'Metrics aggregated across all workflows and branches for a project.',
                    ),
                    trends: type({
                      total_runs: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The trend value for total number of runs.'),
                      total_duration_secs: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('Trend value for total duration.'),
                      total_credits_used: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The trend value for total credits consumed.'),
                      success_rate: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The trend value for the success rate.'),
                      throughput: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('Trend value for the average number of runs per day.'),
                    }).describe(
                      'Metric trends aggregated across all workflows and branches for a project.',
                    ),
                  }).describe('Metrics and trends data aggregated for a given project.'),
                  'project_workflow_data?': type(
                    type({
                      workflow_name: type('string').describe('The name of the workflow.'),
                      metrics: type({
                        total_credits_used: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total credits consumed over the current timeseries interval.',
                          ),
                        p95_duration_secs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The 95th percentile duration among a group of workflow runs.'),
                        total_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total number of runs, including runs that are still on-hold or running.',
                          ),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      }).describe('Metrics aggregated across a workflow or branchfor a project.'),
                      trends: type({
                        total_credits_used: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for total credits consumed.'),
                        p95_duration_secs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The 95th percentile duration among a group of workflow runs.'),
                        total_runs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for total number of runs.'),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for the success rate.'),
                      }).describe('Trends aggregated across a workflow or branch for a project.'),
                    }),
                  )
                    .array()
                    .describe(
                      'A list of metrics and trends data for workflows for a given project.',
                    ),
                  'project_workflow_branch_data?': type(
                    type({
                      workflow_name: type('string').describe('The name of the workflow.'),
                      branch: type('string').describe("The VCS branch of a workflow's trigger."),
                      metrics: type({
                        total_credits_used: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total credits consumed over the current timeseries interval.',
                          ),
                        p95_duration_secs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The 95th percentile duration among a group of workflow runs.'),
                        total_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total number of runs, including runs that are still on-hold or running.',
                          ),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      }).describe('Metrics aggregated across a workflow or branchfor a project.'),
                      trends: type({
                        total_credits_used: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for total credits consumed.'),
                        p95_duration_secs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The 95th percentile duration among a group of workflow runs.'),
                        total_runs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for total number of runs.'),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for the success rate.'),
                      }).describe('Trends aggregated across a workflow or branch for a project.'),
                    }),
                  )
                    .array()
                    .describe(
                      'A list of metrics and trends data for branches for a given project.',
                    ),
                  'all_branches?': type(
                    type('string').describe("The VCS branch of a workflow's trigger."),
                  )
                    .array()
                    .describe('A list of all the branches for a given project.'),
                  'all_workflows?': type(type('string').describe('The name of the workflow.'))
                    .array()
                    .describe('A list of all the workflows for a given project.'),
                }),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'project-slug': 'string' })),
    validator(
      'query',
      type({
        'reporting-window?':
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        'branches?': type({}),
        'workflow-names?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/insights/pages/:project-slug/summary',
    describeRoute({
      summary:
        'Get summary metrics and trends for a project across its workflows and branches, with the filters in the request body',
      description:
        'Same as getProjectWorkflowsPageData, but takes reporting-window, branches and workflow-names in a JSON request body instead of the query string.\n             Workflow runs going back at most 90 days are included in the aggregation window.\n             Trends are only supported upto last 30 days.\n             Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.',
      tags: ['Insights'],
      operationId: 'getProjectWorkflowsPageDataByFilters',
      responses: {
        '200': {
          description: 'Aggregated summary metrics and trends by workflow and branches',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'org_id?': type('unknown').describe('The unique ID of the organization'),
                  'project_id?': type('unknown').describe('The unique ID of the project'),
                  'project_data?': type({
                    metrics: type({
                      total_runs: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe(
                          'The total number of runs, including runs that are still on-hold or running.',
                        ),
                      total_duration_secs: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('Total duration, in seconds.'),
                      total_credits_used: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe(
                          'The total credits consumed over the current timeseries interval.',
                        ),
                      success_rate: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      throughput: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The average number of runs per day.'),
                    }).describe(
                      'Metrics aggregated across all workflows and branches for a project.',
                    ),
                    trends: type({
                      total_runs: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The trend value for total number of runs.'),
                      total_duration_secs: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('Trend value for total duration.'),
                      total_credits_used: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The trend value for total credits consumed.'),
                      success_rate: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The trend value for the success rate.'),
                      throughput: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('Trend value for the average number of runs per day.'),
                    }).describe(
                      'Metric trends aggregated across all workflows and branches for a project.',
                    ),
                  }).describe('Metrics and trends data aggregated for a given project.'),
                  'project_workflow_data?': type(
                    type({
                      workflow_name: type('string').describe('The name of the workflow.'),
                      metrics: type({
                        total_credits_used: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total credits consumed over the current timeseries interval.',
                          ),
                        p95_duration_secs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The 95th percentile duration among a group of workflow runs.'),
                        total_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total number of runs, including runs that are still on-hold or running.',
                          ),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      }).describe('Metrics aggregated across a workflow or branchfor a project.'),
                      trends: type({
                        total_credits_used: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for total credits consumed.'),
                        p95_duration_secs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The 95th percentile duration among a group of workflow runs.'),
                        total_runs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for total number of runs.'),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for the success rate.'),
                      }).describe('Trends aggregated across a workflow or branch for a project.'),
                    }),
                  )
                    .array()
                    .describe(
                      'A list of metrics and trends data for workflows for a given project.',
                    ),
                  'project_workflow_branch_data?': type(
                    type({
                      workflow_name: type('string').describe('The name of the workflow.'),
                      branch: type('string').describe("The VCS branch of a workflow's trigger."),
                      metrics: type({
                        total_credits_used: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total credits consumed over the current timeseries interval.',
                          ),
                        p95_duration_secs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The 95th percentile duration among a group of workflow runs.'),
                        total_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total number of runs, including runs that are still on-hold or running.',
                          ),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      }).describe('Metrics aggregated across a workflow or branchfor a project.'),
                      trends: type({
                        total_credits_used: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for total credits consumed.'),
                        p95_duration_secs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The 95th percentile duration among a group of workflow runs.'),
                        total_runs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for total number of runs.'),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for the success rate.'),
                      }).describe('Trends aggregated across a workflow or branch for a project.'),
                    }),
                  )
                    .array()
                    .describe(
                      'A list of metrics and trends data for branches for a given project.',
                    ),
                  'all_branches?': type(
                    type('string').describe("The VCS branch of a workflow's trigger."),
                  )
                    .array()
                    .describe('A list of all the branches for a given project.'),
                  'all_workflows?': type(type('string').describe('The name of the workflow.'))
                    .array()
                    .describe('A list of all the workflows for a given project.'),
                }),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'project-slug': 'string' })),
    validator(
      'json',
      type({
        'reporting-window?': type(
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        ).describe(
          'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
        ),
        'branches?': type('string[]').describe(
          "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
        ),
        'workflow-names?': type('string[]').describe(
          'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
        ),
      }).describe('Filters for the project summary metrics and trends.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/time-series/:project-slug/workflows/:workflow-name/jobs',
    describeRoute({
      summary: 'Job timeseries data',
      description:
        'Get timeseries data for all jobs within a workflow. Hourly granularity data is only retained for 48 hours while daily granularity data is retained for 90 days.',
      tags: ['Insights'],
      operationId: 'getJobTimeseries',
      responses: {
        '200': {
          description: 'An array of timeseries data, one entry per job.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  next_page_token: type('string').describe(
                    'A token to pass as a `page-token` query parameter to return the next page of results.',
                  ),
                  items: type(
                    type({
                      name: type('string').describe('The name of the workflow.'),
                      min_started_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The start time for the earliest execution included in the metrics.',
                      ),
                      max_ended_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The end time of the last execution included in the metrics.'),
                      timestamp: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The start of the interval for timeseries metrics.'),
                      metrics: type({
                        total_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total number of runs, including runs that are still on-hold or running.',
                          ),
                        failed_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of failed runs.'),
                        successful_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of successful runs.'),
                        throughput: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The average number of runs per day.'),
                        median_credits_used: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The median credits consumed over the current timeseries interval.',
                          ),
                        total_credits_used: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total credits consumed over the current timeseries interval.',
                          ),
                        duration_metrics: type({
                          min: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The minimum duration, in seconds, among a group of runs.'),
                          median: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The median duration, in seconds, among a group of runs.'),
                          max: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The max duration, in seconds, among a group of runs.'),
                          p95: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe(
                              'The 95th percentile duration, in seconds, among a group of runs.',
                            ),
                          total: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe(
                              'The total duration, in seconds, added across a group of runs.',
                            ),
                        }).describe('Metrics relating to the duration of runs for a workflow.'),
                      }).describe("Metrics relating to a workflow's runs."),
                    }),
                  )
                    .array()
                    .describe('Aggregate metrics for a workflow at a time granularity'),
                }).describe('Project level timeseries metrics response'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'project-slug': 'string', 'workflow-name': 'string' })),
    validator(
      'query',
      type({
        'branch?': 'string',
        'granularity?': "'daily' | 'hourly'",
        'start-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:org-slug/summary',
    describeRoute({
      summary: 'Get summary metrics with trends for the entire org, and for each project.',
      description:
        'Gets aggregated summary metrics with trends for the entire org.\n              Also gets aggregated metrics and trends for each project belonging to the org.',
      tags: ['Insights'],
      operationId: 'getOrgSummaryData',
      responses: {
        '200': {
          description: "summary metrics with trends for an entire org and it's projects.",
          content: {
            'application/json': {
              schema: resolver(
                type({
                  org_data: type({
                    metrics: type({
                      total_runs: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe(
                          'The total number of runs, including runs that are still on-hold or running.',
                        ),
                      total_duration_secs: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('Total duration, in seconds.'),
                      total_credits_used: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe(
                          'The total credits consumed over the current timeseries interval.',
                        ),
                      success_rate: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38),
                      throughput: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The average number of runs per day.'),
                    }).describe('Metrics for a single org metrics.'),
                    trends: type({
                      total_runs: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The trend value for total number of runs.'),
                      total_duration_secs: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('Trend value for total duration.'),
                      total_credits_used: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The trend value for total credits consumed.'),
                      success_rate: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The trend value for the success rate.'),
                      throughput: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('Trend value for the average number of runs per day.'),
                    }).describe('Trends for a single org.'),
                  }).describe('Aggregated metrics for an org, with trends.'),
                  org_project_data: type(
                    type({
                      project_name: type('string').describe('The name of the project.'),
                      metrics: type({
                        total_credits_used: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total credits consumed over the current timeseries interval.',
                          ),
                        total_duration_secs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('Total duration, in seconds.'),
                        total_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total number of runs, including runs that are still on-hold or running.',
                          ),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      }).describe('Metrics for a single project, across all branches.'),
                      trends: type({
                        total_credits_used: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for total credits consumed.'),
                        total_duration_secs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('Trend value for total duration.'),
                        total_runs: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for total number of runs.'),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The trend value for the success rate.'),
                      }).describe('Trends for a single project, across all branches.'),
                    }),
                  )
                    .array()
                    .describe('Metrics for a single project, across all branches'),
                  all_projects: type('string[]').describe(
                    'A list of all the project names in the organization.',
                  ),
                }).describe(
                  'Summary metrics with trends for the entire org, and for each project.',
                ),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'org-slug': 'string' })),
    validator(
      'query',
      type({
        'reporting-window?':
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        'project-names?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/branches',
    describeRoute({
      summary: 'Get all branches for a project',
      description:
        'Get a list of all branches for a specified project. The list will only contain branches currently available within Insights. The maximum number of branches returned by this endpoint is 5,000.',
      tags: ['Insights'],
      operationId: 'getAllInsightsBranches',
      responses: {
        '200': {
          description: 'A list of branches for a project',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  org_id: type('unknown').describe('The unique ID of the organization'),
                  project_id: type('unknown').describe('The unique ID of the project'),
                  branches: type(type('string').describe("The VCS branch of a workflow's trigger."))
                    .array()
                    .describe('A list of all the branches for a given project.'),
                }).describe('Project branches response.'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'project-slug': 'string' })),
    validator('query', type({ 'workflow-name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/flaky-tests',
    describeRoute({
      summary: 'Get flaky tests for a project',
      description:
        'Get a list of flaky tests for a given project. Flaky tests are branch agnostic.\n             A flaky test is a test that passed and failed in the same commit.',
      tags: ['Insights'],
      operationId: 'getFlakyTests',
      responses: {
        '200': {
          description: 'A list of flaky tests for a project',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'flaky-tests': type(
                    type({
                      'time-wasted?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).and(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                      ),
                      'workflow-created-at': type('string').describe(
                        'The date and time when workflow was created.',
                      ),
                      'workflow-id': type('unknown').describe(
                        'The ID of the workflow associated with the provided test counts',
                      ),
                      classname: type('string').describe('The class the test belongs to.'),
                      'pipeline-number': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      )
                        .and(
                          type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                        )
                        .describe('The number of the pipeline.'),
                      'workflow-name': type('string').describe('The name of the workflow.'),
                      'test-name': type('string').describe('The name of the test.'),
                      'job-name': type('string').describe('The name of the job.'),
                      'job-number': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      )
                        .and(
                          type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                        )
                        .describe('The number of the job.'),
                      'times-flaked': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('The number of times the test flaked.'),
                      source: type('string').describe('The source of the test.'),
                      file: type('string').describe('The file the test belongs to.'),
                    }),
                  )
                    .array()
                    .describe(
                      'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
                    ),
                  'total-flaky-tests': type('number').describe(
                    'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
                  ),
                }).describe('Flaky tests response'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'project-slug': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows',
    describeRoute({
      summary: "Get summary metrics for a project's workflows",
      description:
        "Get summary metrics for a project's workflows.  Workflow runs going back at most 90 days are included in the aggregation window. Metrics are refreshed daily, and thus may not include executions from the last 24 hours.  Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.",
      tags: ['Insights'],
      operationId: 'getProjectWorkflowMetrics',
      responses: {
        '200': {
          description: 'A paginated list of summary metrics by workflow',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  items: type(
                    type({
                      name: type('string').describe('The name of the workflow.'),
                      metrics: type({
                        total_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total number of runs, including runs that are still on-hold or running.',
                          ),
                        successful_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of successful runs.'),
                        mttr: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The mean time to recovery (mean time between failures and their next success) in seconds.',
                          ),
                        total_credits_used: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                          ),
                        failed_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of failed runs.'),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                        duration_metrics: type({
                          min: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The minimum duration, in seconds, among a group of runs.'),
                          mean: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The mean duration, in seconds, among a group of runs.'),
                          median: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The median duration, in seconds, among a group of runs.'),
                          p95: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe(
                              'The 95th percentile duration, in seconds, among a group of runs.',
                            ),
                          max: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The max duration, in seconds, among a group of runs.'),
                          standard_deviation: type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38)
                            .describe('The standard deviation, in seconds, among a group of runs.'),
                        }).describe('Metrics relating to the duration of runs for a workflow.'),
                        total_recoveries: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of recovered workflow executions per day.'),
                        throughput: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The average number of runs per day.'),
                      }).describe("Metrics relating to a workflow's runs."),
                      window_start: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The timestamp of the first build within the requested reporting window.',
                      ),
                      window_end: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The timestamp of the last build within the requested reporting window.',
                      ),
                      project_id: type('unknown').describe('The unique ID of the project'),
                    }),
                  )
                    .array()
                    .describe('Workflow summary metrics.'),
                  next_page_token: type('string').describe(
                    'A token to pass as a `page-token` query parameter to return the next page of results.',
                  ),
                }).describe('Paginated workflow summary metrics.'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'project-slug': 'string' })),
    validator(
      'query',
      type({
        'page-token?': 'string',
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': 'string',
        'reporting-window?':
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name',
    describeRoute({
      summary: 'Get recent runs of a workflow',
      description:
        'Get recent runs of a workflow. Runs going back at most 90 days are returned. Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.',
      tags: ['Insights'],
      operationId: 'getProjectWorkflowRuns',
      responses: {
        '200': {
          description: 'A paginated list of recent workflow runs',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  items: type(
                    type({
                      id: type('string.uuid').describe('The unique ID of the workflow.'),
                      branch: type('string').describe("The VCS branch of a Workflow's trigger."),
                      duration: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('The duration in seconds of a run.'),
                      created_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date and time the workflow was created.'),
                      stopped_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date and time the workflow stopped.'),
                      credits_used: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe(
                          'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                        ),
                      status: type(
                        "'success' | 'failed' | 'error' | 'canceled' | 'unauthorized'",
                      ).describe('Workflow status.'),
                      is_approval: type('boolean').describe(
                        'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
                      ),
                    }),
                  )
                    .array()
                    .describe('Recent workflow runs.'),
                  next_page_token: type('string').describe(
                    'A token to pass as a `page-token` query parameter to return the next page of results.',
                  ),
                }).describe('Paginated recent workflow runs.'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'project-slug': 'string', 'workflow-name': 'string' })),
    validator(
      'query',
      type({
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': 'string',
        'page-token?': 'string',
        'start-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/jobs',
    describeRoute({
      summary: "Get summary metrics for a project workflow's jobs.",
      description:
        "Get summary metrics for a project workflow's jobs. Job runs going back at most 90 days are included in the aggregation window. Metrics are refreshed daily, and thus may not include executions from the last 24 hours. Please note that Insights is not a financial reporting tool and should not be used for precise credit reporting.  Credit reporting from Insights does not use the same source of truth as the billing information that is found in the Plan Overview page in the CircleCI UI, nor does the underlying data have the same data accuracy guarantees as the billing information in the CircleCI UI.  This may lead to discrepancies between credits reported from Insights and the billing information in the Plan Overview page of the CircleCI UI.  For precise credit reporting, always use the Plan Overview page in the CircleCI UI.",
      tags: ['Insights'],
      operationId: 'getProjectWorkflowJobMetrics',
      responses: {
        '200': {
          description: 'A paginated list of summary metrics by workflow job.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  items: type(
                    type({
                      name: type('string').describe('The name of the job.'),
                      metrics: type({
                        total_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total number of runs, including runs that are still on-hold or running.',
                          ),
                        failed_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of failed runs.'),
                        successful_runs: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of successful runs.'),
                        duration_metrics: type({
                          min: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The minimum duration, in seconds, among a group of runs.'),
                          mean: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The mean duration, in seconds, among a group of runs.'),
                          median: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The median duration, in seconds, among a group of runs.'),
                          p95: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe(
                              'The 95th percentile duration, in seconds, among a group of runs.',
                            ),
                          max: type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                            .describe('The max duration, in seconds, among a group of runs.'),
                          standard_deviation: type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38)
                            .describe('The standard deviation, in seconds, among a group of runs.'),
                        }).describe('Metrics relating to the duration of runs for a workflow job.'),
                        success_rate: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                        total_credits_used: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe(
                            'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                          ),
                        throughput: type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38)
                          .describe('The average number of runs per day.'),
                      }).describe("Metrics relating to a workflow job's runs."),
                      window_start: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The timestamp of the first build within the requested reporting window.',
                      ),
                      window_end: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The timestamp of the last build within the requested reporting window.',
                      ),
                    }),
                  )
                    .array()
                    .describe('Job summary metrics.'),
                  next_page_token: type('string').describe(
                    'A token to pass as a `page-token` query parameter to return the next page of results.',
                  ),
                }).describe('Paginated workflow job summary metrics.'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'project-slug': 'string', 'workflow-name': 'string' })),
    validator(
      'query',
      type({
        'page-token?': 'string',
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': 'string',
        'reporting-window?':
          "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
        'job-name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/summary',
    describeRoute({
      summary: 'Get metrics and trends for workflows',
      description:
        'Get the metrics and trends for a particular workflow on a single branch or all branches',
      tags: ['Insights'],
      operationId: 'getWorkflowSummary',
      responses: {
        '200': {
          description: 'Metrics and trends for a workflow',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  metrics: type({
                    total_runs: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                      .describe(
                        'The total number of runs, including runs that are still on-hold or running.',
                      ),
                    successful_runs: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                      .describe('The number of successful runs.'),
                    mttr: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                      .describe(
                        'The mean time to recovery (mean time between failures and their next success) in seconds.',
                      ),
                    total_credits_used: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                      .describe(
                        'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                      ),
                    failed_runs: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                      .describe('The number of failed runs.'),
                    success_rate: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    completed_runs: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                      .describe(
                        'The number of runs that ran to completion within the aggregation window',
                      ),
                    window_start: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'The timestamp of the first build within the requested reporting window.',
                    ),
                    duration_metrics: type({
                      min: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('The minimum duration, in seconds, among a group of runs.'),
                      mean: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('The mean duration, in seconds, among a group of runs.'),
                      median: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('The median duration, in seconds, among a group of runs.'),
                      p95: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe(
                          'The 95th percentile duration, in seconds, among a group of runs.',
                        ),
                      max: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('The max duration, in seconds, among a group of runs.'),
                      standard_deviation: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The standard deviation, in seconds, among a group of runs.'),
                    }).describe('Metrics relating to the duration of runs for a workflow.'),
                    window_end: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'The timestamp of the last build within the requested reporting window.',
                    ),
                    throughput: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .describe('The average number of runs per day.'),
                  }).describe('Metrics aggregated across a workflow for a given time window.'),
                  trends: type({
                    total_runs: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .describe('The trend value for total number of runs.'),
                    failed_runs: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .describe('The trend value for number of failed runs.'),
                    success_rate: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .describe('The trend value for the success rate.'),
                    p95_duration_secs: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .describe(
                        'Trend value for the 95th percentile duration for a workflow for a given time window.',
                      ),
                    median_duration_secs: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .describe(
                        'Trend value for the 50th percentile duration for a workflow for a given time window.',
                      ),
                    total_credits_used: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .describe('The trend value for total credits consumed.'),
                    mttr: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .describe(
                        'trend for mean time to recovery (mean time between failures and their next success).',
                      ),
                    throughput: type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38)
                      .describe('Trend value for the average number of runs per day.'),
                  }).describe(
                    'Trends for aggregated metrics across a workflow for a given time window.',
                  ),
                  workflow_names: type('string[]').describe(
                    'A list of all the workflow names for a given project.',
                  ),
                }).describe('Workflow level aggregated metrics and trends response'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'project-slug': 'string', 'workflow-name': 'string' })),
    validator(
      'query',
      type({
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'branch?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/insights/:project-slug/workflows/:workflow-name/test-metrics',
    describeRoute({
      summary: "Get test metrics for a project's workflows",
      description:
        "Get test metrics for a project's workflows. Currently tests metrics are calculated based on 10 most recent workflow runs.",
      tags: ['Insights'],
      operationId: 'getProjectWorkflowTestMetrics',
      responses: {
        '200': {
          description: 'A list of test metrics by workflow',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  average_test_count: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                    .describe('The average number of tests executed per run'),
                  most_failed_tests: type(
                    type({
                      p95_duration: type('number').describe(
                        'The 95th percentile duration, in seconds, among a group of test runs.',
                      ),
                      total_runs: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('The total number of times the test was run.'),
                      classname: type('string').describe('The class the test belongs to.'),
                      failed_runs: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('The number of times the test failed'),
                      flaky: type('boolean').describe('Whether the test is flaky.'),
                      source: type('string').describe('The source of the test.'),
                      file: type('string').describe('The file the test belongs to.'),
                      job_name: type('string').describe('The name of the job.'),
                      test_name: type('string').describe('The name of the test.'),
                    }),
                  )
                    .array()
                    .describe('Metrics for the most frequently failing tests'),
                  most_failed_tests_extra: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                    .describe(
                      'The number of tests with the same success rate being omitted from most_failed_tests',
                    ),
                  slowest_tests: type(
                    type({
                      p95_duration: type('number').describe(
                        'The 95th percentile duration, in seconds, among a group of test runs.',
                      ),
                      total_runs: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('The total number of times the test was run.'),
                      classname: type('string').describe('The class the test belongs to.'),
                      failed_runs: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe('The number of times the test failed'),
                      flaky: type('boolean').describe('Whether the test is flaky.'),
                      source: type('string').describe('The source of the test.'),
                      file: type('string').describe('The file the test belongs to.'),
                      job_name: type('string').describe('The name of the job.'),
                      test_name: type('string').describe('The name of the test.'),
                    }),
                  )
                    .array()
                    .describe('Metrics for the slowest running tests'),
                  slowest_tests_extra: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                    .describe(
                      'The number of tests with the same duration rate being omitted from slowest_tests',
                    ),
                  total_test_runs: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                    .describe('The total number of test runs'),
                  test_runs: type(
                    type({
                      pipeline_number: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                        .describe(
                          'The number of the pipeline associated with the provided test counts',
                        ),
                      workflow_id: type('unknown').describe(
                        'The ID of the workflow associated with the provided test counts',
                      ),
                      success_rate: type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('The success rate calculated from test counts'),
                      test_counts: type({
                        error: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of tests with the error status'),
                        failure: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of tests with the failure status'),
                        skipped: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of tests with the skipped status'),
                        success: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The number of tests with the success status'),
                        total: type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                          .describe('The total number of tests'),
                      }).describe('Test counts for a given pipeline number'),
                    }),
                  )
                    .array()
                    .describe('Test counts grouped by pipeline number and workflow id'),
                }).describe('Project level test metrics response'),
              ),
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
          description: 'Error response.',
        },
      },
    }),
    validator('param', type({ 'project-slug': 'string', 'workflow-name': 'string' })),
    validator(
      'query',
      type({
        'branch?': 'string',
        'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
