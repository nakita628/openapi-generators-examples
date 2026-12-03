import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  org_id: z
                    .any()
                    .meta({ description: 'The unique ID of the organization' })
                    .exactOptional(),
                  project_id: z
                    .any()
                    .meta({ description: 'The unique ID of the project' })
                    .exactOptional(),
                  project_data: z
                    .object({
                      metrics: z
                        .object({
                          total_runs: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({
                              description:
                                'The total number of runs, including runs that are still on-hold or running.',
                            }),
                          total_duration_secs: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({ description: 'Total duration, in seconds.' }),
                          total_credits_used: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({
                              description:
                                'The total credits consumed over the current timeseries interval.',
                            }),
                          success_rate: z.float32(),
                          throughput: z
                            .float32()
                            .meta({ description: 'The average number of runs per day.' }),
                        })
                        .meta({
                          description:
                            'Metrics aggregated across all workflows and branches for a project.',
                        }),
                      trends: z
                        .object({
                          total_runs: z
                            .float32()
                            .meta({ description: 'The trend value for total number of runs.' }),
                          total_duration_secs: z
                            .float32()
                            .meta({ description: 'Trend value for total duration.' }),
                          total_credits_used: z
                            .float32()
                            .meta({ description: 'The trend value for total credits consumed.' }),
                          success_rate: z
                            .float32()
                            .meta({ description: 'The trend value for the success rate.' }),
                          throughput: z
                            .float32()
                            .meta({
                              description: 'Trend value for the average number of runs per day.',
                            }),
                        })
                        .meta({
                          description:
                            'Metric trends aggregated across all workflows and branches for a project.',
                        }),
                    })
                    .meta({
                      description: 'Metrics and trends data aggregated for a given project.',
                    })
                    .exactOptional(),
                  project_workflow_data: z
                    .array(
                      z.object({
                        workflow_name: z
                          .string()
                          .meta({
                            description: 'The name of the workflow.',
                            examples: ['build-and-test'],
                          }),
                        metrics: z
                          .object({
                            total_credits_used: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                            p95_duration_secs: z
                              .float32()
                              .meta({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                            total_runs: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                            success_rate: z.float32(),
                          })
                          .meta({
                            description:
                              'Metrics aggregated across a workflow or branchfor a project.',
                          }),
                        trends: z
                          .object({
                            total_credits_used: z
                              .float32()
                              .meta({ description: 'The trend value for total credits consumed.' }),
                            p95_duration_secs: z
                              .float32()
                              .meta({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                            total_runs: z
                              .float32()
                              .meta({ description: 'The trend value for total number of runs.' }),
                            success_rate: z
                              .float32()
                              .meta({ description: 'The trend value for the success rate.' }),
                          })
                          .meta({
                            description:
                              'Trends aggregated across a workflow or branch for a project.',
                          }),
                      }),
                    )
                    .meta({
                      description:
                        'A list of metrics and trends data for workflows for a given project.',
                    })
                    .exactOptional(),
                  project_workflow_branch_data: z
                    .array(
                      z.object({
                        workflow_name: z
                          .string()
                          .meta({
                            description: 'The name of the workflow.',
                            examples: ['build-and-test'],
                          }),
                        branch: z
                          .string()
                          .meta({
                            description: "The VCS branch of a workflow's trigger.",
                            examples: ['main'],
                          }),
                        metrics: z
                          .object({
                            total_credits_used: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                            p95_duration_secs: z
                              .float32()
                              .meta({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                            total_runs: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                            success_rate: z.float32(),
                          })
                          .meta({
                            description:
                              'Metrics aggregated across a workflow or branchfor a project.',
                          }),
                        trends: z
                          .object({
                            total_credits_used: z
                              .float32()
                              .meta({ description: 'The trend value for total credits consumed.' }),
                            p95_duration_secs: z
                              .float32()
                              .meta({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                            total_runs: z
                              .float32()
                              .meta({ description: 'The trend value for total number of runs.' }),
                            success_rate: z
                              .float32()
                              .meta({ description: 'The trend value for the success rate.' }),
                          })
                          .meta({
                            description:
                              'Trends aggregated across a workflow or branch for a project.',
                          }),
                      }),
                    )
                    .meta({
                      description:
                        'A list of metrics and trends data for branches for a given project.',
                    })
                    .exactOptional(),
                  all_branches: z
                    .array(
                      z
                        .string()
                        .meta({
                          description: "The VCS branch of a workflow's trigger.",
                          examples: ['main'],
                        }),
                    )
                    .meta({ description: 'A list of all the branches for a given project.' })
                    .exactOptional(),
                  all_workflows: z
                    .array(
                      z
                        .string()
                        .meta({
                          description: 'The name of the workflow.',
                          examples: ['build-and-test'],
                        }),
                    )
                    .meta({ description: 'A list of all the workflows for a given project.' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'project-slug': z.string() })),
    validator(
      'query',
      z.object({
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
        branches: z.object({}).exactOptional(),
        'workflow-names': z.object({}).exactOptional(),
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
                z.object({
                  org_id: z
                    .any()
                    .meta({ description: 'The unique ID of the organization' })
                    .exactOptional(),
                  project_id: z
                    .any()
                    .meta({ description: 'The unique ID of the project' })
                    .exactOptional(),
                  project_data: z
                    .object({
                      metrics: z
                        .object({
                          total_runs: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({
                              description:
                                'The total number of runs, including runs that are still on-hold or running.',
                            }),
                          total_duration_secs: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({ description: 'Total duration, in seconds.' }),
                          total_credits_used: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({
                              description:
                                'The total credits consumed over the current timeseries interval.',
                            }),
                          success_rate: z.float32(),
                          throughput: z
                            .float32()
                            .meta({ description: 'The average number of runs per day.' }),
                        })
                        .meta({
                          description:
                            'Metrics aggregated across all workflows and branches for a project.',
                        }),
                      trends: z
                        .object({
                          total_runs: z
                            .float32()
                            .meta({ description: 'The trend value for total number of runs.' }),
                          total_duration_secs: z
                            .float32()
                            .meta({ description: 'Trend value for total duration.' }),
                          total_credits_used: z
                            .float32()
                            .meta({ description: 'The trend value for total credits consumed.' }),
                          success_rate: z
                            .float32()
                            .meta({ description: 'The trend value for the success rate.' }),
                          throughput: z
                            .float32()
                            .meta({
                              description: 'Trend value for the average number of runs per day.',
                            }),
                        })
                        .meta({
                          description:
                            'Metric trends aggregated across all workflows and branches for a project.',
                        }),
                    })
                    .meta({
                      description: 'Metrics and trends data aggregated for a given project.',
                    })
                    .exactOptional(),
                  project_workflow_data: z
                    .array(
                      z.object({
                        workflow_name: z
                          .string()
                          .meta({
                            description: 'The name of the workflow.',
                            examples: ['build-and-test'],
                          }),
                        metrics: z
                          .object({
                            total_credits_used: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                            p95_duration_secs: z
                              .float32()
                              .meta({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                            total_runs: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                            success_rate: z.float32(),
                          })
                          .meta({
                            description:
                              'Metrics aggregated across a workflow or branchfor a project.',
                          }),
                        trends: z
                          .object({
                            total_credits_used: z
                              .float32()
                              .meta({ description: 'The trend value for total credits consumed.' }),
                            p95_duration_secs: z
                              .float32()
                              .meta({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                            total_runs: z
                              .float32()
                              .meta({ description: 'The trend value for total number of runs.' }),
                            success_rate: z
                              .float32()
                              .meta({ description: 'The trend value for the success rate.' }),
                          })
                          .meta({
                            description:
                              'Trends aggregated across a workflow or branch for a project.',
                          }),
                      }),
                    )
                    .meta({
                      description:
                        'A list of metrics and trends data for workflows for a given project.',
                    })
                    .exactOptional(),
                  project_workflow_branch_data: z
                    .array(
                      z.object({
                        workflow_name: z
                          .string()
                          .meta({
                            description: 'The name of the workflow.',
                            examples: ['build-and-test'],
                          }),
                        branch: z
                          .string()
                          .meta({
                            description: "The VCS branch of a workflow's trigger.",
                            examples: ['main'],
                          }),
                        metrics: z
                          .object({
                            total_credits_used: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                            p95_duration_secs: z
                              .float32()
                              .meta({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                            total_runs: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                            success_rate: z.float32(),
                          })
                          .meta({
                            description:
                              'Metrics aggregated across a workflow or branchfor a project.',
                          }),
                        trends: z
                          .object({
                            total_credits_used: z
                              .float32()
                              .meta({ description: 'The trend value for total credits consumed.' }),
                            p95_duration_secs: z
                              .float32()
                              .meta({
                                description:
                                  'The 95th percentile duration among a group of workflow runs.',
                              }),
                            total_runs: z
                              .float32()
                              .meta({ description: 'The trend value for total number of runs.' }),
                            success_rate: z
                              .float32()
                              .meta({ description: 'The trend value for the success rate.' }),
                          })
                          .meta({
                            description:
                              'Trends aggregated across a workflow or branch for a project.',
                          }),
                      }),
                    )
                    .meta({
                      description:
                        'A list of metrics and trends data for branches for a given project.',
                    })
                    .exactOptional(),
                  all_branches: z
                    .array(
                      z
                        .string()
                        .meta({
                          description: "The VCS branch of a workflow's trigger.",
                          examples: ['main'],
                        }),
                    )
                    .meta({ description: 'A list of all the branches for a given project.' })
                    .exactOptional(),
                  all_workflows: z
                    .array(
                      z
                        .string()
                        .meta({
                          description: 'The name of the workflow.',
                          examples: ['build-and-test'],
                        }),
                    )
                    .meta({ description: 'A list of all the workflows for a given project.' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'project-slug': z.string() })),
    validator(
      'json',
      z
        .object({
          'reporting-window': z
            .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
            .meta({
              description:
                'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
              examples: ['last-90-days'],
            })
            .exactOptional(),
          branches: z
            .array(z.string())
            .meta({
              description:
                "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
              examples: [['main', 'feature']],
            })
            .exactOptional(),
          'workflow-names': z
            .array(z.string())
            .meta({
              description:
                'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
              examples: [['build', 'test-and-deploy']],
            })
            .exactOptional(),
        })
        .meta({ description: 'Filters for the project summary metrics and trends.' }),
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
                z
                  .object({
                    next_page_token: z
                      .string()
                      .meta({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                    items: z
                      .array(
                        z.object({
                          name: z
                            .string()
                            .meta({
                              description: 'The name of the workflow.',
                              examples: ['build-and-test'],
                            }),
                          min_started_at: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The start time for the earliest execution included in the metrics.',
                            }),
                          max_ended_at: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The end time of the last execution included in the metrics.',
                            }),
                          timestamp: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description: 'The start of the interval for timeseries metrics.',
                            }),
                          metrics: z
                            .object({
                              total_runs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The total number of runs, including runs that are still on-hold or running.',
                                }),
                              failed_runs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({ description: 'The number of failed runs.' }),
                              successful_runs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({ description: 'The number of successful runs.' }),
                              throughput: z
                                .float32()
                                .meta({ description: 'The average number of runs per day.' }),
                              median_credits_used: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The median credits consumed over the current timeseries interval.',
                                }),
                              total_credits_used: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The total credits consumed over the current timeseries interval.',
                                }),
                              duration_metrics: z
                                .object({
                                  min: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The minimum duration, in seconds, among a group of runs.',
                                    }),
                                  median: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The median duration, in seconds, among a group of runs.',
                                    }),
                                  max: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The max duration, in seconds, among a group of runs.',
                                    }),
                                  p95: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The 95th percentile duration, in seconds, among a group of runs.',
                                    }),
                                  total: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The total duration, in seconds, added across a group of runs.',
                                    }),
                                })
                                .meta({
                                  description:
                                    'Metrics relating to the duration of runs for a workflow.',
                                }),
                            })
                            .meta({ description: "Metrics relating to a workflow's runs." }),
                        }),
                      )
                      .meta({
                        description: 'Aggregate metrics for a workflow at a time granularity',
                      }),
                  })
                  .meta({ description: 'Project level timeseries metrics response' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'project-slug': z.string(), 'workflow-name': z.string() })),
    validator(
      'query',
      z.object({
        branch: z.string().exactOptional(),
        granularity: z.enum(['daily', 'hourly']).exactOptional(),
        'start-date': z.iso.datetime({ offset: true }).exactOptional(),
        'end-date': z.iso.datetime({ offset: true }).exactOptional(),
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
                z
                  .object({
                    org_data: z
                      .object({
                        metrics: z
                          .object({
                            total_runs: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The total number of runs, including runs that are still on-hold or running.',
                              }),
                            total_duration_secs: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({ description: 'Total duration, in seconds.' }),
                            total_credits_used: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The total credits consumed over the current timeseries interval.',
                              }),
                            success_rate: z.float32(),
                            throughput: z
                              .float32()
                              .meta({ description: 'The average number of runs per day.' }),
                          })
                          .meta({ description: 'Metrics for a single org metrics.' }),
                        trends: z
                          .object({
                            total_runs: z
                              .float32()
                              .meta({ description: 'The trend value for total number of runs.' }),
                            total_duration_secs: z
                              .float32()
                              .meta({ description: 'Trend value for total duration.' }),
                            total_credits_used: z
                              .float32()
                              .meta({ description: 'The trend value for total credits consumed.' }),
                            success_rate: z
                              .float32()
                              .meta({ description: 'The trend value for the success rate.' }),
                            throughput: z
                              .float32()
                              .meta({
                                description: 'Trend value for the average number of runs per day.',
                              }),
                          })
                          .meta({ description: 'Trends for a single org.' }),
                      })
                      .meta({ description: 'Aggregated metrics for an org, with trends.' }),
                    org_project_data: z
                      .array(
                        z.object({
                          project_name: z
                            .string()
                            .meta({
                              description: 'The name of the project.',
                              examples: ['api-preview-docs'],
                            }),
                          metrics: z
                            .object({
                              total_credits_used: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The total credits consumed over the current timeseries interval.',
                                }),
                              total_duration_secs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({ description: 'Total duration, in seconds.' }),
                              total_runs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The total number of runs, including runs that are still on-hold or running.',
                                }),
                              success_rate: z.float32(),
                            })
                            .meta({
                              description: 'Metrics for a single project, across all branches.',
                            }),
                          trends: z
                            .object({
                              total_credits_used: z
                                .float32()
                                .meta({
                                  description: 'The trend value for total credits consumed.',
                                }),
                              total_duration_secs: z
                                .float32()
                                .meta({ description: 'Trend value for total duration.' }),
                              total_runs: z
                                .float32()
                                .meta({ description: 'The trend value for total number of runs.' }),
                              success_rate: z
                                .float32()
                                .meta({ description: 'The trend value for the success rate.' }),
                            })
                            .meta({
                              description: 'Trends for a single project, across all branches.',
                            }),
                        }),
                      )
                      .meta({ description: 'Metrics for a single project, across all branches' }),
                    all_projects: z
                      .array(z.string())
                      .meta({
                        description: 'A list of all the project names in the organization.',
                      }),
                  })
                  .meta({
                    description:
                      'Summary metrics with trends for the entire org, and for each project.',
                  }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'org-slug': z.string() })),
    validator(
      'query',
      z.object({
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
        'project-names': z.object({}).exactOptional(),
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
                z
                  .object({
                    org_id: z.any().meta({ description: 'The unique ID of the organization' }),
                    project_id: z.any().meta({ description: 'The unique ID of the project' }),
                    branches: z
                      .array(
                        z
                          .string()
                          .meta({
                            description: "The VCS branch of a workflow's trigger.",
                            examples: ['main'],
                          }),
                      )
                      .meta({ description: 'A list of all the branches for a given project.' }),
                  })
                  .meta({ description: 'Project branches response.' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'project-slug': z.string() })),
    validator('query', z.object({ 'workflow-name': z.string().exactOptional() })),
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
                z
                  .object({
                    'flaky-tests': z
                      .array(
                        z.object({
                          'time-wasted': z
                            .intersection(
                              z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64()),
                              z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n)),
                            )
                            .exactOptional(),
                          'workflow-created-at': z
                            .string()
                            .meta({ description: 'The date and time when workflow was created.' }),
                          'workflow-id': z
                            .any()
                            .meta({
                              description:
                                'The ID of the workflow associated with the provided test counts',
                            }),
                          classname: z
                            .string()
                            .meta({ description: 'The class the test belongs to.' }),
                          'pipeline-number': z
                            .intersection(
                              z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64()),
                              z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n)),
                            )
                            .meta({ description: 'The number of the pipeline.' }),
                          'workflow-name': z
                            .string()
                            .meta({ description: 'The name of the workflow.' }),
                          'test-name': z.string().meta({ description: 'The name of the test.' }),
                          'job-name': z.string().meta({ description: 'The name of the job.' }),
                          'job-number': z
                            .intersection(
                              z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64()),
                              z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n)),
                            )
                            .meta({ description: 'The number of the job.' }),
                          'times-flaked': z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({ description: 'The number of times the test flaked.' }),
                          source: z.string().meta({ description: 'The source of the test.' }),
                          file: z.string().meta({ description: 'The file the test belongs to.' }),
                        }),
                      )
                      .meta({
                        description:
                          'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
                      }),
                    'total-flaky-tests': z
                      .number()
                      .meta({
                        description:
                          'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
                        examples: [5],
                      }),
                  })
                  .meta({ description: 'Flaky tests response' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'project-slug': z.string() })),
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
                z
                  .object({
                    items: z
                      .array(
                        z.object({
                          name: z
                            .string()
                            .meta({
                              description: 'The name of the workflow.',
                              examples: ['build-and-test'],
                            }),
                          metrics: z
                            .object({
                              total_runs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The total number of runs, including runs that are still on-hold or running.',
                                }),
                              successful_runs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({ description: 'The number of successful runs.' }),
                              mttr: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The mean time to recovery (mean time between failures and their next success) in seconds.',
                                }),
                              total_credits_used: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                                }),
                              failed_runs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({ description: 'The number of failed runs.' }),
                              success_rate: z.float32(),
                              duration_metrics: z
                                .object({
                                  min: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The minimum duration, in seconds, among a group of runs.',
                                    }),
                                  mean: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The mean duration, in seconds, among a group of runs.',
                                    }),
                                  median: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The median duration, in seconds, among a group of runs.',
                                    }),
                                  p95: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The 95th percentile duration, in seconds, among a group of runs.',
                                    }),
                                  max: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The max duration, in seconds, among a group of runs.',
                                    }),
                                  standard_deviation: z
                                    .float32()
                                    .meta({
                                      description:
                                        'The standard deviation, in seconds, among a group of runs.',
                                    }),
                                })
                                .meta({
                                  description:
                                    'Metrics relating to the duration of runs for a workflow.',
                                }),
                              total_recoveries: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The number of recovered workflow executions per day.',
                                }),
                              throughput: z
                                .float32()
                                .meta({ description: 'The average number of runs per day.' }),
                            })
                            .meta({ description: "Metrics relating to a workflow's runs." }),
                          window_start: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The timestamp of the first build within the requested reporting window.',
                            }),
                          window_end: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The timestamp of the last build within the requested reporting window.',
                            }),
                          project_id: z.any().meta({ description: 'The unique ID of the project' }),
                        }),
                      )
                      .meta({ description: 'Workflow summary metrics.' }),
                    next_page_token: z
                      .string()
                      .meta({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                  })
                  .meta({ description: 'Paginated workflow summary metrics.' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'project-slug': z.string() })),
    validator(
      'query',
      z.object({
        'page-token': z.string().exactOptional(),
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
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
                z
                  .object({
                    items: z
                      .array(
                        z.object({
                          id: z.uuid().meta({ description: 'The unique ID of the workflow.' }),
                          branch: z
                            .string()
                            .meta({
                              description: "The VCS branch of a Workflow's trigger.",
                              examples: ['main'],
                            }),
                          duration: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({ description: 'The duration in seconds of a run.' }),
                          created_at: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'The date and time the workflow was created.' }),
                          stopped_at: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'The date and time the workflow stopped.' }),
                          credits_used: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({
                              description:
                                'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                            }),
                          status: z
                            .enum(['success', 'failed', 'error', 'canceled', 'unauthorized'])
                            .meta({ description: 'Workflow status.' }),
                          is_approval: z
                            .boolean()
                            .meta({
                              description:
                                'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
                              examples: [false],
                            }),
                        }),
                      )
                      .meta({ description: 'Recent workflow runs.' }),
                    next_page_token: z
                      .string()
                      .meta({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                  })
                  .meta({ description: 'Paginated recent workflow runs.' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'project-slug': z.string(), 'workflow-name': z.string() })),
    validator(
      'query',
      z.object({
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
        'page-token': z.string().exactOptional(),
        'start-date': z.iso.datetime({ offset: true }).exactOptional(),
        'end-date': z.iso.datetime({ offset: true }).exactOptional(),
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
                z
                  .object({
                    items: z
                      .array(
                        z.object({
                          name: z.string().meta({ description: 'The name of the job.' }),
                          metrics: z
                            .object({
                              total_runs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The total number of runs, including runs that are still on-hold or running.',
                                }),
                              failed_runs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({ description: 'The number of failed runs.' }),
                              successful_runs: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({ description: 'The number of successful runs.' }),
                              duration_metrics: z
                                .object({
                                  min: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The minimum duration, in seconds, among a group of runs.',
                                    }),
                                  mean: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The mean duration, in seconds, among a group of runs.',
                                    }),
                                  median: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The median duration, in seconds, among a group of runs.',
                                    }),
                                  p95: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The 95th percentile duration, in seconds, among a group of runs.',
                                    }),
                                  max: z
                                    .union([
                                      z.bigint(),
                                      z.number().int(),
                                      z.string().regex(/^-?\d+$/),
                                    ])
                                    .transform((val) => BigInt(val))
                                    .pipe(z.int64().min(0n))
                                    .meta({
                                      description:
                                        'The max duration, in seconds, among a group of runs.',
                                    }),
                                  standard_deviation: z
                                    .float32()
                                    .meta({
                                      description:
                                        'The standard deviation, in seconds, among a group of runs.',
                                    }),
                                })
                                .meta({
                                  description:
                                    'Metrics relating to the duration of runs for a workflow job.',
                                }),
                              success_rate: z.float32(),
                              total_credits_used: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description:
                                    'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                                }),
                              throughput: z
                                .float32()
                                .meta({ description: 'The average number of runs per day.' }),
                            })
                            .meta({ description: "Metrics relating to a workflow job's runs." }),
                          window_start: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The timestamp of the first build within the requested reporting window.',
                            }),
                          window_end: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'The timestamp of the last build within the requested reporting window.',
                            }),
                        }),
                      )
                      .meta({ description: 'Job summary metrics.' }),
                    next_page_token: z
                      .string()
                      .meta({
                        description:
                          'A token to pass as a `page-token` query parameter to return the next page of results.',
                      }),
                  })
                  .meta({ description: 'Paginated workflow job summary metrics.' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'project-slug': z.string(), 'workflow-name': z.string() })),
    validator(
      'query',
      z.object({
        'page-token': z.string().exactOptional(),
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
        'reporting-window': z
          .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
          .exactOptional(),
        'job-name': z.string().exactOptional(),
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
                z
                  .object({
                    metrics: z
                      .object({
                        total_runs: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description:
                              'The total number of runs, including runs that are still on-hold or running.',
                          }),
                        successful_runs: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({ description: 'The number of successful runs.' }),
                        mttr: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description:
                              'The mean time to recovery (mean time between failures and their next success) in seconds.',
                          }),
                        total_credits_used: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description:
                              'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                          }),
                        failed_runs: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({ description: 'The number of failed runs.' }),
                        success_rate: z.float32(),
                        completed_runs: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64().min(0n))
                          .meta({
                            description:
                              'The number of runs that ran to completion within the aggregation window',
                          }),
                        window_start: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The timestamp of the first build within the requested reporting window.',
                          }),
                        duration_metrics: z
                          .object({
                            min: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The minimum duration, in seconds, among a group of runs.',
                              }),
                            mean: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The mean duration, in seconds, among a group of runs.',
                              }),
                            median: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The median duration, in seconds, among a group of runs.',
                              }),
                            p95: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description:
                                  'The 95th percentile duration, in seconds, among a group of runs.',
                              }),
                            max: z
                              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                              .transform((val) => BigInt(val))
                              .pipe(z.int64().min(0n))
                              .meta({
                                description: 'The max duration, in seconds, among a group of runs.',
                              }),
                            standard_deviation: z
                              .float32()
                              .meta({
                                description:
                                  'The standard deviation, in seconds, among a group of runs.',
                              }),
                          })
                          .meta({
                            description: 'Metrics relating to the duration of runs for a workflow.',
                          }),
                        window_end: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The timestamp of the last build within the requested reporting window.',
                          }),
                        throughput: z
                          .float32()
                          .meta({ description: 'The average number of runs per day.' }),
                      })
                      .meta({
                        description:
                          'Metrics aggregated across a workflow for a given time window.',
                      }),
                    trends: z
                      .object({
                        total_runs: z
                          .float32()
                          .meta({ description: 'The trend value for total number of runs.' }),
                        failed_runs: z
                          .float32()
                          .meta({ description: 'The trend value for number of failed runs.' }),
                        success_rate: z
                          .float32()
                          .meta({ description: 'The trend value for the success rate.' }),
                        p95_duration_secs: z
                          .float32()
                          .meta({
                            description:
                              'Trend value for the 95th percentile duration for a workflow for a given time window.',
                          }),
                        median_duration_secs: z
                          .float32()
                          .meta({
                            description:
                              'Trend value for the 50th percentile duration for a workflow for a given time window.',
                          }),
                        total_credits_used: z
                          .float32()
                          .meta({ description: 'The trend value for total credits consumed.' }),
                        mttr: z
                          .float32()
                          .meta({
                            description:
                              'trend for mean time to recovery (mean time between failures and their next success).',
                          }),
                        throughput: z
                          .float32()
                          .meta({
                            description: 'Trend value for the average number of runs per day.',
                          }),
                      })
                      .meta({
                        description:
                          'Trends for aggregated metrics across a workflow for a given time window.',
                      }),
                    workflow_names: z
                      .array(z.string())
                      .meta({
                        description: 'A list of all the workflow names for a given project.',
                      }),
                  })
                  .meta({ description: 'Workflow level aggregated metrics and trends response' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'project-slug': z.string(), 'workflow-name': z.string() })),
    validator(
      'query',
      z.object({
        'all-branches': z.stringbool().exactOptional(),
        branch: z.string().exactOptional(),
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
                z
                  .object({
                    average_test_count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The average number of tests executed per run' }),
                    most_failed_tests: z
                      .array(
                        z.object({
                          p95_duration: z
                            .number()
                            .meta({
                              description:
                                'The 95th percentile duration, in seconds, among a group of test runs.',
                            }),
                          total_runs: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({ description: 'The total number of times the test was run.' }),
                          classname: z
                            .string()
                            .meta({ description: 'The class the test belongs to.' }),
                          failed_runs: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({ description: 'The number of times the test failed' }),
                          flaky: z.boolean().meta({ description: 'Whether the test is flaky.' }),
                          source: z.string().meta({ description: 'The source of the test.' }),
                          file: z.string().meta({ description: 'The file the test belongs to.' }),
                          job_name: z.string().meta({ description: 'The name of the job.' }),
                          test_name: z.string().meta({ description: 'The name of the test.' }),
                        }),
                      )
                      .meta({ description: 'Metrics for the most frequently failing tests' }),
                    most_failed_tests_extra: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The number of tests with the same success rate being omitted from most_failed_tests',
                      }),
                    slowest_tests: z
                      .array(
                        z.object({
                          p95_duration: z
                            .number()
                            .meta({
                              description:
                                'The 95th percentile duration, in seconds, among a group of test runs.',
                            }),
                          total_runs: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({ description: 'The total number of times the test was run.' }),
                          classname: z
                            .string()
                            .meta({ description: 'The class the test belongs to.' }),
                          failed_runs: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({ description: 'The number of times the test failed' }),
                          flaky: z.boolean().meta({ description: 'Whether the test is flaky.' }),
                          source: z.string().meta({ description: 'The source of the test.' }),
                          file: z.string().meta({ description: 'The file the test belongs to.' }),
                          job_name: z.string().meta({ description: 'The name of the job.' }),
                          test_name: z.string().meta({ description: 'The name of the test.' }),
                        }),
                      )
                      .meta({ description: 'Metrics for the slowest running tests' }),
                    slowest_tests_extra: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The number of tests with the same duration rate being omitted from slowest_tests',
                      }),
                    total_test_runs: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({ description: 'The total number of test runs' }),
                    test_runs: z
                      .array(
                        z.object({
                          pipeline_number: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64().min(0n))
                            .meta({
                              description:
                                'The number of the pipeline associated with the provided test counts',
                            }),
                          workflow_id: z
                            .any()
                            .meta({
                              description:
                                'The ID of the workflow associated with the provided test counts',
                            }),
                          success_rate: z
                            .float32()
                            .meta({ description: 'The success rate calculated from test counts' }),
                          test_counts: z
                            .object({
                              error: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({ description: 'The number of tests with the error status' }),
                              failure: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description: 'The number of tests with the failure status',
                                }),
                              skipped: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description: 'The number of tests with the skipped status',
                                }),
                              success: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({
                                  description: 'The number of tests with the success status',
                                }),
                              total: z
                                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                                .transform((val) => BigInt(val))
                                .pipe(z.int64().min(0n))
                                .meta({ description: 'The total number of tests' }),
                            })
                            .meta({ description: 'Test counts for a given pipeline number' }),
                        }),
                      )
                      .meta({
                        description: 'Test counts grouped by pipeline number and workflow id',
                      }),
                  })
                  .meta({ description: 'Project level test metrics response' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'project-slug': z.string(), 'workflow-name': z.string() })),
    validator(
      'query',
      z.object({
        branch: z.string().exactOptional(),
        'all-branches': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
