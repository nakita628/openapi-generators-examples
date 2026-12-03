import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    org_id: v.pipe(v.any(), v.description('The unique ID of the organization')),
                    project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
                    project_data: v.pipe(
                      v.object({
                        metrics: v.pipe(
                          v.object({
                            total_runs: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description(
                                'The total number of runs, including runs that are still on-hold or running.',
                              ),
                            ),
                            total_duration_secs: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description('Total duration, in seconds.'),
                            ),
                            total_credits_used: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description(
                                'The total credits consumed over the current timeseries interval.',
                              ),
                            ),
                            success_rate: v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            throughput: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The average number of runs per day.'),
                            ),
                          }),
                          v.description(
                            'Metrics aggregated across all workflows and branches for a project.',
                          ),
                        ),
                        trends: v.pipe(
                          v.object({
                            total_runs: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The trend value for total number of runs.'),
                            ),
                            total_duration_secs: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Trend value for total duration.'),
                            ),
                            total_credits_used: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The trend value for total credits consumed.'),
                            ),
                            success_rate: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The trend value for the success rate.'),
                            ),
                            throughput: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Trend value for the average number of runs per day.'),
                            ),
                          }),
                          v.description(
                            'Metric trends aggregated across all workflows and branches for a project.',
                          ),
                        ),
                      }),
                      v.description('Metrics and trends data aggregated for a given project.'),
                    ),
                    project_workflow_data: v.pipe(
                      v.array(
                        v.object({
                          workflow_name: v.pipe(
                            v.string(),
                            v.description('The name of the workflow.'),
                            v.metadata({ examples: ['build-and-test'] }),
                          ),
                          metrics: v.pipe(
                            v.object({
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total credits consumed over the current timeseries interval.',
                                ),
                              ),
                              p95_duration_secs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description(
                                  'The 95th percentile duration among a group of workflow runs.',
                                ),
                              ),
                              total_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total number of runs, including runs that are still on-hold or running.',
                                ),
                              ),
                              success_rate: v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            }),
                            v.description(
                              'Metrics aggregated across a workflow or branchfor a project.',
                            ),
                          ),
                          trends: v.pipe(
                            v.object({
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for total credits consumed.'),
                              ),
                              p95_duration_secs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description(
                                  'The 95th percentile duration among a group of workflow runs.',
                                ),
                              ),
                              total_runs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for total number of runs.'),
                              ),
                              success_rate: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for the success rate.'),
                              ),
                            }),
                            v.description(
                              'Trends aggregated across a workflow or branch for a project.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'A list of metrics and trends data for workflows for a given project.',
                      ),
                    ),
                    project_workflow_branch_data: v.pipe(
                      v.array(
                        v.object({
                          workflow_name: v.pipe(
                            v.string(),
                            v.description('The name of the workflow.'),
                            v.metadata({ examples: ['build-and-test'] }),
                          ),
                          branch: v.pipe(
                            v.string(),
                            v.description("The VCS branch of a workflow's trigger."),
                            v.metadata({ examples: ['main'] }),
                          ),
                          metrics: v.pipe(
                            v.object({
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total credits consumed over the current timeseries interval.',
                                ),
                              ),
                              p95_duration_secs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description(
                                  'The 95th percentile duration among a group of workflow runs.',
                                ),
                              ),
                              total_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total number of runs, including runs that are still on-hold or running.',
                                ),
                              ),
                              success_rate: v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            }),
                            v.description(
                              'Metrics aggregated across a workflow or branchfor a project.',
                            ),
                          ),
                          trends: v.pipe(
                            v.object({
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for total credits consumed.'),
                              ),
                              p95_duration_secs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description(
                                  'The 95th percentile duration among a group of workflow runs.',
                                ),
                              ),
                              total_runs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for total number of runs.'),
                              ),
                              success_rate: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for the success rate.'),
                              ),
                            }),
                            v.description(
                              'Trends aggregated across a workflow or branch for a project.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'A list of metrics and trends data for branches for a given project.',
                      ),
                    ),
                    all_branches: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description("The VCS branch of a workflow's trigger."),
                          v.metadata({ examples: ['main'] }),
                        ),
                      ),
                      v.description('A list of all the branches for a given project.'),
                    ),
                    all_workflows: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('The name of the workflow.'),
                          v.metadata({ examples: ['build-and-test'] }),
                        ),
                      ),
                      v.description('A list of all the workflows for a given project.'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'reporting-window': v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
          branches: v.object({}),
          'workflow-names': v.object({}),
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
                v.partial(
                  v.object({
                    org_id: v.pipe(v.any(), v.description('The unique ID of the organization')),
                    project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
                    project_data: v.pipe(
                      v.object({
                        metrics: v.pipe(
                          v.object({
                            total_runs: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description(
                                'The total number of runs, including runs that are still on-hold or running.',
                              ),
                            ),
                            total_duration_secs: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description('Total duration, in seconds.'),
                            ),
                            total_credits_used: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description(
                                'The total credits consumed over the current timeseries interval.',
                              ),
                            ),
                            success_rate: v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            throughput: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The average number of runs per day.'),
                            ),
                          }),
                          v.description(
                            'Metrics aggregated across all workflows and branches for a project.',
                          ),
                        ),
                        trends: v.pipe(
                          v.object({
                            total_runs: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The trend value for total number of runs.'),
                            ),
                            total_duration_secs: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Trend value for total duration.'),
                            ),
                            total_credits_used: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The trend value for total credits consumed.'),
                            ),
                            success_rate: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The trend value for the success rate.'),
                            ),
                            throughput: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Trend value for the average number of runs per day.'),
                            ),
                          }),
                          v.description(
                            'Metric trends aggregated across all workflows and branches for a project.',
                          ),
                        ),
                      }),
                      v.description('Metrics and trends data aggregated for a given project.'),
                    ),
                    project_workflow_data: v.pipe(
                      v.array(
                        v.object({
                          workflow_name: v.pipe(
                            v.string(),
                            v.description('The name of the workflow.'),
                            v.metadata({ examples: ['build-and-test'] }),
                          ),
                          metrics: v.pipe(
                            v.object({
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total credits consumed over the current timeseries interval.',
                                ),
                              ),
                              p95_duration_secs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description(
                                  'The 95th percentile duration among a group of workflow runs.',
                                ),
                              ),
                              total_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total number of runs, including runs that are still on-hold or running.',
                                ),
                              ),
                              success_rate: v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            }),
                            v.description(
                              'Metrics aggregated across a workflow or branchfor a project.',
                            ),
                          ),
                          trends: v.pipe(
                            v.object({
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for total credits consumed.'),
                              ),
                              p95_duration_secs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description(
                                  'The 95th percentile duration among a group of workflow runs.',
                                ),
                              ),
                              total_runs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for total number of runs.'),
                              ),
                              success_rate: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for the success rate.'),
                              ),
                            }),
                            v.description(
                              'Trends aggregated across a workflow or branch for a project.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'A list of metrics and trends data for workflows for a given project.',
                      ),
                    ),
                    project_workflow_branch_data: v.pipe(
                      v.array(
                        v.object({
                          workflow_name: v.pipe(
                            v.string(),
                            v.description('The name of the workflow.'),
                            v.metadata({ examples: ['build-and-test'] }),
                          ),
                          branch: v.pipe(
                            v.string(),
                            v.description("The VCS branch of a workflow's trigger."),
                            v.metadata({ examples: ['main'] }),
                          ),
                          metrics: v.pipe(
                            v.object({
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total credits consumed over the current timeseries interval.',
                                ),
                              ),
                              p95_duration_secs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description(
                                  'The 95th percentile duration among a group of workflow runs.',
                                ),
                              ),
                              total_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total number of runs, including runs that are still on-hold or running.',
                                ),
                              ),
                              success_rate: v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            }),
                            v.description(
                              'Metrics aggregated across a workflow or branchfor a project.',
                            ),
                          ),
                          trends: v.pipe(
                            v.object({
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for total credits consumed.'),
                              ),
                              p95_duration_secs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description(
                                  'The 95th percentile duration among a group of workflow runs.',
                                ),
                              ),
                              total_runs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for total number of runs.'),
                              ),
                              success_rate: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for the success rate.'),
                              ),
                            }),
                            v.description(
                              'Trends aggregated across a workflow or branch for a project.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'A list of metrics and trends data for branches for a given project.',
                      ),
                    ),
                    all_branches: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description("The VCS branch of a workflow's trigger."),
                          v.metadata({ examples: ['main'] }),
                        ),
                      ),
                      v.description('A list of all the branches for a given project.'),
                    ),
                    all_workflows: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('The name of the workflow.'),
                          v.metadata({ examples: ['build-and-test'] }),
                        ),
                      ),
                      v.description('A list of all the workflows for a given project.'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            'reporting-window': v.pipe(
              v.picklist([
                'last-7-days',
                'last-90-days',
                'last-24-hours',
                'last-30-days',
                'last-60-days',
              ]),
              v.description(
                'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
              ),
              v.metadata({ examples: ['last-90-days'] }),
            ),
            branches: v.pipe(
              v.array(v.string()),
              v.description(
                "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
              ),
              v.metadata({ examples: [['main', 'feature']] }),
            ),
            'workflow-names': v.pipe(
              v.array(v.string()),
              v.description(
                'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
              ),
              v.metadata({ examples: [['build', 'test-and-deploy']] }),
            ),
          }),
        ),
        v.description('Filters for the project summary metrics and trends.'),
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
                v.pipe(
                  v.object({
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                      ),
                    ),
                    items: v.pipe(
                      v.array(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description('The name of the workflow.'),
                            v.metadata({ examples: ['build-and-test'] }),
                          ),
                          min_started_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The start time for the earliest execution included in the metrics.',
                            ),
                          ),
                          max_ended_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The end time of the last execution included in the metrics.',
                            ),
                          ),
                          timestamp: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The start of the interval for timeseries metrics.'),
                          ),
                          metrics: v.pipe(
                            v.object({
                              total_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total number of runs, including runs that are still on-hold or running.',
                                ),
                              ),
                              failed_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The number of failed runs.'),
                              ),
                              successful_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The number of successful runs.'),
                              ),
                              throughput: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The average number of runs per day.'),
                              ),
                              median_credits_used: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The median credits consumed over the current timeseries interval.',
                                ),
                              ),
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total credits consumed over the current timeseries interval.',
                                ),
                              ),
                              duration_metrics: v.pipe(
                                v.object({
                                  min: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The minimum duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  median: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The median duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  max: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The max duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  p95: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The 95th percentile duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  total: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The total duration, in seconds, added across a group of runs.',
                                    ),
                                  ),
                                }),
                                v.description(
                                  'Metrics relating to the duration of runs for a workflow.',
                                ),
                              ),
                            }),
                            v.description("Metrics relating to a workflow's runs."),
                          ),
                        }),
                      ),
                      v.description('Aggregate metrics for a workflow at a time granularity'),
                    ),
                  }),
                  v.description('Project level timeseries metrics response'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string(), 'workflow-name': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          branch: v.string(),
          granularity: v.picklist(['daily', 'hourly']),
          'start-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'end-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
                v.pipe(
                  v.object({
                    org_data: v.pipe(
                      v.object({
                        metrics: v.pipe(
                          v.object({
                            total_runs: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description(
                                'The total number of runs, including runs that are still on-hold or running.',
                              ),
                            ),
                            total_duration_secs: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description('Total duration, in seconds.'),
                            ),
                            total_credits_used: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description(
                                'The total credits consumed over the current timeseries interval.',
                              ),
                            ),
                            success_rate: v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            throughput: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The average number of runs per day.'),
                            ),
                          }),
                          v.description('Metrics for a single org metrics.'),
                        ),
                        trends: v.pipe(
                          v.object({
                            total_runs: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The trend value for total number of runs.'),
                            ),
                            total_duration_secs: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Trend value for total duration.'),
                            ),
                            total_credits_used: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The trend value for total credits consumed.'),
                            ),
                            success_rate: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('The trend value for the success rate.'),
                            ),
                            throughput: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Trend value for the average number of runs per day.'),
                            ),
                          }),
                          v.description('Trends for a single org.'),
                        ),
                      }),
                      v.description('Aggregated metrics for an org, with trends.'),
                    ),
                    org_project_data: v.pipe(
                      v.array(
                        v.object({
                          project_name: v.pipe(
                            v.string(),
                            v.description('The name of the project.'),
                            v.metadata({ examples: ['api-preview-docs'] }),
                          ),
                          metrics: v.pipe(
                            v.object({
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total credits consumed over the current timeseries interval.',
                                ),
                              ),
                              total_duration_secs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('Total duration, in seconds.'),
                              ),
                              total_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total number of runs, including runs that are still on-hold or running.',
                                ),
                              ),
                              success_rate: v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                            }),
                            v.description('Metrics for a single project, across all branches.'),
                          ),
                          trends: v.pipe(
                            v.object({
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for total credits consumed.'),
                              ),
                              total_duration_secs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('Trend value for total duration.'),
                              ),
                              total_runs: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for total number of runs.'),
                              ),
                              success_rate: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The trend value for the success rate.'),
                              ),
                            }),
                            v.description('Trends for a single project, across all branches.'),
                          ),
                        }),
                      ),
                      v.description('Metrics for a single project, across all branches'),
                    ),
                    all_projects: v.pipe(
                      v.array(v.string()),
                      v.description('A list of all the project names in the organization.'),
                    ),
                  }),
                  v.description(
                    'Summary metrics with trends for the entire org, and for each project.',
                  ),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'org-slug': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'reporting-window': v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
          'project-names': v.object({}),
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
                v.pipe(
                  v.object({
                    org_id: v.pipe(v.any(), v.description('The unique ID of the organization')),
                    project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
                    branches: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description("The VCS branch of a workflow's trigger."),
                          v.metadata({ examples: ['main'] }),
                        ),
                      ),
                      v.description('A list of all the branches for a given project.'),
                    ),
                  }),
                  v.description('Project branches response.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator('query', v.partial(v.object({ 'workflow-name': v.string() }))),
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
                v.pipe(
                  v.object({
                    'flaky-tests': v.pipe(
                      v.array(
                        v.object({
                          'time-wasted': v.optional(
                            v.intersect([
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                            ]),
                          ),
                          'workflow-created-at': v.pipe(
                            v.string(),
                            v.description('The date and time when workflow was created.'),
                          ),
                          'workflow-id': v.pipe(
                            v.any(),
                            v.description(
                              'The ID of the workflow associated with the provided test counts',
                            ),
                          ),
                          classname: v.pipe(
                            v.string(),
                            v.description('The class the test belongs to.'),
                          ),
                          'pipeline-number': v.pipe(
                            v.intersect([
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                            ]),
                            v.description('The number of the pipeline.'),
                          ),
                          'workflow-name': v.pipe(
                            v.string(),
                            v.description('The name of the workflow.'),
                          ),
                          'test-name': v.pipe(v.string(), v.description('The name of the test.')),
                          'job-name': v.pipe(v.string(), v.description('The name of the job.')),
                          'job-number': v.pipe(
                            v.intersect([
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                            ]),
                            v.description('The number of the job.'),
                          ),
                          'times-flaked': v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                              v.minValue(0n),
                            ),
                            v.description('The number of times the test flaked.'),
                          ),
                          source: v.pipe(v.string(), v.description('The source of the test.')),
                          file: v.pipe(v.string(), v.description('The file the test belongs to.')),
                        }),
                      ),
                      v.description(
                        'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
                      ),
                    ),
                    'total-flaky-tests': v.pipe(
                      v.number(),
                      v.description(
                        'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
                      ),
                      v.metadata({ examples: [5] }),
                    ),
                  }),
                  v.description('Flaky tests response'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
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
                v.pipe(
                  v.object({
                    items: v.pipe(
                      v.array(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description('The name of the workflow.'),
                            v.metadata({ examples: ['build-and-test'] }),
                          ),
                          metrics: v.pipe(
                            v.object({
                              total_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total number of runs, including runs that are still on-hold or running.',
                                ),
                              ),
                              successful_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The number of successful runs.'),
                              ),
                              mttr: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The mean time to recovery (mean time between failures and their next success) in seconds.',
                                ),
                              ),
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                                ),
                              ),
                              failed_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The number of failed runs.'),
                              ),
                              success_rate: v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              duration_metrics: v.pipe(
                                v.object({
                                  min: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The minimum duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  mean: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The mean duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  median: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The median duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  p95: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The 95th percentile duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  max: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The max duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  standard_deviation: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.minValue(-3.4028234663852886e38),
                                      v.maxValue(3.4028234663852886e38),
                                    ),
                                    v.description(
                                      'The standard deviation, in seconds, among a group of runs.',
                                    ),
                                  ),
                                }),
                                v.description(
                                  'Metrics relating to the duration of runs for a workflow.',
                                ),
                              ),
                              total_recoveries: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The number of recovered workflow executions per day.',
                                ),
                              ),
                              throughput: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The average number of runs per day.'),
                              ),
                            }),
                            v.description("Metrics relating to a workflow's runs."),
                          ),
                          window_start: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The timestamp of the first build within the requested reporting window.',
                            ),
                          ),
                          window_end: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The timestamp of the last build within the requested reporting window.',
                            ),
                          ),
                          project_id: v.pipe(
                            v.any(),
                            v.description('The unique ID of the project'),
                          ),
                        }),
                      ),
                      v.description('Workflow summary metrics.'),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                      ),
                    ),
                  }),
                  v.description('Paginated workflow summary metrics.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'page-token': v.string(),
          'all-branches': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          branch: v.string(),
          'reporting-window': v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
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
                v.pipe(
                  v.object({
                    items: v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                            v.description('The unique ID of the workflow.'),
                          ),
                          branch: v.pipe(
                            v.string(),
                            v.description("The VCS branch of a Workflow's trigger."),
                            v.metadata({ examples: ['main'] }),
                          ),
                          duration: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                              v.minValue(0n),
                            ),
                            v.description('The duration in seconds of a run.'),
                          ),
                          created_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The date and time the workflow was created.'),
                          ),
                          stopped_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('The date and time the workflow stopped.'),
                          ),
                          credits_used: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                              v.minValue(0n),
                            ),
                            v.description(
                              'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                            ),
                          ),
                          status: v.pipe(
                            v.picklist(['success', 'failed', 'error', 'canceled', 'unauthorized']),
                            v.description('Workflow status.'),
                          ),
                          is_approval: v.pipe(
                            v.boolean(),
                            v.description(
                              'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                        }),
                      ),
                      v.description('Recent workflow runs.'),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                      ),
                    ),
                  }),
                  v.description('Paginated recent workflow runs.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string(), 'workflow-name': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'all-branches': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          branch: v.string(),
          'page-token': v.string(),
          'start-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'end-date': v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
                v.pipe(
                  v.object({
                    items: v.pipe(
                      v.array(
                        v.object({
                          name: v.pipe(v.string(), v.description('The name of the job.')),
                          metrics: v.pipe(
                            v.object({
                              total_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total number of runs, including runs that are still on-hold or running.',
                                ),
                              ),
                              failed_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The number of failed runs.'),
                              ),
                              successful_runs: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The number of successful runs.'),
                              ),
                              duration_metrics: v.pipe(
                                v.object({
                                  min: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The minimum duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  mean: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The mean duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  median: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The median duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  p95: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The 95th percentile duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  max: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                      v.minValue(0n),
                                    ),
                                    v.description(
                                      'The max duration, in seconds, among a group of runs.',
                                    ),
                                  ),
                                  standard_deviation: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.minValue(-3.4028234663852886e38),
                                      v.maxValue(3.4028234663852886e38),
                                    ),
                                    v.description(
                                      'The standard deviation, in seconds, among a group of runs.',
                                    ),
                                  ),
                                }),
                                v.description(
                                  'Metrics relating to the duration of runs for a workflow job.',
                                ),
                              ),
                              success_rate: v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              total_credits_used: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description(
                                  'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                                ),
                              ),
                              throughput: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.minValue(-3.4028234663852886e38),
                                  v.maxValue(3.4028234663852886e38),
                                ),
                                v.description('The average number of runs per day.'),
                              ),
                            }),
                            v.description("Metrics relating to a workflow job's runs."),
                          ),
                          window_start: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The timestamp of the first build within the requested reporting window.',
                            ),
                          ),
                          window_end: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The timestamp of the last build within the requested reporting window.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Job summary metrics.'),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'A token to pass as a `page-token` query parameter to return the next page of results.',
                      ),
                    ),
                  }),
                  v.description('Paginated workflow job summary metrics.'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string(), 'workflow-name': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'page-token': v.string(),
          'all-branches': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          branch: v.string(),
          'reporting-window': v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
          'job-name': v.string(),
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
                v.pipe(
                  v.object({
                    metrics: v.pipe(
                      v.object({
                        total_runs: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description(
                            'The total number of runs, including runs that are still on-hold or running.',
                          ),
                        ),
                        successful_runs: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The number of successful runs.'),
                        ),
                        mttr: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description(
                            'The mean time to recovery (mean time between failures and their next success) in seconds.',
                          ),
                        ),
                        total_credits_used: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description(
                            'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                          ),
                        ),
                        failed_runs: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description('The number of failed runs.'),
                        ),
                        success_rate: v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        completed_runs: v.pipe(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                            v.minValue(0n),
                          ),
                          v.description(
                            'The number of runs that ran to completion within the aggregation window',
                          ),
                        ),
                        window_start: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The timestamp of the first build within the requested reporting window.',
                          ),
                        ),
                        duration_metrics: v.pipe(
                          v.object({
                            min: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description(
                                'The minimum duration, in seconds, among a group of runs.',
                              ),
                            ),
                            mean: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description(
                                'The mean duration, in seconds, among a group of runs.',
                              ),
                            ),
                            median: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description(
                                'The median duration, in seconds, among a group of runs.',
                              ),
                            ),
                            p95: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description(
                                'The 95th percentile duration, in seconds, among a group of runs.',
                              ),
                            ),
                            max: v.pipe(
                              v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                                v.minValue(0n),
                              ),
                              v.description('The max duration, in seconds, among a group of runs.'),
                            ),
                            standard_deviation: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description(
                                'The standard deviation, in seconds, among a group of runs.',
                              ),
                            ),
                          }),
                          v.description('Metrics relating to the duration of runs for a workflow.'),
                        ),
                        window_end: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The timestamp of the last build within the requested reporting window.',
                          ),
                        ),
                        throughput: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description('The average number of runs per day.'),
                        ),
                      }),
                      v.description(
                        'Metrics aggregated across a workflow for a given time window.',
                      ),
                    ),
                    trends: v.pipe(
                      v.object({
                        total_runs: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description('The trend value for total number of runs.'),
                        ),
                        failed_runs: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description('The trend value for number of failed runs.'),
                        ),
                        success_rate: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description('The trend value for the success rate.'),
                        ),
                        p95_duration_secs: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description(
                            'Trend value for the 95th percentile duration for a workflow for a given time window.',
                          ),
                        ),
                        median_duration_secs: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description(
                            'Trend value for the 50th percentile duration for a workflow for a given time window.',
                          ),
                        ),
                        total_credits_used: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description('The trend value for total credits consumed.'),
                        ),
                        mttr: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description(
                            'trend for mean time to recovery (mean time between failures and their next success).',
                          ),
                        ),
                        throughput: v.pipe(
                          v.pipe(
                            v.number(),
                            v.minValue(-3.4028234663852886e38),
                            v.maxValue(3.4028234663852886e38),
                          ),
                          v.description('Trend value for the average number of runs per day.'),
                        ),
                      }),
                      v.description(
                        'Trends for aggregated metrics across a workflow for a given time window.',
                      ),
                    ),
                    workflow_names: v.pipe(
                      v.array(v.string()),
                      v.description('A list of all the workflow names for a given project.'),
                    ),
                  }),
                  v.description('Workflow level aggregated metrics and trends response'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string(), 'workflow-name': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'all-branches': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          branch: v.string(),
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
                v.pipe(
                  v.object({
                    average_test_count: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The average number of tests executed per run'),
                    ),
                    most_failed_tests: v.pipe(
                      v.array(
                        v.object({
                          p95_duration: v.pipe(
                            v.number(),
                            v.description(
                              'The 95th percentile duration, in seconds, among a group of test runs.',
                            ),
                          ),
                          total_runs: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                              v.minValue(0n),
                            ),
                            v.description('The total number of times the test was run.'),
                          ),
                          classname: v.pipe(
                            v.string(),
                            v.description('The class the test belongs to.'),
                          ),
                          failed_runs: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                              v.minValue(0n),
                            ),
                            v.description('The number of times the test failed'),
                          ),
                          flaky: v.pipe(v.boolean(), v.description('Whether the test is flaky.')),
                          source: v.pipe(v.string(), v.description('The source of the test.')),
                          file: v.pipe(v.string(), v.description('The file the test belongs to.')),
                          job_name: v.pipe(v.string(), v.description('The name of the job.')),
                          test_name: v.pipe(v.string(), v.description('The name of the test.')),
                        }),
                      ),
                      v.description('Metrics for the most frequently failing tests'),
                    ),
                    most_failed_tests_extra: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The number of tests with the same success rate being omitted from most_failed_tests',
                      ),
                    ),
                    slowest_tests: v.pipe(
                      v.array(
                        v.object({
                          p95_duration: v.pipe(
                            v.number(),
                            v.description(
                              'The 95th percentile duration, in seconds, among a group of test runs.',
                            ),
                          ),
                          total_runs: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                              v.minValue(0n),
                            ),
                            v.description('The total number of times the test was run.'),
                          ),
                          classname: v.pipe(
                            v.string(),
                            v.description('The class the test belongs to.'),
                          ),
                          failed_runs: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                              v.minValue(0n),
                            ),
                            v.description('The number of times the test failed'),
                          ),
                          flaky: v.pipe(v.boolean(), v.description('Whether the test is flaky.')),
                          source: v.pipe(v.string(), v.description('The source of the test.')),
                          file: v.pipe(v.string(), v.description('The file the test belongs to.')),
                          job_name: v.pipe(v.string(), v.description('The name of the job.')),
                          test_name: v.pipe(v.string(), v.description('The name of the test.')),
                        }),
                      ),
                      v.description('Metrics for the slowest running tests'),
                    ),
                    slowest_tests_extra: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The number of tests with the same duration rate being omitted from slowest_tests',
                      ),
                    ),
                    total_test_runs: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The total number of test runs'),
                    ),
                    test_runs: v.pipe(
                      v.array(
                        v.object({
                          pipeline_number: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                              v.minValue(0n),
                            ),
                            v.description(
                              'The number of the pipeline associated with the provided test counts',
                            ),
                          ),
                          workflow_id: v.pipe(
                            v.any(),
                            v.description(
                              'The ID of the workflow associated with the provided test counts',
                            ),
                          ),
                          success_rate: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description('The success rate calculated from test counts'),
                          ),
                          test_counts: v.pipe(
                            v.object({
                              error: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The number of tests with the error status'),
                              ),
                              failure: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The number of tests with the failure status'),
                              ),
                              skipped: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The number of tests with the skipped status'),
                              ),
                              success: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The number of tests with the success status'),
                              ),
                              total: v.pipe(
                                v.pipe(
                                  v.union([
                                    v.bigint(),
                                    v.pipe(v.number(), v.integer()),
                                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                  ]),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                  v.minValue(0n),
                                ),
                                v.description('The total number of tests'),
                              ),
                            }),
                            v.description('Test counts for a given pipeline number'),
                          ),
                        }),
                      ),
                      v.description('Test counts grouped by pipeline number and workflow id'),
                    ),
                  }),
                  v.description('Project level test metrics response'),
                ),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', v.object({ 'project-slug': v.string(), 'workflow-name': v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          branch: v.string(),
          'all-branches': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
