import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    org_id: Type.Optional(
                      Type.Any({ description: 'The unique ID of the organization' }),
                    ),
                    project_id: Type.Optional(
                      Type.Any({ description: 'The unique ID of the project' }),
                    ),
                    project_data: Type.Optional(
                      Type.Object(
                        {
                          metrics: Type.Object(
                            {
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              total_duration_secs: Type.Integer({
                                minimum: 0,
                                description: 'Total duration, in seconds.',
                              }),
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                              success_rate: Type.Number(),
                              throughput: Type.Number({
                                description: 'The average number of runs per day.',
                              }),
                            },
                            {
                              description:
                                'Metrics aggregated across all workflows and branches for a project.',
                            },
                          ),
                          trends: Type.Object(
                            {
                              total_runs: Type.Number({
                                description: 'The trend value for total number of runs.',
                              }),
                              total_duration_secs: Type.Number({
                                description: 'Trend value for total duration.',
                              }),
                              total_credits_used: Type.Number({
                                description: 'The trend value for total credits consumed.',
                              }),
                              success_rate: Type.Number({
                                description: 'The trend value for the success rate.',
                              }),
                              throughput: Type.Number({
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
                    project_workflow_data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          workflow_name: Type.String({
                            description: 'The name of the workflow.',
                            examples: ['build-and-test'],
                          }),
                          metrics: Type.Object(
                            {
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                              p95_duration_secs: Type.Number({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              success_rate: Type.Number(),
                            },
                            {
                              description:
                                'Metrics aggregated across a workflow or branchfor a project.',
                            },
                          ),
                          trends: Type.Object(
                            {
                              total_credits_used: Type.Number({
                                description: 'The trend value for total credits consumed.',
                              }),
                              p95_duration_secs: Type.Number({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                              total_runs: Type.Number({
                                description: 'The trend value for total number of runs.',
                              }),
                              success_rate: Type.Number({
                                description: 'The trend value for the success rate.',
                              }),
                            },
                            {
                              description:
                                'Trends aggregated across a workflow or branch for a project.',
                            },
                          ),
                        }),
                        {
                          description:
                            'A list of metrics and trends data for workflows for a given project.',
                        },
                      ),
                    ),
                    project_workflow_branch_data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          workflow_name: Type.String({
                            description: 'The name of the workflow.',
                            examples: ['build-and-test'],
                          }),
                          branch: Type.String({
                            description: "The VCS branch of a workflow's trigger.",
                            examples: ['main'],
                          }),
                          metrics: Type.Object(
                            {
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                              p95_duration_secs: Type.Number({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              success_rate: Type.Number(),
                            },
                            {
                              description:
                                'Metrics aggregated across a workflow or branchfor a project.',
                            },
                          ),
                          trends: Type.Object(
                            {
                              total_credits_used: Type.Number({
                                description: 'The trend value for total credits consumed.',
                              }),
                              p95_duration_secs: Type.Number({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                              total_runs: Type.Number({
                                description: 'The trend value for total number of runs.',
                              }),
                              success_rate: Type.Number({
                                description: 'The trend value for the success rate.',
                              }),
                            },
                            {
                              description:
                                'Trends aggregated across a workflow or branch for a project.',
                            },
                          ),
                        }),
                        {
                          description:
                            'A list of metrics and trends data for branches for a given project.',
                        },
                      ),
                    ),
                    all_branches: Type.Optional(
                      Type.Array(
                        Type.String({
                          description: "The VCS branch of a workflow's trigger.",
                          examples: ['main'],
                        }),
                        { description: 'A list of all the branches for a given project.' },
                      ),
                    ),
                    all_workflows: Type.Optional(
                      Type.Array(
                        Type.String({
                          description: 'The name of the workflow.',
                          examples: ['build-and-test'],
                        }),
                        { description: 'A list of all the workflows for a given project.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'reporting-window': Type.Optional(
            Type.Union([
              Type.Literal('last-7-days'),
              Type.Literal('last-90-days'),
              Type.Literal('last-24-hours'),
              Type.Literal('last-30-days'),
              Type.Literal('last-60-days'),
            ]),
          ),
          branches: Type.Optional(Type.Object({})),
          'workflow-names': Type.Optional(Type.Object({})),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    org_id: Type.Optional(
                      Type.Any({ description: 'The unique ID of the organization' }),
                    ),
                    project_id: Type.Optional(
                      Type.Any({ description: 'The unique ID of the project' }),
                    ),
                    project_data: Type.Optional(
                      Type.Object(
                        {
                          metrics: Type.Object(
                            {
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              total_duration_secs: Type.Integer({
                                minimum: 0,
                                description: 'Total duration, in seconds.',
                              }),
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                              success_rate: Type.Number(),
                              throughput: Type.Number({
                                description: 'The average number of runs per day.',
                              }),
                            },
                            {
                              description:
                                'Metrics aggregated across all workflows and branches for a project.',
                            },
                          ),
                          trends: Type.Object(
                            {
                              total_runs: Type.Number({
                                description: 'The trend value for total number of runs.',
                              }),
                              total_duration_secs: Type.Number({
                                description: 'Trend value for total duration.',
                              }),
                              total_credits_used: Type.Number({
                                description: 'The trend value for total credits consumed.',
                              }),
                              success_rate: Type.Number({
                                description: 'The trend value for the success rate.',
                              }),
                              throughput: Type.Number({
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
                    project_workflow_data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          workflow_name: Type.String({
                            description: 'The name of the workflow.',
                            examples: ['build-and-test'],
                          }),
                          metrics: Type.Object(
                            {
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                              p95_duration_secs: Type.Number({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              success_rate: Type.Number(),
                            },
                            {
                              description:
                                'Metrics aggregated across a workflow or branchfor a project.',
                            },
                          ),
                          trends: Type.Object(
                            {
                              total_credits_used: Type.Number({
                                description: 'The trend value for total credits consumed.',
                              }),
                              p95_duration_secs: Type.Number({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                              total_runs: Type.Number({
                                description: 'The trend value for total number of runs.',
                              }),
                              success_rate: Type.Number({
                                description: 'The trend value for the success rate.',
                              }),
                            },
                            {
                              description:
                                'Trends aggregated across a workflow or branch for a project.',
                            },
                          ),
                        }),
                        {
                          description:
                            'A list of metrics and trends data for workflows for a given project.',
                        },
                      ),
                    ),
                    project_workflow_branch_data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          workflow_name: Type.String({
                            description: 'The name of the workflow.',
                            examples: ['build-and-test'],
                          }),
                          branch: Type.String({
                            description: "The VCS branch of a workflow's trigger.",
                            examples: ['main'],
                          }),
                          metrics: Type.Object(
                            {
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                              p95_duration_secs: Type.Number({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              success_rate: Type.Number(),
                            },
                            {
                              description:
                                'Metrics aggregated across a workflow or branchfor a project.',
                            },
                          ),
                          trends: Type.Object(
                            {
                              total_credits_used: Type.Number({
                                description: 'The trend value for total credits consumed.',
                              }),
                              p95_duration_secs: Type.Number({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                              total_runs: Type.Number({
                                description: 'The trend value for total number of runs.',
                              }),
                              success_rate: Type.Number({
                                description: 'The trend value for the success rate.',
                              }),
                            },
                            {
                              description:
                                'Trends aggregated across a workflow or branch for a project.',
                            },
                          ),
                        }),
                        {
                          description:
                            'A list of metrics and trends data for branches for a given project.',
                        },
                      ),
                    ),
                    all_branches: Type.Optional(
                      Type.Array(
                        Type.String({
                          description: "The VCS branch of a workflow's trigger.",
                          examples: ['main'],
                        }),
                        { description: 'A list of all the branches for a given project.' },
                      ),
                    ),
                    all_workflows: Type.Optional(
                      Type.Array(
                        Type.String({
                          description: 'The name of the workflow.',
                          examples: ['build-and-test'],
                        }),
                        { description: 'A list of all the workflows for a given project.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            'reporting-window': Type.Optional(
              Type.Union(
                [
                  Type.Literal('last-7-days'),
                  Type.Literal('last-90-days'),
                  Type.Literal('last-24-hours'),
                  Type.Literal('last-30-days'),
                  Type.Literal('last-60-days'),
                ],
                {
                  description:
                    'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
                  examples: ['last-90-days'],
                },
              ),
            ),
            branches: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
                examples: [['main', 'feature']],
              }),
            ),
            'workflow-names': Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
                examples: [['build', 'test-and-deploy']],
              }),
            ),
          },
          { description: 'Filters for the project summary metrics and trends.' },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      next_page_token: Type.String({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                      items: Type.Array(
                        Type.Object({
                          name: Type.String({
                            description: 'The name of the workflow.',
                            examples: ['build-and-test'],
                          }),
                          min_started_at: Type.String({
                            format: 'date-time',
                            description:
                              'The start time for the earliest execution included in the metrics.',
                          }),
                          max_ended_at: Type.String({
                            format: 'date-time',
                            description:
                              'The end time of the last execution included in the metrics.',
                          }),
                          timestamp: Type.String({
                            format: 'date-time',
                            description: 'The start of the interval for timeseries metrics.',
                          }),
                          metrics: Type.Object(
                            {
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              failed_runs: Type.Integer({
                                minimum: 0,
                                description: 'The number of failed runs.',
                              }),
                              successful_runs: Type.Integer({
                                minimum: 0,
                                description: 'The number of successful runs.',
                              }),
                              throughput: Type.Number({
                                description: 'The average number of runs per day.',
                              }),
                              median_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The median credits consumed over the current timeseries interval.',
                              }),
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                              duration_metrics: Type.Object(
                                {
                                  min: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The minimum duration, in seconds, among a group of runs.',
                                  }),
                                  median: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The median duration, in seconds, among a group of runs.',
                                  }),
                                  max: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The max duration, in seconds, among a group of runs.',
                                  }),
                                  p95: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The 95th percentile duration, in seconds, among a group of runs.',
                                  }),
                                  total: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The total duration, in seconds, added across a group of runs.',
                                  }),
                                },
                                {
                                  description:
                                    'Metrics relating to the duration of runs for a workflow.',
                                },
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
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'project-slug': Type.String(), 'workflow-name': Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          branch: Type.Optional(Type.String()),
          granularity: Type.Optional(Type.Union([Type.Literal('daily'), Type.Literal('hourly')])),
          'start-date': Type.Optional(Type.String({ format: 'date-time' })),
          'end-date': Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      org_data: Type.Object(
                        {
                          metrics: Type.Object(
                            {
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              total_duration_secs: Type.Integer({
                                minimum: 0,
                                description: 'Total duration, in seconds.',
                              }),
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                              success_rate: Type.Number(),
                              throughput: Type.Number({
                                description: 'The average number of runs per day.',
                              }),
                            },
                            { description: 'Metrics for a single org metrics.' },
                          ),
                          trends: Type.Object(
                            {
                              total_runs: Type.Number({
                                description: 'The trend value for total number of runs.',
                              }),
                              total_duration_secs: Type.Number({
                                description: 'Trend value for total duration.',
                              }),
                              total_credits_used: Type.Number({
                                description: 'The trend value for total credits consumed.',
                              }),
                              success_rate: Type.Number({
                                description: 'The trend value for the success rate.',
                              }),
                              throughput: Type.Number({
                                description: 'Trend value for the average number of runs per day.',
                              }),
                            },
                            { description: 'Trends for a single org.' },
                          ),
                        },
                        { description: 'Aggregated metrics for an org, with trends.' },
                      ),
                      org_project_data: Type.Array(
                        Type.Object({
                          project_name: Type.String({
                            description: 'The name of the project.',
                            examples: ['api-preview-docs'],
                          }),
                          metrics: Type.Object(
                            {
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                              total_duration_secs: Type.Integer({
                                minimum: 0,
                                description: 'Total duration, in seconds.',
                              }),
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              success_rate: Type.Number(),
                            },
                            { description: 'Metrics for a single project, across all branches.' },
                          ),
                          trends: Type.Object(
                            {
                              total_credits_used: Type.Number({
                                description: 'The trend value for total credits consumed.',
                              }),
                              total_duration_secs: Type.Number({
                                description: 'Trend value for total duration.',
                              }),
                              total_runs: Type.Number({
                                description: 'The trend value for total number of runs.',
                              }),
                              success_rate: Type.Number({
                                description: 'The trend value for the success rate.',
                              }),
                            },
                            { description: 'Trends for a single project, across all branches.' },
                          ),
                        }),
                        { description: 'Metrics for a single project, across all branches' },
                      ),
                      all_projects: Type.Array(Type.String(), {
                        description: 'A list of all the project names in the organization.',
                      }),
                    },
                    {
                      description:
                        'Summary metrics with trends for the entire org, and for each project.',
                    },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'org-slug': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'reporting-window': Type.Optional(
            Type.Union([
              Type.Literal('last-7-days'),
              Type.Literal('last-90-days'),
              Type.Literal('last-24-hours'),
              Type.Literal('last-30-days'),
              Type.Literal('last-60-days'),
            ]),
          ),
          'project-names': Type.Optional(Type.Object({})),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      org_id: Type.Any({ description: 'The unique ID of the organization' }),
                      project_id: Type.Any({ description: 'The unique ID of the project' }),
                      branches: Type.Array(
                        Type.String({
                          description: "The VCS branch of a workflow's trigger.",
                          examples: ['main'],
                        }),
                        { description: 'A list of all the branches for a given project.' },
                      ),
                    },
                    { description: 'Project branches response.' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ 'workflow-name': Type.Optional(Type.String()) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      'flaky-tests': Type.Array(
                        Type.Object({
                          'time-wasted': Type.Optional(
                            Type.Intersect([Type.Integer(), Type.Integer({ minimum: 0 })]),
                          ),
                          'workflow-created-at': Type.String({
                            description: 'The date and time when workflow was created.',
                          }),
                          'workflow-id': Type.Any({
                            description:
                              'The ID of the workflow associated with the provided test counts',
                          }),
                          classname: Type.String({ description: 'The class the test belongs to.' }),
                          'pipeline-number': Type.Intersect(
                            [Type.Integer(), Type.Integer({ minimum: 0 })],
                            { description: 'The number of the pipeline.' },
                          ),
                          'workflow-name': Type.String({
                            description: 'The name of the workflow.',
                          }),
                          'test-name': Type.String({ description: 'The name of the test.' }),
                          'job-name': Type.String({ description: 'The name of the job.' }),
                          'job-number': Type.Intersect(
                            [Type.Integer(), Type.Integer({ minimum: 0 })],
                            { description: 'The number of the job.' },
                          ),
                          'times-flaked': Type.Integer({
                            minimum: 0,
                            description: 'The number of times the test flaked.',
                          }),
                          source: Type.String({ description: 'The source of the test.' }),
                          file: Type.String({ description: 'The file the test belongs to.' }),
                        }),
                        {
                          description:
                            'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
                        },
                      ),
                      'total-flaky-tests': Type.Number({
                        description:
                          'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
                        examples: [5],
                      }),
                    },
                    { description: 'Flaky tests response' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      items: Type.Array(
                        Type.Object({
                          name: Type.String({
                            description: 'The name of the workflow.',
                            examples: ['build-and-test'],
                          }),
                          metrics: Type.Object(
                            {
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              successful_runs: Type.Integer({
                                minimum: 0,
                                description: 'The number of successful runs.',
                              }),
                              mttr: Type.Integer({
                                minimum: 0,
                                description:
                                  'The mean time to recovery (mean time between failures and their next success) in seconds.',
                              }),
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                              }),
                              failed_runs: Type.Integer({
                                minimum: 0,
                                description: 'The number of failed runs.',
                              }),
                              success_rate: Type.Number(),
                              duration_metrics: Type.Object(
                                {
                                  min: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The minimum duration, in seconds, among a group of runs.',
                                  }),
                                  mean: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The mean duration, in seconds, among a group of runs.',
                                  }),
                                  median: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The median duration, in seconds, among a group of runs.',
                                  }),
                                  p95: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The 95th percentile duration, in seconds, among a group of runs.',
                                  }),
                                  max: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The max duration, in seconds, among a group of runs.',
                                  }),
                                  standard_deviation: Type.Number({
                                    description:
                                      'The standard deviation, in seconds, among a group of runs.',
                                  }),
                                },
                                {
                                  description:
                                    'Metrics relating to the duration of runs for a workflow.',
                                },
                              ),
                              total_recoveries: Type.Integer({
                                minimum: 0,
                                description: 'The number of recovered workflow executions per day.',
                              }),
                              throughput: Type.Number({
                                description: 'The average number of runs per day.',
                              }),
                            },
                            { description: "Metrics relating to a workflow's runs." },
                          ),
                          window_start: Type.String({
                            format: 'date-time',
                            description:
                              'The timestamp of the first build within the requested reporting window.',
                          }),
                          window_end: Type.String({
                            format: 'date-time',
                            description:
                              'The timestamp of the last build within the requested reporting window.',
                          }),
                          project_id: Type.Any({ description: 'The unique ID of the project' }),
                        }),
                        { description: 'Workflow summary metrics.' },
                      ),
                      next_page_token: Type.String({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                    },
                    { description: 'Paginated workflow summary metrics.' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'project-slug': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page-token': Type.Optional(Type.String()),
          'all-branches': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          branch: Type.Optional(Type.String()),
          'reporting-window': Type.Optional(
            Type.Union([
              Type.Literal('last-7-days'),
              Type.Literal('last-90-days'),
              Type.Literal('last-24-hours'),
              Type.Literal('last-30-days'),
              Type.Literal('last-60-days'),
            ]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      items: Type.Array(
                        Type.Object({
                          id: Type.String({
                            format: 'uuid',
                            description: 'The unique ID of the workflow.',
                          }),
                          branch: Type.String({
                            description: "The VCS branch of a Workflow's trigger.",
                            examples: ['main'],
                          }),
                          duration: Type.Integer({
                            minimum: 0,
                            description: 'The duration in seconds of a run.',
                          }),
                          created_at: Type.String({
                            format: 'date-time',
                            description: 'The date and time the workflow was created.',
                          }),
                          stopped_at: Type.String({
                            format: 'date-time',
                            description: 'The date and time the workflow stopped.',
                          }),
                          credits_used: Type.Integer({
                            minimum: 0,
                            description:
                              'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                          }),
                          status: Type.Union(
                            [
                              Type.Literal('success'),
                              Type.Literal('failed'),
                              Type.Literal('error'),
                              Type.Literal('canceled'),
                              Type.Literal('unauthorized'),
                            ],
                            { description: 'Workflow status.' },
                          ),
                          is_approval: Type.Boolean({
                            description:
                              'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
                            examples: [false],
                          }),
                        }),
                        { description: 'Recent workflow runs.' },
                      ),
                      next_page_token: Type.String({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                    },
                    { description: 'Paginated recent workflow runs.' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'project-slug': Type.String(), 'workflow-name': Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'all-branches': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          branch: Type.Optional(Type.String()),
          'page-token': Type.Optional(Type.String()),
          'start-date': Type.Optional(Type.String({ format: 'date-time' })),
          'end-date': Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      items: Type.Array(
                        Type.Object({
                          name: Type.String({ description: 'The name of the job.' }),
                          metrics: Type.Object(
                            {
                              total_runs: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                              failed_runs: Type.Integer({
                                minimum: 0,
                                description: 'The number of failed runs.',
                              }),
                              successful_runs: Type.Integer({
                                minimum: 0,
                                description: 'The number of successful runs.',
                              }),
                              duration_metrics: Type.Object(
                                {
                                  min: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The minimum duration, in seconds, among a group of runs.',
                                  }),
                                  mean: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The mean duration, in seconds, among a group of runs.',
                                  }),
                                  median: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The median duration, in seconds, among a group of runs.',
                                  }),
                                  p95: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The 95th percentile duration, in seconds, among a group of runs.',
                                  }),
                                  max: Type.Integer({
                                    minimum: 0,
                                    description:
                                      'The max duration, in seconds, among a group of runs.',
                                  }),
                                  standard_deviation: Type.Number({
                                    description:
                                      'The standard deviation, in seconds, among a group of runs.',
                                  }),
                                },
                                {
                                  description:
                                    'Metrics relating to the duration of runs for a workflow job.',
                                },
                              ),
                              success_rate: Type.Number(),
                              total_credits_used: Type.Integer({
                                minimum: 0,
                                description:
                                  'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                              }),
                              throughput: Type.Number({
                                description: 'The average number of runs per day.',
                              }),
                            },
                            { description: "Metrics relating to a workflow job's runs." },
                          ),
                          window_start: Type.String({
                            format: 'date-time',
                            description:
                              'The timestamp of the first build within the requested reporting window.',
                          }),
                          window_end: Type.String({
                            format: 'date-time',
                            description:
                              'The timestamp of the last build within the requested reporting window.',
                          }),
                        }),
                        { description: 'Job summary metrics.' },
                      ),
                      next_page_token: Type.String({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                    },
                    { description: 'Paginated workflow job summary metrics.' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'project-slug': Type.String(), 'workflow-name': Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page-token': Type.Optional(Type.String()),
          'all-branches': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          branch: Type.Optional(Type.String()),
          'reporting-window': Type.Optional(
            Type.Union([
              Type.Literal('last-7-days'),
              Type.Literal('last-90-days'),
              Type.Literal('last-24-hours'),
              Type.Literal('last-30-days'),
              Type.Literal('last-60-days'),
            ]),
          ),
          'job-name': Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      metrics: Type.Object(
                        {
                          total_runs: Type.Integer({
                            minimum: 0,
                            description:
                              'The total number of runs, including runs that are still on-hold or running.',
                          }),
                          successful_runs: Type.Integer({
                            minimum: 0,
                            description: 'The number of successful runs.',
                          }),
                          mttr: Type.Integer({
                            minimum: 0,
                            description:
                              'The mean time to recovery (mean time between failures and their next success) in seconds.',
                          }),
                          total_credits_used: Type.Integer({
                            minimum: 0,
                            description:
                              'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                          }),
                          failed_runs: Type.Integer({
                            minimum: 0,
                            description: 'The number of failed runs.',
                          }),
                          success_rate: Type.Number(),
                          completed_runs: Type.Integer({
                            minimum: 0,
                            description:
                              'The number of runs that ran to completion within the aggregation window',
                          }),
                          window_start: Type.String({
                            format: 'date-time',
                            description:
                              'The timestamp of the first build within the requested reporting window.',
                          }),
                          duration_metrics: Type.Object(
                            {
                              min: Type.Integer({
                                minimum: 0,
                                description:
                                  'The minimum duration, in seconds, among a group of runs.',
                              }),
                              mean: Type.Integer({
                                minimum: 0,
                                description:
                                  'The mean duration, in seconds, among a group of runs.',
                              }),
                              median: Type.Integer({
                                minimum: 0,
                                description:
                                  'The median duration, in seconds, among a group of runs.',
                              }),
                              p95: Type.Integer({
                                minimum: 0,
                                description:
                                  'The 95th percentile duration, in seconds, among a group of runs.',
                              }),
                              max: Type.Integer({
                                minimum: 0,
                                description: 'The max duration, in seconds, among a group of runs.',
                              }),
                              standard_deviation: Type.Number({
                                description:
                                  'The standard deviation, in seconds, among a group of runs.',
                              }),
                            },
                            {
                              description:
                                'Metrics relating to the duration of runs for a workflow.',
                            },
                          ),
                          window_end: Type.String({
                            format: 'date-time',
                            description:
                              'The timestamp of the last build within the requested reporting window.',
                          }),
                          throughput: Type.Number({
                            description: 'The average number of runs per day.',
                          }),
                        },
                        {
                          description:
                            'Metrics aggregated across a workflow for a given time window.',
                        },
                      ),
                      trends: Type.Object(
                        {
                          total_runs: Type.Number({
                            description: 'The trend value for total number of runs.',
                          }),
                          failed_runs: Type.Number({
                            description: 'The trend value for number of failed runs.',
                          }),
                          success_rate: Type.Number({
                            description: 'The trend value for the success rate.',
                          }),
                          p95_duration_secs: Type.Number({
                            description:
                              'Trend value for the 95th percentile duration for a workflow for a given time window.',
                          }),
                          median_duration_secs: Type.Number({
                            description:
                              'Trend value for the 50th percentile duration for a workflow for a given time window.',
                          }),
                          total_credits_used: Type.Number({
                            description: 'The trend value for total credits consumed.',
                          }),
                          mttr: Type.Number({
                            description:
                              'trend for mean time to recovery (mean time between failures and their next success).',
                          }),
                          throughput: Type.Number({
                            description: 'Trend value for the average number of runs per day.',
                          }),
                        },
                        {
                          description:
                            'Trends for aggregated metrics across a workflow for a given time window.',
                        },
                      ),
                      workflow_names: Type.Array(Type.String(), {
                        description: 'A list of all the workflow names for a given project.',
                      }),
                    },
                    { description: 'Workflow level aggregated metrics and trends response' },
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'project-slug': Type.String(), 'workflow-name': Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'all-branches': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          branch: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      average_test_count: Type.Integer({
                        minimum: 0,
                        description: 'The average number of tests executed per run',
                      }),
                      most_failed_tests: Type.Array(
                        Type.Object({
                          p95_duration: Type.Number({
                            description:
                              'The 95th percentile duration, in seconds, among a group of test runs.',
                          }),
                          total_runs: Type.Integer({
                            minimum: 0,
                            description: 'The total number of times the test was run.',
                          }),
                          classname: Type.String({ description: 'The class the test belongs to.' }),
                          failed_runs: Type.Integer({
                            minimum: 0,
                            description: 'The number of times the test failed',
                          }),
                          flaky: Type.Boolean({ description: 'Whether the test is flaky.' }),
                          source: Type.String({ description: 'The source of the test.' }),
                          file: Type.String({ description: 'The file the test belongs to.' }),
                          job_name: Type.String({ description: 'The name of the job.' }),
                          test_name: Type.String({ description: 'The name of the test.' }),
                        }),
                        { description: 'Metrics for the most frequently failing tests' },
                      ),
                      most_failed_tests_extra: Type.Integer({
                        minimum: 0,
                        description:
                          'The number of tests with the same success rate being omitted from most_failed_tests',
                      }),
                      slowest_tests: Type.Array(
                        Type.Object({
                          p95_duration: Type.Number({
                            description:
                              'The 95th percentile duration, in seconds, among a group of test runs.',
                          }),
                          total_runs: Type.Integer({
                            minimum: 0,
                            description: 'The total number of times the test was run.',
                          }),
                          classname: Type.String({ description: 'The class the test belongs to.' }),
                          failed_runs: Type.Integer({
                            minimum: 0,
                            description: 'The number of times the test failed',
                          }),
                          flaky: Type.Boolean({ description: 'Whether the test is flaky.' }),
                          source: Type.String({ description: 'The source of the test.' }),
                          file: Type.String({ description: 'The file the test belongs to.' }),
                          job_name: Type.String({ description: 'The name of the job.' }),
                          test_name: Type.String({ description: 'The name of the test.' }),
                        }),
                        { description: 'Metrics for the slowest running tests' },
                      ),
                      slowest_tests_extra: Type.Integer({
                        minimum: 0,
                        description:
                          'The number of tests with the same duration rate being omitted from slowest_tests',
                      }),
                      total_test_runs: Type.Integer({
                        minimum: 0,
                        description: 'The total number of test runs',
                      }),
                      test_runs: Type.Array(
                        Type.Object({
                          pipeline_number: Type.Integer({
                            minimum: 0,
                            description:
                              'The number of the pipeline associated with the provided test counts',
                          }),
                          workflow_id: Type.Any({
                            description:
                              'The ID of the workflow associated with the provided test counts',
                          }),
                          success_rate: Type.Number({
                            description: 'The success rate calculated from test counts',
                          }),
                          test_counts: Type.Object(
                            {
                              error: Type.Integer({
                                minimum: 0,
                                description: 'The number of tests with the error status',
                              }),
                              failure: Type.Integer({
                                minimum: 0,
                                description: 'The number of tests with the failure status',
                              }),
                              skipped: Type.Integer({
                                minimum: 0,
                                description: 'The number of tests with the skipped status',
                              }),
                              success: Type.Integer({
                                minimum: 0,
                                description: 'The number of tests with the success status',
                              }),
                              total: Type.Integer({
                                minimum: 0,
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
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'project-slug': Type.String(), 'workflow-name': Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          branch: Type.Optional(Type.String()),
          'all-branches': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
